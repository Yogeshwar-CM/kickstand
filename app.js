var hp=(i,t,e)=>i<t?t:i>e?e:i,oc=[.8,.86,.86,.86],cc=.07,up=(i,t)=>i>15?16.67:i>12.4?13.33:i>10.6&&i<11.7&&t-i<.7?11.11:i>7.4?8.33:hp(i,4,7.4),Na=class{constructor(t,e={}){this.w=t,this.lock=e.lock||!1,this.top=e.top??3,this.min=e.min??0,this.best=null,this.held=0,this.slide=null,this.deaf=0,this.vain=0,this.gl=e.gl||null,this.ext=e.time&&e.gl?.getExtension?.("EXT_disjoint_timer_query_webgl2")||null,this.Q=[],this.gpu=0,this.cpu=0,this.raw=[],this.per=8.33,this.sure=0,this.free=!1,this.tried=!1,this.beat=0,this.drawn=0,this.t=0,this.wait=4e3,this.ms=16.7,this.fail={},this.since=0,this.new_(),this.bad=this.good=0,this.on_=null,this.trial=0}new_(){this.n=this.late=this.sum=this.top_=0}begin(){let t=this.gl,e=this.ext;if(this.c0=performance.now(),!e||this.on||this.Q.length>6)return;let n=t.createQuery();t.beginQuery(e.TIME_ELAPSED_EXT,n),this.on=n}end(){let t=this.gl,e=this.ext;if(this.js=performance.now()-this.c0,this.cpu+=(this.js-this.cpu)*.06,!!this.on)for(t.endQuery(e.TIME_ELAPSED_EXT),this.Q.push(this.on),this.on=null;this.Q.length&&t.getQueryParameter(this.Q[0],t.QUERY_RESULT_AVAILABLE);){let n=this.Q.shift(),s=t.getQueryParameter(n,t.QUERY_RESULT)/1e6;t.deleteQuery(n),!t.getParameter(e.GPU_DISJOINT_EXT)&&s>.2&&s<400&&(this.gpu=this.gpu?this.gpu+(s-this.gpu)*.08:s)}}get k(){return this.free?1:Math.max(1,Math.floor(16.67/this.per+.35))}get want(){return this.k*this.per}tick(t){let e=t-this.beat;if(this.beat=t,e>3&&e<60&&(this.raw.push(e),this.raw.length>90&&this.raw.shift(),this.raw.length>=12&&!((this.m=(this.m||0)+1)&7))){let n=[...this.raw].sort((r,a)=>r-a),s=up(n[n.length>>3],n[n.length>>1]);!this.sure||s<this.per?(this.per=s,this.sure=1,this.slow=0):s>this.per*1.6&&(this.slow=(this.slow||0)+1)>40&&(this.per=s,this.slow=0)}return t-this.drawn<(this.k-.4)*this.per?!1:(this.drawn=t,!0)}hold(t){this.wait=Math.max(this.wait,t),this.new_(),this.bad=this.good=0}get key(){return this.w.q+"/"+(this.w.sc_||1).toFixed(2)}to(t,e){let n=this.w;t!==n.q&&n.setQ(t),n.sc_=e,this.since=this.t,this.hold(t!==n.q?500:250)}up(){let{q:t,sc_:e=1}=this.w;return e<.995?[t,Math.min(1,+(e+cc).toFixed(2))]:t<this.top?[t+1,oc[t+1]]:null}can(t,e){let n=this.fail[t+"/"+e.toFixed(2)];return!n||n.n<3&&this.t-n.t>3e4*3**(n.n-1)}down(t,e){let{q:n,sc_:s=1}=this.w,r=this.slide;if(!(this.best&&this.held>5&&this.key===this.best[0]+"/"+this.best[1].toFixed(2))||this.trial){let o=this.fail[this.key]??={n:0,t:0};o.n++,o.t=this.t}if(this.held=0,this.trial){let[o,c]=this.trial;return this.trial=0,this.to(o,c)}if(!r)this.slide={q:n,sc:s,ms:e};else if(r.q-n>1&&e>r.ms*.8)return this.slide=null,this.deaf=15e3*2**Math.min(3,this.vain++),this.fail={},this.to(r.q,r.sc);let a=n===this.min?oc[0]:oc[n];if(t<1.4&&s>a+.005)return this.to(n,Math.max(a,+(s-cc).toFixed(2)));if(n>this.min)return this.on_&&t<1.25&&this.bad<5?void 0:this.to(n-1,1);s>a+.005&&this.to(n,Math.max(a,+(s-cc).toFixed(2)))}step(t,e){if(this.t+=t,e!==this.on_&&(this.on_=e,this.hold(2500)),t>90)return this.hold(t>180?1200:300);if(this.ms+=(t-this.ms)*.06,this.wait>0){this.wait-=t;return}if(this.lock)return;let n=this.want;if(this.n++,this.sum+=t,t>n*1.3&&this.late++,t>this.top_&&(this.top_=t),this.sum<1e3||this.n<12)return;let s=this.top_>n*1.9?1:0,r=(this.sum-s*this.top_)/(this.n-s),a=(this.late-s)/this.n;if(this.new_(),this.free){(r>n*1.08||a>.05)&&(this.free=!1,this.hold(300));return}let o=Math.max(16.7,n)*1.1,c=r>o||a>.08;if(this.deaf>0&&(this.deaf-=1e3,c))return;let l=this.key;if(c){this.good=0;let p=this.held>5&&!this.trial;++this.bad>=(this.trial?1:p?4:r>o*1.3?1:2)&&this.down(r/Math.max(16.7,n),r);return}if(this.bad=0,a>.035)return;this.good++,this.good>2&&(this.slide=null),this.trial&&this.good>=4&&(this.trial=0);let h=p=>p[0]+p[1]/10,d=[this.w.q,this.w.sc_||1];if(!this.trial&&this.good>=5&&(!this.best||h(d)>=h(this.best))&&((!this.best||h(d)>h(this.best))&&(this.held=0),this.best=d,this.held++),this.best&&h(this.best)>h(d)&&this.good>=3&&this.can(...this.best)){let p=this.best;this.to(...p),this.trial=d;return}let u=this.up();if(!u){!this.tried&&!e&&this.k>1&&this.good>=3&&(this.tried=this.free=!0,this.hold(250));return}this.good<(e?6:3)||!this.can(...u)||(this.to(...u),this.trial=d)}get proven(){return!this.lock&&this.on_&&!this.trial&&this.good>=5&&this.t-this.since>2e4}},ka=(i,t)=>/swiftshader|llvmpipe|software|basic render/i.test(i)?0:t?/apple/i.test(i)?1:0:/apple m\d|apple gpu|nvidia|geforce|rtx|radeon (rx|pro)|arc\b/i.test(i)?3:/intel.*(hd|uhd)|mali|adreno|powervr/i.test(i)?1:2;var fp=0,ou=1,dp=2;var cf=1,pp=2,Ii=3,Kn=0,ln=1,te=2,Qi=0,sr=1,cu=2,lu=3,hu=4,Qn=5,_s=100,mp=101,gp=102,vp=103,xp=104,yr=200,En=201,yp=202,_p=203,ta=204,Dn=205,bp=206,Mp=207,wp=208,Sp=209,Ep=210,Tp=211,Ap=212,Rp=213,Cp=214,Bc=0,Oc=1,Hc=2,cr=3,Vc=4,Gc=5,Wc=6,qc=7,lf=0,Pp=1,Ip=2,yi=0,Lp=1,Dp=2,Np=3,kp=4,Up=5,Fp=6,zp=7;var hf=300,lr=301,hr=302,Xc=303,Yc=304,So=306,_i=1e3,Ln=1001,$c=1002,ze=1003,Bp=1004;var Ua=1005;var Ne=1006,lc=1007;var Mn=1008;var Oe=1009,uf=1010,ff=1011,ea=1012,Zl=1013,Jn=1014,wn=1015,jn=1016,Kl=1017,Jl=1018,ur=1020,df=35902,pf=1021,mf=1022,Se=1023,gf=1024,vf=1025,rr=1026,fr=1027,_r=1028,Ql=1029,xf=1030,jl=1031;var th=1033,so=33776,ro=33777,ao=33778,oo=33779,Zc=35840,Kc=35841,Jc=35842,Qc=35843,jc=36196,tl=37492,el=37496,nl=37808,il=37809,sl=37810,rl=37811,al=37812,ol=37813,cl=37814,ll=37815,hl=37816,ul=37817,fl=37818,dl=37819,pl=37820,ml=37821,co=36492,gl=36494,vl=36495,yf=36283,xl=36284,yl=36285,_l=36286;var lo=2300,bl=2301,hc=2302,uu=2400,fu=2401,du=2402;var Op=3200,Hp=3201;var Vp=0,Gp=1,hi="",yn="srgb",es="srgb-linear",Eo="linear",be="srgb";var Gs=7680;var pu=519,Wp=512,qp=513,Xp=514,_f=515,Yp=516,$p=517,Zp=518,Kp=519,mu=35044,Tn=35048;var gu="300 es",Ni=2e3,ho=2001,ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uc=Math.PI/180,Ml=180/Math.PI;function sa(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function _n(i,t,e){return Math.max(t,Math.min(e,i))}function Jp(i,t){return(i%t+t)%t}function fc(i,t,e){return(1-e)*i+e*t}function Xr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function In(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $t=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_n(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],y=s[0],m=s[3],f=s[6],M=s[1],v=s[4],b=s[7],T=s[2],S=s[5],_=s[8];return r[0]=a*y+o*M+c*T,r[3]=a*m+o*v+c*S,r[6]=a*f+o*b+c*_,r[1]=l*y+h*M+d*T,r[4]=l*m+h*v+d*S,r[7]=l*f+h*b+d*_,r[2]=u*y+p*M+g*T,r[5]=u*m+p*v+g*S,r[8]=u*f+p*b+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,u=o*c-h*r,p=l*r-a*c,g=e*d+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=d*y,t[1]=(s*l-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-o*e)*y,t[6]=p*y,t[7]=(n*c-l*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(dc.makeScale(t,e)),this}rotate(t){return this.premultiply(dc.makeRotation(-t)),this}translate(t,e){return this.premultiply(dc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},dc=new jt;function bf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function uo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qp(){let i=uo("canvas");return i.style.display="block",i}var vu={};function Jr(i){i in vu||(vu[i]=!0,console.warn(i))}function jp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function tm(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function em(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ue={enabled:!0,workingColorSpace:es,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===be&&(i.r=ki(i.r),i.g=ki(i.g),i.b=ki(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===be&&(i.r=ar(i.r),i.g=ar(i.g),i.b=ar(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hi?Eo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xu=[.64,.33,.3,.6,.15,.06],yu=[.2126,.7152,.0722],_u=[.3127,.329],bu=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mu=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ue.define({[es]:{primaries:xu,whitePoint:_u,transfer:Eo,toXYZ:bu,fromXYZ:Mu,luminanceCoefficients:yu,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:xu,whitePoint:_u,transfer:be,toXYZ:bu,fromXYZ:Mu,luminanceCoefficients:yu,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}});var Ws,wl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ws===void 0&&(Ws=uo("canvas")),Ws.width=t.width,Ws.height=t.height;let n=Ws.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ws}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=uo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ki(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ki(e[n]/255)*255):e[n]=ki(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},nm=0,fo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=sa(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(pc(s[a].image)):r.push(pc(s[a]))}else r=pc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function pc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var im=0,Wn=class i extends ji{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ln,s=Ln,r=Ne,a=Mn,o=Se,c=Oe,l=i.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=sa(),this.name="",this.source=new fo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _i:t.x=t.x-Math.floor(t.x);break;case Ln:t.x=t.x<0?0:1;break;case $c:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _i:t.y=t.y-Math.floor(t.y);break;case Ln:t.y=t.y<0?0:1;break;case $c:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=hf;Wn.DEFAULT_ANISOTROPY=1;var ne=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],g=c[9],y=c[2],m=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,b=(p+1)/2,T=(f+1)/2,S=(h+u)/4,_=(d+y)/4,E=(g+m)/4;return v>b&&v>T?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=_/n):b>T?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=S/s,r=E/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=E/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-y)/M,this.z=(u-h)/M,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sl=class extends ji{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ne,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Wn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new fo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends Sl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ui=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var na=class extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],p=r[a+1],g=r[a+2],y=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=y;return}if(d!==y||c!==u||l!==p||h!==g){let m=1-o,f=c*u+l*p+h*g+d*y,M=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let T=Math.sqrt(v),S=Math.atan2(T,f*M);m=Math.sin(m*S)/T,o=Math.sin(o*S)/T}let b=o*M;if(c=c*m+u*b,l=l*m+p*b,h=h*m+g*b,d=d*m+y*b,m===1-o){let T=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=T,l*=T,h*=T,d*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*d+c*p-l*u,t[e+1]=c*g+h*u+l*d-o*p,t[e+2]=l*g+h*p+o*u-c*d,t[e+3]=h*g-o*d-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d+u*p*g;break;case"YZX":this._x=u*h*d+l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d-u*p*g;break;case"XZY":this._x=u*h*d-l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_n(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mc.copy(this).projectOnVector(t),this.sub(mc)}reflect(t){return this.sub(mc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_n(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mc=new G,wu=new fe,ws=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,oi):oi.fromBufferAttribute(r,a),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fa.copy(n.boundingBox)),Fa.applyMatrix4(t.matrixWorld),this.union(Fa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Yr),za.subVectors(this.max,Yr),qs.subVectors(t.a,Yr),Xs.subVectors(t.b,Yr),Ys.subVectors(t.c,Yr),Xi.subVectors(Xs,qs),Yi.subVectors(Ys,Xs),ds.subVectors(qs,Ys);let e=[0,-Xi.z,Xi.y,0,-Yi.z,Yi.y,0,-ds.z,ds.y,Xi.z,0,-Xi.x,Yi.z,0,-Yi.x,ds.z,0,-ds.x,-Xi.y,Xi.x,0,-Yi.y,Yi.x,0,-ds.y,ds.x,0];return!gc(e,qs,Xs,Ys,za)||(e=[1,0,0,0,1,0,0,0,1],!gc(e,qs,Xs,Ys,za))?!1:(Ba.crossVectors(Xi,Yi),e=[Ba.x,Ba.y,Ba.z],gc(e,qs,Xs,Ys,za))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ti=[new G,new G,new G,new G,new G,new G,new G,new G],oi=new G,Fa=new ws,qs=new G,Xs=new G,Ys=new G,Xi=new G,Yi=new G,ds=new G,Yr=new G,za=new G,Ba=new G,ps=new G;function gc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ps.fromArray(i,r);let o=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),c=t.dot(ps),l=e.dot(ps),h=n.dot(ps);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var sm=new ws,$r=new G,vc=new G,Fi=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):sm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$r.subVectors(t,this.center);let e=$r.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($r,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($r.copy(t.center).add(vc)),this.expandByPoint($r.copy(t.center).sub(vc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ai=new G,xc=new G,Oa=new G,$i=new G,yc=new G,Ha=new G,_c=new G,El=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xc.copy(t).add(e).multiplyScalar(.5),Oa.copy(e).sub(t).normalize(),$i.copy(this.origin).sub(xc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Oa),o=$i.dot(this.direction),c=-$i.dot(Oa),l=$i.lengthSq(),h=Math.abs(1-a*a),d,u,p,g;if(h>0)if(d=a*c-o,u=a*o-c,g=r*h,d>=0)if(u>=-g)if(u<=g){let y=1/h;d*=y,u*=y,p=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(xc).addScaledVector(Oa,u),p}intersectSphere(t,e){Ai.subVectors(t.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,n,s,r){yc.subVectors(e,t),Ha.subVectors(n,t),_c.crossVectors(yc,Ha);let a=this.direction.dot(_c),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;$i.subVectors(this.origin,t);let c=o*this.direction.dot(Ha.crossVectors($i,Ha));if(c<0)return null;let l=o*this.direction.dot(yc.cross($i));if(l<0||c+l>a)return null;let h=-o*$i.dot(_c);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class i{constructor(t,e,n,s,r,a,o,c,l,h,d,u,p,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,u,p,g,y,m)}set(t,e,n,s,r,a,o,c,l,h,d,u,p,g,y,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=y,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/$s.setFromMatrixColumn(t,0).length(),r=1/$s.setFromMatrixColumn(t,1).length(),a=1/$s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*d,g=o*h,y=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=p+g*l,e[5]=u-y*l,e[9]=-o*c,e[2]=y-u*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,p=c*d,g=l*h,y=l*d;e[0]=u+y*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=y+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,p=c*d,g=l*h,y=l*d;e[0]=u-y*o,e[4]=-a*d,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,p=a*d,g=o*h,y=o*d;e[0]=c*h,e[4]=g*l-p,e[8]=u*l+y,e[1]=c*d,e[5]=y*l+u,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,p=a*l,g=o*c,y=o*l;e[0]=c*h,e[4]=y-u*d,e[8]=g*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*d+g,e[10]=u-y*d}else if(t.order==="XZY"){let u=a*c,p=a*l,g=o*c,y=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+y,e[5]=a*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=o*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rm,t,am)}lookAt(t,e,n){let s=this.elements;return Vn.subVectors(t,e),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),Zi.crossVectors(n,Vn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),Zi.crossVectors(n,Vn)),Zi.normalize(),Va.crossVectors(Vn,Zi),s[0]=Zi.x,s[4]=Va.x,s[8]=Vn.x,s[1]=Zi.y,s[5]=Va.y,s[9]=Vn.y,s[2]=Zi.z,s[6]=Va.z,s[10]=Vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],y=n[6],m=n[10],f=n[14],M=n[3],v=n[7],b=n[11],T=n[15],S=s[0],_=s[4],E=s[8],w=s[12],x=s[1],A=s[5],R=s[9],N=s[13],I=s[2],k=s[6],U=s[10],V=s[14],F=s[3],X=s[7],j=s[11],et=s[15];return r[0]=a*S+o*x+c*I+l*F,r[4]=a*_+o*A+c*k+l*X,r[8]=a*E+o*R+c*U+l*j,r[12]=a*w+o*N+c*V+l*et,r[1]=h*S+d*x+u*I+p*F,r[5]=h*_+d*A+u*k+p*X,r[9]=h*E+d*R+u*U+p*j,r[13]=h*w+d*N+u*V+p*et,r[2]=g*S+y*x+m*I+f*F,r[6]=g*_+y*A+m*k+f*X,r[10]=g*E+y*R+m*U+f*j,r[14]=g*w+y*N+m*V+f*et,r[3]=M*S+v*x+b*I+T*F,r[7]=M*_+v*A+b*k+T*X,r[11]=M*E+v*R+b*U+T*j,r[15]=M*w+v*N+b*V+T*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],p=t[14],g=t[3],y=t[7],m=t[11],f=t[15];return g*(+r*c*d-s*l*d-r*o*u+n*l*u+s*o*p-n*c*p)+y*(+e*c*p-e*l*u+r*a*u-s*a*p+s*l*h-r*c*h)+m*(+e*l*d-e*o*p-r*a*d+n*a*p+r*o*h-n*l*h)+f*(-s*o*h-e*c*d+e*o*u+s*a*d-n*a*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],p=t[11],g=t[12],y=t[13],m=t[14],f=t[15],M=d*m*l-y*u*l+y*c*p-o*m*p-d*c*f+o*u*f,v=g*u*l-h*m*l-g*c*p+a*m*p+h*c*f-a*u*f,b=h*y*l-g*d*l+g*o*p-a*y*p-h*o*f+a*d*f,T=g*d*c-h*y*c-g*o*u+a*y*u+h*o*m-a*d*m,S=e*M+n*v+s*b+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/S;return t[0]=M*_,t[1]=(y*u*r-d*m*r-y*s*p+n*m*p+d*s*f-n*u*f)*_,t[2]=(o*m*r-y*c*r+y*s*l-n*m*l-o*s*f+n*c*f)*_,t[3]=(d*c*r-o*u*r-d*s*l+n*u*l+o*s*p-n*c*p)*_,t[4]=v*_,t[5]=(h*m*r-g*u*r+g*s*p-e*m*p-h*s*f+e*u*f)*_,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*f-e*c*f)*_,t[7]=(a*u*r-h*c*r+h*s*l-e*u*l-a*s*p+e*c*p)*_,t[8]=b*_,t[9]=(g*d*r-h*y*r-g*n*p+e*y*p+h*n*f-e*d*f)*_,t[10]=(a*y*r-g*o*r+g*n*l-e*y*l-a*n*f+e*o*f)*_,t[11]=(h*o*r-a*d*r-h*n*l+e*d*l+a*n*p-e*o*p)*_,t[12]=T*_,t[13]=(h*y*s-g*d*s+g*n*u-e*y*u-h*n*m+e*d*m)*_,t[14]=(g*o*s-a*y*s-g*n*c+e*y*c+a*n*m-e*o*m)*_,t[15]=(a*d*s-h*o*s+h*n*c-e*d*c-a*n*u+e*o*u)*_,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,u=r*l,p=r*h,g=r*d,y=a*h,m=a*d,f=o*d,M=c*l,v=c*h,b=c*d,T=n.x,S=n.y,_=n.z;return s[0]=(1-(y+f))*T,s[1]=(p+b)*T,s[2]=(g-v)*T,s[3]=0,s[4]=(p-b)*S,s[5]=(1-(u+f))*S,s[6]=(m+M)*S,s[7]=0,s[8]=(g+v)*_,s[9]=(m-M)*_,s[10]=(1-(u+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=$s.set(s[0],s[1],s[2]).length(),a=$s.set(s[4],s[5],s[6]).length(),o=$s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ci.copy(this);let l=1/r,h=1/a,d=1/o;return ci.elements[0]*=l,ci.elements[1]*=l,ci.elements[2]*=l,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=d,ci.elements[9]*=d,ci.elements[10]*=d,e.setFromRotationMatrix(ci),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ni){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),p,g;if(o===Ni)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ho)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ni){let c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(a-r),u=(e+t)*l,p=(n+s)*h,g,y;if(o===Ni)g=(a+r)*d,y=-2*d;else if(o===ho)g=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=y,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},$s=new G,ci=new Ot,rm=new G(0,0,0),am=new G(1,1,1),Zi=new G,Va=new G,Vn=new G,Su=new Ot,Eu=new fe,hn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(_n(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_n(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(_n(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-_n(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(_n(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-_n(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Su.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Su,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var po=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},om=0,Tu=new G,Zs=new fe,Ri=new Ot,Ga=new G,Zr=new G,cm=new G,lm=new fe,Au=new G(1,0,0),Ru=new G(0,1,0),Cu=new G(0,0,1),Pu={type:"added"},hm={type:"removed"},Ks={type:"childadded",child:null},bc={type:"childremoved",child:null},ui=class i extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=sa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new hn,n=new fe,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ot},normalMatrix:{value:new jt}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.premultiply(Zs),this}rotateX(t){return this.rotateOnAxis(Au,t)}rotateY(t){return this.rotateOnAxis(Ru,t)}rotateZ(t){return this.rotateOnAxis(Cu,t)}translateOnAxis(t,e){return Tu.copy(t).applyQuaternion(this.quaternion),this.position.add(Tu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Au,t)}translateY(t){return this.translateOnAxis(Ru,t)}translateZ(t){return this.translateOnAxis(Cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ga.copy(t):Ga.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Zr,Ga,this.up):Ri.lookAt(Ga,Zr,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(Ri),this.quaternion.premultiply(Zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pu),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hm),bc.child=t,this.dispatchEvent(bc),bc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pu),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,cm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,lm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ui.DEFAULT_UP=new G(0,1,0);ui.DEFAULT_MATRIX_AUTO_UPDATE=!0;ui.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=new G,Ci=new G,Mc=new G,Pi=new G,Js=new G,Qs=new G,Iu=new G,wc=new G,Sc=new G,Ec=new G,Tc=new ne,Ac=new ne,Rc=new ne,bs=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),li.subVectors(t,e),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){li.subVectors(s,e),Ci.subVectors(n,e),Mc.subVectors(t,e);let a=li.dot(li),o=li.dot(Ci),c=li.dot(Mc),l=Ci.dot(Ci),h=Ci.dot(Mc),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Pi.x),c.addScaledVector(a,Pi.y),c.addScaledVector(o,Pi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Tc.setScalar(0),Ac.setScalar(0),Rc.setScalar(0),Tc.fromBufferAttribute(t,e),Ac.fromBufferAttribute(t,n),Rc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Tc,r.x),a.addScaledVector(Ac,r.y),a.addScaledVector(Rc,r.z),a}static isFrontFacing(t,e,n,s){return li.subVectors(n,e),Ci.subVectors(t,e),li.cross(Ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),li.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Js.subVectors(s,n),Qs.subVectors(r,n),wc.subVectors(t,n);let c=Js.dot(wc),l=Qs.dot(wc);if(c<=0&&l<=0)return e.copy(n);Sc.subVectors(t,s);let h=Js.dot(Sc),d=Qs.dot(Sc);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Js,a);Ec.subVectors(t,r);let p=Js.dot(Ec),g=Qs.dot(Ec);if(g>=0&&p<=g)return e.copy(r);let y=p*l-c*g;if(y<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Qs,o);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Iu.subVectors(r,s),o=(d-h)/(d-h+(p-g)),e.copy(s).addScaledVector(Iu,o);let f=1/(m+y+u);return a=y*f,o=u*f,e.copy(n).addScaledVector(Js,a).addScaledVector(Qs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},Wa={h:0,s:0,l:0};function Cc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ae=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=Jp(t,1),e=_n(e,0,1),n=_n(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Cc(a,r,t+1/3),this.g=Cc(a,r,t),this.b=Cc(a,r,t-1/3)}return ue.toWorkingColorSpace(this,s),this}setStyle(t,e=yn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yn){let n=Mf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yn){return ue.fromWorkingColorSpace(cn.copy(this),t),Math.round(_n(cn.r*255,0,255))*65536+Math.round(_n(cn.g*255,0,255))*256+Math.round(_n(cn.b*255,0,255))}getHexString(t=yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(cn.copy(this),e);let n=cn.r,s=cn.g,r=cn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=yn){ue.fromWorkingColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,s=cn.b;return t!==yn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(Wa);let n=fc(Ki.h,Wa.h,e),s=fc(Ki.s,Wa.s,e),r=fc(Ki.l,Wa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new ae;ae.NAMES=Mf;var um=0,dr=class extends ji{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=sa(),this.name="",this.blending=sr,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ta,this.blendDst=Dn,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==sr&&(n.blending=this.blending),this.side!==Kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ta&&(n.blendSrc=this.blendSrc),this.blendDst!==Dn&&(n.blendDst=this.blendDst),this.blendEquation!==_s&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},mo=class extends dr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=lf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Di=fm();function fm(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function dm(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=_n(i,-65504,65504),Di.floatView[0]=i;let t=Di.uint32View[0],e=t>>23&511;return Di.baseTable[e]+((t&8388607)>>Di.shiftTable[e])}function pm(i){let t=i>>10;return Di.uint32View[0]=Di.mantissaTable[Di.offsetTable[t]+(i&1023)]+Di.exponentTable[t],Di.floatView[0]}var wf={toHalfFloat:dm,fromHalfFloat:pm},Be=new G,qa=new $t,Zt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mu,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qa.fromBufferAttribute(this,e),qa.applyMatrix3(t),this.setXY(e,qa.x,qa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=In(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xr(e,this.array)),e}setX(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xr(e,this.array)),e}setY(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xr(e,this.array)),e}setW(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=In(e,this.array),n=In(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=In(e,this.array),n=In(n,this.array),s=In(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=In(e,this.array),n=In(n,this.array),s=In(s,this.array),r=In(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mu&&(t.usage=this.usage),t}};var go=class extends Zt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var vo=class extends Zt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ke=class extends Zt{constructor(t,e,n){super(new Float32Array(t),e,n)}},mm=0,Zn=new Ot,Pc=new ui,js=new G,Gn=new ws,Kr=new ws,Ze=new G,He=class i extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=sa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bf(t)?vo:go)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,n){return Zn.makeTranslation(t,e,n),this.applyMatrix4(Zn),this}scale(t,e,n){return Zn.makeScale(t,e,n),this.applyMatrix4(Zn),this}lookAt(t){return Pc.lookAt(t),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ke(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ws);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Kr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ze.addVectors(Gn.min,Kr.min),Gn.expandByPoint(Ze),Ze.addVectors(Gn.max,Kr.max),Gn.expandByPoint(Ze)):(Gn.expandByPoint(Kr.min),Gn.expandByPoint(Kr.max))}Gn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ze));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ze.fromBufferAttribute(o,l),c&&(js.fromBufferAttribute(t,l),Ze.add(js)),s=Math.max(s,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let E=0;E<n.count;E++)o[E]=new G,c[E]=new G;let l=new G,h=new G,d=new G,u=new $t,p=new $t,g=new $t,y=new G,m=new G;function f(E,w,x){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,x),u.fromBufferAttribute(r,E),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,x),h.sub(l),d.sub(l),p.sub(u),g.sub(u);let A=1/(p.x*g.y-g.x*p.y);isFinite(A)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(A),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(A),o[E].add(y),o[w].add(y),o[x].add(y),c[E].add(m),c[w].add(m),c[x].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let E=0,w=M.length;E<w;++E){let x=M[E],A=x.start,R=x.count;for(let N=A,I=A+R;N<I;N+=3)f(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let v=new G,b=new G,T=new G,S=new G;function _(E){T.fromBufferAttribute(s,E),S.copy(T);let w=o[E];v.copy(w),v.sub(T.multiplyScalar(T.dot(w))).normalize(),b.crossVectors(S,w);let A=b.dot(c[E])<0?-1:1;a.setXYZW(E,v.x,v.y,v.z,A)}for(let E=0,w=M.length;E<w;++E){let x=M[E],A=x.start,R=x.count;for(let N=A,I=A+R;N<I;N+=3)_(t.getX(N+0)),_(t.getX(N+1)),_(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Zt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new G,r=new G,a=new G,o=new G,c=new G,l=new G,h=new G,d=new G;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),y=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),p=0,g=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?p=c[y]*o.data.stride+o.offset:p=c[y]*h;for(let f=0;f<h;f++)u[g++]=l[p++]}return new Zt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],p=t(u,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lu=new Ot,ms=new El,Xa=new Fi,Du=new G,Ya=new G,$a=new G,Za=new G,Ic=new G,Ka=new G,Nu=new G,Ja=new G,ie=class extends ui{constructor(t=new He,e=new mo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ka.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(Ic.fromBufferAttribute(d,t),a?Ka.addScaledVector(Ic,h):Ka.addScaledVector(Ic.sub(e),h))}e.add(Ka)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(r),ms.copy(t.ray).recast(t.near),!(Xa.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Xa,Du)===null||ms.origin.distanceToSquared(Du)>(t.far-t.near)**2))&&(Lu.copy(r).invert(),ms.copy(t.ray).applyMatrix4(Lu),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let m=u[g],f=a[m.materialIndex],M=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=M,T=v;b<T;b+=3){let S=o.getX(b),_=o.getX(b+1),E=o.getX(b+2);s=Qa(this,f,t,n,l,h,d,S,_,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){let M=o.getX(m),v=o.getX(m+1),b=o.getX(m+2);s=Qa(this,a,t,n,l,h,d,M,v,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let m=u[g],f=a[m.materialIndex],M=Math.max(m.start,p.start),v=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let b=M,T=v;b<T;b+=3){let S=b,_=b+1,E=b+2;s=Qa(this,f,t,n,l,h,d,S,_,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){let M=m,v=m+1,b=m+2;s=Qa(this,a,t,n,l,h,d,M,v,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function gm(i,t,e,n,s,r,a,o){let c;if(t.side===ln?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Kn,o),c===null)return null;Ja.copy(o),Ja.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ja);return l<e.near||l>e.far?null:{distance:l,point:Ja.clone(),object:i}}function Qa(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Ya),i.getVertexPosition(c,$a),i.getVertexPosition(l,Za);let h=gm(i,t,e,n,Ya,$a,Za,Nu);if(h){let d=new G;bs.getBarycoord(Nu,Ya,$a,Za,d),s&&(h.uv=bs.getInterpolatedAttribute(s,o,c,l,d,new $t)),r&&(h.uv1=bs.getInterpolatedAttribute(r,o,c,l,d,new $t)),a&&(h.normal=bs.getInterpolatedAttribute(a,o,c,l,d,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new G,materialIndex:0};bs.getNormal(Ya,$a,Za,u.normal),h.face=u,h.barycoord=d}return h}var ia=class i extends He{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(d,2));function g(y,m,f,M,v,b,T,S,_,E,w){let x=b/_,A=T/E,R=b/2,N=T/2,I=S/2,k=_+1,U=E+1,V=0,F=0,X=new G;for(let j=0;j<U;j++){let et=j*A-N;for(let ft=0;ft<k;ft++){let Tt=ft*x-R;X[y]=Tt*M,X[m]=et*v,X[f]=I,l.push(X.x,X.y,X.z),X[y]=0,X[m]=0,X[f]=S>0?1:-1,h.push(X.x,X.y,X.z),d.push(ft/_),d.push(1-j/E),V+=1}}for(let j=0;j<E;j++)for(let et=0;et<_;et++){let ft=u+et+k*j,Tt=u+et+k*(j+1),Y=u+(et+1)+k*(j+1),tt=u+(et+1)+k*j;c.push(ft,Tt,tt),c.push(Tt,Y,tt),F+=6}o.addGroup(p,F,w),p+=F,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function pr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function xn(i){let t={};for(let e=0;e<i.length;e++){let n=pr(i[e]);for(let s in n)t[s]=n[s]}return t}function vm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Sf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var xm={clone:pr,merge:xn},ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ue=class extends dr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ym,this.fragmentShader=_m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=pr(t.uniforms),this.uniformsGroups=vm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},mr=class extends ui{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=Ni}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ji=new G,ku=new $t,Uu=new $t,bn=class extends mr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ml*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(uc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ml*2*Math.atan(Math.tan(uc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,ku,Uu),e.subVectors(Uu,ku)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(uc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},tr=-90,er=1,Tl=class extends ui{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(tr,er,t,e);s.layers=this.layers,this.add(s);let r=new bn(tr,er,t,e);r.layers=this.layers,this.add(r);let a=new bn(tr,er,t,e);a.layers=this.layers,this.add(a);let o=new bn(tr,er,t,e);o.layers=this.layers,this.add(o);let c=new bn(tr,er,t,e);c.layers=this.layers,this.add(c);let l=new bn(tr,er,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},xo=class extends Wn{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:lr,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Al=class extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new xo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ne}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ia(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Qi});r.uniforms.tEquirect.value=e;let a=new ie(s,r),o=e.minFilter;return e.minFilter===Mn&&(e.minFilter=Ne),new Tl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Lc=new G,bm=new G,Mm=new jt,Li=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Lc.subVectors(n,e).cross(bm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Lc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mm.getNormalMatrix(t),s=this.coplanarPoint(Lc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},gs=new Fi,ja=new G,yo=class{constructor(t=new Li,e=new Li,n=new Li,s=new Li,r=new Li,a=new Li){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ni){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],p=s[8],g=s[9],y=s[10],m=s[11],f=s[12],M=s[13],v=s[14],b=s[15];if(n[0].setComponents(c-r,u-l,m-p,b-f).normalize(),n[1].setComponents(c+r,u+l,m+p,b+f).normalize(),n[2].setComponents(c+a,u+h,m+g,b+M).normalize(),n[3].setComponents(c-a,u-h,m-g,b-M).normalize(),n[4].setComponents(c-o,u-d,m-y,b-v).normalize(),e===Ni)n[5].setComponents(c+o,u+d,m+y,b+v).normalize();else if(e===ho)n[5].setComponents(o,d,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){return gs.center.set(0,0,0),gs.radius=.7071067811865476,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ja.x=s.normal.x>0?t.max.x:t.min.x,ja.y=s.normal.y>0?t.max.y:t.min.y,ja.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ja)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ef(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function wm(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],y=d[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,d[u]=y)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let y=d[p];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var gr=class i extends He{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,u=e/c,p=[],g=[],y=[],m=[];for(let f=0;f<h;f++){let M=f*u-a;for(let v=0;v<l;v++){let b=v*d-r;g.push(b,-M,0),y.push(0,0,1),m.push(v/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let M=0;M<o;M++){let v=M+l*f,b=M+l*(f+1),T=M+1+l*(f+1),S=M+1+l*f;p.push(v,b,S),p.push(b,T,S)}this.setIndex(p),this.setAttribute("position",new ke(g,3)),this.setAttribute("normal",new ke(y,3)),this.setAttribute("uv",new ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Em=`#ifdef USE_ALPHAHASH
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
#endif`,Tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pm=`#ifdef USE_AOMAP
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
#endif`,Im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lm=`#ifdef USE_BATCHING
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
#endif`,Dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fm=`#ifdef USE_IRIDESCENCE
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
#endif`,zm=`#ifdef USE_BUMPMAP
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ym=`#define PI 3.141592653589793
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
} // validated`,$m=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zm=`vec3 transformedNormal = objectNormal;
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
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t0="gl_FragColor = linearToOutputTexel( gl_FragColor );",e0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u0=`#ifdef USE_GRADIENTMAP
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
}`,f0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m0=`uniform bool receiveShadow;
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
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,v0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b0=`PhysicalMaterial material;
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
#endif`,M0=`struct PhysicalMaterial {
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
}`,w0=`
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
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
#endif`,E0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D0=`#if defined( USE_POINTS_UV )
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
#endif`,N0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`#ifdef USE_MORPHTARGETS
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
#endif`,O0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,X0=`#ifdef USE_NORMALMAP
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
#endif`,Y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,j0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ig=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cg=`float getShadowMask() {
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
}`,lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fg=`#ifdef USE_SKINNING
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
#endif`,dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sg=`uniform sampler2D t2D;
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`#include <common>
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
}`,Pg=`#if DEPTH_PACKING == 3200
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
}`,Ig=`#define DISTANCE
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
}`,Lg=`#define DISTANCE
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`uniform float scale;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,zg=`uniform vec3 diffuse;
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
}`,Bg=`#define LAMBERT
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
}`,Og=`#define LAMBERT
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
}`,Hg=`#define MATCAP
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
}`,Vg=`#define MATCAP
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
}`,Gg=`#define NORMAL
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
}`,Wg=`#define NORMAL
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
}`,qg=`#define PHONG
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
}`,Xg=`#define PHONG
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
}`,Yg=`#define STANDARD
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
}`,$g=`#define STANDARD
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
}`,Zg=`#define TOON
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
}`,Kg=`#define TOON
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
}`,Jg=`uniform float size;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,jg=`#include <common>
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
}`,tv=`uniform vec3 color;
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
}`,ev=`uniform float rotation;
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
}`,nv=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:Sm,alphahash_pars_fragment:Em,alphamap_fragment:Tm,alphamap_pars_fragment:Am,alphatest_fragment:Rm,alphatest_pars_fragment:Cm,aomap_fragment:Pm,aomap_pars_fragment:Im,batching_pars_vertex:Lm,batching_vertex:Dm,begin_vertex:Nm,beginnormal_vertex:km,bsdfs:Um,iridescence_fragment:Fm,bumpmap_pars_fragment:zm,clipping_planes_fragment:Bm,clipping_planes_pars_fragment:Om,clipping_planes_pars_vertex:Hm,clipping_planes_vertex:Vm,color_fragment:Gm,color_pars_fragment:Wm,color_pars_vertex:qm,color_vertex:Xm,common:Ym,cube_uv_reflection_fragment:$m,defaultnormal_vertex:Zm,displacementmap_pars_vertex:Km,displacementmap_vertex:Jm,emissivemap_fragment:Qm,emissivemap_pars_fragment:jm,colorspace_fragment:t0,colorspace_pars_fragment:e0,envmap_fragment:n0,envmap_common_pars_fragment:i0,envmap_pars_fragment:s0,envmap_pars_vertex:r0,envmap_physical_pars_fragment:g0,envmap_vertex:a0,fog_vertex:o0,fog_pars_vertex:c0,fog_fragment:l0,fog_pars_fragment:h0,gradientmap_pars_fragment:u0,lightmap_pars_fragment:f0,lights_lambert_fragment:d0,lights_lambert_pars_fragment:p0,lights_pars_begin:m0,lights_toon_fragment:v0,lights_toon_pars_fragment:x0,lights_phong_fragment:y0,lights_phong_pars_fragment:_0,lights_physical_fragment:b0,lights_physical_pars_fragment:M0,lights_fragment_begin:w0,lights_fragment_maps:S0,lights_fragment_end:E0,logdepthbuf_fragment:T0,logdepthbuf_pars_fragment:A0,logdepthbuf_pars_vertex:R0,logdepthbuf_vertex:C0,map_fragment:P0,map_pars_fragment:I0,map_particle_fragment:L0,map_particle_pars_fragment:D0,metalnessmap_fragment:N0,metalnessmap_pars_fragment:k0,morphinstance_vertex:U0,morphcolor_vertex:F0,morphnormal_vertex:z0,morphtarget_pars_vertex:B0,morphtarget_vertex:O0,normal_fragment_begin:H0,normal_fragment_maps:V0,normal_pars_fragment:G0,normal_pars_vertex:W0,normal_vertex:q0,normalmap_pars_fragment:X0,clearcoat_normal_fragment_begin:Y0,clearcoat_normal_fragment_maps:$0,clearcoat_pars_fragment:Z0,iridescence_pars_fragment:K0,opaque_fragment:J0,packing:Q0,premultiplied_alpha_fragment:j0,project_vertex:tg,dithering_fragment:eg,dithering_pars_fragment:ng,roughnessmap_fragment:ig,roughnessmap_pars_fragment:sg,shadowmap_pars_fragment:rg,shadowmap_pars_vertex:ag,shadowmap_vertex:og,shadowmask_pars_fragment:cg,skinbase_vertex:lg,skinning_pars_vertex:hg,skinning_vertex:ug,skinnormal_vertex:fg,specularmap_fragment:dg,specularmap_pars_fragment:pg,tonemapping_fragment:mg,tonemapping_pars_fragment:gg,transmission_fragment:vg,transmission_pars_fragment:xg,uv_pars_fragment:yg,uv_pars_vertex:_g,uv_vertex:bg,worldpos_vertex:Mg,background_vert:wg,background_frag:Sg,backgroundCube_vert:Eg,backgroundCube_frag:Tg,cube_vert:Ag,cube_frag:Rg,depth_vert:Cg,depth_frag:Pg,distanceRGBA_vert:Ig,distanceRGBA_frag:Lg,equirect_vert:Dg,equirect_frag:Ng,linedashed_vert:kg,linedashed_frag:Ug,meshbasic_vert:Fg,meshbasic_frag:zg,meshlambert_vert:Bg,meshlambert_frag:Og,meshmatcap_vert:Hg,meshmatcap_frag:Vg,meshnormal_vert:Gg,meshnormal_frag:Wg,meshphong_vert:qg,meshphong_frag:Xg,meshphysical_vert:Yg,meshphysical_frag:$g,meshtoon_vert:Zg,meshtoon_frag:Kg,points_vert:Jg,points_frag:Qg,shadow_vert:jg,shadow_frag:tv,sprite_vert:ev,sprite_frag:nv},mt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},xi={basic:{uniforms:xn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:xn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new ae(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:xn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:xn([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:xn([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new ae(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:xn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:xn([mt.points,mt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:xn([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:xn([mt.common,mt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:xn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:xn([mt.sprite,mt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:xn([mt.common,mt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:xn([mt.lights,mt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};xi.physical={uniforms:xn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var to={r:0,b:0,g:0},vs=new hn,iv=new Ot;function sv(i,t,e,n,s,r,a){let o=new ae(0),c=r===!0?0:1,l,h,d=null,u=0,p=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function y(M){let v=!1,b=g(M);b===null?f(o,c):b&&b.isColor&&(f(b,1),v=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,v){let b=g(v);b&&(b.isCubeTexture||b.mapping===So)?(h===void 0&&(h=new ie(new ia(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:pr(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,S,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),vs.copy(v.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(iv.makeRotationFromEuler(vs)),h.material.toneMapped=ue.getTransfer(b.colorSpace)!==be,(d!==b||u!==b.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=b,u=b.version,p=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ie(new gr(2,2),new Ue({name:"BackgroundMaterial",uniforms:pr(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ue.getTransfer(b.colorSpace)!==be,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||u!==b.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=b,u=b.version,p=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function f(M,v){M.getRGB(to,Sf(i)),n.buffers.color.setClear(to.r,to.g,to.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(M,v=1){o.set(M),c=v,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,f(o,c)},render:y,addToRenderList:m}}function rv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(x,A,R,N,I){let k=!1,U=d(N,R,A);r!==U&&(r=U,l(r.object)),k=p(x,N,R,I),k&&g(x,N,R,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,b(x,A,R,N),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function d(x,A,R){let N=R.wireframe===!0,I=n[x.id];I===void 0&&(I={},n[x.id]=I);let k=I[A.id];k===void 0&&(k={},I[A.id]=k);let U=k[N];return U===void 0&&(U=u(c()),k[N]=U),U}function u(x){let A=[],R=[],N=[];for(let I=0;I<e;I++)A[I]=0,R[I]=0,N[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:R,attributeDivisors:N,object:x,attributes:{},index:null}}function p(x,A,R,N){let I=r.attributes,k=A.attributes,U=0,V=R.getAttributes();for(let F in V)if(V[F].location>=0){let j=I[F],et=k[F];if(et===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(et=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(et=x.instanceColor)),j===void 0||j.attribute!==et||et&&j.data!==et.data)return!0;U++}return r.attributesNum!==U||r.index!==N}function g(x,A,R,N){let I={},k=A.attributes,U=0,V=R.getAttributes();for(let F in V)if(V[F].location>=0){let j=k[F];j===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(j=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(j=x.instanceColor));let et={};et.attribute=j,j&&j.data&&(et.data=j.data),I[F]=et,U++}r.attributes=I,r.attributesNum=U,r.index=N}function y(){let x=r.newAttributes;for(let A=0,R=x.length;A<R;A++)x[A]=0}function m(x){f(x,0)}function f(x,A){let R=r.newAttributes,N=r.enabledAttributes,I=r.attributeDivisors;R[x]=1,N[x]===0&&(i.enableVertexAttribArray(x),N[x]=1),I[x]!==A&&(i.vertexAttribDivisor(x,A),I[x]=A)}function M(){let x=r.newAttributes,A=r.enabledAttributes;for(let R=0,N=A.length;R<N;R++)A[R]!==x[R]&&(i.disableVertexAttribArray(R),A[R]=0)}function v(x,A,R,N,I,k,U){U===!0?i.vertexAttribIPointer(x,A,R,I,k):i.vertexAttribPointer(x,A,R,N,I,k)}function b(x,A,R,N){y();let I=N.attributes,k=R.getAttributes(),U=A.defaultAttributeValues;for(let V in k){let F=k[V];if(F.location>=0){let X=I[V];if(X===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(X=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(X=x.instanceColor)),X!==void 0){let j=X.normalized,et=X.itemSize,ft=t.get(X);if(ft===void 0)continue;let Tt=ft.buffer,Y=ft.type,tt=ft.bytesPerElement,ht=Y===i.INT||Y===i.UNSIGNED_INT||X.gpuType===Zl;if(X.isInterleavedBufferAttribute){let it=X.data,Et=it.stride,xt=X.offset;if(it.isInstancedInterleavedBuffer){for(let kt=0;kt<F.locationSize;kt++)f(F.location+kt,it.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let kt=0;kt<F.locationSize;kt++)m(F.location+kt);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let kt=0;kt<F.locationSize;kt++)v(F.location+kt,et/F.locationSize,Y,j,Et*tt,(xt+et/F.locationSize*kt)*tt,ht)}else{if(X.isInstancedBufferAttribute){for(let it=0;it<F.locationSize;it++)f(F.location+it,X.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let it=0;it<F.locationSize;it++)m(F.location+it);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let it=0;it<F.locationSize;it++)v(F.location+it,et/F.locationSize,Y,j,et*tt,et/F.locationSize*it*tt,ht)}}else if(U!==void 0){let j=U[V];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(F.location,j);break;case 3:i.vertexAttrib3fv(F.location,j);break;case 4:i.vertexAttrib4fv(F.location,j);break;default:i.vertexAttrib1fv(F.location,j)}}}}M()}function T(){E();for(let x in n){let A=n[x];for(let R in A){let N=A[R];for(let I in N)h(N[I].object),delete N[I];delete A[R]}delete n[x]}}function S(x){if(n[x.id]===void 0)return;let A=n[x.id];for(let R in A){let N=A[R];for(let I in N)h(N[I].object),delete N[I];delete A[R]}delete n[x.id]}function _(x){for(let A in n){let R=n[A];if(R[x.id]===void 0)continue;let N=R[x.id];for(let I in N)h(N[I].object),delete N[I];delete R[x.id]}}function E(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function av(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,n,1)}function c(l,h,d,u){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let g=0;for(let y=0;y<d;y++)g+=h[y]*u[y];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function ov(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Se&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let E=_===jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Oe&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&_!==wn&&!E)}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:T,maxSamples:S}}function cv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Li,o=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let M=r?0:n,v=M*4,b=f.clippingState||null;c.value=b,b=h(g,u,v,p);for(let T=0;T!==v;++T)b[T]=e[T];f.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let f=p+y*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,b=p;v!==y;++v,b+=4)a.copy(d[v]).applyMatrix4(M,o),a.normal.toArray(m,b),m[b+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function lv(i){let t=new WeakMap;function e(a,o){return o===Xc?a.mapping=lr:o===Yc&&(a.mapping=hr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Xc||o===Yc)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Al(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var vr=class extends mr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ir=4,Fu=[.125,.215,.35,.446,.526,.582],Ms=20,Dc=new vr,zu=new ae,Nc=null,kc=0,Uc=0,Fc=!1,ys=(1+Math.sqrt(5))/2,nr=1/ys,Bu=[new G(-ys,nr,0),new G(ys,nr,0),new G(-nr,0,ys),new G(nr,0,ys),new G(0,ys,-nr),new G(0,ys,nr),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],_o=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Nc=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),Fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nc,kc,Uc),this._renderer.xr.enabled=Fc,t.scissorTest=!1,eo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===lr||t.mapping===hr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nc=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),Fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ne,minFilter:Ne,generateMipmaps:!1,type:jn,format:Se,colorSpace:es,depthBuffer:!1},s=Ou(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ou(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hv(r)),this._blurMaterial=uv(r,t,e)}return s}_compileMaterial(t){let e=new ie(this._lodPlanes[0],t);this._renderer.compile(e,Dc)}_sceneToCubeUV(t,e,n,s){let o=new bn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(zu),h.toneMapping=yi,h.autoClear=!1;let p=new mo({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),g=new ie(new ia,p),y=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,y=!0):(p.color.copy(zu),y=!0);for(let f=0;f<6;f++){let M=f%3;M===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):M===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let v=this._cubeSize;eo(s,M*v,f>2?v:0,v,v),h.setRenderTarget(s),y&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===lr||t.mapping===hr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ie(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;eo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Dc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Bu[(s-r-1)%Bu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new ie(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ms-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):Ms;m>Ms&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ms}`);let f=[],M=0;for(let _=0;_<Ms;++_){let E=_/y,w=Math.exp(-E*E/2);f.push(w),_===0?M+=w:_<m&&(M+=2*w)}for(let _=0;_<f.length;_++)f[_]=f[_]/M;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-n;let b=this._sizeLods[s],T=3*b*(s>v-ir?s-v+ir:0),S=4*(this._cubeSize-b);eo(e,T,S,3*b,2*b),c.setRenderTarget(e),c.render(d,Dc)}};function hv(i){let t=[],e=[],n=[],s=i,r=i-ir+1+Fu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-ir?c=Fu[a-i+ir-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,y=3,m=2,f=1,M=new Float32Array(y*g*p),v=new Float32Array(m*g*p),b=new Float32Array(f*g*p);for(let S=0;S<p;S++){let _=S%3*2/3-1,E=S>2?0:-1,w=[_,E,0,_+2/3,E,0,_+2/3,E+1,0,_,E,0,_+2/3,E+1,0,_,E+1,0];M.set(w,y*g*S),v.set(u,m*g*S);let x=[S,S,S,S,S,S];b.set(x,f*g*S)}let T=new He;T.setAttribute("position",new Zt(M,y)),T.setAttribute("uv",new Zt(v,m)),T.setAttribute("faceIndex",new Zt(b,f)),t.push(T),s>ir&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ou(i,t,e){let n=new Nn(i,t,e);return n.texture.mapping=So,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function eo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function uv(i,t,e){let n=new Float32Array(Ms),s=new G(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:eh(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Hu(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:eh(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Vu(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function eh(){return`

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
	`}function fv(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Xc||c===Yc,h=c===lr||c===hr;if(l||h){let d=t.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new _o(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new _o(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function dv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Jr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function pv(i,t,e,n){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let y=u.morphAttributes[g];for(let m=0,f=y.length;m<f;m++)t.remove(y[m])}u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function c(d){let u=d.attributes;for(let g in u)t.update(u[g],i.ARRAY_BUFFER);let p=d.morphAttributes;for(let g in p){let y=p[g];for(let m=0,f=y.length;m<f;m++)t.update(y[m],i.ARRAY_BUFFER)}}function l(d){let u=[],p=d.index,g=d.attributes.position,y=0;if(p!==null){let M=p.array;y=p.version;for(let v=0,b=M.length;v<b;v+=3){let T=M[v+0],S=M[v+1],_=M[v+2];u.push(T,S,S,_,_,T)}}else if(g!==void 0){let M=g.array;y=g.version;for(let v=0,b=M.length/3-1;v<b;v+=3){let T=v+0,S=v+1,_=v+2;u.push(T,S,S,_,_,T)}}else return;let m=new(bf(u)?vo:go)(u,1);m.version=y;let f=r.get(d);f&&t.remove(f),r.set(d,m)}function h(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function mv(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,p){i.drawElements(n,p,r,u*a),e.update(p,n,1)}function l(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,u*a,g),e.update(p,n,g))}function h(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function d(u,p,g,y){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)l(u[f]/a,p[f],y[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,y,0,g);let f=0;for(let M=0;M<g;M++)f+=p[M]*y[M];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function gv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function vv(i,t,e){let n=new WeakMap,s=new ne;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let w=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),y===!0&&(v=3);let b=o.attributes.position.count*v,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*T*4*d),_=new Ui(S,b,T,d);_.type=wn,_.needsUpdate=!0;let E=v*4;for(let x=0;x<d;x++){let A=m[x],R=f[x],N=M[x],I=b*T*4*x;for(let k=0;k<A.count;k++){let U=k*E;p===!0&&(s.fromBufferAttribute(A,k),S[I+U+0]=s.x,S[I+U+1]=s.y,S[I+U+2]=s.z,S[I+U+3]=0),g===!0&&(s.fromBufferAttribute(R,k),S[I+U+4]=s.x,S[I+U+5]=s.y,S[I+U+6]=s.z,S[I+U+7]=0),y===!0&&(s.fromBufferAttribute(N,k),S[I+U+8]=s.x,S[I+U+9]=s.y,S[I+U+10]=s.z,S[I+U+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new $t(b,T)},n.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let y=0;y<l.length;y++)p+=l[y];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function xv(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var zi=class extends Wn{constructor(t,e,n,s,r,a,o,c,l,h=rr){if(h!==rr&&h!==fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===rr&&(n=Jn),n===void 0&&h===fr&&(n=ur),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ze,this.minFilter=c!==void 0?c:ze,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Tf=new Wn,Gu=new zi(1,1),Af=new Ui,Rf=new na,Cf=new xo,Wu=[],qu=[],Xu=new Float32Array(16),Yu=new Float32Array(9),$u=new Float32Array(4);function br(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Wu[s];if(r===void 0&&(r=new Float32Array(s),Wu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function To(i,t){let e=qu[t];e===void 0&&(e=new Int32Array(t),qu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function yv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function Mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function wv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(qe(e,n))return;$u.set(n),i.uniformMatrix2fv(this.addr,!1,$u),Xe(e,n)}}function Sv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(qe(e,n))return;Yu.set(n),i.uniformMatrix3fv(this.addr,!1,Yu),Xe(e,n)}}function Ev(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(qe(e,n))return;Xu.set(n),i.uniformMatrix4fv(this.addr,!1,Xu),Xe(e,n)}}function Tv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function Rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function Cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function Pv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function Lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function Dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function Nv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Gu.compareFunction=_f,r=Gu):r=Tf,e.setTexture2D(t||r,s)}function kv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Rf,s)}function Uv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Cf,s)}function Fv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Af,s)}function zv(i){switch(i){case 5126:return yv;case 35664:return _v;case 35665:return bv;case 35666:return Mv;case 35674:return wv;case 35675:return Sv;case 35676:return Ev;case 5124:case 35670:return Tv;case 35667:case 35671:return Av;case 35668:case 35672:return Rv;case 35669:case 35673:return Cv;case 5125:return Pv;case 36294:return Iv;case 36295:return Lv;case 36296:return Dv;case 35678:case 36198:case 36298:case 36306:case 35682:return Nv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Fv}}function Bv(i,t){i.uniform1fv(this.addr,t)}function Ov(i,t){let e=br(t,this.size,2);i.uniform2fv(this.addr,e)}function Hv(i,t){let e=br(t,this.size,3);i.uniform3fv(this.addr,e)}function Vv(i,t){let e=br(t,this.size,4);i.uniform4fv(this.addr,e)}function Gv(i,t){let e=br(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Wv(i,t){let e=br(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function qv(i,t){let e=br(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Xv(i,t){i.uniform1iv(this.addr,t)}function Yv(i,t){i.uniform2iv(this.addr,t)}function $v(i,t){i.uniform3iv(this.addr,t)}function Zv(i,t){i.uniform4iv(this.addr,t)}function Kv(i,t){i.uniform1uiv(this.addr,t)}function Jv(i,t){i.uniform2uiv(this.addr,t)}function Qv(i,t){i.uniform3uiv(this.addr,t)}function jv(i,t){i.uniform4uiv(this.addr,t)}function tx(i,t,e){let n=this.cache,s=t.length,r=To(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Tf,r[a])}function ex(i,t,e){let n=this.cache,s=t.length,r=To(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Rf,r[a])}function nx(i,t,e){let n=this.cache,s=t.length,r=To(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Cf,r[a])}function ix(i,t,e){let n=this.cache,s=t.length,r=To(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Af,r[a])}function sx(i){switch(i){case 5126:return Bv;case 35664:return Ov;case 35665:return Hv;case 35666:return Vv;case 35674:return Gv;case 35675:return Wv;case 35676:return qv;case 5124:case 35670:return Xv;case 35667:case 35671:return Yv;case 35668:case 35672:return $v;case 35669:case 35673:return Zv;case 5125:return Kv;case 36294:return Jv;case 36295:return Qv;case 36296:return jv;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}var Rl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zv(e.type)}},Cl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sx(e.type)}},Pl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},zc=/(\w+)(\])?(\[|\.)?/g;function Zu(i,t){i.seq.push(t),i.map[t.id]=t}function rx(i,t,e){let n=i.name,s=n.length;for(zc.lastIndex=0;;){let r=zc.exec(n),a=zc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Zu(e,l===void 0?new Rl(o,i,t):new Cl(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Pl(o),Zu(e,d)),e=d}}}var or=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);rx(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ku(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ax=37297,ox=0;function cx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ju=new jt;function lx(i){ue._getMatrix(Ju,ue.workingColorSpace,i);let t=`mat3( ${Ju.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case Eo:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Qu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+cx(i.getShaderSource(t),a)}else return s}function hx(i,t){let e=lx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ux(i,t){let e;switch(t){case Lp:e="Linear";break;case Dp:e="Reinhard";break;case Np:e="Cineon";break;case kp:e="ACESFilmic";break;case Fp:e="AgX";break;case zp:e="Neutral";break;case Up:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var no=new G;function fx(){ue.getLuminanceCoefficients(no);let i=no.x.toFixed(4),t=no.y.toFixed(4),e=no.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function px(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Qr(i){return i!==""}function ju(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Il(i){return i.replace(gx,xx)}var vx=new Map;function xx(i,t){let e=ee[t];if(e===void 0){let n=vx.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Il(e)}var yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ef(i){return i.replace(yx,_x)}function _x(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function bx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===cf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===pp?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ii&&(t="SHADOWMAP_TYPE_VSM"),t}function Mx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case lr:case hr:t="ENVMAP_TYPE_CUBE";break;case So:t="ENVMAP_TYPE_CUBE_UV";break}return t}function wx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===hr&&(t="ENVMAP_MODE_REFRACTION"),t}function Sx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case lf:t="ENVMAP_BLENDING_MULTIPLY";break;case Pp:t="ENVMAP_BLENDING_MIX";break;case Ip:t="ENVMAP_BLENDING_ADD";break}return t}function Ex(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Tx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=bx(e),l=Mx(e),h=wx(e),d=Sx(e),u=Ex(e),p=dx(e),g=px(r),y=s.createProgram(),m,f,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Qr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Qr).join(`
`),f.length>0&&(f+=`
`)):(m=[nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),f=[nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?ee.tonemapping_pars_fragment:"",e.toneMapping!==yi?ux("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,hx("linearToOutputTexel",e.outputColorSpace),fx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qr).join(`
`)),a=Il(a),a=ju(a,e),a=tf(a,e),o=Il(o),o=ju(o,e),o=tf(o,e),a=ef(a),o=ef(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=M+m+a,b=M+f+o,T=Ku(s,s.VERTEX_SHADER,v),S=Ku(s,s.FRAGMENT_SHADER,b);s.attachShader(y,T),s.attachShader(y,S),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function _(A){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(y).trim(),N=s.getShaderInfoLog(T).trim(),I=s.getShaderInfoLog(S).trim(),k=!0,U=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,T,S);else{let V=Qu(s,T,"vertex"),F=Qu(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+R+`
`+V+`
`+F)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(N===""||I==="")&&(U=!1);U&&(A.diagnostics={runnable:k,programLog:R,vertexShader:{log:N,prefix:m},fragmentShader:{log:I,prefix:f}})}s.deleteShader(T),s.deleteShader(S),E=new or(s,y),w=mx(s,y)}let E;this.getUniforms=function(){return E===void 0&&_(this),E};let w;this.getAttributes=function(){return w===void 0&&_(this),w};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(y,ax)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ox++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=T,this.fragmentShader=S,this}var Ax=0,Ll=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Dl(t),e.set(t,n)),n}},Dl=class{constructor(t){this.id=Ax++,this.code=t,this.usedTimes=0}};function Rx(i,t,e,n,s,r,a){let o=new po,c=new Ll,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,x,A,R,N){let I=R.fog,k=N.geometry,U=w.isMeshStandardMaterial?R.environment:null,V=(w.isMeshStandardMaterial?e:t).get(w.envMap||U),F=V&&V.mapping===So?V.image.height:null,X=g[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let j=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,et=j!==void 0?j.length:0,ft=0;k.morphAttributes.position!==void 0&&(ft=1),k.morphAttributes.normal!==void 0&&(ft=2),k.morphAttributes.color!==void 0&&(ft=3);let Tt,Y,tt,ht;if(X){let _e=xi[X];Tt=_e.vertexShader,Y=_e.fragmentShader}else Tt=w.vertexShader,Y=w.fragmentShader,c.update(w),tt=c.getVertexShaderID(w),ht=c.getFragmentShaderID(w);let it=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),xt=N.isInstancedMesh===!0,kt=N.isBatchedMesh===!0,me=!!w.map,oe=!!w.matcap,Le=!!V,O=!!w.aoMap,nn=!!w.lightMap,ce=!!w.bumpMap,re=!!w.normalMap,Bt=!!w.displacementMap,ge=!!w.emissiveMap,Dt=!!w.metalnessMap,L=!!w.roughnessMap,C=w.anisotropy>0,q=w.clearcoat>0,st=w.dispersion>0,at=w.iridescence>0,nt=w.sheen>0,Rt=w.transmission>0,gt=C&&!!w.anisotropyMap,At=q&&!!w.clearcoatMap,lt=q&&!!w.clearcoatNormalMap,Q=q&&!!w.clearcoatRoughnessMap,ct=at&&!!w.iridescenceMap,vt=at&&!!w.iridescenceThicknessMap,Ct=nt&&!!w.sheenColorMap,Mt=nt&&!!w.sheenRoughnessMap,Kt=!!w.specularMap,qt=!!w.specularColorMap,he=!!w.specularIntensityMap,z=Rt&&!!w.transmissionMap,pt=Rt&&!!w.thicknessMap,K=!!w.gradientMap,rt=!!w.alphaMap,wt=w.alphaTest>0,_t=!!w.alphaHash,Jt=!!w.extensions,Fe=yi;w.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Fe=i.toneMapping);let an={shaderID:X,shaderType:w.type,shaderName:w.name,vertexShader:Tt,fragmentShader:Y,defines:w.defines,customVertexShaderID:tt,customFragmentShaderID:ht,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:kt,batchingColor:kt&&N._colorsTexture!==null,instancing:xt,instancingColor:xt&&N.instanceColor!==null,instancingMorph:xt&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:es,alphaToCoverage:!!w.alphaToCoverage,map:me,matcap:oe,envMap:Le,envMapMode:Le&&V.mapping,envMapCubeUVHeight:F,aoMap:O,lightMap:nn,bumpMap:ce,normalMap:re,displacementMap:u&&Bt,emissiveMap:ge,normalMapObjectSpace:re&&w.normalMapType===Gp,normalMapTangentSpace:re&&w.normalMapType===Vp,metalnessMap:Dt,roughnessMap:L,anisotropy:C,anisotropyMap:gt,clearcoat:q,clearcoatMap:At,clearcoatNormalMap:lt,clearcoatRoughnessMap:Q,dispersion:st,iridescence:at,iridescenceMap:ct,iridescenceThicknessMap:vt,sheen:nt,sheenColorMap:Ct,sheenRoughnessMap:Mt,specularMap:Kt,specularColorMap:qt,specularIntensityMap:he,transmission:Rt,transmissionMap:z,thicknessMap:pt,gradientMap:K,opaque:w.transparent===!1&&w.blending===sr&&w.alphaToCoverage===!1,alphaMap:rt,alphaTest:wt,alphaHash:_t,combine:w.combine,mapUv:me&&y(w.map.channel),aoMapUv:O&&y(w.aoMap.channel),lightMapUv:nn&&y(w.lightMap.channel),bumpMapUv:ce&&y(w.bumpMap.channel),normalMapUv:re&&y(w.normalMap.channel),displacementMapUv:Bt&&y(w.displacementMap.channel),emissiveMapUv:ge&&y(w.emissiveMap.channel),metalnessMapUv:Dt&&y(w.metalnessMap.channel),roughnessMapUv:L&&y(w.roughnessMap.channel),anisotropyMapUv:gt&&y(w.anisotropyMap.channel),clearcoatMapUv:At&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:lt&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&y(w.sheenRoughnessMap.channel),specularMapUv:Kt&&y(w.specularMap.channel),specularColorMapUv:qt&&y(w.specularColorMap.channel),specularIntensityMapUv:he&&y(w.specularIntensityMap.channel),transmissionMapUv:z&&y(w.transmissionMap.channel),thicknessMapUv:pt&&y(w.thicknessMap.channel),alphaMapUv:rt&&y(w.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(re||C),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(me||rt),fog:!!I,useFog:w.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Et,skinning:N.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:ft,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Fe,decodeVideoTexture:me&&w.map.isVideoTexture===!0&&ue.getTransfer(w.map.colorSpace)===be,decodeVideoTextureEmissive:ge&&w.emissiveMap.isVideoTexture===!0&&ue.getTransfer(w.emissiveMap.colorSpace)===be,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===te,flipSided:w.side===ln,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Jt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&w.extensions.multiDraw===!0||kt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return an.vertexUv1s=l.has(1),an.vertexUv2s=l.has(2),an.vertexUv3s=l.has(3),l.clear(),an}function f(w){let x=[];if(w.shaderID?x.push(w.shaderID):(x.push(w.customVertexShaderID),x.push(w.customFragmentShaderID)),w.defines!==void 0)for(let A in w.defines)x.push(A),x.push(w.defines[A]);return w.isRawShaderMaterial===!1&&(M(x,w),v(x,w),x.push(i.outputColorSpace)),x.push(w.customProgramCacheKey),x.join()}function M(w,x){w.push(x.precision),w.push(x.outputColorSpace),w.push(x.envMapMode),w.push(x.envMapCubeUVHeight),w.push(x.mapUv),w.push(x.alphaMapUv),w.push(x.lightMapUv),w.push(x.aoMapUv),w.push(x.bumpMapUv),w.push(x.normalMapUv),w.push(x.displacementMapUv),w.push(x.emissiveMapUv),w.push(x.metalnessMapUv),w.push(x.roughnessMapUv),w.push(x.anisotropyMapUv),w.push(x.clearcoatMapUv),w.push(x.clearcoatNormalMapUv),w.push(x.clearcoatRoughnessMapUv),w.push(x.iridescenceMapUv),w.push(x.iridescenceThicknessMapUv),w.push(x.sheenColorMapUv),w.push(x.sheenRoughnessMapUv),w.push(x.specularMapUv),w.push(x.specularColorMapUv),w.push(x.specularIntensityMapUv),w.push(x.transmissionMapUv),w.push(x.thicknessMapUv),w.push(x.combine),w.push(x.fogExp2),w.push(x.sizeAttenuation),w.push(x.morphTargetsCount),w.push(x.morphAttributeCount),w.push(x.numDirLights),w.push(x.numPointLights),w.push(x.numSpotLights),w.push(x.numSpotLightMaps),w.push(x.numHemiLights),w.push(x.numRectAreaLights),w.push(x.numDirLightShadows),w.push(x.numPointLightShadows),w.push(x.numSpotLightShadows),w.push(x.numSpotLightShadowsWithMaps),w.push(x.numLightProbes),w.push(x.shadowMapType),w.push(x.toneMapping),w.push(x.numClippingPlanes),w.push(x.numClipIntersection),w.push(x.depthPacking)}function v(w,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),w.push(o.mask)}function b(w){let x=g[w.type],A;if(x){let R=xi[x];A=xm.clone(R.uniforms)}else A=w.uniforms;return A}function T(w,x){let A;for(let R=0,N=h.length;R<N;R++){let I=h[R];if(I.cacheKey===x){A=I,++A.usedTimes;break}}return A===void 0&&(A=new Tx(i,x,w,r),h.push(A)),A}function S(w){if(--w.usedTimes===0){let x=h.indexOf(w);h[x]=h[h.length-1],h.pop(),w.destroy()}}function _(w){c.remove(w)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:b,acquireProgram:T,releaseProgram:S,releaseShaderCache:_,programs:h,dispose:E}}function Cx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Px(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function sf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,u,p,g,y,m){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:y,group:m},i[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=y,f.group=m),t++,f}function o(d,u,p,g,y,m){let f=a(d,u,p,g,y,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(d,u,p,g,y,m){let f=a(d,u,p,g,y,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(d,u){e.length>1&&e.sort(d||Px),n.length>1&&n.sort(u||sf),s.length>1&&s.sort(u||sf)}function h(){for(let d=t,u=i.length;d<u;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Ix(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new rf,i.set(n,[a])):s>=r.length?(a=new rf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Lx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new ae};break;case"SpotLight":e={position:new G,direction:new G,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function Dx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Nx=0;function kx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ux(i){let t=new Lx,e=Dx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);let s=new G,r=new Ot,a=new Ot;function o(l){let h=0,d=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,y=0,m=0,f=0,M=0,v=0,b=0,T=0,S=0,_=0;l.sort(kx);for(let w=0,x=l.length;w<x;w++){let A=l[w],R=A.color,N=A.intensity,I=A.distance,k=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=R.r*N,d+=R.g*N,u+=R.b*N;else if(A.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(A.sh.coefficients[U],N);_++}else if(A.isDirectionalLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let V=A.shadow,F=e.get(A);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,n.directionalShadow[p]=F,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=A.shadow.matrix,M++}n.directional[p]=U,p++}else if(A.isSpotLight){let U=t.get(A);U.position.setFromMatrixPosition(A.matrixWorld),U.color.copy(R).multiplyScalar(N),U.distance=I,U.coneCos=Math.cos(A.angle),U.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),U.decay=A.decay,n.spot[y]=U;let V=A.shadow;if(A.map&&(n.spotLightMap[T]=A.map,T++,V.updateMatrices(A),A.castShadow&&S++),n.spotLightMatrix[y]=V.matrix,A.castShadow){let F=e.get(A);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,n.spotShadow[y]=F,n.spotShadowMap[y]=k,b++}y++}else if(A.isRectAreaLight){let U=t.get(A);U.color.copy(R).multiplyScalar(N),U.halfWidth.set(A.width*.5,0,0),U.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=U,m++}else if(A.isPointLight){let U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),U.distance=A.distance,U.decay=A.decay,A.castShadow){let V=A.shadow,F=e.get(A);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,F.shadowCameraNear=V.camera.near,F.shadowCameraFar=V.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=A.shadow.matrix,v++}n.point[g]=U,g++}else if(A.isHemisphereLight){let U=t.get(A);U.skyColor.copy(A.color).multiplyScalar(N),U.groundColor.copy(A.groundColor).multiplyScalar(N),n.hemi[f]=U,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let E=n.hash;(E.directionalLength!==p||E.pointLength!==g||E.spotLength!==y||E.rectAreaLength!==m||E.hemiLength!==f||E.numDirectionalShadows!==M||E.numPointShadows!==v||E.numSpotShadows!==b||E.numSpotMaps!==T||E.numLightProbes!==_)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=b+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=_,E.directionalLength=p,E.pointLength=g,E.spotLength=y,E.rectAreaLength=m,E.hemiLength=f,E.numDirectionalShadows=M,E.numPointShadows=v,E.numSpotShadows=b,E.numSpotMaps=T,E.numLightProbes=_,n.version=Nx++)}function c(l,h){let d=0,u=0,p=0,g=0,y=0,m=h.matrixWorldInverse;for(let f=0,M=l.length;f<M;f++){let v=l[f];if(v.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(v.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let b=n.point[u];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let b=n.hemi[y];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),y++}}}return{setup:o,setupView:c,state:n}}function af(i){let t=new Ux(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Fx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new af(i),t.set(s,[o])):r>=a.length?(o=new af(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Nl=class extends dr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},kl=class extends dr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bx=`uniform sampler2D shadow_pass;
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
}`;function Ox(i,t,e){let n=new yo,s=new $t,r=new $t,a=new ne,o=new Nl({depthPacking:Hp}),c=new kl,l={},h=e.maxTextureSize,d={[Kn]:ln,[ln]:Kn,[te]:te},u=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:zx,fragmentShader:Bx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new He;g.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ie(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cf;let f=this.type;this.render=function(S,_,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let w=i.getRenderTarget(),x=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Qi),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let N=f!==Ii&&this.type===Ii,I=f===Ii&&this.type!==Ii;for(let k=0,U=S.length;k<U;k++){let V=S[k],F=V.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let X=F.getFrameExtents();if(s.multiply(X),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,F.mapSize.y=r.y)),F.map===null||N===!0||I===!0){let et=this.type!==Ii?{minFilter:ze,magFilter:ze}:{};F.map!==null&&F.map.dispose(),F.map=new Nn(s.x,s.y,et),F.map.texture.name=V.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let j=F.getViewportCount();for(let et=0;et<j;et++){let ft=F.getViewport(et);a.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),R.viewport(a),F.updateMatrices(V,et),n=F.getFrustum(),b(_,E,F.camera,V,this.type)}F.isPointLightShadow!==!0&&this.type===Ii&&M(F,E),F.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(w,x,A)};function M(S,_){let E=t.update(y);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Nn(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(_,null,E,u,y,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(_,null,E,p,y,null)}function v(S,_,E,w){let x=null,A=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)x=A;else if(x=E.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0){let R=x.uuid,N=_.uuid,I=l[R];I===void 0&&(I={},l[R]=I);let k=I[N];k===void 0&&(k=x.clone(),I[N]=k,_.addEventListener("dispose",T)),x=k}if(x.visible=_.visible,x.wireframe=_.wireframe,w===Ii?x.side=_.shadowSide!==null?_.shadowSide:_.side:x.side=_.shadowSide!==null?_.shadowSide:d[_.side],x.alphaMap=_.alphaMap,x.alphaTest=_.alphaTest,x.map=_.map,x.clipShadows=_.clipShadows,x.clippingPlanes=_.clippingPlanes,x.clipIntersection=_.clipIntersection,x.displacementMap=_.displacementMap,x.displacementScale=_.displacementScale,x.displacementBias=_.displacementBias,x.wireframeLinewidth=_.wireframeLinewidth,x.linewidth=_.linewidth,E.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let R=i.properties.get(x);R.light=E}return x}function b(S,_,E,w,x){if(S.visible===!1)return;if(S.layers.test(_.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&x===Ii)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let N=t.update(S),I=S.material;if(Array.isArray(I)){let k=N.groups;for(let U=0,V=k.length;U<V;U++){let F=k[U],X=I[F.materialIndex];if(X&&X.visible){let j=v(S,X,w,x);S.onBeforeShadow(i,S,_,E,N,j,F),i.renderBufferDirect(E,null,N,j,S,F),S.onAfterShadow(i,S,_,E,N,j,F)}}}else if(I.visible){let k=v(S,I,w,x);S.onBeforeShadow(i,S,_,E,N,k,null),i.renderBufferDirect(E,null,N,k,S,null),S.onAfterShadow(i,S,_,E,N,k,null)}}let R=S.children;for(let N=0,I=R.length;N<I;N++)b(R[N],_,E,w,x)}function T(S){S.target.removeEventListener("dispose",T);for(let E in l){let w=l[E],x=S.target.uuid;x in w&&(w[x].dispose(),delete w[x])}}}var Hx={[Bc]:Oc,[Hc]:Wc,[Vc]:qc,[cr]:Gc,[Oc]:Bc,[Wc]:Hc,[qc]:Vc,[Gc]:cr};function Vx(i,t){function e(){let z=!1,pt=new ne,K=null,rt=new ne(0,0,0,0);return{setMask:function(wt){K!==wt&&!z&&(i.colorMask(wt,wt,wt,wt),K=wt)},setLocked:function(wt){z=wt},setClear:function(wt,_t,Jt,Fe,an){an===!0&&(wt*=Fe,_t*=Fe,Jt*=Fe),pt.set(wt,_t,Jt,Fe),rt.equals(pt)===!1&&(i.clearColor(wt,_t,Jt,Fe),rt.copy(pt))},reset:function(){z=!1,K=null,rt.set(-1,0,0,0)}}}function n(){let z=!1,pt=!1,K=null,rt=null,wt=null;return{setReversed:function(_t){if(pt!==_t){let Jt=t.get("EXT_clip_control");pt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT);let Fe=wt;wt=null,this.setClear(Fe)}pt=_t},getReversed:function(){return pt},setTest:function(_t){_t?it(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(_t){K!==_t&&!z&&(i.depthMask(_t),K=_t)},setFunc:function(_t){if(pt&&(_t=Hx[_t]),rt!==_t){switch(_t){case Bc:i.depthFunc(i.NEVER);break;case Oc:i.depthFunc(i.ALWAYS);break;case Hc:i.depthFunc(i.LESS);break;case cr:i.depthFunc(i.LEQUAL);break;case Vc:i.depthFunc(i.EQUAL);break;case Gc:i.depthFunc(i.GEQUAL);break;case Wc:i.depthFunc(i.GREATER);break;case qc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=_t}},setLocked:function(_t){z=_t},setClear:function(_t){wt!==_t&&(pt&&(_t=1-_t),i.clearDepth(_t),wt=_t)},reset:function(){z=!1,K=null,rt=null,wt=null,pt=!1}}}function s(){let z=!1,pt=null,K=null,rt=null,wt=null,_t=null,Jt=null,Fe=null,an=null;return{setTest:function(_e){z||(_e?it(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(_e){pt!==_e&&!z&&(i.stencilMask(_e),pt=_e)},setFunc:function(_e,ri,Si){(K!==_e||rt!==ri||wt!==Si)&&(i.stencilFunc(_e,ri,Si),K=_e,rt=ri,wt=Si)},setOp:function(_e,ri,Si){(_t!==_e||Jt!==ri||Fe!==Si)&&(i.stencilOp(_e,ri,Si),_t=_e,Jt=ri,Fe=Si)},setLocked:function(_e){z=_e},setClear:function(_e){an!==_e&&(i.clearStencil(_e),an=_e)},reset:function(){z=!1,pt=null,K=null,rt=null,wt=null,_t=null,Jt=null,Fe=null,an=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},d={},u=new WeakMap,p=[],g=null,y=!1,m=null,f=null,M=null,v=null,b=null,T=null,S=null,_=new ae(0,0,0),E=0,w=!1,x=null,A=null,R=null,N=null,I=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,V=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(F)[1]),U=V>=1):F.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),U=V>=2);let X=null,j={},et=i.getParameter(i.SCISSOR_BOX),ft=i.getParameter(i.VIEWPORT),Tt=new ne().fromArray(et),Y=new ne().fromArray(ft);function tt(z,pt,K,rt){let wt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(z,_t),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<K;Jt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(pt+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return _t}let ht={};ht[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(i.DEPTH_TEST),a.setFunc(cr),ce(!1),re(ou),it(i.CULL_FACE),O(Qi);function it(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Et(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function xt(z,pt){return d[z]!==pt?(i.bindFramebuffer(z,pt),d[z]=pt,z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=pt),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function kt(z,pt){let K=p,rt=!1;if(z){K=u.get(pt),K===void 0&&(K=[],u.set(pt,K));let wt=z.textures;if(K.length!==wt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Jt=wt.length;_t<Jt;_t++)K[_t]=i.COLOR_ATTACHMENT0+_t;K.length=wt.length,rt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,rt=!0);rt&&i.drawBuffers(K)}function me(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let oe={[_s]:i.FUNC_ADD,[mp]:i.FUNC_SUBTRACT,[gp]:i.FUNC_REVERSE_SUBTRACT};oe[vp]=i.MIN,oe[xp]=i.MAX;let Le={[yr]:i.ZERO,[En]:i.ONE,[yp]:i.SRC_COLOR,[ta]:i.SRC_ALPHA,[Ep]:i.SRC_ALPHA_SATURATE,[wp]:i.DST_COLOR,[bp]:i.DST_ALPHA,[_p]:i.ONE_MINUS_SRC_COLOR,[Dn]:i.ONE_MINUS_SRC_ALPHA,[Sp]:i.ONE_MINUS_DST_COLOR,[Mp]:i.ONE_MINUS_DST_ALPHA,[Tp]:i.CONSTANT_COLOR,[Ap]:i.ONE_MINUS_CONSTANT_COLOR,[Rp]:i.CONSTANT_ALPHA,[Cp]:i.ONE_MINUS_CONSTANT_ALPHA};function O(z,pt,K,rt,wt,_t,Jt,Fe,an,_e){if(z===Qi){y===!0&&(Et(i.BLEND),y=!1);return}if(y===!1&&(it(i.BLEND),y=!0),z!==Qn){if(z!==m||_e!==w){if((f!==_s||b!==_s)&&(i.blendEquation(i.FUNC_ADD),f=_s,b=_s),_e)switch(z){case sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cu:i.blendFunc(i.ONE,i.ONE);break;case lu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cu:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case lu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}M=null,v=null,T=null,S=null,_.set(0,0,0),E=0,m=z,w=_e}return}wt=wt||pt,_t=_t||K,Jt=Jt||rt,(pt!==f||wt!==b)&&(i.blendEquationSeparate(oe[pt],oe[wt]),f=pt,b=wt),(K!==M||rt!==v||_t!==T||Jt!==S)&&(i.blendFuncSeparate(Le[K],Le[rt],Le[_t],Le[Jt]),M=K,v=rt,T=_t,S=Jt),(Fe.equals(_)===!1||an!==E)&&(i.blendColor(Fe.r,Fe.g,Fe.b,an),_.copy(Fe),E=an),m=z,w=!1}function nn(z,pt){z.side===te?Et(i.CULL_FACE):it(i.CULL_FACE);let K=z.side===ln;pt&&(K=!K),ce(K),z.blending===sr&&z.transparent===!1?O(Qi):O(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let rt=z.stencilWrite;o.setTest(rt),rt&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ge(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(z){x!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),x=z)}function re(z){z!==fp?(it(i.CULL_FACE),z!==A&&(z===ou?i.cullFace(i.BACK):z===dp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),A=z}function Bt(z){z!==R&&(U&&i.lineWidth(z),R=z)}function ge(z,pt,K){z?(it(i.POLYGON_OFFSET_FILL),(N!==pt||I!==K)&&(i.polygonOffset(pt,K),N=pt,I=K)):Et(i.POLYGON_OFFSET_FILL)}function Dt(z){z?it(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function L(z){z===void 0&&(z=i.TEXTURE0+k-1),X!==z&&(i.activeTexture(z),X=z)}function C(z,pt,K){K===void 0&&(X===null?K=i.TEXTURE0+k-1:K=X);let rt=j[K];rt===void 0&&(rt={type:void 0,texture:void 0},j[K]=rt),(rt.type!==z||rt.texture!==pt)&&(X!==K&&(i.activeTexture(K),X=K),i.bindTexture(z,pt||ht[z]),rt.type=z,rt.texture=pt)}function q(){let z=j[X];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function st(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function at(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function nt(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Rt(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function gt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function At(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function lt(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ct(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function vt(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ct(z){Tt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Tt.copy(z))}function Mt(z){Y.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Y.copy(z))}function Kt(z,pt){let K=l.get(pt);K===void 0&&(K=new WeakMap,l.set(pt,K));let rt=K.get(z);rt===void 0&&(rt=i.getUniformBlockIndex(pt,z.name),K.set(z,rt))}function qt(z,pt){let rt=l.get(pt).get(z);c.get(pt)!==rt&&(i.uniformBlockBinding(pt,rt,z.__bindingPointIndex),c.set(pt,rt))}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},X=null,j={},d={},u=new WeakMap,p=[],g=null,y=!1,m=null,f=null,M=null,v=null,b=null,T=null,S=null,_=new ae(0,0,0),E=0,w=!1,x=null,A=null,R=null,N=null,I=null,Tt.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:Et,bindFramebuffer:xt,drawBuffers:kt,useProgram:me,setBlending:O,setMaterial:nn,setFlipSided:ce,setCullFace:re,setLineWidth:Bt,setPolygonOffset:ge,setScissorTest:Dt,activeTexture:L,bindTexture:C,unbindTexture:q,compressedTexImage2D:st,compressedTexImage3D:at,texImage2D:ct,texImage3D:vt,updateUBOMapping:Kt,uniformBlockBinding:qt,texStorage2D:lt,texStorage3D:Q,texSubImage2D:nt,texSubImage3D:Rt,compressedTexSubImage2D:gt,compressedTexSubImage3D:At,scissor:Ct,viewport:Mt,reset:he}}function of(i,t,e,n){let s=Gx(n);switch(e){case pf:return i*t;case gf:return i*t;case vf:return i*t*2;case _r:return i*t/s.components*s.byteLength;case Ql:return i*t/s.components*s.byteLength;case xf:return i*t*2/s.components*s.byteLength;case jl:return i*t*2/s.components*s.byteLength;case mf:return i*t*3/s.components*s.byteLength;case Se:return i*t*4/s.components*s.byteLength;case th:return i*t*4/s.components*s.byteLength;case so:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ao:case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kc:case Qc:return Math.max(i,16)*Math.max(t,8)/4;case Zc:case Jc:return Math.max(i,8)*Math.max(t,8)/2;case jc:case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case co:case gl:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case yf:case xl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case yl:case _l:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gx(i){switch(i){case Oe:case uf:return{byteLength:1,components:1};case ea:case ff:case jn:return{byteLength:2,components:1};case Kl:case Jl:return{byteLength:2,components:4};case Jn:case Zl:case wn:return{byteLength:4,components:1};case df:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Wx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new $t,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,C){return p?new OffscreenCanvas(L,C):uo("canvas")}function y(L,C,q){let st=1,at=Dt(L);if((at.width>q||at.height>q)&&(st=q/Math.max(at.width,at.height)),st<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let nt=Math.floor(st*at.width),Rt=Math.floor(st*at.height);d===void 0&&(d=g(nt,Rt));let gt=C?g(nt,Rt):d;return gt.width=nt,gt.height=Rt,gt.getContext("2d").drawImage(L,0,0,nt,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+nt+"x"+Rt+")."),gt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),L;return L}function m(L){return L.generateMipmaps}function f(L){i.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(L,C,q,st,at=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let nt=C;if(C===i.RED&&(q===i.FLOAT&&(nt=i.R32F),q===i.HALF_FLOAT&&(nt=i.R16F),q===i.UNSIGNED_BYTE&&(nt=i.R8)),C===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.R8UI),q===i.UNSIGNED_SHORT&&(nt=i.R16UI),q===i.UNSIGNED_INT&&(nt=i.R32UI),q===i.BYTE&&(nt=i.R8I),q===i.SHORT&&(nt=i.R16I),q===i.INT&&(nt=i.R32I)),C===i.RG&&(q===i.FLOAT&&(nt=i.RG32F),q===i.HALF_FLOAT&&(nt=i.RG16F),q===i.UNSIGNED_BYTE&&(nt=i.RG8)),C===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RG8UI),q===i.UNSIGNED_SHORT&&(nt=i.RG16UI),q===i.UNSIGNED_INT&&(nt=i.RG32UI),q===i.BYTE&&(nt=i.RG8I),q===i.SHORT&&(nt=i.RG16I),q===i.INT&&(nt=i.RG32I)),C===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),q===i.UNSIGNED_INT&&(nt=i.RGB32UI),q===i.BYTE&&(nt=i.RGB8I),q===i.SHORT&&(nt=i.RGB16I),q===i.INT&&(nt=i.RGB32I)),C===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),q===i.UNSIGNED_INT&&(nt=i.RGBA32UI),q===i.BYTE&&(nt=i.RGBA8I),q===i.SHORT&&(nt=i.RGBA16I),q===i.INT&&(nt=i.RGBA32I)),C===i.RGB&&q===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),C===i.RGBA){let Rt=at?Eo:ue.getTransfer(st);q===i.FLOAT&&(nt=i.RGBA32F),q===i.HALF_FLOAT&&(nt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(nt=Rt===be?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function b(L,C){let q;return L?C===null||C===Jn||C===ur?q=i.DEPTH24_STENCIL8:C===wn?q=i.DEPTH32F_STENCIL8:C===ea&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Jn||C===ur?q=i.DEPTH_COMPONENT24:C===wn?q=i.DEPTH_COMPONENT32F:C===ea&&(q=i.DEPTH_COMPONENT16),q}function T(L,C){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==ze&&L.minFilter!==Ne?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function S(L){let C=L.target;C.removeEventListener("dispose",S),E(C),C.isVideoTexture&&h.delete(C)}function _(L){let C=L.target;C.removeEventListener("dispose",_),x(C)}function E(L){let C=n.get(L);if(C.__webglInit===void 0)return;let q=L.source,st=u.get(q);if(st){let at=st[C.__cacheKey];at.usedTimes--,at.usedTimes===0&&w(L),Object.keys(st).length===0&&u.delete(q)}n.remove(L)}function w(L){let C=n.get(L);i.deleteTexture(C.__webglTexture);let q=L.source,st=u.get(q);delete st[C.__cacheKey],a.memory.textures--}function x(L){let C=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(C.__webglFramebuffer[st]))for(let at=0;at<C.__webglFramebuffer[st].length;at++)i.deleteFramebuffer(C.__webglFramebuffer[st][at]);else i.deleteFramebuffer(C.__webglFramebuffer[st]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[st])}else{if(Array.isArray(C.__webglFramebuffer))for(let st=0;st<C.__webglFramebuffer.length;st++)i.deleteFramebuffer(C.__webglFramebuffer[st]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let st=0;st<C.__webglColorRenderbuffer.length;st++)C.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[st]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let q=L.textures;for(let st=0,at=q.length;st<at;st++){let nt=n.get(q[st]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),a.memory.textures--),n.remove(q[st])}n.remove(L)}let A=0;function R(){A=0}function N(){let L=A;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),A+=1,L}function I(L){let C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function k(L,C){let q=n.get(L);if(L.isVideoTexture&&Bt(L),L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){let st=L.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(q,L,C);return}}e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+C)}function U(L,C){let q=n.get(L);if(L.version>0&&q.__version!==L.version){Y(q,L,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+C)}function V(L,C){let q=n.get(L);if(L.version>0&&q.__version!==L.version){Y(q,L,C);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+C)}function F(L,C){let q=n.get(L);if(L.version>0&&q.__version!==L.version){tt(q,L,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+C)}let X={[_i]:i.REPEAT,[Ln]:i.CLAMP_TO_EDGE,[$c]:i.MIRRORED_REPEAT},j={[ze]:i.NEAREST,[Bp]:i.NEAREST_MIPMAP_NEAREST,[Ua]:i.NEAREST_MIPMAP_LINEAR,[Ne]:i.LINEAR,[lc]:i.LINEAR_MIPMAP_NEAREST,[Mn]:i.LINEAR_MIPMAP_LINEAR},et={[Wp]:i.NEVER,[Kp]:i.ALWAYS,[qp]:i.LESS,[_f]:i.LEQUAL,[Xp]:i.EQUAL,[Zp]:i.GEQUAL,[Yp]:i.GREATER,[$p]:i.NOTEQUAL};function ft(L,C){if(C.type===wn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Ne||C.magFilter===lc||C.magFilter===Ua||C.magFilter===Mn||C.minFilter===Ne||C.minFilter===lc||C.minFilter===Ua||C.minFilter===Mn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,X[C.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,X[C.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,X[C.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,j[C.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,j[C.minFilter]),C.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,et[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===ze||C.minFilter!==Ua&&C.minFilter!==Mn||C.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Tt(L,C){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",S));let st=C.source,at=u.get(st);at===void 0&&(at={},u.set(st,at));let nt=I(C);if(nt!==L.__cacheKey){at[nt]===void 0&&(at[nt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),at[nt].usedTimes++;let Rt=at[L.__cacheKey];Rt!==void 0&&(at[L.__cacheKey].usedTimes--,Rt.usedTimes===0&&w(C)),L.__cacheKey=nt,L.__webglTexture=at[nt].texture}return q}function Y(L,C,q){let st=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(st=i.TEXTURE_3D);let at=Tt(L,C),nt=C.source;e.bindTexture(st,L.__webglTexture,i.TEXTURE0+q);let Rt=n.get(nt);if(nt.version!==Rt.__version||at===!0){e.activeTexture(i.TEXTURE0+q);let gt=ue.getPrimaries(ue.workingColorSpace),At=C.colorSpace===hi?null:ue.getPrimaries(C.colorSpace),lt=C.colorSpace===hi||gt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Q=y(C.image,!1,s.maxTextureSize);Q=ge(C,Q);let ct=r.convert(C.format,C.colorSpace),vt=r.convert(C.type),Ct=v(C.internalFormat,ct,vt,C.colorSpace,C.isVideoTexture);ft(st,C);let Mt,Kt=C.mipmaps,qt=C.isVideoTexture!==!0,he=Rt.__version===void 0||at===!0,z=nt.dataReady,pt=T(C,Q);if(C.isDepthTexture)Ct=b(C.format===fr,C.type),he&&(qt?e.texStorage2D(i.TEXTURE_2D,1,Ct,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,Ct,Q.width,Q.height,0,ct,vt,null));else if(C.isDataTexture)if(Kt.length>0){qt&&he&&e.texStorage2D(i.TEXTURE_2D,pt,Ct,Kt[0].width,Kt[0].height);for(let K=0,rt=Kt.length;K<rt;K++)Mt=Kt[K],qt?z&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Mt.width,Mt.height,ct,vt,Mt.data):e.texImage2D(i.TEXTURE_2D,K,Ct,Mt.width,Mt.height,0,ct,vt,Mt.data);C.generateMipmaps=!1}else qt?(he&&e.texStorage2D(i.TEXTURE_2D,pt,Ct,Q.width,Q.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Q.width,Q.height,ct,vt,Q.data)):e.texImage2D(i.TEXTURE_2D,0,Ct,Q.width,Q.height,0,ct,vt,Q.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){qt&&he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Ct,Kt[0].width,Kt[0].height,Q.depth);for(let K=0,rt=Kt.length;K<rt;K++)if(Mt=Kt[K],C.format!==Se)if(ct!==null)if(qt){if(z)if(C.layerUpdates.size>0){let wt=of(Mt.width,Mt.height,C.format,C.type);for(let _t of C.layerUpdates){let Jt=Mt.data.subarray(_t*wt/Mt.data.BYTES_PER_ELEMENT,(_t+1)*wt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,_t,Mt.width,Mt.height,1,ct,Jt)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Mt.width,Mt.height,Q.depth,ct,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Ct,Mt.width,Mt.height,Q.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Mt.width,Mt.height,Q.depth,ct,vt,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,Ct,Mt.width,Mt.height,Q.depth,0,ct,vt,Mt.data)}else{qt&&he&&e.texStorage2D(i.TEXTURE_2D,pt,Ct,Kt[0].width,Kt[0].height);for(let K=0,rt=Kt.length;K<rt;K++)Mt=Kt[K],C.format!==Se?ct!==null?qt?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,Mt.width,Mt.height,ct,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,K,Ct,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?z&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Mt.width,Mt.height,ct,vt,Mt.data):e.texImage2D(i.TEXTURE_2D,K,Ct,Mt.width,Mt.height,0,ct,vt,Mt.data)}else if(C.isDataArrayTexture)if(qt){if(he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Ct,Q.width,Q.height,Q.depth),z)if(C.layerUpdates.size>0){let K=of(Q.width,Q.height,C.format,C.type);for(let rt of C.layerUpdates){let wt=Q.data.subarray(rt*K/Q.data.BYTES_PER_ELEMENT,(rt+1)*K/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,Q.width,Q.height,1,ct,vt,wt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ct,vt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ct,Q.width,Q.height,Q.depth,0,ct,vt,Q.data);else if(C.isData3DTexture)qt?(he&&e.texStorage3D(i.TEXTURE_3D,pt,Ct,Q.width,Q.height,Q.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ct,vt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,Ct,Q.width,Q.height,Q.depth,0,ct,vt,Q.data);else if(C.isFramebufferTexture){if(he)if(qt)e.texStorage2D(i.TEXTURE_2D,pt,Ct,Q.width,Q.height);else{let K=Q.width,rt=Q.height;for(let wt=0;wt<pt;wt++)e.texImage2D(i.TEXTURE_2D,wt,Ct,K,rt,0,ct,vt,null),K>>=1,rt>>=1}}else if(Kt.length>0){if(qt&&he){let K=Dt(Kt[0]);e.texStorage2D(i.TEXTURE_2D,pt,Ct,K.width,K.height)}for(let K=0,rt=Kt.length;K<rt;K++)Mt=Kt[K],qt?z&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,ct,vt,Mt):e.texImage2D(i.TEXTURE_2D,K,Ct,ct,vt,Mt);C.generateMipmaps=!1}else if(qt){if(he){let K=Dt(Q);e.texStorage2D(i.TEXTURE_2D,pt,Ct,K.width,K.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,vt,Q)}else e.texImage2D(i.TEXTURE_2D,0,Ct,ct,vt,Q);m(C)&&f(st),Rt.__version=nt.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function tt(L,C,q){if(C.image.length!==6)return;let st=Tt(L,C),at=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+q);let nt=n.get(at);if(at.version!==nt.__version||st===!0){e.activeTexture(i.TEXTURE0+q);let Rt=ue.getPrimaries(ue.workingColorSpace),gt=C.colorSpace===hi?null:ue.getPrimaries(C.colorSpace),At=C.colorSpace===hi||Rt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let lt=C.isCompressedTexture||C.image[0].isCompressedTexture,Q=C.image[0]&&C.image[0].isDataTexture,ct=[];for(let rt=0;rt<6;rt++)!lt&&!Q?ct[rt]=y(C.image[rt],!0,s.maxCubemapSize):ct[rt]=Q?C.image[rt].image:C.image[rt],ct[rt]=ge(C,ct[rt]);let vt=ct[0],Ct=r.convert(C.format,C.colorSpace),Mt=r.convert(C.type),Kt=v(C.internalFormat,Ct,Mt,C.colorSpace),qt=C.isVideoTexture!==!0,he=nt.__version===void 0||st===!0,z=at.dataReady,pt=T(C,vt);ft(i.TEXTURE_CUBE_MAP,C);let K;if(lt){qt&&he&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Kt,vt.width,vt.height);for(let rt=0;rt<6;rt++){K=ct[rt].mipmaps;for(let wt=0;wt<K.length;wt++){let _t=K[wt];C.format!==Se?Ct!==null?qt?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,wt,0,0,_t.width,_t.height,Ct,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,wt,Kt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,wt,0,0,_t.width,_t.height,Ct,Mt,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,wt,Kt,_t.width,_t.height,0,Ct,Mt,_t.data)}}}else{if(K=C.mipmaps,qt&&he){K.length>0&&pt++;let rt=Dt(ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Kt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(Q){qt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,ct[rt].width,ct[rt].height,Ct,Mt,ct[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Kt,ct[rt].width,ct[rt].height,0,Ct,Mt,ct[rt].data);for(let wt=0;wt<K.length;wt++){let Jt=K[wt].image[rt].image;qt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,wt+1,0,0,Jt.width,Jt.height,Ct,Mt,Jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,wt+1,Kt,Jt.width,Jt.height,0,Ct,Mt,Jt.data)}}else{qt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Ct,Mt,ct[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Kt,Ct,Mt,ct[rt]);for(let wt=0;wt<K.length;wt++){let _t=K[wt];qt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,wt+1,0,0,Ct,Mt,_t.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,wt+1,Kt,Ct,Mt,_t.image[rt])}}}m(C)&&f(i.TEXTURE_CUBE_MAP),nt.__version=at.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function ht(L,C,q,st,at,nt){let Rt=r.convert(q.format,q.colorSpace),gt=r.convert(q.type),At=v(q.internalFormat,Rt,gt,q.colorSpace),lt=n.get(C),Q=n.get(q);if(Q.__renderTarget=C,!lt.__hasExternalTextures){let ct=Math.max(1,C.width>>nt),vt=Math.max(1,C.height>>nt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,nt,At,ct,vt,C.depth,0,Rt,gt,null):e.texImage2D(at,nt,At,ct,vt,0,Rt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),re(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,at,Q.__webglTexture,0,ce(C)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,at,Q.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(L,C,q){if(i.bindRenderbuffer(i.RENDERBUFFER,L),C.depthBuffer){let st=C.depthTexture,at=st&&st.isDepthTexture?st.type:null,nt=b(C.stencilBuffer,at),Rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=ce(C);re(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,nt,C.width,C.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,nt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,nt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,L)}else{let st=C.textures;for(let at=0;at<st.length;at++){let nt=st[at],Rt=r.convert(nt.format,nt.colorSpace),gt=r.convert(nt.type),At=v(nt.internalFormat,Rt,gt,nt.colorSpace),lt=ce(C);q&&re(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,At,C.width,C.height):re(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,At,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,At,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(L,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=n.get(C.depthTexture);st.__renderTarget=C,(!st.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),k(C.depthTexture,0);let at=st.__webglTexture,nt=ce(C);if(C.depthTexture.format===rr)re(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(C.depthTexture.format===fr)re(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function xt(L){let C=n.get(L),q=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){let st=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),st){let at=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,st.removeEventListener("dispose",at)};st.addEventListener("dispose",at),C.__depthDisposeCallback=at}C.__boundDepthTexture=st}if(L.depthTexture&&!C.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");Et(C.__webglFramebuffer,L)}else if(q){C.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[st]),C.__webglDepthbuffer[st]===void 0)C.__webglDepthbuffer[st]=i.createRenderbuffer(),it(C.__webglDepthbuffer[st],L,!1);else{let at=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=C.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),it(C.__webglDepthbuffer,L,!1);else{let st=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(L,C,q){let st=n.get(L);C!==void 0&&ht(st.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&xt(L)}function me(L){let C=L.texture,q=n.get(L),st=n.get(C);L.addEventListener("dispose",_);let at=L.textures,nt=L.isWebGLCubeRenderTarget===!0,Rt=at.length>1;if(Rt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=C.version,a.memory.textures++),nt){q.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(C.mipmaps&&C.mipmaps.length>0){q.__webglFramebuffer[gt]=[];for(let At=0;At<C.mipmaps.length;At++)q.__webglFramebuffer[gt][At]=i.createFramebuffer()}else q.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){q.__webglFramebuffer=[];for(let gt=0;gt<C.mipmaps.length;gt++)q.__webglFramebuffer[gt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let gt=0,At=at.length;gt<At;gt++){let lt=n.get(at[gt]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&re(L)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let gt=0;gt<at.length;gt++){let At=at[gt];q.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[gt]);let lt=r.convert(At.format,At.colorSpace),Q=r.convert(At.type),ct=v(At.internalFormat,lt,Q,At.colorSpace,L.isXRRenderTarget===!0),vt=ce(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,ct,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,q.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),it(q.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),ft(i.TEXTURE_CUBE_MAP,C);for(let gt=0;gt<6;gt++)if(C.mipmaps&&C.mipmaps.length>0)for(let At=0;At<C.mipmaps.length;At++)ht(q.__webglFramebuffer[gt][At],L,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,At);else ht(q.__webglFramebuffer[gt],L,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(C)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let gt=0,At=at.length;gt<At;gt++){let lt=at[gt],Q=n.get(lt);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture),ft(i.TEXTURE_2D,lt),ht(q.__webglFramebuffer,L,lt,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,0),m(lt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(gt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,st.__webglTexture),ft(gt,C),C.mipmaps&&C.mipmaps.length>0)for(let At=0;At<C.mipmaps.length;At++)ht(q.__webglFramebuffer[At],L,C,i.COLOR_ATTACHMENT0,gt,At);else ht(q.__webglFramebuffer,L,C,i.COLOR_ATTACHMENT0,gt,0);m(C)&&f(gt),e.unbindTexture()}L.depthBuffer&&xt(L)}function oe(L){let C=L.textures;for(let q=0,st=C.length;q<st;q++){let at=C[q];if(m(at)){let nt=M(L),Rt=n.get(at).__webglTexture;e.bindTexture(nt,Rt),f(nt),e.unbindTexture()}}}let Le=[],O=[];function nn(L){if(L.samples>0){if(re(L)===!1){let C=L.textures,q=L.width,st=L.height,at=i.COLOR_BUFFER_BIT,nt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(L),gt=C.length>1;if(gt)for(let At=0;At<C.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let At=0;At<C.length;At++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[At]);let lt=n.get(C[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,q,st,0,0,q,st,at,i.NEAREST),c===!0&&(Le.length=0,O.length=0,Le.push(i.COLOR_ATTACHMENT0+At),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Le.push(nt),O.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Le))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let At=0;At<C.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[At]);let lt=n.get(C[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let C=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function ce(L){return Math.min(s.maxSamples,L.samples)}function re(L){let C=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Bt(L){let C=a.render.frame;h.get(L)!==C&&(h.set(L,C),L.update())}function ge(L,C){let q=L.colorSpace,st=L.format,at=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==es&&q!==hi&&(ue.getTransfer(q)===be?(st!==Se||at!==Oe)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),C}function Dt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=R,this.setTexture2D=k,this.setTexture2DArray=U,this.setTexture3D=V,this.setTextureCube=F,this.rebindTextures=kt,this.setupRenderTarget=me,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=nn,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=re}function qx(i,t){function e(n,s=hi){let r,a=ue.getTransfer(s);if(n===Oe)return i.UNSIGNED_BYTE;if(n===Kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===df)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uf)return i.BYTE;if(n===ff)return i.SHORT;if(n===ea)return i.UNSIGNED_SHORT;if(n===Zl)return i.INT;if(n===Jn)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===jn)return i.HALF_FLOAT;if(n===pf)return i.ALPHA;if(n===mf)return i.RGB;if(n===Se)return i.RGBA;if(n===gf)return i.LUMINANCE;if(n===vf)return i.LUMINANCE_ALPHA;if(n===rr)return i.DEPTH_COMPONENT;if(n===fr)return i.DEPTH_STENCIL;if(n===_r)return i.RED;if(n===Ql)return i.RED_INTEGER;if(n===xf)return i.RG;if(n===jl)return i.RG_INTEGER;if(n===th)return i.RGBA_INTEGER;if(n===so||n===ro||n===ao||n===oo)if(a===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===so)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===so)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zc||n===Kc||n===Jc||n===Qc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jc||n===tl||n===el)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jc||n===tl)return a===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===el)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===cl||n===ll||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===il)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===al)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ol)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ll)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ul)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ml)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===co||n===gl||n===vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===co)return a===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yf||n===xl||n===yl||n===_l)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===co)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ul=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ee=class extends ui{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xx={type:"move"},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),f=this._getHandJoint(l,y);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xx)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$x=`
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

}`,Fl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Wn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ue({vertexShader:Yx,fragmentShader:$x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new gr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zl=class extends ji{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,g=null,y=new Fl,m=e.getContextAttributes(),f=null,M=null,v=[],b=[],T=new $t,S=null,_=new bn;_.viewport=new ne;let E=new bn;E.viewport=new ne;let w=[_,E],x=new Ul,A=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let tt=v[Y];return tt===void 0&&(tt=new jr,v[Y]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Y){let tt=v[Y];return tt===void 0&&(tt=new jr,v[Y]=tt),tt.getGripSpace()},this.getHand=function(Y){let tt=v[Y];return tt===void 0&&(tt=new jr,v[Y]=tt),tt.getHandSpace()};function N(Y){let tt=b.indexOf(Y.inputSource);if(tt===-1)return;let ht=v[tt];ht!==void 0&&(ht.update(Y.inputSource,Y.frame,l||a),ht.dispatchEvent({type:Y.type,data:Y.inputSource}))}function I(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",k);for(let Y=0;Y<v.length;Y++){let tt=b[Y];tt!==null&&(b[Y]=null,v[Y].disconnect(tt))}A=null,R=null,y.reset(),t.setRenderTarget(f),p=null,u=null,d=null,s=null,M=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",I),s.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){let tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Nn(p.framebufferWidth,p.framebufferHeight,{format:Se,type:Oe,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let tt=null,ht=null,it=null;m.depth&&(it=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=m.stencil?fr:rr,ht=m.stencil?ur:Jn);let Et={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Et),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Nn(u.textureWidth,u.textureHeight,{format:Se,type:Oe,depthTexture:new zi(u.textureWidth,u.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function k(Y){for(let tt=0;tt<Y.removed.length;tt++){let ht=Y.removed[tt],it=b.indexOf(ht);it>=0&&(b[it]=null,v[it].disconnect(ht))}for(let tt=0;tt<Y.added.length;tt++){let ht=Y.added[tt],it=b.indexOf(ht);if(it===-1){for(let xt=0;xt<v.length;xt++)if(xt>=b.length){b.push(ht),it=xt;break}else if(b[xt]===null){b[xt]=ht,it=xt;break}if(it===-1)break}let Et=v[it];Et&&Et.connect(ht)}}let U=new G,V=new G;function F(Y,tt,ht){U.setFromMatrixPosition(tt.matrixWorld),V.setFromMatrixPosition(ht.matrixWorld);let it=U.distanceTo(V),Et=tt.projectionMatrix.elements,xt=ht.projectionMatrix.elements,kt=Et[14]/(Et[10]-1),me=Et[14]/(Et[10]+1),oe=(Et[9]+1)/Et[5],Le=(Et[9]-1)/Et[5],O=(Et[8]-1)/Et[0],nn=(xt[8]+1)/xt[0],ce=kt*O,re=kt*nn,Bt=it/(-O+nn),ge=Bt*-O;if(tt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ge),Y.translateZ(Bt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Et[10]===-1)Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let Dt=kt+Bt,L=me+Bt,C=ce-ge,q=re+(it-ge),st=oe*me/L*Dt,at=Le*me/L*Dt;Y.projectionMatrix.makePerspective(C,q,st,at,Dt,L),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function X(Y,tt){tt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(tt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let tt=Y.near,ht=Y.far;y.texture!==null&&(y.depthNear>0&&(tt=y.depthNear),y.depthFar>0&&(ht=y.depthFar)),x.near=E.near=_.near=tt,x.far=E.far=_.far=ht,(A!==x.near||R!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),A=x.near,R=x.far),_.layers.mask=Y.layers.mask|2,E.layers.mask=Y.layers.mask|4,x.layers.mask=_.layers.mask|E.layers.mask;let it=Y.parent,Et=x.cameras;X(x,it);for(let xt=0;xt<Et.length;xt++)X(Et[xt],it);Et.length===2?F(x,_,E):x.projectionMatrix.copy(_.projectionMatrix),j(Y,x,it)};function j(Y,tt,ht){ht===null?Y.matrix.copy(tt.matrixWorld):(Y.matrix.copy(ht.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(tt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ml*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(Y){c=Y,u!==null&&(u.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(x)};let et=null;function ft(Y,tt){if(h=tt.getViewerPose(l||a),g=tt,h!==null){let ht=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let it=!1;ht.length!==x.cameras.length&&(x.cameras.length=0,it=!0);for(let xt=0;xt<ht.length;xt++){let kt=ht[xt],me=null;if(p!==null)me=p.getViewport(kt);else{let Le=d.getViewSubImage(u,kt);me=Le.viewport,xt===0&&(t.setRenderTargetTextures(M,Le.colorTexture,u.ignoreDepthValues?void 0:Le.depthStencilTexture),t.setRenderTarget(M))}let oe=w[xt];oe===void 0&&(oe=new bn,oe.layers.enable(xt),oe.viewport=new ne,w[xt]=oe),oe.matrix.fromArray(kt.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(kt.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(me.x,me.y,me.width,me.height),xt===0&&(x.matrix.copy(oe.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),it===!0&&x.cameras.push(oe)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")){let xt=d.getDepthInformation(ht[0]);xt&&xt.isValid&&xt.texture&&y.init(t,xt,s.renderState)}}for(let ht=0;ht<v.length;ht++){let it=b[ht],Et=v[ht];it!==null&&Et!==void 0&&Et.update(it,tt,l||a)}et&&et(Y,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}let Tt=new Ef;Tt.setAnimationLoop(ft),this.setAnimationLoop=function(Y){et=Y},this.dispose=function(){}}},xs=new hn,Zx=new Ot;function Kx(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Sf(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,M,v,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,b)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),y(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,M,v):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===ln&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===ln&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let M=t.get(f),v=M.envMap,b=M.envMapRotation;v&&(m.envMap.value=v,xs.copy(b),xs.x*=-1,xs.y*=-1,xs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),m.envMapRotation.value.setFromMatrix4(Zx.makeRotationFromEuler(xs)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,M,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=v*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ln&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function y(m,f){let M=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jx(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){let b=v.program;n.uniformBlockBinding(M,b)}function l(M,v){let b=s[M.id];b===void 0&&(g(M),b=h(M),s[M.id]=b,M.addEventListener("dispose",m));let T=v.program;n.updateUBOMapping(M,T);let S=t.render.frame;r[M.id]!==S&&(u(M),r[M.id]=S)}function h(M){let v=d();M.__bindingPointIndex=v;let b=i.createBuffer(),T=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,T,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,b),b}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let v=s[M.id],b=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,_=b.length;S<_;S++){let E=Array.isArray(b[S])?b[S]:[b[S]];for(let w=0,x=E.length;w<x;w++){let A=E[w];if(p(A,S,w,T)===!0){let R=A.__offset,N=Array.isArray(A.value)?A.value:[A.value],I=0;for(let k=0;k<N.length;k++){let U=N[k],V=y(U);typeof U=="number"||typeof U=="boolean"?(A.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,R+I,A.__data)):U.isMatrix3?(A.__data[0]=U.elements[0],A.__data[1]=U.elements[1],A.__data[2]=U.elements[2],A.__data[3]=0,A.__data[4]=U.elements[3],A.__data[5]=U.elements[4],A.__data[6]=U.elements[5],A.__data[7]=0,A.__data[8]=U.elements[6],A.__data[9]=U.elements[7],A.__data[10]=U.elements[8],A.__data[11]=0):(U.toArray(A.__data,I),I+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,v,b,T){let S=M.value,_=v+"_"+b;if(T[_]===void 0)return typeof S=="number"||typeof S=="boolean"?T[_]=S:T[_]=S.clone(),!0;{let E=T[_];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return T[_]=S,!0}else if(E.equals(S)===!1)return E.copy(S),!0}return!1}function g(M){let v=M.uniforms,b=0,T=16;for(let _=0,E=v.length;_<E;_++){let w=Array.isArray(v[_])?v[_]:[v[_]];for(let x=0,A=w.length;x<A;x++){let R=w[x],N=Array.isArray(R.value)?R.value:[R.value];for(let I=0,k=N.length;I<k;I++){let U=N[I],V=y(U),F=b%T,X=F%V.boundary,j=F+X;b+=X,j!==0&&T-j<V.storage&&(b+=T-j),R.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=b,b+=V.storage}}}let S=b%T;return S>0&&(b+=T-S),M.__size=b,M.__cache={},this}function y(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){let v=M.target;v.removeEventListener("dispose",m);let b=a.indexOf(v.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function f(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var bo=class{constructor(t={}){let{canvas:e=Qp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),y=new Int32Array(4),m=null,f=null,M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=yn,this.toneMapping=yi,this.toneMappingExposure=1;let b=this,T=!1,S=0,_=0,E=null,w=-1,x=null,A=new ne,R=new ne,N=null,I=new ae(0),k=0,U=e.width,V=e.height,F=1,X=null,j=null,et=new ne(0,0,U,V),ft=new ne(0,0,U,V),Tt=!1,Y=new yo,tt=!1,ht=!1,it=new Ot,Et=new Ot,xt=new G,kt=new ne,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function Le(){return E===null?F:1}let O=n;function nn(P,B){return e.getContext(P,B)}try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),O===null){let B="webgl2";if(O=nn(B,P),O===null)throw nn(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ce,re,Bt,ge,Dt,L,C,q,st,at,nt,Rt,gt,At,lt,Q,ct,vt,Ct,Mt,Kt,qt,he,z;function pt(){ce=new dv(O),ce.init(),qt=new qx(O,ce),re=new ov(O,ce,t,qt),Bt=new Vx(O,ce),re.reverseDepthBuffer&&u&&Bt.buffers.depth.setReversed(!0),ge=new gv(O),Dt=new Cx,L=new Wx(O,ce,Bt,Dt,re,qt,ge),C=new lv(b),q=new fv(b),st=new wm(O),he=new rv(O,st),at=new pv(O,st,ge,he),nt=new xv(O,at,st,ge),Ct=new vv(O,re,L),Q=new cv(Dt),Rt=new Rx(b,C,q,ce,re,he,Q),gt=new Kx(b,Dt),At=new Ix,lt=new Fx(ce),vt=new sv(b,C,q,Bt,nt,p,c),ct=new Ox(b,nt,re),z=new Jx(O,ge,re,Bt),Mt=new av(O,ce,ge),Kt=new mv(O,ce,ge),ge.programs=Rt.programs,b.capabilities=re,b.extensions=ce,b.properties=Dt,b.renderLists=At,b.shadowMap=ct,b.state=Bt,b.info=ge}pt();let K=new zl(b,O);this.xr=K,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let P=ce.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ce.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(P){P!==void 0&&(F=P,this.setSize(U,V,!1))},this.getSize=function(P){return P.set(U,V)},this.setSize=function(P,B,$=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=P,V=B,e.width=Math.floor(P*F),e.height=Math.floor(B*F),$===!0&&(e.style.width=P+"px",e.style.height=B+"px"),this.setViewport(0,0,P,B)},this.getDrawingBufferSize=function(P){return P.set(U*F,V*F).floor()},this.setDrawingBufferSize=function(P,B,$){U=P,V=B,F=$,e.width=Math.floor(P*$),e.height=Math.floor(B*$),this.setViewport(0,0,P,B)},this.getCurrentViewport=function(P){return P.copy(A)},this.getViewport=function(P){return P.copy(et)},this.setViewport=function(P,B,$,Z){P.isVector4?et.set(P.x,P.y,P.z,P.w):et.set(P,B,$,Z),Bt.viewport(A.copy(et).multiplyScalar(F).round())},this.getScissor=function(P){return P.copy(ft)},this.setScissor=function(P,B,$,Z){P.isVector4?ft.set(P.x,P.y,P.z,P.w):ft.set(P,B,$,Z),Bt.scissor(R.copy(ft).multiplyScalar(F).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(P){Bt.setScissorTest(Tt=P)},this.setOpaqueSort=function(P){X=P},this.setTransparentSort=function(P){j=P},this.getClearColor=function(P){return P.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor.apply(vt,arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha.apply(vt,arguments)},this.clear=function(P=!0,B=!0,$=!0){let Z=0;if(P){let H=!1;if(E!==null){let ut=E.texture.format;H=ut===th||ut===jl||ut===Ql}if(H){let ut=E.texture.type,bt=ut===Oe||ut===Jn||ut===ea||ut===ur||ut===Kl||ut===Jl,Pt=vt.getClearColor(),It=vt.getClearAlpha(),Yt=Pt.r,Qt=Pt.g,Lt=Pt.b;bt?(g[0]=Yt,g[1]=Qt,g[2]=Lt,g[3]=It,O.clearBufferuiv(O.COLOR,0,g)):(y[0]=Yt,y[1]=Qt,y[2]=Lt,y[3]=It,O.clearBufferiv(O.COLOR,0,y))}else Z|=O.COLOR_BUFFER_BIT}B&&(Z|=O.DEPTH_BUFFER_BIT),$&&(Z|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),At.dispose(),lt.dispose(),Dt.dispose(),C.dispose(),q.dispose(),nt.dispose(),he.dispose(),z.dispose(),Rt.dispose(),K.dispose(),K.removeEventListener("sessionstart",jh),K.removeEventListener("sessionend",tu),fs.stop()};function rt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let P=ge.autoReset,B=ct.enabled,$=ct.autoUpdate,Z=ct.needsUpdate,H=ct.type;pt(),ge.autoReset=P,ct.enabled=B,ct.autoUpdate=$,ct.needsUpdate=Z,ct.type=H}function _t(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Jt(P){let B=P.target;B.removeEventListener("dispose",Jt),Fe(B)}function Fe(P){an(P),Dt.remove(P)}function an(P){let B=Dt.get(P).programs;B!==void 0&&(B.forEach(function($){Rt.releaseProgram($)}),P.isShaderMaterial&&Rt.releaseShaderCache(P))}this.renderBufferDirect=function(P,B,$,Z,H,ut){B===null&&(B=me);let bt=H.isMesh&&H.matrixWorld.determinant()<0,Pt=op(P,B,$,Z,H);Bt.setMaterial(Z,bt);let It=$.index,Yt=1;if(Z.wireframe===!0){if(It=at.getWireframeAttribute($),It===void 0)return;Yt=2}let Qt=$.drawRange,Lt=$.attributes.position,pe=Qt.start*Yt,we=(Qt.start+Qt.count)*Yt;ut!==null&&(pe=Math.max(pe,ut.start*Yt),we=Math.min(we,(ut.start+ut.count)*Yt)),It!==null?(pe=Math.max(pe,0),we=Math.min(we,It.count)):Lt!=null&&(pe=Math.max(pe,0),we=Math.min(we,Lt.count));let Re=we-pe;if(Re<0||Re===1/0)return;he.setup(H,Z,Pt,$,It);let Pn,ve=Mt;if(It!==null&&(Pn=st.get(It),ve=Kt,ve.setIndex(Pn)),H.isMesh)Z.wireframe===!0?(Bt.setLineWidth(Z.wireframeLinewidth*Le()),ve.setMode(O.LINES)):ve.setMode(O.TRIANGLES);else if(H.isLine){let Nt=Z.linewidth;Nt===void 0&&(Nt=1),Bt.setLineWidth(Nt*Le()),H.isLineSegments?ve.setMode(O.LINES):H.isLineLoop?ve.setMode(O.LINE_LOOP):ve.setMode(O.LINE_STRIP)}else H.isPoints?ve.setMode(O.POINTS):H.isSprite&&ve.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ve.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))ve.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Nt=H._multiDrawStarts,Ei=H._multiDrawCounts,xe=H._multiDrawCount,ai=It?st.get(It).bytesPerElement:1,Vs=Dt.get(Z).currentProgram.getUniforms();for(let Hn=0;Hn<xe;Hn++)Vs.setValue(O,"_gl_DrawID",Hn),ve.render(Nt[Hn]/ai,Ei[Hn])}else if(H.isInstancedMesh)ve.renderInstances(pe,Re,H.count);else if($.isInstancedBufferGeometry){let Nt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ei=Math.min($.instanceCount,Nt);ve.renderInstances(pe,Re,Ei)}else ve.render(pe,Re)};function _e(P,B,$){P.transparent===!0&&P.side===te&&P.forceSinglePass===!1?(P.side=ln,P.needsUpdate=!0,Da(P,B,$),P.side=Kn,P.needsUpdate=!0,Da(P,B,$),P.side=te):Da(P,B,$)}this.compile=function(P,B,$=null){$===null&&($=P),f=lt.get($),f.init(B),v.push(f),$.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),P!==$&&P.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),f.setupLights();let Z=new Set;return P.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ut=H.material;if(ut)if(Array.isArray(ut))for(let bt=0;bt<ut.length;bt++){let Pt=ut[bt];_e(Pt,$,H),Z.add(Pt)}else _e(ut,$,H),Z.add(ut)}),v.pop(),f=null,Z},this.compileAsync=function(P,B,$=null){let Z=this.compile(P,B,$);return new Promise(H=>{function ut(){if(Z.forEach(function(bt){Dt.get(bt).currentProgram.isReady()&&Z.delete(bt)}),Z.size===0){H(P);return}setTimeout(ut,10)}ce.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let ri=null;function Si(P){ri&&ri(P)}function jh(){fs.stop()}function tu(){fs.start()}let fs=new Ef;fs.setAnimationLoop(Si),typeof self<"u"&&fs.setContext(self),this.setAnimationLoop=function(P){ri=P,K.setAnimationLoop(P),P===null?fs.stop():fs.start()},K.addEventListener("sessionstart",jh),K.addEventListener("sessionend",tu),this.render=function(P,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(B),B=K.getCamera()),P.isScene===!0&&P.onBeforeRender(b,P,B,E),f=lt.get(P,v.length),f.init(B),v.push(f),Et.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Y.setFromProjectionMatrix(Et),ht=this.localClippingEnabled,tt=Q.init(this.clippingPlanes,ht),m=At.get(P,M.length),m.init(),M.push(m),K.enabled===!0&&K.isPresenting===!0){let ut=b.xr.getDepthSensingMesh();ut!==null&&ac(ut,B,-1/0,b.sortObjects)}ac(P,B,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(X,j),oe=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,oe&&vt.addToRenderList(m,P),this.info.render.frame++,tt===!0&&Q.beginShadows();let $=f.state.shadowsArray;ct.render($,P,B),tt===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,H=m.transmissive;if(f.setupLights(),B.isArrayCamera){let ut=B.cameras;if(H.length>0)for(let bt=0,Pt=ut.length;bt<Pt;bt++){let It=ut[bt];nu(Z,H,P,It)}oe&&vt.render(P);for(let bt=0,Pt=ut.length;bt<Pt;bt++){let It=ut[bt];eu(m,P,It,It.viewport)}}else H.length>0&&nu(Z,H,P,B),oe&&vt.render(P),eu(m,P,B);E!==null&&(L.updateMultisampleRenderTarget(E),L.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(b,P,B),he.resetDefaultState(),w=-1,x=null,v.pop(),v.length>0?(f=v[v.length-1],tt===!0&&Q.setGlobalState(b.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function ac(P,B,$,Z){if(P.visible===!1)return;if(P.layers.test(B.layers)){if(P.isGroup)$=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(B);else if(P.isLight)f.pushLight(P),P.castShadow&&f.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Y.intersectsSprite(P)){Z&&kt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Et);let bt=nt.update(P),Pt=P.material;Pt.visible&&m.push(P,bt,Pt,$,kt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Y.intersectsObject(P))){let bt=nt.update(P),Pt=P.material;if(Z&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),kt.copy(P.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),kt.copy(bt.boundingSphere.center)),kt.applyMatrix4(P.matrixWorld).applyMatrix4(Et)),Array.isArray(Pt)){let It=bt.groups;for(let Yt=0,Qt=It.length;Yt<Qt;Yt++){let Lt=It[Yt],pe=Pt[Lt.materialIndex];pe&&pe.visible&&m.push(P,bt,pe,$,kt.z,Lt)}}else Pt.visible&&m.push(P,bt,Pt,$,kt.z,null)}}let ut=P.children;for(let bt=0,Pt=ut.length;bt<Pt;bt++)ac(ut[bt],B,$,Z)}function eu(P,B,$,Z){let H=P.opaque,ut=P.transmissive,bt=P.transparent;f.setupLightsView($),tt===!0&&Q.setGlobalState(b.clippingPlanes,$),Z&&Bt.viewport(A.copy(Z)),H.length>0&&La(H,B,$),ut.length>0&&La(ut,B,$),bt.length>0&&La(bt,B,$),Bt.buffers.depth.setTest(!0),Bt.buffers.depth.setMask(!0),Bt.buffers.color.setMask(!0),Bt.setPolygonOffset(!1)}function nu(P,B,$,Z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Z.id]===void 0&&(f.state.transmissionRenderTarget[Z.id]=new Nn(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?jn:Oe,minFilter:Mn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));let ut=f.state.transmissionRenderTarget[Z.id],bt=Z.viewport||A;ut.setSize(bt.z,bt.w);let Pt=b.getRenderTarget();b.setRenderTarget(ut),b.getClearColor(I),k=b.getClearAlpha(),k<1&&b.setClearColor(16777215,.5),b.clear(),oe&&vt.render($);let It=b.toneMapping;b.toneMapping=yi;let Yt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),f.setupLightsView(Z),tt===!0&&Q.setGlobalState(b.clippingPlanes,Z),La(P,$,Z),L.updateMultisampleRenderTarget(ut),L.updateRenderTargetMipmap(ut),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Lt=0,pe=B.length;Lt<pe;Lt++){let we=B[Lt],Re=we.object,Pn=we.geometry,ve=we.material,Nt=we.group;if(ve.side===te&&Re.layers.test(Z.layers)){let Ei=ve.side;ve.side=ln,ve.needsUpdate=!0,iu(Re,$,Z,Pn,ve,Nt),ve.side=Ei,ve.needsUpdate=!0,Qt=!0}}Qt===!0&&(L.updateMultisampleRenderTarget(ut),L.updateRenderTargetMipmap(ut))}b.setRenderTarget(Pt),b.setClearColor(I,k),Yt!==void 0&&(Z.viewport=Yt),b.toneMapping=It}function La(P,B,$){let Z=B.isScene===!0?B.overrideMaterial:null;for(let H=0,ut=P.length;H<ut;H++){let bt=P[H],Pt=bt.object,It=bt.geometry,Yt=Z===null?bt.material:Z,Qt=bt.group;Pt.layers.test($.layers)&&iu(Pt,B,$,It,Yt,Qt)}}function iu(P,B,$,Z,H,ut){P.onBeforeRender(b,B,$,Z,H,ut),P.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),H.onBeforeRender(b,B,$,Z,P,ut),H.transparent===!0&&H.side===te&&H.forceSinglePass===!1?(H.side=ln,H.needsUpdate=!0,b.renderBufferDirect($,B,Z,H,P,ut),H.side=Kn,H.needsUpdate=!0,b.renderBufferDirect($,B,Z,H,P,ut),H.side=te):b.renderBufferDirect($,B,Z,H,P,ut),P.onAfterRender(b,B,$,Z,H,ut)}function Da(P,B,$){B.isScene!==!0&&(B=me);let Z=Dt.get(P),H=f.state.lights,ut=f.state.shadowsArray,bt=H.state.version,Pt=Rt.getParameters(P,H.state,ut,B,$),It=Rt.getProgramCacheKey(Pt),Yt=Z.programs;Z.environment=P.isMeshStandardMaterial?B.environment:null,Z.fog=B.fog,Z.envMap=(P.isMeshStandardMaterial?q:C).get(P.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&P.envMap===null?B.environmentRotation:P.envMapRotation,Yt===void 0&&(P.addEventListener("dispose",Jt),Yt=new Map,Z.programs=Yt);let Qt=Yt.get(It);if(Qt!==void 0){if(Z.currentProgram===Qt&&Z.lightsStateVersion===bt)return ru(P,Pt),Qt}else Pt.uniforms=Rt.getUniforms(P),P.onBeforeCompile(Pt,b),Qt=Rt.acquireProgram(Pt,It),Yt.set(It,Qt),Z.uniforms=Pt.uniforms;let Lt=Z.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Lt.clippingPlanes=Q.uniform),ru(P,Pt),Z.needsLights=lp(P),Z.lightsStateVersion=bt,Z.needsLights&&(Lt.ambientLightColor.value=H.state.ambient,Lt.lightProbe.value=H.state.probe,Lt.directionalLights.value=H.state.directional,Lt.directionalLightShadows.value=H.state.directionalShadow,Lt.spotLights.value=H.state.spot,Lt.spotLightShadows.value=H.state.spotShadow,Lt.rectAreaLights.value=H.state.rectArea,Lt.ltc_1.value=H.state.rectAreaLTC1,Lt.ltc_2.value=H.state.rectAreaLTC2,Lt.pointLights.value=H.state.point,Lt.pointLightShadows.value=H.state.pointShadow,Lt.hemisphereLights.value=H.state.hemi,Lt.directionalShadowMap.value=H.state.directionalShadowMap,Lt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Lt.spotShadowMap.value=H.state.spotShadowMap,Lt.spotLightMatrix.value=H.state.spotLightMatrix,Lt.spotLightMap.value=H.state.spotLightMap,Lt.pointShadowMap.value=H.state.pointShadowMap,Lt.pointShadowMatrix.value=H.state.pointShadowMatrix),Z.currentProgram=Qt,Z.uniformsList=null,Qt}function su(P){if(P.uniformsList===null){let B=P.currentProgram.getUniforms();P.uniformsList=or.seqWithValue(B.seq,P.uniforms)}return P.uniformsList}function ru(P,B){let $=Dt.get(P);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function op(P,B,$,Z,H){B.isScene!==!0&&(B=me),L.resetTextureUnits();let ut=B.fog,bt=Z.isMeshStandardMaterial?B.environment:null,Pt=E===null?b.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:es,It=(Z.isMeshStandardMaterial?q:C).get(Z.envMap||bt),Yt=Z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Qt=!!$.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Lt=!!$.morphAttributes.position,pe=!!$.morphAttributes.normal,we=!!$.morphAttributes.color,Re=yi;Z.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Re=b.toneMapping);let Pn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ve=Pn!==void 0?Pn.length:0,Nt=Dt.get(Z),Ei=f.state.lights;if(tt===!0&&(ht===!0||P!==x)){let $n=P===x&&Z.id===w;Q.setState(Z,P,$n)}let xe=!1;Z.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Ei.state.version||Nt.outputColorSpace!==Pt||H.isBatchedMesh&&Nt.batching===!1||!H.isBatchedMesh&&Nt.batching===!0||H.isBatchedMesh&&Nt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Nt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Nt.instancing===!1||!H.isInstancedMesh&&Nt.instancing===!0||H.isSkinnedMesh&&Nt.skinning===!1||!H.isSkinnedMesh&&Nt.skinning===!0||H.isInstancedMesh&&Nt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Nt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Nt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Nt.instancingMorph===!1&&H.morphTexture!==null||Nt.envMap!==It||Z.fog===!0&&Nt.fog!==ut||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==Q.numPlanes||Nt.numIntersection!==Q.numIntersection)||Nt.vertexAlphas!==Yt||Nt.vertexTangents!==Qt||Nt.morphTargets!==Lt||Nt.morphNormals!==pe||Nt.morphColors!==we||Nt.toneMapping!==Re||Nt.morphTargetsCount!==ve)&&(xe=!0):(xe=!0,Nt.__version=Z.version);let ai=Nt.currentProgram;xe===!0&&(ai=Da(Z,B,H));let Vs=!1,Hn=!1,Wr=!1,Ce=ai.getUniforms(),vi=Nt.uniforms;if(Bt.useProgram(ai.program)&&(Vs=!0,Hn=!0,Wr=!0),Z.id!==w&&(w=Z.id,Hn=!0),Vs||x!==P){Bt.buffers.depth.getReversed()?(it.copy(P.projectionMatrix),tm(it),em(it),Ce.setValue(O,"projectionMatrix",it)):Ce.setValue(O,"projectionMatrix",P.projectionMatrix),Ce.setValue(O,"viewMatrix",P.matrixWorldInverse);let Wi=Ce.map.cameraPosition;Wi!==void 0&&Wi.setValue(O,xt.setFromMatrixPosition(P.matrixWorld)),re.logarithmicDepthBuffer&&Ce.setValue(O,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ce.setValue(O,"isOrthographic",P.isOrthographicCamera===!0),x!==P&&(x=P,Hn=!0,Wr=!0)}if(H.isSkinnedMesh){Ce.setOptional(O,H,"bindMatrix"),Ce.setOptional(O,H,"bindMatrixInverse");let $n=H.skeleton;$n&&($n.boneTexture===null&&$n.computeBoneTexture(),Ce.setValue(O,"boneTexture",$n.boneTexture,L))}H.isBatchedMesh&&(Ce.setOptional(O,H,"batchingTexture"),Ce.setValue(O,"batchingTexture",H._matricesTexture,L),Ce.setOptional(O,H,"batchingIdTexture"),Ce.setValue(O,"batchingIdTexture",H._indirectTexture,L),Ce.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&Ce.setValue(O,"batchingColorTexture",H._colorsTexture,L));let qr=$.morphAttributes;if((qr.position!==void 0||qr.normal!==void 0||qr.color!==void 0)&&Ct.update(H,$,ai),(Hn||Nt.receiveShadow!==H.receiveShadow)&&(Nt.receiveShadow=H.receiveShadow,Ce.setValue(O,"receiveShadow",H.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(vi.envMap.value=It,vi.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&B.environment!==null&&(vi.envMapIntensity.value=B.environmentIntensity),Hn&&(Ce.setValue(O,"toneMappingExposure",b.toneMappingExposure),Nt.needsLights&&cp(vi,Wr),ut&&Z.fog===!0&&gt.refreshFogUniforms(vi,ut),gt.refreshMaterialUniforms(vi,Z,F,V,f.state.transmissionRenderTarget[P.id]),or.upload(O,su(Nt),vi,L)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(or.upload(O,su(Nt),vi,L),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ce.setValue(O,"center",H.center),Ce.setValue(O,"modelViewMatrix",H.modelViewMatrix),Ce.setValue(O,"normalMatrix",H.normalMatrix),Ce.setValue(O,"modelMatrix",H.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let $n=Z.uniformsGroups;for(let Wi=0,qi=$n.length;Wi<qi;Wi++){let au=$n[Wi];z.update(au,ai),z.bind(au,ai)}}return ai}function cp(P,B){P.ambientLightColor.needsUpdate=B,P.lightProbe.needsUpdate=B,P.directionalLights.needsUpdate=B,P.directionalLightShadows.needsUpdate=B,P.pointLights.needsUpdate=B,P.pointLightShadows.needsUpdate=B,P.spotLights.needsUpdate=B,P.spotLightShadows.needsUpdate=B,P.rectAreaLights.needsUpdate=B,P.hemisphereLights.needsUpdate=B}function lp(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,B,$){Dt.get(P.texture).__webglTexture=B,Dt.get(P.depthTexture).__webglTexture=$;let Z=Dt.get(P);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=$===void 0,Z.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,B){let $=Dt.get(P);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(P,B=0,$=0){E=P,S=B,_=$;let Z=!0,H=null,ut=!1,bt=!1;if(P){let It=Dt.get(P);if(It.__useDefaultFramebuffer!==void 0)Bt.bindFramebuffer(O.FRAMEBUFFER,null),Z=!1;else if(It.__webglFramebuffer===void 0)L.setupRenderTarget(P);else if(It.__hasExternalTextures)L.rebindTextures(P,Dt.get(P.texture).__webglTexture,Dt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Lt=P.depthTexture;if(It.__boundDepthTexture!==Lt){if(Lt!==null&&Dt.has(Lt)&&(P.width!==Lt.image.width||P.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(P)}}let Yt=P.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(bt=!0);let Qt=Dt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Qt[B])?H=Qt[B][$]:H=Qt[B],ut=!0):P.samples>0&&L.useMultisampledRTT(P)===!1?H=Dt.get(P).__webglMultisampledFramebuffer:Array.isArray(Qt)?H=Qt[$]:H=Qt,A.copy(P.viewport),R.copy(P.scissor),N=P.scissorTest}else A.copy(et).multiplyScalar(F).floor(),R.copy(ft).multiplyScalar(F).floor(),N=Tt;if(Bt.bindFramebuffer(O.FRAMEBUFFER,H)&&Z&&Bt.drawBuffers(P,H),Bt.viewport(A),Bt.scissor(R),Bt.setScissorTest(N),ut){let It=Dt.get(P.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,It.__webglTexture,$)}else if(bt){let It=Dt.get(P.texture),Yt=B||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,It.__webglTexture,$||0,Yt)}w=-1},this.readRenderTargetPixels=function(P,B,$,Z,H,ut,bt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Dt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&bt!==void 0&&(Pt=Pt[bt]),Pt){Bt.bindFramebuffer(O.FRAMEBUFFER,Pt);try{let It=P.texture,Yt=It.format,Qt=It.type;if(!re.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=P.width-Z&&$>=0&&$<=P.height-H&&O.readPixels(B,$,Z,H,qt.convert(Yt),qt.convert(Qt),ut)}finally{let It=E!==null?Dt.get(E).__webglFramebuffer:null;Bt.bindFramebuffer(O.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(P,B,$,Z,H,ut,bt){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Dt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&bt!==void 0&&(Pt=Pt[bt]),Pt){let It=P.texture,Yt=It.format,Qt=It.type;if(!re.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=P.width-Z&&$>=0&&$<=P.height-H){Bt.bindFramebuffer(O.FRAMEBUFFER,Pt);let Lt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Lt),O.bufferData(O.PIXEL_PACK_BUFFER,ut.byteLength,O.STREAM_READ),O.readPixels(B,$,Z,H,qt.convert(Yt),qt.convert(Qt),0);let pe=E!==null?Dt.get(E).__webglFramebuffer:null;Bt.bindFramebuffer(O.FRAMEBUFFER,pe);let we=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await jp(O,we,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Lt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ut),O.deleteBuffer(Lt),O.deleteSync(we),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,B=null,$=0){P.isTexture!==!0&&(Jr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,P=arguments[1]);let Z=Math.pow(2,-$),H=Math.floor(P.image.width*Z),ut=Math.floor(P.image.height*Z),bt=B!==null?B.x:0,Pt=B!==null?B.y:0;L.setTexture2D(P,0),O.copyTexSubImage2D(O.TEXTURE_2D,$,0,0,bt,Pt,H,ut),Bt.unbindTexture()},this.copyTextureToTexture=function(P,B,$=null,Z=null,H=0){P.isTexture!==!0&&(Jr("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,P=arguments[1],B=arguments[2],H=arguments[3]||0,$=null);let ut,bt,Pt,It,Yt,Qt,Lt,pe,we,Re=P.isCompressedTexture?P.mipmaps[H]:P.image;$!==null?(ut=$.max.x-$.min.x,bt=$.max.y-$.min.y,Pt=$.isBox3?$.max.z-$.min.z:1,It=$.min.x,Yt=$.min.y,Qt=$.isBox3?$.min.z:0):(ut=Re.width,bt=Re.height,Pt=Re.depth||1,It=0,Yt=0,Qt=0),Z!==null?(Lt=Z.x,pe=Z.y,we=Z.z):(Lt=0,pe=0,we=0);let Pn=qt.convert(B.format),ve=qt.convert(B.type),Nt;B.isData3DTexture?(L.setTexture3D(B,0),Nt=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(L.setTexture2DArray(B,0),Nt=O.TEXTURE_2D_ARRAY):(L.setTexture2D(B,0),Nt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);let Ei=O.getParameter(O.UNPACK_ROW_LENGTH),xe=O.getParameter(O.UNPACK_IMAGE_HEIGHT),ai=O.getParameter(O.UNPACK_SKIP_PIXELS),Vs=O.getParameter(O.UNPACK_SKIP_ROWS),Hn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Re.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Re.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,It),O.pixelStorei(O.UNPACK_SKIP_ROWS,Yt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Qt);let Wr=P.isDataArrayTexture||P.isData3DTexture,Ce=B.isDataArrayTexture||B.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){let vi=Dt.get(P),qr=Dt.get(B),$n=Dt.get(vi.__renderTarget),Wi=Dt.get(qr.__renderTarget);Bt.bindFramebuffer(O.READ_FRAMEBUFFER,$n.__webglFramebuffer),Bt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Wi.__webglFramebuffer);for(let qi=0;qi<Pt;qi++)Wr&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Dt.get(P).__webglTexture,H,Qt+qi),P.isDepthTexture?(Ce&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Dt.get(B).__webglTexture,H,we+qi),O.blitFramebuffer(It,Yt,ut,bt,Lt,pe,ut,bt,O.DEPTH_BUFFER_BIT,O.NEAREST)):Ce?O.copyTexSubImage3D(Nt,H,Lt,pe,we+qi,It,Yt,ut,bt):O.copyTexSubImage2D(Nt,H,Lt,pe,we+qi,It,Yt,ut,bt);Bt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ce?P.isDataTexture||P.isData3DTexture?O.texSubImage3D(Nt,H,Lt,pe,we,ut,bt,Pt,Pn,ve,Re.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(Nt,H,Lt,pe,we,ut,bt,Pt,Pn,Re.data):O.texSubImage3D(Nt,H,Lt,pe,we,ut,bt,Pt,Pn,ve,Re):P.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,H,Lt,pe,ut,bt,Pn,ve,Re.data):P.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,H,Lt,pe,Re.width,Re.height,Pn,Re.data):O.texSubImage2D(O.TEXTURE_2D,H,Lt,pe,ut,bt,Pn,ve,Re);O.pixelStorei(O.UNPACK_ROW_LENGTH,Ei),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,xe),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ai),O.pixelStorei(O.UNPACK_SKIP_ROWS,Vs),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Hn),H===0&&B.generateMipmaps&&O.generateMipmap(Nt),Bt.unbindTexture()},this.copyTextureToTexture3D=function(P,B,$=null,Z=null,H=0){return P.isTexture!==!0&&(Jr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,Z=arguments[1]||null,P=arguments[2],B=arguments[3],H=arguments[4]||0),Jr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,B,$,Z,H)},this.initRenderTarget=function(P){Dt.get(P).__webglFramebuffer===void 0&&L.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?L.setTextureCube(P,0):P.isData3DTexture?L.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?L.setTexture2DArray(P,0):L.setTexture2D(P,0),Bt.unbindTexture()},this.resetState=function(){S=0,_=0,E=null,Bt.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var ts=class extends ui{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var kn=class extends Wn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=ze,h=ze,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ke=class extends Zt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Mo=class i extends He{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new G,u=new G,p=[],g=[],y=[],m=[];for(let f=0;f<=n;f++){let M=[],v=f/n,b=0;f===0&&a===0?b=.5/e:f===n&&c===Math.PI&&(b=-.5/e);for(let T=0;T<=e;T++){let S=T/e;d.x=-t*Math.cos(s+S*r)*Math.sin(a+v*o),d.y=t*Math.cos(a+v*o),d.z=t*Math.sin(s+S*r)*Math.sin(a+v*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),m.push(S+b,1-v),M.push(l++)}h.push(M)}for(let f=0;f<n;f++)for(let M=0;M<e;M++){let v=h[f][M+1],b=h[f][M],T=h[f+1][M],S=h[f+1][M+1];(f!==0||a>0)&&p.push(v,b,S),(f!==n-1||c<Math.PI)&&p.push(b,T,S)}this.setIndex(p),this.setAttribute("position",new ke(g,3)),this.setAttribute("normal",new ke(y,3)),this.setAttribute("uv",new ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function io(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Qx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var xr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bl=class extends xr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uu,endingEnd:uu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fu:r=t,o=2*e-n;break;case du:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case fu:a=t,c=2*n-e;break;case du:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),y=g*g,m=y*g,f=-u*m+2*u*y-u*g,M=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*g+1,v=(-1-p)*m+(1.5+p)*y+.5*g,b=p*m-p*y;for(let T=0;T!==o;++T)r[T]=f*a[h+T]+M*a[l+T]+v*a[c+T]+b*a[d+T];return r}},Ol=class extends xr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},Hl=class extends xr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=io(e,this.TimeBufferType),this.values=io(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:io(t.times,Array),values:io(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case lo:e=this.InterpolantFactoryMethodDiscrete;break;case bl:e=this.InterpolantFactoryMethodLinear;break;case hc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lo;case this.InterpolantFactoryMethodLinear:return bl;case this.InterpolantFactoryMethodSmooth:return hc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Qx(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===hc,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,u=d-n,p=d+n;for(let g=0;g!==n;++g){let y=e[d+g];if(y!==e[u+g]||y!==e[p+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=bl;var Ss=class extends fi{constructor(t,e,n){super(t,e,n)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=lo;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends fi{};Vl.prototype.ValueTypeName="color";var Gl=class extends fi{};Gl.prototype.ValueTypeName="number";var Wl=class extends xr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)fe.slerpFlat(r,0,a,l-o,a,l,c);return r}},wo=class extends fi{InterpolantFactoryMethodLinear(t){return new Wl(this.times,this.values,this.getValueSize(),t)}};wo.prototype.ValueTypeName="quaternion";wo.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends fi{constructor(t,e,n){super(t,e,n)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=lo;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends fi{};ql.prototype.ValueTypeName="vector";var Xl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},jx=new Xl,Yl=class{constructor(t){this.manager=t!==void 0?t:jx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Yl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sn=class extends He{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var nh="\\[\\]\\.:\\/",t1=new RegExp("["+nh+"]","g"),ih="[^"+nh+"]",e1="[^"+nh.replace("\\.","")+"]",n1=/((?:WC+[\/:])*)/.source.replace("WC",ih),i1=/(WCOD+)?/.source.replace("WCOD",e1),s1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ih),r1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ih),a1=new RegExp("^"+n1+i1+s1+r1+"$"),o1=["material","materials","bones","map"],$l=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(t1,"")}static parseTrackName(t){let e=a1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);o1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=$l;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var my=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var c1={Int8Array,Uint8Array,Int16Array,Uint16Array,Uint32Array,Float32Array};async function Ao(i){let t=new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip")));return new Uint8Array(await t.arrayBuffer())}var Pf=i=>{if(Uint8Array.fromBase64)return Uint8Array.fromBase64(i);let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<e.length;n++)e[n]=t.charCodeAt(n);return e},Mr=class{constructor(t){this.dv=t;let e=new DataView(t.buffer,t.byteOffset,4).getUint32(0,!0);this.h=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),this.o=4+e}raw(t){return this.dv.subarray(this.o+t[0],this.o+t[0]+t[1])}get(t){let[e,n,s,r]=t,a=c1[r],o=new a(n),c=a.BYTES_PER_ELEMENT,l=n/s,h=this.dv,d=this.o+e;for(let u=0;u<s;u++){let p=0;if(c===1)for(let g=0;g<l;g++)p=p+h[d++]&255,o[g*s+u]=p;else{let g=d+l,y=d+2*l,m=d+3*l;for(let f=0;f<l;f++){let M=h[d+f]|h[g+f]<<8;c===4&&(M|=h[y+f]<<16|h[m+f]<<24),p=p+(M>>>1^-(M&1))|0,o[f*s+u]=p}d+=l*c}}return o}};async function wr(i,t,e,n=1){let s=await globalThis.__decode(i),r=t||Math.max(1,s.width*n|0),a=e||Math.max(1,s.height*n|0),o=globalThis.__canvas(r,a),c=o.getContext("2d",{willReadFrequently:!0});c.drawImage(s,0,0,r,a),s.close?.();let l=c.getImageData(0,0,r,a);return o.width=o.height=0,{data:new Uint8Array(l.data.buffer,l.data.byteOffset,r*a*4),width:r,height:a}}globalThis.__decode||=async i=>{let t=i instanceof Uint8Array?new Blob([i]):await(await fetch(i)).blob();try{return await createImageBitmap(t,{colorSpaceConversion:"none",premultiplyAlpha:"none"})}catch{return new Promise((e,n)=>{let s=new Image;s.onload=()=>e(s),s.onerror=n,s.src=URL.createObjectURL(t)})}};globalThis.__canvas||=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e};function ti(i,t={}){let e=new kn(i.data,i.width,i.height,t.format||Se,t.type||Oe);return e.internalFormat=null,e.colorSpace=t.srgb?yn:hi,e.wrapS=e.wrapT=t.clamp?Ln:_i,e.magFilter=Ne,e.minFilter=t.nomip?Ne:Mn,e.generateMipmaps=!t.nomip,e.anisotropy=t.an??8,e.needsUpdate=!0,e}function Bi(i,t={}){let{width:e,height:n}=i[0],s=new Uint8Array(e*n*4*i.length);i.forEach((a,o)=>s.set(a.data,o*e*n*4));let r=new Ui(s,e,n,i.length);return r.format=Se,r.type=Oe,r.colorSpace=t.srgb?yn:hi,r.wrapS=r.wrapT=t.clamp?Ln:_i,r.magFilter=Ne,r.minFilter=t.nomip?Ne:Mn,r.generateMipmaps=!t.nomip,r.anisotropy=t.an??8,r.needsUpdate=!0,r}function If(i){let t=new Uint16Array(i.length);for(let e=0;e<i.length;e++)t[e]=wf.toHalfFloat(Math.min(65e3,i[e]));return t}function Lf(i,t={}){let{width:e,height:n}=i[0],s=new Uint8Array(e*n*i.length);i.forEach((a,o)=>{for(let c=0,l=o*e*n,h=e*n;c<h;c++)s[l+c]=a.data[c*4]});let r=new Ui(s,e,n,i.length);return r.format=_r,r.type=Oe,r.unpackAlignment=1,r.wrapS=_i,r.wrapT=Ln,r.magFilter=Ne,r.minFilter=Mn,r.generateMipmaps=!0,r.anisotropy=t.an??8,r.needsUpdate=!0,r}var Df=38*Math.PI/180,sh=5.5*Math.PI/180,St=(i=0,t=0,e=0)=>new G(i,t,e),Vt={uSunD:{value:St(Math.sin(Df)*Math.cos(sh),Math.sin(sh),-Math.cos(Df)*Math.cos(sh))},uSunE:{value:St(7.2,3.15,1.35).multiplyScalar(.86/Math.PI)},tSky:{value:null},tSkyD:{value:null},tProbe:{value:null},tShR:{value:null},tShG:{value:null},tShB:{value:null},tSunV:{value:null},uBd:{value:Array.from({length:52},()=>new ne)},uZn:{value:new ne(1e6,0,0,0)},tRt:{value:null},uS0:{value:0},uElev:{value:0},uCamZ:{value:0},uMir:{value:0},uDay:{value:0},uTime:{value:0},uHead:{value:0},uFog:{value:1},uBike:{value:new ne},uBikeR:{value:new ne},tShadow:{value:null},uShM:{value:new Ot},uRes:{value:new $t(1,1)},uTail:{value:new ne},uLamp:{value:new ne(0,0,0,0)},uLampD:{value:new $t(0,1)},tDyn:{value:null},uDynM:{value:new Ot},uDynK:{value:0},uOc:{value:Array.from({length:20},()=>new ne(0,9e3,0,0))}};var Sr={day:{n:"Day",az:122,el:50,e:[10.6,10,9],exp:.9,lamp:0,pre:"d_",sh:[-36,36,20,-20]},sunset:{n:"Sunset",az:38,el:5.5,e:[7.2,3.15,1.35],exp:.94,lamp:1.5,pre:"",sh:[-36,36,6.5,-6.5]}};function Nf(i){let t=i.az*Math.PI/180,e=i.el*Math.PI/180;Vt.uSunD.value.set(Math.sin(t)*Math.cos(e),Math.sin(e),-Math.cos(t)*Math.cos(e)),Vt.uSunE.value.set(...i.e).multiplyScalar(.86/Math.PI),Vt.uDay.value=i.pre?1:0}var Ve=`uniform vec4 uBd[52]; uniform float uCamZ; 
 vec3 bend(vec3 p){ float f=clamp((uCamZ-p.z+40.)/14.,0.,50.); int i=int(f); f-=float(i); vec4 a=uBd[i],b=uBd[i+1]; float h=f*f*(3.-2.*f); vec2 o=mix(a.xz,b.xz,h)+14.*(a.yw*(f*f*f-2.*f*f+f)+b.yw*(f*f*f-f*f)); return vec3(p.x+o.x,p.y+o.y,p.z); }`,ah="uniform highp sampler2D tRt; uniform float uS0; vec4 zw(float z,out float h){ float f=clamp((uS0-z)/8.,0.,2046.); int i=int(f); f-=float(i); h=mix(texelFetch(tRt,ivec2(i,1),0).r,texelFetch(tRt,ivec2(i+1,1),0).r,f); return mix(texelFetch(tRt,ivec2(i,0),0),texelFetch(tRt,ivec2(i+1,0),0),f); }",Ge="vec4 place(vec3 w){ if(uMir>.5) w.y=-.30-w.y; return projectionMatrix*viewMatrix*vec4(bend(w),1.); }",Je=`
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
`,Pe="precision highp float; precision highp sampler2DArray; precision highp sampler3D;",rh=`
#ifdef DAY
#define uMir 0.
#define uDay 1.
#else
uniform float uMir,uDay;
#endif
`;function Ie(i){let t=new Ue({glslVersion:null,...i,vertexShader:"precision highp float;"+rh+i.vertexShader.replace(/uniform float uMir; ?/,""),fragmentShader:i.fragmentShader.startsWith(Pe)?Pe+rh+i.fragmentShader.slice(Pe.length):rh+i.fragmentShader,uniforms:{...Vt,...i.uniforms}}),e=()=>Vt.uDay.value>.5?"day":"dusk";return t.customProgramCacheKey=e,t.onBeforeCompile=n=>{e()==="day"&&(n.vertexShader=`#define DAY
`+n.vertexShader,n.fragmentShader=`#define DAY
`+n.fragmentShader)},t}var kf=`attribute vec4 pos; attribute vec4 nrm; attribute vec2 uv0,luv; attribute vec4 col; attribute vec4 iA; attribute vec2 iB; uniform float uSc; uniform vec3 uOff; ${Ve} ${Ge} varying vec3 vP,vN,vRel; varying vec2 vU,vL; varying vec4 vC; flat varying float vM; flat varying vec2 vB;
 void main(){ vec3 p=(pos.xyz*uSc+uOff)*iB.y; if(iB.x>=0.&&p.y<.03) p.y-=2.8; /* walls go down into the ground, also where it falls away to the beach */ vM=pos.w; float c=cos(iA.w),s=sin(iA.w); mat3 R=mat3(c,0.,-s, 0.,1.,0., s,0.,c); vec3 w=R*p+iA.xyz; w=vec3(w.x,w.y,w.z); vP=w; vN=R*nrm.xyz; vU=uv0; vL=luv; vC=col; vB=iB; vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w); }`,l1=`${Pe} varying vec3 vP,vN,vRel; varying vec2 vU,vL; varying vec4 vC; flat varying float vM; flat varying vec2 vB; uniform sampler2DArray tC,tN,tLm; uniform sampler2D tGr,tSg; ${Je}
 const float TL[8]=float[8](2.,2.,1.,1.,1.,1.,1.,.4); const vec3 NE[5]=vec3[5](vec3(1.,.055,.30),vec3(.03,.72,1.),vec3(1.,.33,.03),vec3(.10,1.,.22),vec3(1.,.80,.58));
 void main(){ if(uMir>.5&&vP.y<-.17) discard; int m=int(vM+.5); vec3 N=normalize(vN); vec3 V=-normalize(uMir>.5?vec3(vRel.x,-vRel.y,vRel.z):vRel); if(!gl_FrontFacing&&m==13) N=-N; vec3 Ng=N; vec3 tint=vC.rgb*2.; float A=vC.a; if(vB.x>=0.&&m<2){ int h=int(fract(vB.x)*4.+.1); tint*=h==0?vec3(1.):h==1?vec3(.80,.98,1.10):h==2?vec3(1.10,.88,.80):vec3(.92,1.06,.84); } vec3 base=tint; float r=.6,me=0.; float ao=1.; vec3 em=vec3(0.);
  if(m>=16&&m<=20){ float f=pow(1.-abs(dot(N,V)),1.5); vec3 c=NE[m-16]; float dv=length(vRel); em=mix(mix(c,vec3(1.),.62),c,smoothstep(.0,.55,f))*mix(9.,3.,smoothstep(40.,160.,dv))*(uMir>.5?.66:1.)*mix(1.,.13,uDay); gl_FragColor=vec4(fogged(em,vRel,vP.y),1.); return; }
  if(m==15){ gl_FragColor=vec4(fogged(vC.rgb*mix(8.,1.1,uDay)*mix(.62,.30,smoothstep(40.,160.,length(vRel))),vRel,vP.y),1.); return; }
  vec2 uv=vU*(m==8?1./16384.:1./512.);
  if(m<8){ vec2 u=uv/TL[m]; float l=float(m); vec3 c=texture(tC,vec3(u,l)).rgb; vec4 n=texture(tN,vec3(u,l)); vec4 g=texture2D(tGr,vec2(uv.x,uv.y-1.)*.25); base=c*tint; float kr=(m==7||m==3)?.45:1.; float kg=m==7?0.:m==3?.4:m==4?.5:m==5?.6:1.; float f=min(A*(.22+1.5*g.r)*kr+A*A*g.g*.55*kg,.93); base=mix(base,base*vec3(.17,.145,.115),f); r=clamp(n.b+.12*f,.05,1.);
   // the end wall of a row is in full view: small shuttered windows, a line at each floor, a darker foot
   if(vB.x>=0.&&m<2&&abs(Ng.z)>.92&&abs(vP.x)>11.3){ vec2 e=vec2(abs(vP.x)-11.3,vP.y-.2); float px=fwidth(e.y)+.004; float fy=mod(e.y,3.3),wx=mod(e.x,3.1),id=floor(e.y/3.3)+floor(e.x/3.1)*3.; base*=mix(1.,.72,smoothstep(.09+px,.09,abs(fy-.12)))*mix(.62,1.,smoothstep(.2,.9,vP.y)); vec2 q=abs(vec2(wx-1.45,fy-1.75))-vec2(.52,.70); float w=max(q.x,q.y); float fr=smoothstep(.10+px,.10,w)*step(.0,e.y),gl=smoothstep(px,0.,w)*step(0.,e.y); vec3 fc=mix(vec3(.62,.58,.50),vec3(.40,.34,.26),fract(vB.x*3.7+.2)); base=mix(base,fc,fr); vec3 sh=mix(vec3(.05,.10,.11),vec3(.16,.09,.05),step(.5,fract(id*.37+vB.x*.31))); sh*=.65+.35*step(.35,fract(vP.y*9.)); base=mix(base,sh,gl); base*=1.-.45*smoothstep(.45,.0,fy-2.55)*step(2.55,fy)*step(abs(wx-1.45),.75)*.6; }
   vec3 q0=dFdx(vRel),q1=dFdy(vRel); vec2 s0=dFdx(uv),s1=dFdy(uv); vec3 nv=N; if(uMir>.5) nv.y=-nv.y; vec3 a=cross(q1,nv),b=cross(nv,q0); vec3 T=a*s0.x+b*s1.x,B=a*s0.y+b*s1.y; float iv=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-12)); vec2 t=(n.rg*2.-1.)*vec2(1.,-1.); vec3 nn=normalize(T*iv*t.x+B*iv*t.y+nv*sqrt(max(1.-dot(t,t),.05))); if(uMir>.5) nn.y=-nn.y; N=nn; }
  else if(m==8){ vec3 c=texture2D(tSg,uv).rgb; vec4 g=texture2D(tGr,uv*2.); base=c*tint; base*=1.-.6*min(A*(.2+g.r),.8); r=.42; }
  else { base=mix(base,base*vec3(.5,.45,.38),A*.6); if(m==9){ r=.16; me=1.; } else if(m==10){ r=.42; me=.9; } else if(m==11) r=.42; else if(m==12) r=.7; else if(m==13) r=.5; else if(m==14) r=.05; }
  vec3 E; float S; if(vB.x>=0.){ vec4 L=texture(tLm,vec3(vL.x,vL.y,floor(vB.x))); E=max(L.rgb*L.rgb*3.,irr(vP,N)*.26); S=L.a*dyn(vP); float gl=max(dot(Ng,uSunD),.12); S=min(S/gl,1.1)*max(dot(N,uSunD),0.); } else { E=irr(vP,N)*(.55+.45*smoothstep(0.,.5,vP.y)); S=sunAt(vP)*max(dot(N,uSunD),0.); if(m==13) S=max(S,sunAt(vP)*.35*max(dot(-N,uSunD),0.)); }
  float nv=max(dot(N,V),.02); vec3 f0=mix(vec3(.04),base,me); vec3 dc=base*(1.-me); float r2=r; 
  vec3 c=dc*(E+uSunE*S+tailL(vP,N)); float fd=smoothstep(45.,150.,length(vRel)); r2=mix(r2,max(r2,.62),fd); if(vB.x<0.&&vP.y<.08) r2=max(r2,.72); vec3 R=reflect(-V,N); vec2 eb=envB(r2,nv); float occ=clamp(dot(E,vec3(.5))*2.6,0.,1.); if(r2<.72||me>.1) c+=probe(vP,R,r2)*(f0*eb.x+eb.y)*mix(occ,1.,.35); c+=uSunE*3.14159*sunSpec(N,V,f0,r2,S);
  gl_FragColor=vec4(fogged(c,vRel,vP.y),1.); }`,h1=`${Pe} varying vec3 vP,vN,vRel; varying vec2 vU,vL; varying vec4 vC; flat varying float vM; flat varying vec2 vB; ${Je} void main(){ if(uMir>.5&&vP.y<-.17) discard; vec3 N=normalize(vN),V=-normalize(uMir>.5?vec3(vRel.x,-vRel.y,vRel.z):vRel); if(dot(N,V)<0.) N=-N; N=normalize(N+.012*vec3(sin(vP.y*5.+vP.z*2.),sin(vP.z*4.1),0.)); float f=.04+.96*pow(1.-max(dot(N,V),0.),5.); vec3 R=reflect(-V,N); vec3 c=probe(vP,R,.03)*f*1.1+uSunE*3.14*sunSpec(N,V,vec3(.04),.09,max(dot(N,uSunD),0.))*sunAt(vP); gl_FragColor=vec4(fogged(c,vRel,vP.y)*1.,min(f+.10,1.)); }`,Uf=256;function Ff(i,t){let e={tC:{value:t.c},tN:{value:t.n},tLm:{value:t.lm},tGr:{value:t.gr},tSg:{value:t.sg}},n={},s=new Ee;s.matrixAutoUpdate=!1;for(let r in i.h.mesh){let a=i.h.mesh[r],o=(m,f,M,v=Zt)=>new v(i.get(m),f,M),c={pos:o(a.pos,4,!1),nrm:o(a.nrm,4,!0),uv0:o(a.uv,2,!1),luv:o(a.luv,2,!0),col:o(a.col,4,!0)},l=m=>{let f=new Sn;for(let T in c)f.setAttribute(T,c[T]);f.setAttribute("position",c.pos);let M=i.get(m);if(!M.length)return null;f.setIndex(new Zt(M,1));let v=new Ke(new Float32Array(Uf*4),4),b=new Ke(new Float32Array(Uf*2),2);return v.setUsage(Tn),b.setUsage(Tn),f.setAttribute("iA",v),f.setAttribute("iB",b),f.instanceCount=0,f},h={...e,uSc:{value:a.sc},uOff:{value:new G(...a.off)}},d=Ie({vertexShader:kf,fragmentShader:l1,uniforms:h,side:r[0]==="b"&&r.length===2?Kn:te}),u=Ie({vertexShader:kf,fragmentShader:h1,uniforms:h,transparent:!0,depthWrite:!1,side:te,blending:Qn,blendSrc:En,blendDst:Dn}),p=n[r]={h:a,set:[]};p.L=[],p.e=[];let g=(m,f,M)=>{let v=new ie(m,f);return v.frustumCulled=!1,v.matrixAutoUpdate=!1,v.renderOrder=M,s.add(v),{q:v,a:m.attributes.iA,b:m.attributes.iB,n:0}},y=-1;a.lo.forEach((m,f)=>{if(!m||m[0]===y)return;y=m[0];let M=l(m);M&&(p.L.push(g(M,d,1)),p.e.push(i.h.err[f]))});{let m=l(a.glass);p.glass=m&&g(m,u,6)}}return{group:s,kinds:n,uni:e}}var zf=(i,t,e)=>i<t?t:i>e?e:i,oh=(i,t,e)=>i+(t-i)*e,Un=(i,t,e)=>(e=zf((e-i)/(t-i),0,1),e*e*(3-2*e));var u1=[[-9.35,7.96],[-9.6,8.7],[-6.95,7.02],[-6.32,6.32],[-9.35,9.35]],di={sunset:{name:"Monsoon Coast",seg:[[0,6,"Seafront"],[1,9,"Palm Mile"],[2,10,"Red Cliffs"],[3,4,"Estuary Bridge"],[4,5,"Lamp Bazaar"],[1,8,"Long Beach"],[0,9,"Lighthouse Point"]],start:52,len:11400,seed:5,tune:"sunset",note:"Seafront to lighthouse, a bit of everything.",hard:2},cliffs:{name:"Red Cliff Run",seg:[[1,4,"Fishing Beach"],[2,13,"Red Cliffs"],[3,3,"Gorge Bridge"],[2,12,"Old Quarry Pass"],[1,6,"Shell Beach"]],start:52,len:8760,seed:23,tune:"cliffs",note:"Two long climbs, blind crests and bends.",hard:3},lamps:{name:"Harbour Dash",seg:[[0,7,"Harbour Street"],[4,9,"Lamp Bazaar"],[3,3,"Ferry Bridge"],[0,6,"Customs Road"],[4,8,"Spice Market"],[1,6,"Lighthouse Beach"]],start:52,len:9e3,seed:41,tune:"lamps",note:"Narrow and busy. Watch the autos.",hard:2},pier:{name:"Coconut Mile",seg:[[0,6,"Old Pier"],[1,15,"Coconut Mile"],[0,10,"Boatyard Road"]],start:52,len:7080,seed:67,tune:"sunset",note:"Fast and open, with town at both ends.",hard:1},goat:{name:"Goat Pass",seg:[[1,6,"Turtle Beach"],[2,12,"Goat Pass"],[1,7,"Net Menders Bay"],[0,8,"Ferry Town"]],start:52,len:7560,seed:89,tune:"cliffs",note:"One long climb, then flat out to town.",hard:2},market:{name:"Market Run",seg:[[0,6,"Clock Tower Road"],[4,12,"Night Market"],[3,4,"Tide Bridge"],[2,8,"Salt Hill"],[1,6,"Drift Beach"]],start:52,len:8280,seed:101,tune:"lamps",note:"Stalls, autos and nowhere to hide.",hard:2},twins:{name:"Two Bridges",seg:[[1,7,"Heron Beach"],[2,7,"Windy Neck"],[3,5,"First Bridge"],[0,8,"Island Road"],[4,6,"Fish Market"],[3,5,"Second Bridge"],[2,6,"Signal Hill"],[1,5,"Beacon Beach"]],start:52,len:11400,seed:131,tune:"sunset",note:"Nothing on a bridge but you, the rail and them.",hard:3},cloud:{name:"Cloud Road",seg:[[1,4,"Quiet Beach"],[2,16,"Cloud Road"],[3,4,"Ravine Bridge"],[2,14,"Thunder Steps"],[1,6,"Landing Beach"]],start:52,len:10200,seed:157,tune:"cliffs",note:"Bends all the way up, and all the way down.",hard:3},home:{name:"The Long Way Home",seg:[[0,6,"Mill Road"],[4,9,"Rope Bazaar"],[3,3,"Canal Bridge"],[2,12,"Red Shoulder"],[1,11,"Endless Beach"],[0,7,"Home Street"]],start:52,len:11160,seed:173,tune:"lamps",note:"A bit of everything, and the patrol knows it well.",hard:3},whole:{name:"The Whole Coast",seg:[[0,7,"Seafront"],[1,9,"Palm Mile"],[2,13,"Red Cliffs"],[3,5,"Great Bridge"],[4,8,"Lamp Bazaar"],[1,8,"Long Beach"],[0,9,"Lighthouse Point"]],start:52,len:13800,seed:199,tune:"sunset",note:"The last race. Every kind of road there is.",hard:3}},Ro=class{constructor(t){Object.assign(this,t),this.S=[];let e=0;for(let[p,g,y]of t.seg)this.S.push({z:p,a:e*240,b:(e+g)*240,name:y}),e+=g;this.cells=e,this.total=e*240,this.end=this.start+this.len;let n=this.n=this.total/2+2,s=this.K=new Float32Array(n),r=this.H=new Float32Array(n),a=t.seed*7919,o=()=>(a=a*16807%2147483647)/2147483647,c=(p,g,y)=>{for(let m=Math.floor(p/2);m*2<p+g&&m<n;m++)if(m>=0){let f=(m*2-p)/g;s[m]+=y*Un(0,.3,f)*(1-Un(.7,1,f))}},l=1,h=0,d=(p,g,y)=>{let m=Math.abs(h)>.16?-Math.sign(h):l;c(p,g,m*y),h+=m*y*g*.7,l=-m};for(let p of this.S){let g=p.a+(p.a?60:330),y=p.b-40;for(;g<y;){let[m,f,M,v,b,T]={0:[110,230,130,210,.0012,.0022],1:[260,470,200,320,.0013,.0024],2:[30,100,140,230,.0022,.0036],3:[900,900,1,1,0,0],4:[90,170,90,150,.0016,.0028]}[p.z],S=oh(M,v,o());if(g+S>y)break;d(g,S,oh(b,T,o())),g+=S+oh(m,f,o())}}for(let p=0;p<n;p++){let g=p*2;r[p]=0;for(let y of this.S){let m=g-y.a,f=y.b-y.a;y.z===1&&(r[p]+=1.1*(Math.sin(g*.021)*.5+Math.sin(g*.0092+1))*Un(0,160,m)*(1-Un(f-160,f,m))),y.z===2&&(r[p]+=25*Un(-40,f*.42,m)*(1-Un(f*.55,f+40,m))+1.3*Math.sin(m*.034)*Un(60,260,m)*(1-Un(f-260,f-60,m))),y.z===3&&(r[p]+=4.2*Un(-90,f*.5,m)*(1-Un(f*.5,f+90,m))+3.5*Un(-200,20,m)*(1-Un(f-20,f+190,m)))}}let u=(p,g,y)=>{for(let m=Math.floor(p/2);m*2<p+g;m++)m>=0&&m<n&&(r[m]+=y*.5*(1-Math.cos(Math.PI*2*(m*2-p)/g)))};this.humps=[];for(let p of this.S){let g=p.z===1?[.34,.72]:p.z===2?[.5]:[];for(let y of g){let m=p.a+(p.b-p.a)*y;u(m,52,1.45),this.humps.push(m+26)}}for(let p=0;p<3;p++){let g=r[0];for(let y=1;y<n-1;y++){let m=r[y];r[y]=g*.25+m*.5+r[y+1]*.25,g=m}}}g(t,e){let n=zf(e/2,0,this.n-1.001),s=n|0;return t[s]+(t[s+1]-t[s])*(n-s)}curv(t){return this.g(this.K,t)}height(t){return this.g(this.H,t)}slope(t){return(this.g(this.H,t+2)-this.g(this.H,t-2))/4}conv(t){return(this.g(this.H,t+3)+this.g(this.H,t-3)-2*this.g(this.H,t))/9}at(t){for(let e of this.S)if(t<e.b)return e;return this.S[this.S.length-1]}zone(t){return this.at(Math.max(0,t)).z}lim(t){return u1[this.zone(t)]}weights(t){let e=[0,0,0,0,0];for(let n of this.S){let r=(n.a?Un(n.a-22,n.a+22,t):1)*(n.b<this.total?1-Un(n.b-22,n.b+22,t):1);e[n.z]+=r}return e}},ra=i=>{let t=di[i]||di.sunset;return Xt.k!==i&&(Xt.k=i,Xt.r=new Ro(t)),Xt.r},Xt={k:"sunset",r:new Ro(di.sunset)},An=i=>Xt.r.curv(i),aa=i=>Xt.r.slope(i),ch=i=>Xt.r.conv(i),Co=i=>Xt.r.lim(i),lh=i=>Xt.r.height(i);function Bf(i){let t=[],e=[],n=[],s=(l,h,d,u,p,g=1)=>{for(let y=0;y<76;y++)for(let m=0;m<g;m++){let f=304-y*16,M=f-16,v=l+(h-l)*m/g,b=l+(h-l)*(m+1)/g,T=d+(u-d)*m/g,S=d+(u-d)*(m+1)/g,_=t.length/3;t.push(v,T,f,b,S,f,b,S,M,v,T,M),e.push(p,p,p,p),n.push(_,_+1,_+2,_,_+2,_+3)}},r=(l,h)=>{for(let d=1;d<l.length;d++)s(l[d-1],l[d],0,0,h(l[d-1],l[d]))};s(-5.8,5.8,-.15,-.15,0),s(-6.02,-5.83,-.03,-.03,0),s(5.83,6.02,-.03,-.03,0),r([-420,-230,-130,-75,-48,-33,-26],()=>5),r([-26,-22,-19,-16.5,-14,-12,-10.4,-9,-7.4,-6.7,-5.9],()=>1),r([5.9,6.7,7.8,9,10.2,12],()=>2),r([12,14,16,18.5,21,24,27,30,34,40,52],()=>3);for(let l of[-13.5,13.5])for(let h=0;h<76;h++){let d=304-h*16,u=d-16,p=t.length/3;t.push(l,0,d,l,0,u,l,8.2,u,l,8.2,d),e.push(4,4,4,4),n.push(p,p+1,p+2,p,p+2,p+3)}let a=new He;a.setAttribute("position",new ke(t,3)),a.setAttribute("k",new ke(e,1)),a.setIndex(n);let o=Ie({side:te,uniforms:{tAc:{value:i.ac},tAn:{value:i.an},tAh:{value:i.ah},tRm:{value:i.rm},tC:{value:i.c},tN:{value:i.n},tGr:{value:i.gr},tGl:{value:i.gl},tGs:{value:i.gs},tRef:{value:null},uZ0:{value:0},uNoRef:{value:0},uSmear:{value:0}},vertexShader:`attribute float k; uniform float uZ0; ${Ve} ${Ge} ${ah} varying vec3 vP,vRel; varying vec4 vZ; flat varying float vK; 
     void main(){ vec3 w=position; w.z+=uZ0; float H; vec4 q=zw(w.z,H); float town=1.-q.x-q.y-q.z-q.w; vZ=q; vK=k; float x=w.x;
      if(k>.5&&k<3.5){ float sea=-3.4-H; if(x>0.){ float beach=x<9.?0.:mix(-1.0,-2.0,smoothstep(9.,30.,x))-.9*smoothstep(28.,40.,x)-.8*smoothstep(40.,52.,x); beach=x<9.?0.:mix(beach,beach-H,smoothstep(9.,26.,x)); float grove=-1.1*smoothstep(8.4,14.,x)-.9*smoothstep(14.,30.,x)-.9*smoothstep(28.,40.,x)-.8*smoothstep(40.,52.,x); grove-=H*smoothstep(8.6,26.,x); float drop=mix(-.05*step(7.,x),sea,pow(smoothstep(8.8,24.,x),.8)); float water=x<6.8?0.:-14.; w.y=town*beach+q.x*grove+q.y*drop+q.z*water+q.w*0.; }
       else { float cut=x>-9.8?0.:mix(0.,10.1,smoothstep(-10.,-17.,x))+1.1*smoothstep(-19.,-26.,x); float water=x>-6.8?0.:-14.; w.y=q.y*cut+q.z*water; } }
      if(k>4.5){ w.y=q.x*(-.05+.25*sin(x*.11+w.z*.02)*smoothstep(-26.,-60.,x))+q.y*(11.2+3.*sin(w.z*.013+x*.02)*smoothstep(-26.,-90.,x))-14.*q.z-3.*(town+q.w); }
      if(k>3.5&&k<4.5){ float on=x<0.?town+q.w:q.w; w.y=mix(-22.,w.y,smoothstep(.85,.99,on)); }
      vP=w; vRel=bend(w)-cameraPosition; gl_Position=place(w); }`,fragmentShader:`${Pe} varying vec3 vP,vRel; varying vec4 vZ; flat varying float vK; uniform sampler2D tAc,tAn,tAh,tRm,tGr,tRef; uniform highp sampler2DArray tC,tN,tGl,tGs; uniform vec2 uRes; uniform float uNoRef,uSmear,uS0; uniform vec4 uOc[20]; ${Je}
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
      else if(vK<2.5){ vec2 u=q*.5; u.y=-u.y; vec3 c=texture(tC,vec3(u,3.)).rgb; vec3 n=texture(tN,vec3(u,3.)).rgb; vec4 g=texture2D(tGr,q*.13); vec3 tint=vK<1.5||vZ.w>.5?vec3(.62,.60,.56):vec3(.72,.62,.55); base=c*tint; float f=min(.55*(.2+g.r)*.5+.3*g.g*.6,.9); base=mix(base,base*vec3(.17,.145,.115),f); vec2 t=n.rg*2.-1.; wet=smoothstep(.45,.85,g.g*.7+vn(q*.4)*.5)*(1.-uDay); r=mix(n.b,.22,wet*.8); base*=mix(1.,.55,wet); N=normalize(vec3(-t.y,1.4,-t.x)); f0=vec3(.035); float wild=vZ.x+vZ.y; if(wild>.01){ vec3 b2; float r2; vec3 n2; earth(q,b2,r2,n2); float e=smoothstep(.25,.75,wild+(vn(q*1.3)-.5)*.5); base=mix(base,b2,e); r=mix(r,r2,e); n2=normalize(vec3(n2.x*mix(.30,1.,uDay),n2.y,n2.z*mix(.30,1.,uDay))); /* a low sun would turn every little dip into a black blot */ N=normalize(mix(N,n2,e)); } if(vZ.z>.5){ base=c*vec3(.55,.52,.46)*.8; } }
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
      gl_FragColor=vec4(fogged(c,vRel,vP.y),keep); }`}),c=new ie(a,o);return c.frustumCulled=!1,c.renderOrder=2,c}function Of(i){let t=Ie({side:te,uniforms:{tC:{value:i.c},tN:{value:i.n},tGr:{value:i.gr}},vertexShader:`attribute vec3 nr; uniform float uS0; ${Ve} ${Ge} varying vec3 vP,vRel,vN; varying vec2 vU; void main(){ vec3 w=position; vU=vec2(abs(nr.z)>.5?w.x:-w.z,w.y); w.z+=uS0; vP=w; vN=nr; vRel=bend(w)-cameraPosition; gl_Position=place(w); }`,fragmentShader:`${Pe} varying vec3 vP,vRel,vN; varying vec2 vU; uniform highp sampler2DArray tC,tN; uniform sampler2D tGr; ${Je} void main(){ if(uMir>.5&&vP.y<-.17) discard; float q=step(vP.y,-.03); vec2 u=vec2(vU.x,-vU.y)*.33; vec3 c=texture(tC,vec3(u,mix(0.,1.,q))).rgb; vec4 g=texture2D(tGr,vU*vec2(.11,-.11)); vec3 n=texture(tN,vec3(u,mix(0.,1.,q))).rgb; float br=0.; vec2 b=vU/vec2(.24,.09); b.x+=mod(floor(b.y),2.)*.5; vec2 f=abs(fract(b)-.5); br=max(smoothstep(.40,.46,f.x),smoothstep(.34,.44,f.y)); float bare=smoothstep(.45,.62,g.g*.7+.35*smoothstep(3.,0.,vP.y))*(1.-q); vec3 a=c*mix(vec3(.74,.60,.44),vec3(.40,.37,.33),q); a=mix(a,mix(vec3(.30,.115,.07),vec3(.36,.32,.27),br),bare); a*=1.-.62*min(g.r+.4*g.g,1.); a*=1.-.55*smoothstep(-1.5,-3.,vP.y); vec3 N=normalize(vN+vec3(n.r-.5,n.g-.5,0.)*.7); vec3 V=normalize(vRel); if(dot(N,V)>0.) N=-N; float S=mix(.0,1.,uDay)*smoothstep(-.1,.2,dot(vN,uSunD)*sign(dot(vN,-V))); vec3 E=irr(vec3(clamp(vP.x,-9.,9.),clamp(vP.y,.2,4.),vP.z),N)*1.1; gl_FragColor=vec4(fogged(a*(E+uSunE*S*max(dot(N,uSunD),0.)),vRel,vP.y),1.); }`}),e=new ie(new He,t);return e.frustumCulled=!1,e.matrixAutoUpdate=!1,e.set=n=>{let s=[],r=[],a=(c,l,h,d,u)=>{for(let p of[c,l,h,c,h,d])s.push(...p),r.push(...u)};n.S.forEach((c,l)=>{if(c.z===3)for(let[h,d]of[[c.a,n.S[l-1]],[c.b,n.S[l+1]]]){if(!d||d.z!==0&&d.z!==4)continue;let u=-h+(h===c.a?.06:-.06),p=[0,0,h===c.a?-1:1];for(let g of d.z===4?[-1,1]:[-1])a([g*10.02,-.6,u],[g*19.5,-.6,u],[g*19.5,8.4,u],[g*10.02,8.4,u],p);for(let g of d.z===4?[-1,1]:[-1])a([g*6.1,-14,u],[g*70,-14,u],[g*70,0,u],[g*6.1,0,u],p)}}),e.geometry.dispose();let o=e.geometry=new He;o.setAttribute("position",new ke(s,3)),o.setAttribute("nr",new ke(r,3)),o.boundingSphere=new Fi(new G,1e6),e.visible=s.length>0},e}function Hf(){let i=new gr(1,1,60,106),t=i.attributes.position;for(let s=0;s<t.count;s++){let r=t.getX(s)+.5,a=t.getY(s)+.5;t.setXYZ(s,r<.3?-5200*((.3-r)/.3)**2.6+6:6+5200*((r-.3)/.7)**3.4,-2.45,a<.16?220+4200*((.16-a)/.16)**2.2:220-5200*((a-.16)/.84)**2.4)}i.computeVertexNormals();let e=Ie({side:te,uniforms:{uSun0:{value:1}},vertexShader:`${Ve} ${Ge} ${ah} uniform float uElev; varying float vOp; varying vec3 vP,vRel; void main(){ vec3 w=position; w.z+=uCamZ; vP=w; float H; vec4 q=zw(w.z,H); vOp=q.z+q.y; vec3 b=bend(vec3(w.x,w.y,max(w.z,uCamZ-650.))); b.z=w.z; b.y=w.y-uElev; vRel=b-cameraPosition; if(uMir>.5){ gl_Position=vec4(2.,2.,2.,1.); return; } gl_Position=projectionMatrix*viewMatrix*vec4(b,1.); }`,fragmentShader:`${Pe} varying vec3 vP,vRel; varying float vOp; ${Je} float hs(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); } vec3 nd(vec2 p){ vec2 i=floor(p),f=fract(p); vec2 u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.); float a=hs(i),b=hs(i+vec2(1,0)),c=hs(i+vec2(0,1)),d=hs(i+vec2(1,1)); return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y,du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx)); }
     void main(){ float d=length(vRel); vec3 V=-vRel/d; vec2 p=vec2(vP.x,vP.z); vec2 s=vec2(0.); float h=0.; float a=.55,f=.055; vec2 w=vec2(-.9,.25); for(int i=0;i<7;i++){ float fw=smoothstep(.9,.25,f*d*.0032); if(fw<=0.) break; vec3 n=nd(p*f*vec2(1.6,.7)+w*uTime*(.5+.12*float(i))+float(i)*17.); h+=(n.x-.5)*a; s+=n.yz*vec2(1.6,.7)*a*f*fw; a*=.52; f*=1.93; p=mat2(.86,.5,-.5,.86)*p; w=w.yx*vec2(1.,-1.); }
      float vr=.035+.10*smoothstep(20.,700.,d); vec3 N=normalize(vec3(-s.x*1.5,1.,-s.y*1.5)); float nv=max(dot(N,V),.0); float F=.02+.98*pow(1.-nv,5.); F=mix(F,mix(.42,.20,uDay),smoothstep(60.,900.,d)*.75); vec3 R=reflect(-V,N); R.y=abs(R.y)+vr*.8; vec3 c=skyLow(normalize(R))*F*mix(1.,.72,uDay); float sh=max(smoothstep(33.,64.,vP.x+h*5.),clamp(vOp,0.,1.)); c+=mix(mix(vec3(.13,.115,.085),vec3(.012,.040,.045),sh),mix(vec3(.20,.62,.60),vec3(.022,.24,.40),sh),uDay)*(.8+.5*h)*(1.-F); vec3 Ns=N; vec3 H=normalize(V+uSunD); float al=vr*vr*1.4+.004; float sp=dGGX(max(dot(Ns,H),0.),sqrt(al)*1.05); c+=uSunE*3.14*min(sp*.05,14.)*(.35+.65*pow(1.-max(dot(V,H),0.),2.));
      // surf: three lines of broken white running in
      float fo=0.; for(int i=0;i<3;i++){ float t=fract(uTime*.045+float(i)*.333); float x=mix(72.,34.,t)+nd(vec2(vP.z*.03,float(i)*9.+floor(uTime*.045+float(i)*.333))).x*9.+nd(vec2(vP.z*.16,float(i)*5.)).x*2.; float k=vP.x-x; float n=nd(vP.xz*vec2(1.3,.8)+uTime*.2).x*.6+nd(vP.xz*4.).x*.4; fo=max(fo,(smoothstep(-.4,.2,k)*smoothstep(5.+6.*t,0.,k)*smoothstep(.30,.75,n+smoothstep(3.,0.,k)*.5))*smoothstep(0.,.25,t)*smoothstep(1.,.85,t)); } c=mix(c,mix(vec3(.86,.70,.72)*.75+uSunE*.10,vec3(2.),uDay),fo*.9*smoothstep(500.,60.,d)*(1.-clamp(vOp*1.5,0.,1.))); gl_FragColor=vec4(fogged(c,vRel,0.),1.); }`}),n=new ie(i,e);return n.frustumCulled=!1,n.renderOrder=3,n}function Vf(){let i=Ie({side:te,depthWrite:!1,vertexShader:"uniform float uMir; varying vec3 v; void main(){ v=position; vec3 p=position; if(uMir>.5) p.y=-p.y; vec4 q=projectionMatrix*vec4(mat3(viewMatrix)*p,1.); gl_Position=q.xyww; }",fragmentShader:`${Pe} varying vec3 v; uniform sampler2D tSkyD; ${Je}
   float h11(float n){ return fract(sin(n*127.1)*43758.5453); } float vn1(float x){ float i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(h11(i),h11(i+1.),f); }
   void main(){ vec3 d=normalize(v); float az=atan(d.x,-d.z)-uHead; float t=sqrt(asin(clamp(d.y,0.,1.))/1.5707963); vec3 c=skyLow(d); if(uMir<.5){ float dt=textureLod(tSkyD,vec2(az/6.2831853+.5,t),clamp(log2(4096./6.2831853*length(fwidth(d))*1.1),0.,3.)).r; dt=mix(dt,.5,uDay*(.25+.75*smoothstep(.36,.60,t))); c*=dt*dt*4.; } float s=dot(d,uSunD); float cl=1.; c+=mix(vec3(1.,.62,.32),vec3(1.),uDay)*smoothstep(.99988,.99994,s)*60.; c+=mix(vec3(1.,.50,.24),vec3(1.,.97,.9),uDay)*(1.6*pow(max(s,0.),2600.)+.9*pow(max(s,0.),420.)+.30*pow(max(s,0.),70.)); 
    // inland: three ranges of hills one behind the other, paler with distance, over the palms and across the water by the bridge
    { float a=az+uHead,e=d.y,w=fwidth(e)*1.2+1e-5,on=smoothstep(.02,-.22,a)*smoothstep(-3.0,-2.3,a); if(on>0.&&e<.13&&e>-.02) for(int i=0;i<3;i++){ float k=float(i),x=a*(5.5+k*2.6)+k*7.3; float n=0.,m=0.,am=.5,f=1.; for(int j=0;j<6;j++){ float q=vn1(x*f+float(j)*13.1); n+=am*(1.-abs(q*2.-1.)); m+=am; am*=.5; f*=2.07; } n/=m; n=mix(n*n*1.35,vn1(x*1.3+3.)*.8,.42); float hh=on*(mix(.105,.040,k*.5)*n+.004-.003*k); float mk=smoothstep(w,-w,e-hh);
      float rx=a*(60.-k*9.)+k*5.,ry=(hh-e)*70.; float g1=vn1(rx+ry*.8),g2=vn1(rx*2.3-ry*1.6+9.),lit=clamp(.55+.8*(g1-.5)+.5*(g2-.5),0.,1.); vec3 gr=mix(mix(vec3(.10,.075,.11),vec3(.20,.12,.11),lit),mix(vec3(.030,.085,.055),vec3(.20,.27,.11),lit),uDay)*mix(.7,1.35,uDay); float hz=mix(mix(.80,.58,k*.5),mix(.68,.34,k*.5),uDay); hz=min(hz+.22*smoothstep(.02,0.,e),.95); c=mix(c,mix(gr,c,hz),mk); }
      if(on>0.&&e<.03&&e>-.02){ float x=a*150.; float hh=on*(.0075+.0050*vn1(x*.21)+.0030*vn1(x*1.3+4.)+.0014*vn1(x*4.1)); float mk=smoothstep(w,-w,e-hh); vec3 gr=mix(vec3(.05,.04,.06),mix(vec3(.030,.070,.028),vec3(.13,.20,.06),vn1(x*2.1+e*900.)*smoothstep(-.004,.012,e)),uDay); c=mix(c,mix(gr,c,mix(.45,.22,uDay)),mk); } } // the edge of the plantations
    // far headland, a lighthouse and the first lights over there
    float a=az+uHead; float hh=0.; { float x=a*24.; float n=sin(x*.9+1.)*.5+sin(x*2.3)*.3+sin(x*5.7+2.)*.12+sin(x*13.)*.05; hh=(.0135+.0075*n)*smoothstep(.30,.02,a)*smoothstep(-.9,-.55,a); hh+=.0022*smoothstep(.7,.3,a)*smoothstep(-.3,.2,a)*(1.+.6*sin(x*9.)); } float e=d.y; float w=fwidth(e)*1.2+1e-5; float mk=smoothstep(w,-w,e-hh); float lx=abs(a-.155); float lt=smoothstep(.0011,.0008,lx)*smoothstep(.031,.0305,e); mk=max(mk,lt*step(0.,e)); vec3 hc=mix(mix(vec3(.16,.10,.17),vec3(.16,.30,.30),uDay),c,mix(.62,.45,uDay)); c=mix(c,hc,mk); if(e<hh&&e>0.){ vec2 g=vec2(a*420.,e*900.); vec2 i=floor(g); float r=fract(sin(dot(i,vec2(12.9,78.2)))*43758.5); if(r>.955&&uDay<.5) c+=vec3(1.,.62,.28)*smoothstep(.5,.1,length(fract(g)-.5))*1.6*(uMir>.5?0.:1.); } float bl=pow(max(sin(uTime*1.1),0.),24.); c+=(1.-uDay)*vec3(1.,.85,.6)*bl*3.*smoothstep(.004,0.,length(vec2(a-.155,e-.0315)));
    gl_FragColor=vec4(c,1.); }`}),t=new ie(new Mo(1,48,32),i);return t.frustumCulled=!1,t.renderOrder=4,t}function Gf(i,t){let e=new Ee,n=[],s=Ie({side:te,vertexShader:`attribute vec4 pos,nrm,col; attribute vec4 iA; attribute vec2 iB; uniform float uSc,uTime; uniform vec3 uOff; ${Ve} ${Ge} varying vec3 vP,vN,vRel,vC; varying float vW,vU,vH; flat varying float vM; void main(){ vec3 p=(pos.xyz*uSc+uOff)*iB.x; float c=cos(iA.w),s=sin(iA.w); mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c); vec3 w=R*p; float h=w.y; vW=col.a; vH=length(p.xz); float g=sin(uTime*.9+iA.x+iA.z*.13)*.5+sin(uTime*2.1+iA.z*.31)*.25; w.x-=(.10+.10*g)*pow(h/10.,2.); float k=vW; w+=vec3(-.32,.05,.10)*k*k*(.8+.6*g)+vec3(.05,.07,.05)*k*k*sin(uTime*vec3(5.1,4.3,6.2)+dot(p,vec3(1.7,.9,2.3))+iA.z); w+=iA.xyz; vP=w; vN=R*nrm.xyz; vM=nrm.w*127.; vC=col.rgb*col.rgb; vU=pos.w; vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w); }`,fragmentShader:`${Pe} varying vec3 vP,vN,vRel,vC; varying float vW,vU,vH; flat varying float vM; ${Je} void main(){ if(uMir>.5&&vP.y<-.17) discard; vec3 N=normalize(vN); vec3 V=-normalize(uMir>.5?vec3(vRel.x,-vRel.y,vRel.z):vRel); vec3 b=vC; float nl=dot(N,uSunD); if(!gl_FrontFacing&&vM>.5){ N=-N; nl=-nl; } vec3 E; float S; float low=smoothstep(3.2,.4,vP.y)*step(abs(vP.x),9.); E=mix(mix(vec3(.25,.155,.26)*(.85+.25*N.y)+vec3(.20,.075,.03)*max(N.x*.8-N.z*.6,0.),vec3(.26,.38,.60)*(.8+.4*N.y)+vec3(.20,.19,.13)*max(-N.y*.6+.4,0.),uDay),irr(vP,N),low); S=mix(1.,sunAt(vP),low); if(vP.x>9.) S*=smoothstep(-1.5,2.5,vP.y); vec3 c;
      if(vM<.5){ float g=fract(sin(dot(floor(vP.yy*vec2(30.,7.)),vec2(12.9,78.2)))*43758.5); b*=.8+.35*g; c=b*(E+uSunE*S*max(nl,0.)); }
      else { float deep=smoothstep(.1,2.6,vH); E*=mix(.22,.80,deep); S*=mix(.18,.80,deep); c=b*.68*(E+uSunE*S*max(nl,0.))+b*vec3(1.7,1.9,.7)*.34*(uSunE*S*max(-nl,0.)+E); float nv=max(dot(N,V),.03); vec3 R=reflect(-V,N); c+=skyLow(R)*(.03+.22*pow(1.-nv,5.))*.7*deep; c+=min(uSunE*3.14*sunSpec(N,V,vec3(.04),.46,max(nl,0.))*S,vec3(mix(1.6,.9,uDay)))*.6; }
      c*=mix(1.,.8,step(.5,vM)); gl_FragColor=vec4(fogged(c,vRel,vP.y),1.); }`}),r=3;for(let a=0;a<r;a++)for(let o=0;o<i.h.palm[a].length;o++){let c=i.h.palm[a][o],l=new Sn;l.setAttribute("pos",new Zt(i.get(c.pos),4)),l.setAttribute("position",l.attributes.pos),l.setAttribute("nrm",new Zt(i.get(c.nrm),4,!0)),l.setAttribute("col",new Zt(i.get(c.col),4,!0)),l.setIndex(new Zt(i.get(c.idx),1));let h=new Ke(new Float32Array(800),4),d=new Ke(new Float32Array(400),2);h.setUsage(Tn),d.setUsage(Tn),l.setAttribute("iA",h),l.setAttribute("iB",d),l.instanceCount=0;let u=s.clone();u.uniforms={...s.uniforms,uSc:{value:c.sc},uOff:{value:new G(...c.off)}};let p=new ie(l,u);p.frustumCulled=!1,p.renderOrder=1,e.add(p),(n[a]||=[])[o]=p}return{group:e,L:n,e:i.h.err}}function Wf(i){let t=[],e=[],n=[];for(let o of i){let c=o.length;for(let l=0;l<c;l++){let h=o[Math.max(0,l-1)],d=o[Math.min(c-1,l+1)];for(let u of[-1,1])t.push(...o[l]),e.push(d[0]-h[0],d[1]-h[1],d[2]-h[2],u);if(l){let u=t.length/3;n.push(u-4,u-3,u-2,u-3,u-1,u-2)}}}let s=new Sn;s.setAttribute("position",new ke(t,3)),s.setAttribute("d",new ke(e,4)),s.setIndex(n),s.setAttribute("iz",new Ke(new Float32Array(4),1)),s.instanceCount=0;let r=Ie({transparent:!0,depthWrite:!1,side:te,vertexShader:`attribute vec4 d; attribute float iz; uniform vec2 uRes; ${Ve} ${Ge} varying float a; varying vec3 vRel; void main(){ vec3 w=position; w.z+=iz; vec4 A=place(w),B=place(w+normalize(d.xyz)*.3); vec2 t=normalize((B.xy/B.w-A.xy/A.w)*uRes+1e-5); vRel=bend(w)-cameraPosition; float r=.011; float px=r*uRes.y*projectionMatrix[1][1]/A.w*.5; float w0=max(px,.7); a=min(px/w0,1.)*.95; A.xy+=vec2(-t.y,t.x)*d.w*w0/uRes*2.*A.w; gl_Position=A; }`,fragmentShader:`${Pe} varying float a; varying vec3 vRel; ${Je} void main(){ vec3 c=vec3(.012,.010,.012); gl_FragColor=vec4(fogged(c,vRel,8.),a); }`}),a=new ie(s,r);return a.frustumCulled=!1,a.renderOrder=5,a}function Po(i,t,e,n,s){let a=new Map,o=(v,b,T)=>(v+64)*16384+(b+64)*128+(T+64),c=i.length/3,l=e.length/3,h=new Float32Array(l*3),d=new Float32Array(l*3);for(let v=0;v<c;v+=c>9e3?3:c>3e3?2:1){let b=o(Math.floor(i[v*3]/.075),Math.floor(i[v*3+1]/.075),Math.floor(i[v*3+2]/.075)),T=a.get(b);T||a.set(b,T=[]),T.push(v)}for(let v=0;v<l;v++){let b=e[v*3],T=e[v*3+1],S=e[v*3+2],_=Math.floor(b/.075),E=Math.floor(T/.075),w=Math.floor(S/.075),x=-1,A=1e9;for(let R=0;R<12&&!(x>=0&&(R-1)*.075>Math.sqrt(A));R++)for(let N=-R;N<=R;N++)for(let I=-R;I<=R;I++)for(let k=-R;k<=R;k++){if(Math.max(Math.abs(N),Math.abs(I),Math.abs(k))!==R)continue;let U=a.get(o(_+N,E+I,w+k));if(U)for(let V of U){let F=(i[V*3]-b)**2+(i[V*3+1]-T)**2+(i[V*3+2]-S)**2;F<A&&(A=F,x=V)}}for(let R=0;R<3;R++)h[v*3+R]=x<0?e[v*3+R]:i[x*3+R]+t[x*3+R]*.016,d[v*3+R]=x<0?0:t[x*3+R]}let u=new Map,p=new Int32Array(l),g=0;for(let v=0;v<l;v++){let b=`${Math.round(e[v*3]*5e3)},${Math.round(e[v*3+1]*5e3)},${Math.round(e[v*3+2]*5e3)}`,T=u.get(b);T===void 0&&u.set(b,T=g++),p[v]=T}let y=new Float32Array(g*6),m=new Float32Array(g);for(let v=0;v<l;v++){let b=p[v];m[b]++;for(let T=0;T<3;T++)y[b*6+T]+=h[v*3+T],y[b*6+3+T]+=d[v*3+T]}for(let v=0;v<g;v++)for(let b=0;b<6;b++)y[v*6+b]/=m[v];for(let v=0;v<7;v++){let b=new Float32Array(g*6),T=new Float32Array(g);for(let S=0;S<n.length;S+=3)for(let _=0;_<3;_++){let E=p[n[S+_]],w=p[n[S+(_+1)%3]];if(E!==w){T[E]++,T[w]++;for(let x=0;x<6;x++)b[E*6+x]+=y[w*6+x],b[w*6+x]+=y[E*6+x]}}for(let S=0;S<g;S++)if(T[S])for(let _=0;_<6;_++)y[S*6+_]=y[S*6+_]*.4+b[S*6+_]/T[S]*.6}let f=new Float32Array(l*3),M=new Int8Array(l*4);for(let v=0;v<l;v++){let b=p[v],T=e[v*3+1],S=Math.hypot(y[b*6+3],y[b*6+4],y[b*6+5])||1,_=E=>E<0?0:E>1?1:E*E*(3-2*E);for(let E=0;E<3;E++)f[v*3+E]=y[b*6+E]+y[b*6+3+E]/S*.006,M[v*4+E]=Math.round(y[b*6+3+E]/S*127);M[v*4+3]=Math.round(127*_((1.36-T)/.12)*_(1-s[v]*1.6))}return{fit:f,fn:M}}var Io="vec3 tuck(vec3 p,vec3 n){ float x=abs(p.x),t=((x-.21)*.14-(p.y-1.32)*.21)/.0637; return p-n*.020*smoothstep(-.64,-.44,t)*smoothstep(.90,.70,t)*smoothstep(.09,.13,x); }";var Ut=1/120,J=(i,t,e)=>i<t?t:i>e?e:i,Ht=(i,t,e)=>i+(t-i)*e,Gt=(i,t,e)=>(e=J((e-i)/(t-i),0,1),e*e*(3-2*e)),le=(i,t,e,n)=>t+(i-t)*Math.exp(-e*n),ei=i=>i<0?-1:1,Lo=i=>{let t=Math.floor(i),e=i-t,n=s=>{let r=Math.sin(s*127.1)*43758.5453;return r-Math.floor(r)};return Ht(n(t),n(t+1),e*e*(3-2*e))},qf=.9,uh=20,fn=[{n:"Street",t:"Balanced: leans in, holds the turn and comes upright when you let go",G:25,side:1.4,max:.8,turn:15,roll:3.9,w:20,on:.24,up:5.5,off:14,str:4.4,sc:9,vm:9.5,back:2.6,bend:.94,edge:.8,acc:13,brk:18,mu:.94,slide:.5,help:.75,lift:.34},{n:"Quick",t:"Light: tips in faster and turns harder, easiest to ride",G:34,side:1.2,max:.84,turn:18,roll:4.8,w:22,on:.28,up:6.5,off:16,str:5,sc:11,vm:11,back:3.4,bend:.96,edge:1,acc:17,brk:25,mu:1.1,slide:.3,help:.92,lift:.2},{n:"Raw",t:"Heavy: holds its line until you steer it back, slides out if you brake hard in a bend. For experts",G:12.5,side:1.02,max:.88,turn:13.5,roll:2.9,w:15,lean:1,on:.2,up:4.5,off:10,str:3.6,sc:7.8,vm:9.5,back:1.8,bend:.55,edge:.4,acc:10.5,brk:12.5,mu:1.32,slide:.9,help:.58,lift:.62}],f1=["s","d","y","psi","lean","yaw","pitch","cf","cr","bar","hang","tuck","v","spin","hf","hr","rpm"],hh=.5,Do=5.7,Tr=i=>Math.abs(i)>5.84?.15:0,oa=.48,ca=.52,d1=.43,la=14,Er=uh,Xf=.62,No=.62,ha=[0,.2,.37,.54,.71,.86,1.2],p1=[1.42,1.2,1.05,.96,.89,.84],ns=class{constructor(){this.obs=null,this.near=null,this.live=[],this.nb=[],this.nbS=1e9,this.ev=[],this.feel=fn[0],this.top=54,this.pull=1,this.han=1,this.wetAt=null,this.reset(20,.9,0),this.t=0,this.acc=0}reset(t,e,n){for(Object.assign(this,{s:t,y:e,d:e,psi:0,v:n,vx:0,lean:0,leanV:0,plan:0,r:0,beta:0,betaV:0,yaw:0,pitch:0,pitchV:0,tr:0,cf:.04,cr:.04,cfV:0,crV:0,bar:0,hang:0,tuck:.1,spin:this.spin||0,kap:0,lock:0,gear:0,rpm:.1,cut:0,wob:0,wobA:0,pud:0,brk:0,aL:0,h:0,hf:Tr(e),hr:Tr(e),gf:Tr(e),gb:Tr(e),lagT:0,air:!1,airT:0,hfV:0,hrV:0,side:Math.abs(e)>5.8?ei(e):0,boost:!1,down:null,over:0,use:0,rub:0,jolt:0,inp:0});this.gear<5&&n/this.top>ha[this.gear+1]*.95;)this.gear++;this.nbS=1e9,this.pr||={},this.save()}save(){for(let t of f1)this.pr[t]=this[t]}at(t,e){return Ht(this.pr[t],this[t],e)}update(t,e){for(this.acc+=Math.min(e,.1);this.acc>=Ut;)this.acc-=Ut,this.save(),this.step(t);return this.acc/Ut}fall(t,e,n,s,r){this.down||(this.down={why:t,vx:e,vs:n,n:s||[0,0],u:r||0,t:0},this.ev.push({type:"fall",why:t}))}shake(t){this.wobA=Math.min(1,Math.max(this.wobA,t))}shove(t,e=0,n=1){this.vx+=t,this.leanV+=t*.42*n,this.betaV+=t*e*.5,this.shake(Math.min(.8,Math.abs(t)*.14)),this.jolt=Math.max(this.jolt,Math.min(1,Math.abs(t)*.12))}step(t){this.t+=Ut;let e=this;if(e.down){e.down.t+=Ut;return}let n=e.feel,s=n.G,r=An(e.s),a=An(e.s+e.v*.3),o=aa(e.s),[c,l]=Co(e.s),h=e.hf-e.gf<.03?1:0,d=e.hr-e.gb<.03?1:0,u=e.air=!h&&!d,p=e.top*(t.boost?1.17:1),g=Gt(.6,5,e.v),y=Math.sin(e.psi),m=Math.cos(e.psi),f=Math.abs(e.lean),M=u?0:e.side?.1:e.wetAt?e.wetAt(e.s+.74,e.d+.74*y):0,v=u?0:e.side?.1:e.wetAt?e.wetAt(e.s-.7,e.d-.7*y):0;e.pud=Math.max(M,v);let b=n.mu*(1-.3*M),T=n.mu*(1-.3*v),S=h*Math.max(0,oa-e.tr)*J(1+e.cfV*.22,.6,1.25),_=Math.max(.02,d*(ca+e.tr))*J(1+e.crV*.22,.6,1.25),E=Er*n.side,w=Er*Math.abs(Math.tan(e.lean)),x=J(w*oa/(b*E*Math.max(S,.05)),0,.97),A=J(w*ca/(T*E*Math.max(_,.05)),0,.97),R=b*s*S*Math.sqrt(1-x*x),N=T*s*_*Math.sqrt(1-A*A);{let lt=e.v/e.top;e.cut=Math.max(0,e.cut-Ut),lt>ha[e.gear+1]*.985&&e.gear<5?(e.gear++,e.cut=.085,e.ev.push({type:"shift",up:1})):e.gear&&lt<ha[e.gear]*.8&&(e.gear--,e.ev.push({type:"shift",up:0}));let Q=e.gear?ha[e.gear]*.62:0;e.rpm=le(e.rpm,J((lt-Q)/(ha[e.gear+1]-Q)+e.kap*.35,0,1.12),26,Ut)}let I=.84+.22*Math.sin(Math.PI*J(e.rpm,.12,1)*.86),k=t.thr*n.acc*e.pull*p1[e.gear]*I*(t.boost?1.6:1)*(e.cut>0?.3:1),U=0;{let lt=1-Math.pow(J(e.v/p,0,1.4),2.2);lt<0?(U=Math.min(9,-k*lt),k=0):k*=lt}k*=1-n.help*Gt(n.lift*.55,n.lift,e.pitch+e.pitchV*.1),k>N?(e.kap=le(e.kap,J((k-N)/Math.max(N,2)*(1.3-n.help*.6),0,1.3),12,Ut),k=N*(1-.18*Math.min(1,e.kap))):e.kap=le(e.kap,0,14,Ut),e.brk=le(e.brk,t.brk,13,Ut);let V=0;if(e.brk>.01&&e.v>.1){let lt=n.brk*e.brk*(1-.38*n.help*Gt(.12,.55,f))*(1-n.help*Gt(.1,.24,-e.pitch-e.pitchV*.1)),Q=S/(S+_),ct=lt*Ht(.62,Q,n.help),vt=lt-ct,Ct=ct>R*1.02,Mt=vt>N*1.05;if(V=Math.min(ct,R)*(Ct?.88:1)+Math.min(vt,N)*(Mt?.75:1),e.lock=le(e.lock,Mt||Ct?1:0,10,Ut),e.tuckT=Ct&&f>.3&&n.help<.5?(e.tuckT||0)+Ut:0,e.tuckT>.28&&e.v>8){e.fall("slide",e.v*y,e.v*m);return}}else e.lock=le(e.lock,0,12,Ut);let F=k-U-V;u?F=-.4:t.thr||(F-=1.5+e.v*.042+1.6*e.rpm*(6-e.gear)/6),e.rub>0&&(F-=5*e.rub),F-=Math.abs(e.beta)*e.v*.16+(u?0:o*8),e.v=Math.max(0,e.v+F*Ut),e.v<.15&&!t.thr&&(e.v=0),e.aL=le(e.aL,e.v>.3?F:0,22,Ut),e.boost=!!t.boost,e.tr=le(e.tr,J(d1*e.aL/la,-.52,.8),15,Ut);{let lt=J(t.steer,-1,1),Q=ei(lt),ct=e.inp;if(Math.abs(lt)<.02)e.inp=Math.abs(ct)<n.off*Ut?0:ct-ei(ct)*n.off*Ut;else if(ct*Q<0)e.inp=ct+Q*(n.off+n.up)*Ut;else{let vt=Math.abs(lt),Ct=Math.abs(ct);e.inp=Q*(Ct<vt?Math.min(vt,Math.max(Ct,Math.min(vt,n.on))+n.up*Ut):Math.max(vt,Ct-n.off*Ut))}}let X=e.inp,j=Math.max(e.v,3),et=Math.abs(t.steer)>.02,ft=n.turn*e.han*Gt(1,12,e.v)*(1-.12*Gt(38,60,e.v)),Tt=.5*Math.abs(e.leanV)/n.roll*.25+1.7/n.w,Y=j*(e.psi+e.r*Tt-r*e.v*Tt*(1-n.bend))+e.vx*.5,tt;if(et){let lt=ei(X||t.steer),Q=Math.min(n.vm,j*.42);tt=X*ft*(1-Gt(.7,1.05,lt*Y/Q))}else{let lt=Math.abs(Y),Q=Ht(.42,1,Gt(.7,3,lt));tt=-J(Y*n.str*Q,-n.sc,n.sc)*Gt(2,10,e.v)-(e.v<10?e.psi*e.v*1.2*(1-Gt(2,10,e.v)):0)+X*ft*.35}if(n.edge&&(et||n.edge>.3)){let lt=ei(Y),Q=Math.max(.1,(e.side?lt===e.side?lt>0?l:-c:30:Do-.12)-lt*e.y-.12),ct=Y*Y/(2*Q),vt=ft*.95;if(lt*Y>.12){let Ct=Gt(.42,.85,ct/Math.max(vt,.5))*Math.min(1,n.edge+.2);tt=Ht(tt,-lt*Math.min(ct*1.12,n.turn*1.45),Ct)}et&&lt*X>0&&(tt=lt*Math.min(lt*tt,vt*Gt(0,.9,Q-.1)))}{let lt=a*e.v*e.v*n.bend,Q=Y*lt<0&&!et?Gt(.8,3,Math.abs(lt)):0;tt=tt*(1+Q*.8)+lt}let ht=J(Math.atan(tt/Er),-n.max,n.max)*g*(1-.15*e.brk),it=n.w*Ht(.8,1,Gt(2,12,e.v)),Et=n.roll*e.han*Ht(1.05,.88,Gt(10,55,e.v)),xt=ht-e.plan,kt=xt*e.plan<0?Et*Ht(1.5,1.25,Gt(16,50,e.v)):Et;e.plan+=J(xt*13,-kt,kt)*Ut;let me=it*it*(e.plan-e.lean)-1.9*it*e.leanV;e.leanV+=me*Ut+Math.sin(e.t*2.7)*.5*Gt(4.5,1.5,e.v)*Gt(.3,1.5,e.v)*Ut,e.leanV=J(e.leanV,-5,5),e.lean+=e.leanV*Ut;let oe=Er*Math.tan(Ht(e.lean,e.plan,.6)),Le=Math.min(.95,V*S/(S+_)/Math.max(b*s*S,.5)),O=Math.min(.95,Math.max(k,V*_/(S+_))/Math.max(T*s*_,.5)),nn=h*b*E*Math.max(S,n.help*.52)*Math.sqrt(1-Le*Le)/oa*(1-(.75-.5*n.help)*Gt(.02,.25,e.pitch)),ce=T*E*Math.max(_,d*n.help*.34)*Math.sqrt(1-O*O)/ca,re=J(oe,-nn,nn);e.use=Math.min(1,Math.abs(re)/Math.max(1,Math.min(nn,ce))),e.over=Math.max(0,Math.abs(oe)-nn)/Er;let Bt=Math.max(0,Math.abs(re)-ce)/Er;e.r=e.v<.3?0:h?J(re/j,-1.5,1.5)*g:(u?r*e.v:0)*(1-qf)+J(J(oe,-b*E,b*E)/j,-1.5,1.5)*g*qf,e.psi+=(e.r-r*e.v)*Ut,!u&&n.back&&e.psi*t.steer<=0&&(e.psi*=Math.exp(-n.back*Gt(4,14,e.v)*Gt(.4,2.5,Math.abs(e.v*e.psi))*Ut));let ge=Math.cos(e.psi),Dt=Math.sin(e.psi);e.vx*=Math.exp(-6.5*Ut*(1-.3*e.pud)),e.y+=(e.v*Dt+e.vx)*Ut,e.s+=e.v*ge/(1-r*e.y)*Ut;{let lt=ei(Math.abs(e.beta)>.05?e.beta:e.lean),Q=Math.abs(e.beta),ct=lt*X<0||!t.thr?1:0,vt=J(Bt*1.7+e.kap*Gt(.1,.45,f)*.42+e.lock*Gt(.1,.42,f)*.34,0,.7);if(Q>.36&&!ct&&(vt+=(Q-.36)*.8),vt*=n.slide*lt*Gt(4,13,e.v),e.betaV+=((vt-e.beta)*95*(ct&&Math.abs(vt)<Q?1.25:1)-e.betaV*15)*Ut,e.beta+=e.betaV*Ut,Q>.26&&e.betaV*lt<-2.2&&e.v>12&&(e.leanV-=lt*5*Ut*(1.2-n.help),e.shake(.35+Q*.5)),n.slide>.8&&Math.abs(e.beta)>.62&&e.v>8){e.fall("slide",e.v*Dt,e.v*ge);return}}e.wobA>.004?(e.wobA*=1-3.4*Ut,e.wob=Math.sin(e.t*43)*e.wobA*.3*g):e.wob=0,e.d=e.y-hh*Math.sin(e.lean);let L=e.v*Dt+e.vx-hh*Math.cos(e.lean)*e.leanV*.35;if(e.rub=Math.max(0,e.rub-Ut*5),e.jolt=le(e.jolt,0,6,Ut),e.side){e.side*e.d<5.52&&(e.side=0,e.ev.push({type:"drop"}));let lt=e.y+.16*Math.sin(e.lean);if(lt>l||lt<c){let Q=ei(lt),ct=Q>0?l:c,vt=Q*L;if(e.y+=ct-lt,vt>5.5){e.fall("wall",e.v*Dt,e.v*ge,[-Q,0],vt);return}vt>.05&&(e.bounce(Q,vt,.3,.5,-1),e.ev.push({type:"scrape",u:vt})),e.rub=1}}else{let lt=ei(e.d);if(lt*e.d>Do){let Q=lt*L,ct=Q/Math.max(e.v,1);Q>(n.edge>.5?5:e.v<7?.7:2.6)&&ct>.07?(e.side=lt,e.ev.push({type:"kerb",u:Q}),e.v-=Math.min(e.v*.06,2),e.leanV-=lt*Q*.16,e.jolt=1,e.shake(.3)):(e.y-=lt*(lt*e.d-Do),e.d=lt*Do,Q>0&&(e.bounce(lt,Q,.18,.3,1),Q>.5&&e.ev.push({type:"scuff",u:Q})))}}if(e.hit(),e.down)return;{let lt=e.side?.15:0;e.gf=lt,lt!==e.gb&&(e.lagT+=e.v*Ut)>1.44?(e.gb=lt,e.lagT=0):lt===e.gb&&(e.lagT=0);let Q=J(e.v*.45,1,5),ct=e.v*e.v,vt=(Kt,qt,he,z,pt)=>{if(Kt<he-1e-4)return[Math.min(he,Kt+Q*Ut),0];if(Kt>he+1e-4||z<0){if(qt-=z*Ut,Kt+=qt*Ut,Kt<=he){if(qt<-1.4){let K=-qt;e.ev.push({type:"land",u:K,w:pt}),pt?e.crV+=Math.min(2.6,K*.55):e.cfV+=Math.min(2.6,K*.5),e.jolt=Math.max(e.jolt,Math.min(1,K*.16)),Math.abs(e.lean)>.2&&K>2.5&&e.shake(.2+K*.06)}return[he,0]}return[Kt,qt]}return[he,0]},Ct=e.hf,Mt=e.hr;[e.hf,e.hfV]=vt(e.hf,e.hfV,lt,16+ct*ch(e.s+.74),0),[e.hr,e.hrV]=vt(e.hr,e.hrV,e.gb,16+ct*ch(e.s-.7),1),e.hf>Ct&&e.hf<=lt&&(e.cfV+=(e.hf-Ct)*9),e.hr>Mt&&e.hr<=e.gb&&(e.crV+=(e.hr-Mt)*9),e.airT=e.air?e.airT+Ut:0}e.yaw=e.psi+e.beta-J(hh*Math.cos(e.lean)*e.leanV/Math.max(e.v,9),-.16,.16)*.8,e.bar=le(e.bar,J(J(-me*.0085,-.11,.11)*g+Math.atan(1.44*e.r/j)*1.1-e.beta*.9+X*.3*(1-Gt(1,5,e.v))+e.wob*.8,-.5,.5),16,Ut),e.hang=le(e.hang,J(e.lean*.07-J(e.leanV,-1.6,1.6)*.035+ei(e.lean)*Math.max(0,Math.abs(e.lean)-.36)*.24,-.2,.2)*g,5.5,Ut),e.tuck=le(e.tuck,t.brk>.3?.02:Gt(12,52,e.v)*.8+(t.boost?.2:0),3.5,Ut);{let lt=F>0?(Xf*(k-U)-la*oa*1.32*Math.cos(e.pitch))/No:0,Q=V>0?(Xf*V-la*ca*1.36)/No:0;if(e.pitch>0||lt>0&&e.pitch>=0){if(e.pitchV+=((F>0?lt:-la*oa*1.44/No)-e.pitchV*1.1)*Ut,e.pitch+=e.pitchV*Ut,e.pitch<=0){let ct=-e.pitchV;e.pitch=e.pitchV=0,ct>.5&&(e.cfV+=Math.min(2.4,ct*1.1),e.ev.push({type:"plant",u:ct}),f>.12&&e.shake(.25+ct*.08))}if(e.pitch>1.15){e.fall("loop",e.v*Dt,e.v*ge);return}}else if(e.pitch<0||Q>0){if(e.pitchV-=((V>0?Q:-la*ca*1.44/No)+e.pitchV*1.1)*Ut,e.pitch+=e.pitchV*Ut,e.pitch>=0){let ct=e.pitchV;e.pitch=e.pitchV=0,ct>.4&&(e.crV+=Math.min(2,ct))}if(e.pitch<-.95){e.fall("loop",e.v*Dt,e.v*ge);return}}}let C=Gt(3,40,e.v),q=e.side?2.2:1,st=((Lo(e.s*1.7)-.5)*.2*C+(Lo(e.s*.31+9)-.5)*.22)*q,at=((Lo((e.s-1.44)*1.7)-.5)*.2*C+(Lo((e.s-1.44)*.31+9)-.5)*.22)*q,nt=(1/Math.cos(e.lean)-1)*.16,Rt=24,gt=e.pitch>.02?0:J(.038-e.tr*.092+nt,0,.112),At=e.pitch<-.02?0:J(.038+e.tr*.066+nt,0,.1);e.cfV+=((gt-e.cf)*Rt*Rt-e.cfV*Rt*.62+st*26)*Ut,e.cf=J(e.cf+e.cfV*Ut,-.005,.12),e.crV+=((At-e.cr)*Rt*Rt-e.crV*Rt*.62+at*26)*Ut,e.cr=J(e.cr+e.crV*Ut,-.005,.11),e.spin+=e.v*(1+e.kap*.6)*Ut/.3175}bounce(t,e,n,s,r){let a=this,o=-t*n*e;a.v=Math.max(1,a.v-s*e),a.psi=Math.asin(J(o/Math.max(a.v,2),-.5,.5)),a.vx*=-.3,a.leanV+=t*r*e*.28,a.jolt=Math.max(a.jolt,J(e/4,0,1)),a.cfV+=e*.12}hit(){let t=this,e=Math.sin(t.psi),n=Math.cos(t.psi),s=(t.s%240+240)%240;if(Math.abs(t.s-t.nbS)>6){t.nbS=t.s;let r=t.near?t.near(t.s):t.obs||[];t.nb=r.filter(a=>{let o=Math.abs(a.s-s);return o>120&&(o=240-o),o<a.R+9})}for(let r of[t.nb,t.live])for(let a of r){let o=a.s-(a.live?t.s:s);if(a.live||(o>120?o-=240:o<-120&&(o+=240)),Math.abs(o)>a.R+1.6)continue;let c=a.x-t.y,l=a.live?1:a.c,h=a.live?0:a.n;if(!(Math.abs(c)>a.R+1.6))for(let[d,u]of[[.86,.2],[.1,.33],[-.8,.22]]){let p=d*e-c,g=d*n-o,y=p*l-g*h,m=p*h+g*l,f=J(y,-a.a,a.a),M=J(m,-a.b,a.b),v=y-f,b=m-M,T=Math.hypot(v,b);if(T>u)continue;let S;if(T<1e-4){let F=a.a-Math.abs(y),X=a.b-Math.abs(m);F<X?(v=ei(y),b=0,S=F+u):(v=0,b=ei(m),S=X+u)}else v/=T,b/=T,S=u-T;let _=v*l+b*h,E=-v*h+b*l;if(Math.abs(E)>.5){let F=Math.abs(a.a*l)+Math.abs(a.b*h)+u-Math.abs(p);F<(t.feel.edge>.5?.42:.26)&&(_=ei(p),E=0,S=F,t.v*=d>0?.8:.97,t.leanV+=_*1.1)}let w=t.v*e+t.vx-(a.vx||0),x=t.v*n-(a.vs||0),A=-(w*_+x*E);if(t.y+=_*S,t.s+=E*S,A<=0)continue;if(A>(a.soft?7:4.2)){t.hitO=a,t.fall(a.k||"hit",t.v*e,t.v*n,[_,E],A);return}let R=w+_*A*1.2,N=x+E*A*1.2,I=Math.hypot(R,N),k=Math.max(0,1-.3*A/Math.max(I,.5)),U=R*k+(a.vx||0),V=N*k+(a.vs||0);t.v=Math.max(.2,Math.hypot(U,Math.max(V,0))),t.psi=J(Math.atan2(U,Math.max(V,.3)),-.6,.6),t.vx*=.3,t.shake(.3),t.leanV-=_*A*.3,t.jolt=Math.max(t.jolt,J(A/3,.2,1)),t.ev.push({type:"knock",u:A,k:a.k});return}}}};var m1=["body","steer","forkLow","wheelF","wheelR","swing","chain"],ko=`attribute vec4 pos,nrm,col; attribute vec2 uv0; uniform float uSc; uniform mat4 uM; ${Ve} ${Ge} varying vec3 vP,vN,vRel,vO; varying vec2 vU; varying vec4 vC; flat varying float vM; void main(){ vO=pos.xyz*uSc; vec3 w=(uM*vec4(vO,1.)).xyz; vP=w; vN=mat3(uM)*nrm.xyz; vU=uv0/4096.; vC=col; vM=pos.w; vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w); }`,fh="vec3 shirt(vec3 a,vec3 b,float st,vec3 o){ float t=dot(o-vec3(0.,.912,.205),vec3(0.,.90,-.44)),x=abs(o.x),w=max(fwidth(t),.002),k=0.; if(st>4.5) k=max(smoothstep(-w,w,t-.33),smoothstep(-w,w,x-.215)); else if(st>3.5) k=smoothstep(-w,w,o.x); else if(st>2.5) k=smoothstep(-w,w,x-.212); else if(st>1.5) k=smoothstep(-w,w,abs(fract(t/.15)-.5)*.15-.0375); else if(st>.5) k=smoothstep(-w,w,t-.20)*smoothstep(w,-w,t-.33); return mix(a,b,k); }",ua=`varying vec3 vP,vN,vRel; ${Je}
 float hs3(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); } float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(hs3(i),hs3(i+vec3(1,0,0)),f.x),mix(hs3(i+vec3(0,1,0)),hs3(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs3(i+vec3(0,0,1)),hs3(i+vec3(1,0,1)),f.x),mix(hs3(i+vec3(0,1,1)),hs3(i+vec3(1,1,1)),f.x),f.y),f.z); }
 vec3 tbn(vec3 N,vec2 uv,vec2 t){ t.y=-t.y; vec3 q0=dFdx(vRel),q1=dFdy(vRel); vec2 s0=dFdx(uv),s1=dFdy(uv); vec3 nv=N; if(uMir>.5) nv.y=-nv.y; vec3 a=cross(q1,nv),b=cross(nv,q0); vec3 T=a*s0.x+b*s1.x,B=a*s0.y+b*s1.y; float iv=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-16)); vec3 n=normalize(T*iv*t.x+B*iv*t.y+nv*sqrt(max(1.-dot(t,t),.05))); if(uMir>.5) n.y=-n.y; return n; }
 vec3 eye(){ return -normalize(uMir>.5?vec3(vRel.x,-vRel.y,vRel.z):vRel); }`,dh=i=>{let t=i.length,e=n=>i.findIndex(s=>s.n===n);return`${Pe} varying vec3 vO; varying vec2 vU; varying vec4 vC; flat varying float vM; uniform vec4 uC[${t}],uQ[${t}]; uniform vec3 uE[${t}]; uniform sampler2D tHeat,tLea,tScr,tPla,tTyr; uniform float uPart;
   #ifndef GANG
   uniform float uBrk; const float vPl=0.;
   #else
   flat varying vec3 vPa,vPb; flat varying float vBr,vPl;
   #define uBrk vBr
   #endif
 ${ua}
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
   if(uFan.y>.5){ gl_FragColor=vec4(c,.30); return; } gl_FragColor=vec4(c,uMir>.5?1.:0.); }`},Uo=(i,t)=>{let e=new He;for(let n in i.attributes)e.setAttribute(n,i.attributes[n]);return e.setIndex(new Zt(t,1)),e};function Zf(i,t){let e=i.h.mat,n=new Ee,s={},r=new Ee,a={uC:{value:e.map(_=>new ne(..._.c,_.r))},uQ:{value:e.map(_=>new ne(_.m,_.cc,0,0))},uE:{value:e.map(_=>new G(..._.e))},tHeat:{value:t.heat},tLea:{value:t.leather},tScr:{value:t.screen},tPla:{value:t.plate},tTyr:{value:t.tyre},uBrk:{value:0},uSpin:{value:0}},o=dh(e),c=`${Pe} varying vec3 vO; varying vec2 vU; varying vec4 vC; flat varying float vM; ${ua} void main(){ vec3 N=normalize(vN),V=eye(); if(dot(N,V)<0.) N=-N; float F=.05+.95*pow(1.-max(dot(N,V),0.),5.); vec3 R=reflect(-V,N); vec3 c=probe(vP,R,.02)*F+uSunE*3.14*sunSpec(N,V,vec3(.05),.06,max(dot(N,uSunD),0.))*sunAt(vP); gl_FragColor=vec4(c,F+.06); }`,l=new Ue({side:te,uniforms:{},vertexShader:"attribute vec4 pos; uniform float uSc; uniform mat4 uM; void main(){ gl_Position=projectionMatrix*viewMatrix*uM*vec4(pos.xyz*uSc,1.); }",fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"}),h=[],d=0,u=_=>{let E=new He;for(let[w,x,A,R]of[["pos","pos",4,!1],["nrm","nrm",4,!0],["col","col",4,!0],["uv0","uv",2,!1]])E.setAttribute(w,new Zt(i.get(_[x]),A,R));return E.setAttribute("position",E.attributes.pos),_.lo.map((w,x)=>{let A=Uo(E,i.get(w));return _.cl?.[x]&&A.setAttribute("col",new Zt(i.get(_.cl[x]),4,!0)),A})},p={},g={id:""},y=1,m=["body","steer"];for(let _ in i.h.kit||{}){let E=i.h.kit[_];p[_]=m.map(w=>{let x=E.part[w];if(!x)return null;let A=i.get(x.glass),R={L:u(x),sc:x.sc};return A.length&&(R.glass=Uo(R.L[0],A)),R})}for(let _ of m1){let E=i.h.part[_],w=u(E),x=w[1],A=new Ot,R={...a,uSc:{value:E.sc},uM:{value:A},uFan:{value:new $t}},N=new ie(x,Ie({uniforms:R,vertexShader:ko,fragmentShader:o,side:te}));N.frustumCulled=!1,n.add(N),s[_]={m:A,at:St(...E.at),mesh:N,L:w,u:R};let I=i.get(E.glass);if(I.length){let U=Uo(x,I),V=new ie(U,Ie({uniforms:R,vertexShader:ko,fragmentShader:c,transparent:!0,depthWrite:!1,side:te,blending:Qn,blendSrc:En,blendDst:Dn,blendSrcAlpha:yr,blendDstAlpha:En}));V.frustumCulled=!1,V.renderOrder=7,n.add(V)}if(_==="wheelF"||_==="wheelR")for(let U=0;U<9;U++){let V=new Ot,F=new ie(w[3],Ie({uniforms:{...R,uM:{value:V},uFan:{value:new $t(1,1)}},vertexShader:ko,fragmentShader:o,side:te,transparent:!0,depthWrite:!1,blending:Qn,blendSrc:ta,blendDst:Dn,blendSrcAlpha:yr,blendDstAlpha:En}));F.frustumCulled=!1,F.renderOrder=5,F.visible=!1,n.add(F),h.push({z:F,m:V,i:U,p:_,u:R})}let k=new ie(w[3],l.clone());k.material.uniforms={uSc:{value:E.sc},uM:R.uM},k.frustumCulled=!1,r.add(k)}let f=m.map(_=>{let E={...a,uSc:{value:1},uM:s[_].u.uM,uFan:{value:new $t}},w=new He,x=(I,k={})=>{let U=new ie(w,Ie({uniforms:E,vertexShader:ko,fragmentShader:I,side:te,...k}));return U.frustumCulled=!1,U.visible=!1,n.add(U),U},A=x(o),R=x(c,{transparent:!0,depthWrite:!1,blending:Qn,blendSrc:En,blendDst:Dn,blendSrcAlpha:yr,blendDstAlpha:En});R.renderOrder=7;let N=new ie(w,l.clone());return N.material.uniforms={uSc:{value:1},uM:E.uM},N.frustumCulled=!1,N.visible=!1,r.add(N),{m:A,z:R,s:N,u:E,q:null}}),M=_=>{p[_]||(_=Object.keys(p)[0]),!(g.id===_||!_)&&(g.id=_,f.forEach((E,w)=>{let x=E.q=p[_][w];E.m.visible=E.s.visible=!!x,E.z.visible=!!(x&&x.glass),x&&(E.m.geometry=x.L[y],E.u.uSc.value=x.sc,E.s.geometry=x.L[3],E.s.material.uniforms.uSc.value=x.sc,x.glass&&(E.z.geometry=x.glass))}))};M(Object.keys(p)[0]);let v=e.findIndex(_=>_.n==="paint"),b=e.findIndex(_=>_.n==="paint2"),T=a.uC.value.map(_=>_.clone());return{g:n,sh:r,parts:s,uni:a,wear:(_,E,w={})=>{a.uC.value.forEach((R,N)=>R.copy(T[N]));let x=(R,N)=>{R>=0&&(A.set(...N),a.uC.value[R].x=A.x,a.uC.value[R].y=A.y,a.uC.value[R].z=A.z)},A=St();_&&x(v,_),E&&x(b,E);for(let R in w)x(e.findIndex(N=>N.n===R),w[R])},kit:M,kitIds:Object.keys(p),get on(){return g.id},spin(_,E){d=_>.01?1:0;for(let w of h)w.u.uFan.value.x=d,w.m.copy(s[w.p].m).multiply(new Ot().makeRotationX((w.i-4)*.105*_)),w.z.visible=!!d},fan(_){for(let E of h)E.z.visible=_&&!!d,E.u.uFan.value.x=_?d:0},lod(_){if(_!==y){y=_;for(let E in s)s[E].mesh.geometry=s[E].L[_];for(let E of f)E.q&&(E.m.geometry=E.q.L[_])}}}}async function Kf(i,t){let e=i.h,n=e.bones,s=n.length,r=Object.fromEntries(n.map((k,U)=>[k.n,U])),a=Array.from({length:s},()=>new Ot),o=new Ee,c=new Ee,l=e.anim,h=512,d=Math.ceil(l.verts/h),u=d*l.frames,p=new Float32Array(h*u*4),g=new Uint8Array(h*u*4),y=i.get(l.p),m=i.get(l.n),f=new Int16Array(l.verts*3),M=new Int8Array(l.verts*3);for(let k=0;k<l.frames;k++)for(let U=0;U<l.verts;U++){let V=(k*d*h+U)*4;for(let F=0;F<3;F++){let X=U*3+F,j=(k*l.verts+U)*3+F;f[X]+=y[j],M[X]+=m[j],p[V+F]=l.offset[F]+l.scale[F]*f[X],g[V+F]=M[X]+128}}let v=new kn(If(p.map((k,U)=>U%4===3?0:k)),h,u,Se,jn);v.needsUpdate=!0;let b=new kn(g,h,u,Se,Oe);b.needsUpdate=!0;for(let k of[v,b])k.minFilter=k.magFilter=ze;let T={uBn:{value:a},tAp:{value:v},tAnm:{value:b},uFr:{value:0},uWnd:{value:new $t},uFit:{value:0},uTn:{value:0},uTA:{value:new ne(0,0,0,1)},uTB:{value:St()},uTS:{value:0},uTJ:{value:St()},uTH:{value:St()},uTX:{value:St()}},S=k=>{T.uTn.value=k?1:0,k&&(T.uTA.value.set(...k.sd,k.k),T.uTB.value.set(...k.sl),T.uTS.value=k.st||0,T.uTJ.value.set(...k.j),T.uTH.value.set(...k.h),T.uTX.value.set(...k.x))},_=(k,U,V,F)=>`attribute vec4 pos,nrm,ji,wt; attribute vec2 uv0; ${U?"attribute vec3 fit; attribute vec4 fn; uniform float uFit;":""} ${F?Io:""} uniform float uSc,uFr; uniform vec2 uWnd; uniform mat4 uBn[${s}]; ${U?"uniform highp sampler2D tAp,tAnm;":""} ${k?"":Ve+Ge+"varying vec3 vP,vN,vRel,vO; varying vec2 vU;"}
   void main(){ vec3 p=pos.xyz*uSc,n=nrm.xyz; ${U?`int id=gl_VertexID; int f0=int(uFr)%${l.frames},f1=(f0+1)%${l.frames}; float fk=fract(uFr); ivec2 a=ivec2(id%${h},id/${h}); p=mix(texelFetch(tAp,a+ivec2(0,f0*${d}),0).xyz,texelFetch(tAp,a+ivec2(0,f1*${d}),0).xyz,fk); n=normalize(mix(texelFetch(tAnm,a+ivec2(0,f0*${d}),0).xyz,texelFetch(tAnm,a+ivec2(0,f1*${d}),0).xyz,fk)*2.-1.004); { float lo=smoothstep(1.28,.86,p.y)*smoothstep(.02,.20,p.z); float a1=p.y*24.+p.x*7.-uWnd.x,a2=p.x*21.-p.y*13.+uWnd.x*1.37; p+=n*(sin(a1)*.0075+sin(a2)*.0045)*lo*uWnd.y; n=normalize(n-vec3(cos(a1)*7.*.0075+cos(a2)*21.*.0045,cos(a1)*24.*.0075-cos(a2)*13.*.0045,0.)*1.5*lo*uWnd.y); } { float k=uFit*max(fn.w,0.); p=mix(p,fit,k*.94); n=normalize(mix(n,fn.xyz,k*.8)+vec3(1e-4)); }`:""} ${F?"p=tuck(p,n);":""} ${V?"p-=n*.013*smoothstep(.93,1.0,p.y);":""} mat4 M=uBn[int(ji.x)]*wt.x+uBn[int(ji.y)]*wt.y+uBn[int(ji.z)]*wt.z+uBn[int(ji.w)]*wt.w; vec3 w=(M*vec4(p,1.)).xyz; ${k?"gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);":"vO=p; vP=w; vN=mat3(M)*n; vU=uv0; vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w);"} }`,E=()=>{let k=[],U=[],V=[r.upperarm_L,r.upperarm_R,r.forearm_L,r.forearm_R],F=(tt,ht)=>{let it=e.mesh[tt],Et=i.get(it.pos),xt=i.get(it.nrm);for(let kt=0;kt<Et.length;kt+=4){let me=Et[kt+1]*it.sc;ht(Et[kt]*it.sc,me)&&(k.push(Et[kt]*it.sc,me,Et[kt+2]*it.sc),U.push(xt[kt]/127,xt[kt+1]/127,xt[kt+2]/127))}};F("tank",()=>!0),F("jeans",(tt,ht)=>ht>.74),F("skin",(tt,ht)=>ht<1.44&&Math.abs(tt)<.3);let X=e.mesh.shirt,j=i.get(X.ji),et=i.get(X.wt),ft=j.length/4,Tt=new Float32Array(ft*3),Y=new Float32Array(ft);for(let tt=0;tt<ft;tt++){for(let ht=0;ht<3;ht++)Tt[tt*3+ht]=p[tt*4+ht];for(let ht=0;ht<4;ht++)V.includes(j[tt*4+ht])&&(Y[tt]+=et[tt*4+ht]/255)}return Po(Float32Array.from(k),Float32Array.from(U),Tt,i.get(X.lo[0]),Y)},w={skin:1,shirt:2,tank:2,jeans:2,hair:3,visor:4},x=`${Pe} varying vec3 vO; varying vec2 vU; uniform sampler2D tB,tNm,tO; uniform float uTn; uniform vec4 uTA; uniform float uTS; uniform vec3 uTB,uTJ,uTH,uTX; ${fh} ${ua} 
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
    gl_FragColor=vec4(c,uMir>.5?1.:0.); }`,A=[],R=1,N=k=>{if(k!==R){R=k;for(let U of A)U.m.geometry=U.L[k]}};for(let k in e.mesh){let U=e.mesh[k],V=new He;for(let[Y,tt,ht,it]of[["pos","pos",4,!1],["nrm","nrm",4,!0],["uv0","uv",2,!0],["ji","ji",4,!1],["wt","wt",4,!0]])V.setAttribute(Y,new Zt(i.get(U[tt]),ht,it));if(V.setAttribute("position",V.attributes.pos),k==="shirt"){let Y=E();V.setAttribute("fit",new Zt(Y.fit,3)),V.setAttribute("fn",new Zt(Y.fn,4,!0))}let F=U.lo.map(Y=>Uo(V,i.get(Y))),X=k==="shirt",j=t[k],et={...T,uSc:{value:U.sc},tB:{value:j.b},tNm:{value:j.n},tO:{value:j.o}},ft=w[k]||0,Tt=new ie(F[1],Ie({uniforms:et,defines:{KIND:ft,CLOTH:X?1:0,LAY:["boots","extras","gloves","hair","helmet","jeans","shirt","skin","tank","visor"].indexOf(k)},vertexShader:_(!1,X,k==="tank",k==="skin"),fragmentShader:x,side:te,...k==="visor"?{transparent:!0,depthWrite:!1,blending:Qn,blendSrc:En,blendDst:Dn,blendSrcAlpha:yr,blendDstAlpha:En}:{}}));if(Tt.frustumCulled=!1,Tt.renderOrder=k==="visor"?8:0,Tt.userData.small="hair extras tank visor gloves".includes(k),o.add(Tt),A.push({m:Tt,L:F}),k!=="visor"){let Y=new ie(F[2],new Ue({side:te,uniforms:{...T,uSc:et.uSc},vertexShader:_(!0,X,!1,k==="skin"),fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"}));Y.frustumCulled=!1,c.add(Y)}}let I=n.map(k=>St(...k.p));return{g:o,sh:c,pal:a,uni:T,idx:r,P0:I,anim:l,wear:S,lod:N}}var Fy=new fe,zy=new fe,Yf=St(),g1=St(),Ts=St(),By=new Ot,Oy=St(1,1,1),Ar=(i,t,e,n)=>{let s=i.idx[t],r=i.P0[s];i.pal[s].makeRotationFromQuaternion(e),Yf.copy(r).negate().applyQuaternion(e).add(n),i.pal[s].setPosition(Yf)};function $f(i,t,e,n,s,r,a,o,c=0){let l=i.P0[i.idx[t]],h=i.P0[i.idx[e]],d=i.P0[i.idx[n]],u=l.distanceTo(h),p=h.distanceTo(d);Ts.subVectors(r,s);let g=Math.min(Ts.length(),(u+p)*.999);Ts.normalize();let y=(u*u-p*p+g*g)/(2*g),m=Math.sqrt(Math.max(0,u*u-y*y)),f=g1.copy(a).addScaledVector(Ts,-a.dot(Ts)).normalize(),M=St().copy(s).addScaledVector(Ts,y).addScaledVector(f,m),v=St().copy(s).addScaledVector(Ts,g),b=new fe().setFromUnitVectors(St().subVectors(h,l).normalize(),St().subVectors(M,s).normalize()),T=new fe().setFromUnitVectors(St().subVectors(d,h).normalize(),St().subVectors(v,M).normalize());Ar(i,t,b,s),Ar(i,e,T,M),Ar(i,n,c>0?o.clone().slerp(T,c):o,v)}function Jf(i,t){let e=x=>i.P0[i.idx[x]],n=new fe,s=e("hips").clone().add(St(t.hang*.55,t.bob*.6+Math.sin(t.t*1.7)*.0015,t.tuck*.02)),r=t.atk,a=r?r.side:0,o=t.ap||0,c=r&&r.type==="kick",l=r?Gt(0,.26,o):0,h=r?Gt(.27,.42,o):0,d=r?1-Gt(.56,.96,o):0,u=l*(1-h),p=h*d,g=(t.hit||0)*(t.dir||0),y=new fe().setFromEuler(new hn(-t.tuck*.16+t.bob*1.2+(c?.1*p:.12*l*d)+(t.hit||0)*.12,-t.hang*.35+a*(c?.1:1)*(.42*u-.46*p)+g*.35,-t.hang*1-a*(c?-.3:.34)*p+a*.1*u-g*.55));Ar(i,"hips",new fe().slerp(y,.35),s);let m=s.clone(),f="hips",M=["spine","chest","neck"],v=new fe().slerp(y,.35),b=[.62,1,.8];M.forEach((x,A)=>{m=m.clone().add(St().subVectors(e(x),e(f)).applyQuaternion(v)),v=new fe().slerp(y,1).multiply(n.clone()),A===0&&(v=new fe().slerp(y,.7)),A===2&&(v=new fe().slerp(y,.6)),Ar(i,x,v,m),f=x});let T=m.clone().add(St().subVectors(e("head"),e("neck")).applyQuaternion(v)),S=new fe().setFromEuler(new hn(.02+t.tuck*.05+Math.sin(t.t*23)*t.shk+(t.hit||0)*.2,t.look-a*.85*l*d+g*.5,-t.lean*-.62-g*.7,"YXZ"));Ar(i,"head",S,T);let _=new fe().slerp(y,1),E=i.idx.chest,w=i.pal[E];for(let x of["L","R"]){let A=x==="L"?-1:1,R=e("upperarm_"+x).clone().applyMatrix4(w),N=St(0,.96,-.47),I=St(0,.91,.4147).normalize(),k=e("hand_"+x).clone().sub(N).applyAxisAngle(I,-t.bar).add(N),U=new fe().setFromAxisAngle(I,-t.bar),V=St().subVectors(e("forearm_"+x),e("upperarm_"+x).clone().add(e("hand_"+x)).multiplyScalar(.5)),F=0;if(r&&!c&&A===a){let Tt=r.type==="swing",Y=R.clone().add(Tt?St(A*.16,.26,.3):St(A*.12,-.1,.24)),tt=R.clone().add(Tt?St(A*.52,-.06,-.2):St(A*.55,.03,-.12));k.lerp(Y,l*d).lerp(tt,h*d),Tt&&(k.y+=.22*Math.sin(Math.PI*h)*d),V.lerp(St(A*.6,Tt?.1:-.7,.5),l*d),F=l*d}else g&&k.add(St(0,0,0));$f(i,"upperarm_"+x,"forearm_"+x,"hand_"+x,R,k,V,U,F);let X=e("thigh_"+x).clone().applyMatrix4(i.pal[i.idx.hips]),j=St().subVectors(e("shin_"+x),e("thigh_"+x).clone().add(e("foot_"+x)).multiplyScalar(.5));j.x+=A*Math.max(0,t.hang*A)*1.4;let et=e("foot_"+x).clone(),ft=n;t.stop>.01&&A<0&&(et.lerp(t.gp,t.stop),j.lerp(St(-.25,.1,-.6),t.stop)),c&&A===a&&(et.lerp(X.clone().add(St(A*.26,-.16,-.34)),l*d).lerp(X.clone().add(St(A*.66,-.1,-.16)),h*d),j.lerp(St(A*.5,.8,-.6),l*d),ft=new fe().setFromEuler(new hn(.35*l*d,-A*.5*h*d,A*1.1*h*d))),$f(i,"thigh_"+x,"shin_"+x,"foot_"+x,X,et,j,ft)}for(let x of i.pal)x.premultiply(t.M)}var v1="varying vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",x1="precision highp float; varying vec2 v; ",Fo=class{constructor(t){this.r=t,this.cam=new mr,this.sc=new ts;let e=new He;e.setAttribute("position",new ke([-1,-1,0,3,-1,0,-1,3,0],3)),this.q=new ie(e),this.q.frustumCulled=!1,this.sc.add(this.q);let n=()=>({value:null}),s=()=>({value:new $t}),r=(a,o)=>new Ue({vertexShader:v1,fragmentShader:x1+a,uniforms:o,depthTest:!1,depthWrite:!1});this.mb=r(`uniform sampler2D tC; uniform highp sampler2D tD; uniform mat4 uIV,uPV; uniform vec2 uPx; uniform float uK,uCap,uLane; uniform vec3 uCp; uniform vec4 uV; vec2 vw(vec2 u){ return min(max(u,0.)*uV.xy,uV.zw); } vec4 T(vec2 u){ return texture2D(tC,vw(u)); } vec4 P(vec2 u){ vec4 c=texture2D(tC,min(u,uV.zw)); c.rgb/=1.+max(c.r,max(c.g,c.b)); return c; } vec4 up(vec2 u){ if(uV.x>.995) return T(u); vec2 sz=vec2(textureSize(tC,0)),p=u*uV.xy*sz,f=fract(p-.5),b=p-f; vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2; vec2 a=(b+w2/w)/sz,q=(b-1.)/sz,r=(b+2.)/sz; float k0=w.x*w0.y,k1=w0.x*w.y,k2=w.x*w.y,k3=w3.x*w.y,k4=w.x*w3.y; vec4 m=P(a),s=P(vec2(a.x,q.y))*k0+P(vec2(q.x,a.y))*k1+m*k2+P(vec2(r.x,a.y))*k3+P(vec2(a.x,r.y))*k4; s/=k0+k1+k2+k3+k4; vec3 c=clamp(s.rgb,m.rgb*.5,min(m.rgb*1.6+.02,vec3(.995))); return vec4(c/(1.-min(max(c.r,max(c.g,c.b)),.995)),clamp(s.a,0.,1.)); } float hs(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
     void main(){ vec4 c=up(v); float z=texture2D(tD,vw(v)).r; vec4 w=uIV*vec4(v*2.-1.,z*2.-1.,1.); w/=w.w; vec4 p=uPV*vec4(w.xyz,1.); float ln=smoothstep(9.2,7.4,abs(w.x))*smoothstep(7.,2.,w.y)*uLane; vec2 vel=(v-(p.xy/p.w*.5+.5))*uK*c.a*mix(1.,w.y<-.09?.30:.06,ln); float l=length(vel/uPx); if(l<.8){ gl_FragColor=vec4(c.rgb,c.a); return; } vel*=min(1.,uCap/l); l=min(l,uCap); int nn=int(clamp(l*.55,6.,22.)); float j=hs(gl_FragCoord.xy)-.5; vec3 s=c.rgb; float n=1.; for(int i=1;i<=nn;i++){ float t=(float(i)-.5+j)/float(nn)-.5; vec4 q=T(v+vel*t); float k=mix(.0,1.,smoothstep(.2,.8,q.a)); s+=min(q.rgb,vec3(30.))*k; n+=k; } gl_FragColor=vec4(s/n,c.a); }`,{tC:n(),tD:n(),uIV:{value:new Ot},uPV:{value:new Ot},uPx:s(),uK:{value:1},uCap:{value:30},uLane:{value:1},uCp:{value:new G},uV:{value:new ne(1,1,1,1)}}),this.dn=r("uniform sampler2D tC; uniform vec2 uPx; uniform float uF; vec3 s(vec2 o){ vec3 c=texture2D(tC,v+o*uPx).rgb; if(uF>.5){ c=min(c,vec3(40.)); float l=max(c.r,max(c.g,c.b)); c*=1./(1.+l*.06); } return c; } void main(){ vec3 a=s(vec2(-2.,-2.)),b=s(vec2(0.,-2.)),c=s(vec2(2.,-2.)),d=s(vec2(-2.,0.)),e=s(vec2(0.)),f=s(vec2(2.,0.)),g=s(vec2(-2.,2.)),h=s(vec2(0.,2.)),i=s(vec2(2.,2.)),j=s(vec2(-1.,-1.)),k=s(vec2(1.,-1.)),l=s(vec2(-1.,1.)),m=s(vec2(1.,1.)); gl_FragColor=vec4(e*.125+(a+c+g+i)*.03125+(b+d+f+h)*.0625+(j+k+l+m)*.125,1.); }",{tC:n(),uPx:s(),uF:{value:0}}),this.up=r("uniform sampler2D tC,tB; uniform vec2 uPx; uniform float uW; void main(){ vec3 s=vec3(0.); for(int y=-1;y<2;y++) for(int x=-1;x<2;x++) s+=texture2D(tC,v+vec2(x,y)*uPx).rgb*float((2-abs(x))*(2-abs(y))); gl_FragColor=vec4(mix(texture2D(tB,v).rgb,s/16.,uW),1.); }",{tC:n(),tB:n(),uPx:s(),uW:{value:.6}}),this.ray=r("uniform sampler2D tC; uniform highp sampler2D tD; uniform vec2 uS,uA; uniform float uOn; uniform vec4 uV; float hs(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); } void main(){ vec2 d=(uS-v); float j=hs(gl_FragCoord.xy); vec3 s=vec3(0.); float w=1.; for(int i=0;i<28;i++){ vec2 p=v+d*(float(i)+j)/28.*.92; if(p.x>1.||p.y>1.||p.x<0.||p.y<0.) { vec2 e=clamp(p,vec2(.002),vec2(.998)); p=e; } float z=step(.99995,texture2D(tD,min(p*uV.xy,uV.zw)).r); float f=smoothstep(.62,0.,length((p-uS)*uA)); s+=min(texture2D(tC,p).rgb,vec3(5.))*z*f*w; w*=.972; } gl_FragColor=vec4(s/18.*uOn,1.); }",{tC:n(),tD:n(),uS:s(),uA:s(),uOn:{value:1},uV:this.mb.uniforms.uV}),this.co=r(`uniform sampler2D tC,tB,tR,tDirt; uniform highp sampler2D tD; uniform vec2 uPx; uniform vec4 uV; uniform float uT,uExp,uRz,uA,uLane,uDy; float hs(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
     vec3 agx(vec3 x){ const mat3 A=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104); x=A*max(x,0.); x=clamp((log2(max(x,1e-10))+12.47393)/(4.026069+12.47393),0.,1.); vec3 x2=x*x,x4=x2*x2; x=15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232; float l=dot(x,vec3(.2126,.7152,.0722)); x=pow(max(x,0.),vec3(1.27)); x=l+(x-l)*1.0+(x-l)*.18; const mat3 I=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116); return clamp(I*x,0.,1.); }
     void main(){ vec2 d=v-.5; float am=texture2D(tC,v).a*step(texture2D(tD,min(v*uV.xy,uV.zw)).r,.99999); vec2 dr=d*uRz*smoothstep(.0,1.,am); vec3 c=vec3(0.); float ww=0.; if(uRz*am>.002){ for(int i=0;i<9;i++){ float t=(float(i)+fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))/9.; vec4 q=texture2D(tC,v-dr*t*smoothstep(uLane>.5?.34:.12,uLane>.5?.8:.7,length((d-vec2(0.,.14*uLane))*vec2(1.,.8)))); float k=.02+q.a; c+=q.rgb*k; ww+=k; } c/=ww; } else c=texture2D(tC,v).rgb;
       vec3 b=texture2D(tB,v).rgb; c=mix(c,b,.05)+b*.006; c+=texture2D(tR,v).rgb*vec3(1.,.62,.40)*.034; c*=uExp; c*=1.-dot(d,d)*mix(.62,.34,uLane); c=agx(c);
      if(uDy>.5){ float q=dot(c,vec3(.25,.65,.10)); c=clamp(q+(c-q)*1.14,0.,1.)*1.09; c=c/(1.+max(c-.93,0.)); } c=mix(c,c*c*(3.-2.*c),.22); vec3 sh=mix(vec3(.90,.99,1.12),vec3(1.,1.,1.01),uDy),hl=vec3(1.015,1.,.985); float l=dot(c,vec3(.3,.6,.1)); c*=mix(sh,hl,smoothstep(.15,.75,l)); c+=(hs(vec3(gl_FragCoord.xy,fract(uT)*61.))-.5)*.011*(1.-l*.6); gl_FragColor=vec4(c,dot(c,vec3(.299,.587,.114))); }`,{tC:n(),tB:n(),tR:n(),tD:n(),uPx:s(),uT:{value:0},uExp:{value:1},uRz:{value:0},uLane:{value:1},uDy:{value:0},uA:{value:1},uV:this.mb.uniforms.uV}),this.fx=r("uniform sampler2D tC; uniform vec2 uPx; void main(){ vec4 m=texture2D(tC,v); float n=texture2D(tC,v+vec2(0.,uPx.y)).a,s=texture2D(tC,v-vec2(0.,uPx.y)).a,e=texture2D(tC,v+vec2(uPx.x,0.)).a,w=texture2D(tC,v-vec2(uPx.x,0.)).a; float mx=max(max(n,s),max(e,w)),mn=min(min(n,s),min(e,w)); mx=max(mx,m.a); mn=min(mn,m.a); vec3 c=m.rgb; if(mx-mn>max(.045,mx*.13)){ vec2 d=vec2(-(n-s),(e-w)); float k=max((n+s+e+w)*.03,.008); float r=1./(min(abs(d.x),abs(d.y))+k); d=clamp(d*r,vec2(-6.),vec2(6.))*uPx; vec3 a=.5*(texture2D(tC,v+d*(1./3.-.5)).rgb+texture2D(tC,v+d*(2./3.-.5)).rgb); vec4 q=.5*vec4(a,0.)+.25*(texture2D(tC,v-d*.5)+texture2D(tC,v+d*.5)); float l=dot(q.rgb,vec3(.299,.587,.114)); c=l<mn||l>mx?a:q.rgb; } else { vec3 a=texture2D(tC,v+vec2(uPx.x,0.)).rgb+texture2D(tC,v-vec2(uPx.x,0.)).rgb+texture2D(tC,v+vec2(0.,uPx.y)).rgb+texture2D(tC,v-vec2(0.,uPx.y)).rgb; c=max(c+(c*4.-a)*.09,0.); } gl_FragColor=vec4(c,1.); }",{tC:n(),uPx:s()}),this.pv=new Ot,this.cur=new Ot,this.first=!0,this.lv=6}size(t,e,n){this.W=t,this.H=e;for(let c of this.all||[])c.dispose();this.all=[];let s={type:jn,minFilter:Ne,magFilter:Ne,depthBuffer:!1},r=(c,l,h={})=>{let d=new Nn(Math.max(1,c|0),Math.max(1,l|0),{...s,...h});return this.all.push(d),d};this.main=r(t,e,{samples:n,depthBuffer:!0}),this.main.depthTexture=new zi(t,e,Jn),this.ref=r(t*.5,e*.5,{depthBuffer:!0,generateMipmaps:!0,minFilter:Mn,samples:0}),this.a=r(t,e),this.b=[],this.c=[];let a=t/2,o=e/2;for(let c=0;c<this.lv;c++,a/=2,o/=2)this.b.push(r(a,o)),this.c.push(r(a,o));this.s=r(t/4,e/4),this.l=r(t,e,{type:Oe}),this.dark=0,this.view(1),this.first=!0}view(t){let e=this.W,n=this.H,s=this.vw=Math.max(16,Math.round(e*t)),r=this.vh=Math.max(9,Math.round(n*t)),a=this.main;a.viewport.set(0,0,s,r),a.scissor.set(0,0,s,r),a.scissorTest=t<1,this.mb.uniforms.uV.value.set(s/e,r/n,(s-.5)/e,(r-.5)/n)}run(t,e){this.q.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}finish(t,e,n=null){let s=this.mb.uniforms,r=(d,u)=>d.value.set(1/u.width,1/u.height);this.cur.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.uIV.value.copy(this.cur).invert(),this.first&&(this.pv.copy(this.cur),this.first=!1),s.uPV.value.copy(this.pv),e.prev&&s.uPV.value.multiply(e.prev),s.tC.value=this.main.texture,s.tD.value=this.main.depthTexture,r(s.uPx,this.main),s.uK.value=e.blur,s.uLane.value=this.co.uniforms.uLane.value=e.lane?1:0,s.uCap.value=this.W*.021,this.run(this.mb,this.a),this.pv.copy(this.cur);let a=this.dn.uniforms,o=this.a;for(let d=0;d<this.lv;d++)a.tC.value=o.texture,r(a.uPx,o),a.uF.value=d?0:1,this.run(this.dn,this.b[d]),o=this.b[d];let c=this.up.uniforms;for(let d=this.lv-2;d>=1;d--)c.tC.value=o.texture,c.tB.value=this.b[d].texture,r(c.uPx,o),c.uW.value=.64,this.run(this.up,this.c[d]),o=this.c[d];let l=this.ray.uniforms;l.tC.value=this.b[0].texture,l.tD.value=this.main.depthTexture,l.uS.value.copy(e.sun),l.uA.value.set(this.W/this.H,1),l.uOn.value=e.sunOn,(e.sunOn>0||this.dark!==1)&&(this.run(this.ray,this.s),this.dark=e.sunOn>0?0:1);let h=this.co.uniforms;h.tC.value=this.a.texture,h.tB.value=o.texture,h.tR.value=this.s.texture,h.tD.value=this.main.depthTexture,h.uT.value=e.t%97,h.uExp.value=e.exp,h.uDy.value=e.day?1:0,h.uRz.value=e.rad,this.run(this.co,this.l),this.fx.uniforms.tC.value=this.l.texture,r(this.fx.uniforms.uPx,this.l),this.run(this.fx,n)}};var Me=(i=0,t=0,e=0)=>new G(i,t,e),Ye=1/120,mh=i=>Tr(i)-.15,gi={l:-9.75,r:8.26},Qf={PEL:0,NECK:1,HEAD:2,SL:3,SR:4,EL:5,ER:6,HL:7,HR:8,HPL:9,HPR:10,KL:11,KR:12,FL:13,FR:14},bi=15,jf=["hips","neck","head","upperarm_L","upperarm_R","forearm_L","forearm_R","hand_L","hand_R","thigh_L","thigh_R","shin_L","shin_R","foot_L","foot_R"],Rr=()=>Array.from({length:bi},()=>Me()),ph=Me(0,.13,-.01),fa=[.13,.11,.165,.08,.08,.055,.055,.05,.05,.11,.11,.075,.075,.07,.07],pa=[.34,.34,.8,.6,.6,1.5,1.5,2.2,2.2,.6,.6,1.1,1.1,1.7,1.7],Cr=pa.map(i=>1/i),da=Cr.reduce((i,t)=>i+t,0),rs=Me(),gh=Me(),dn=Me(),As=Me(),Rs=Me(),Oi=Me(),td=Me(),ss=new fe,y1=new Ot,is=Me();function ed(i,t,e,n,s,r){dn.subVectors(t,i);let a=dn.length()||.001,o=(e+n)*.99;a>o&&(t.copy(i).addScaledVector(dn,o/a),a=o,dn.subVectors(t,i)),dn.divideScalar(a);let c=J((e*e-n*n+a*a)/(2*a),-e,e),l=Math.sqrt(Math.max(0,e*e-c*c));return td.copy(s).addScaledVector(dn,-s.dot(dn)).normalize(),r.copy(i).addScaledVector(dn,c).addScaledVector(td,l)}var zo=class{constructor(t){this.R=t;let e=o=>t.P0[t.idx[o]],n=this.rest=jf.map((o,c)=>c===2?e(o).clone().add(ph):e(o).clone()),s=(o,c)=>n[o].distanceTo(n[c]);this.L={torso:s(0,1),head:s(1,2),shW:n[Qf.SR].x,hipW:n[Qf.HPR].x,ua:s(3,5),fa:s(5,7),th:s(9,11),sh:s(11,13)};let r=[[0,1],[1,2],[1,3],[1,4],[3,4],[0,9],[0,10],[9,10],[3,9],[4,10],[3,10],[4,9],[3,5],[5,7],[4,6],[6,8],[9,11],[11,13],[10,12],[12,14]];this.sticks=r.map(([o,c])=>[o,c,s(o,c)]),this.apart=[[0,2,.66],[3,7,.22],[4,8,.22],[9,13,.36],[10,14,.36],[11,12,.17],[13,14,.15],[1,11,.36],[1,12,.36],[7,0,.2],[8,0,.2],[5,0,.3],[6,0,.3]],this.p=Rr(),this.q=Rr(),this.w=Rr(),this.o=Rr(),this.e=Rr();let a=(o,c,l,h)=>{let d=Rr(),u=this.L;d[1].set(0,u.torso,0),d[2].set(0,u.torso+u.head*.96,-.06);for(let p of[-1,1]){let g=p<0?0:1,y=d[3+g].set(p*u.shW,u.torso-.06,0),m=d[9+g].set(p*u.hipW,-.02,-.02);ed(y,d[7+g].set(...o[g]),u.ua,u.fa,gh.set(p*.7,h,.7),d[5+g]),ed(m,d[13+g].set(...c[g]),u.th,u.sh,gh.set(p*.25,.2,l),d[11+g])}return d};this.TUCK=a([[-.12,.62,-.3],[.14,.58,-.28]],[[-.15,-.4,-.14],[.16,-.52,-.06]],-1,-.4),this.SPRD=a([[-.46,.72,-.1],[.5,.22,-.08]],[[-.24,-.8,-.05],[.2,-.68,-.16]],-1,.1),this.LIMP=a([[-.42,.3,-.05],[.36,.12,-.1]],[[-.2,-.85,.02],[.17,-.76,-.08]],-1,-.2),this.f0=this.frames(this.rest).map(o=>o.clone().invert())}start(t,e,n){let s=this.R,r=Me();jf.forEach((a,o)=>{let c=s.idx[a];this.p[o].copy(s.P0[c]),o===2&&this.p[o].add(ph),this.p[o].applyMatrix4(s.pal[c]),r.addScaledVector(this.p[o],Cr[o]/da)});for(let a=0;a<bi;a++)dn.subVectors(this.p[a],r),rs.crossVectors(e,dn).add(t),this.q[a].copy(this.p[a]).addScaledVector(rs,-Ye);for(let a=0;a<bi;a++)this.o[a].copy(this.p[a]),this.e[a].copy(this.p[a]);this.gT=0,this.air=0,this.flip=n,this.speed=t.length(),this.v0=0,this.still=0}step(){let t=this.p,e=this.q,n=15*Ye*Ye,s=0,r=0,a=0,o=0,c=0;for(let g=0;g<bi;g++){let y=Cr[g]/da;a+=(t[g].x-e[g].x)*y,o+=(t[g].y-e[g].y)*y,c+=(t[g].z-e[g].z)*y}let l=this.gT>0&&this.air<.06,h=1-(l?3.4:.5)*Ye,d=Math.hypot(a,c),u=d/Ye;l&&!this.v0&&(this.v0=u);let p=l?Math.min(d,Math.max(9,this.v0/2.7)*Ye*Ye)/(d||1):0;for(let g=0;g<bi;g++){let y=t[g],m=e[g],f=a+(y.x-m.x-a)*h-a*p,M=o+(y.y-m.y-o)*h,v=c+(y.z-m.z-c)*h-c*p;m.copy(y),y.x+=f,y.y+=M-n,y.z+=v}{Rs.subVectors(t[1],t[0]).normalize(),As.subVectors(t[10],t[9]).add(rs.subVectors(t[4],t[3])),As.addScaledVector(Rs,-As.dot(Rs)).normalize(),Oi.crossVectors(As,Rs);let g=Gt(0,.22,this.gT),y=l?Gt(5,1.2,u):0,m=Ht(Ht(.075,.05,g),.012,y),f=this.flip,M=0,v=0,b=0;for(let T=2;T<bi;T++){let S=f>0||T<3?T:T%2?T+1:T-1,_=this.TUCK[S],E=this.SPRD[S],w=this.LIMP[S],x=T<3?1:f,A=Ht(Ht(_.x,E.x,g),w.x,y)*x,R=Ht(Ht(_.y,E.y,g),w.y,y),N=Ht(Ht(_.z,E.z,g),w.z,y);is.copy(t[0]).addScaledVector(As,A).addScaledVector(Rs,R).addScaledVector(Oi,N).sub(t[T]).multiplyScalar(m);let I=is.length();I>.03&&is.multiplyScalar(.03/I),t[T].add(is),e[T].addScaledVector(is,.72),M+=is.x*.28*Cr[T],v+=is.y*.28*Cr[T],b+=is.z*.28*Cr[T]}M/=da,v/=da,b/=da;for(let T=0;T<bi;T++)e[T].x+=M,e[T].y+=v,e[T].z+=b}for(let g=0;g<6;g++){let y=(m,f,M,v)=>{let b=t[m],T=t[f],S=T.x-b.x,_=T.y-b.y,E=T.z-b.z,w=Math.sqrt(S*S+_*_+E*E)||.001;if(v&&w>=M)return;let x=(w-M)/w/(pa[m]+pa[f]),A=x*pa[m],R=x*pa[f];b.x+=S*A,b.y+=_*A,b.z+=E*A,T.x-=S*R,T.y-=_*R,T.z-=E*R};for(let[m,f,M]of this.sticks)y(m,f,M);for(let[m,f,M]of this.apart)y(m,f,M,!0);if(g===2||g===5)for(let m=0;m<bi;m++){let f=t[m],M=e[m];f.x>gi.r-fa[m]?(f.x=gi.r-fa[m],M.x<f.x&&(M.x=f.x+(f.x-M.x)*.2)):f.x<gi.l+fa[m]&&(f.x=gi.l+fa[m],M.x>f.x&&(M.x=f.x+(f.x-M.x)*.2));let v=f.y-mh(f.x)-fa[m];if(v>=0||(v<-.1&&f.y-mh(f.x)>-.12,f.y-=v,g<5))continue;r++;let b=f.x-M.x,T=f.z-M.z,S=Math.min(0,f.y-M.y+v);S<-.03&&m<3&&(s=Math.max(s,-S/Ye));let _=Math.hypot(b,T),E=_>0?Math.max(0,1-(3*Ye*Ye+Math.max(0,-S)*.25)/_):0,w=m<2?-S*.1:0;M.x=f.x-b*E,M.y=f.y-w,M.z=f.z-T*E}}Rs.subVectors(t[1],t[0]),As.subVectors(t[10],t[9]),Oi.crossVectors(Rs,As).normalize();for(let[g,y,m,f]of[[9,11,13,1],[10,12,14,1],[3,5,7,-1],[4,6,8,-1]]){let M=t[g],v=t[y],b=t[m];dn.addVectors(M,b).multiplyScalar(.5);let T=((v.x-dn.x)*Oi.x+(v.y-dn.y)*Oi.y+(v.z-dn.z)*Oi.z)*f;if(T<.02){let S=(.02-T)*.5*f;v.addScaledVector(Oi,S),M.addScaledVector(Oi,-S*.5),b.addScaledVector(Oi,-S*.5)}}{let g=this.e,y=this.o,m=g[0].x,f=g[0].y,M=g[0].z;for(let v=bi-1;v>=0;v--){y[v].copy(g[v]);let b=v?.3:1;g[v].set(t[0].x+Ht(g[v].x-m,t[v].x-t[0].x,b),t[0].y+Ht(g[v].y-f,t[v].y-t[0].y,b),t[0].z+Ht(g[v].z-M,t[v].z-t[0].z,b))}}return r>1?(this.gT+=Ye,this.air=0):this.air+=Ye,this.speed=u,this.still=u<1&&l?this.still+Ye:0,s}shove(t,e,n,s){this.p[s].x+=t*n,this.p[s].z+=e*n}frames(t){let e=[],n=(c,l)=>{let h=c.clone().normalize(),d=l.clone().addScaledVector(h,-l.dot(h)).normalize(),u=Me().crossVectors(d,h);return new fe().setFromRotationMatrix(y1.makeBasis(d,h,u))},s=(c,l)=>Me().subVectors(t[l],t[c]),r=s(0,1),a=s(9,10).normalize(),o=s(3,4).normalize();e[0]=n(r,a),e[1]=n(r,o),e[2]=n(s(1,2),o);for(let[c,l,h,d,u]of[[3,5,7,o,3],[4,6,8,o,5],[9,11,13,a,7],[10,12,14,a,9]]){let p=s(c,l),g=s(l,h),y=Me().crossVectors(p,g).multiplyScalar((u>5,1)),m=p.length()*g.length();y.divideScalar(m||1),this.sg||(this.tmp=1);let f=(this.sgn||={})[u]||=y.dot(d)<0?-1:1,M=y.multiplyScalar(f).addScaledVector(d,.18);e[u]=n(p,M),e[u+1]=n(g,M)}return e}place(t=1){let e=this.R,n=this.w;for(let p=0;p<bi;p++)n[p].lerpVectors(this.o[p],this.e[p],t);let s=this.frames(n),r=p=>ss.copy(s[p]).multiply(this.f0[p]).clone(),a=(p,g,y)=>{let m=e.idx[p];e.pal[m].makeRotationFromQuaternion(g),rs.copy(e.P0[m]).negate().applyQuaternion(g).add(y),e.pal[m].setPosition(rs)},o=p=>e.P0[e.idx[p]],c=r(0),l=r(1),h=c.clone().slerp(l,.5);a("hips",c,n[0]);let d=n[0].clone().add(Me().subVectors(o("spine"),o("hips")).applyQuaternion(c));a("spine",h,d),d.add(Me().subVectors(o("chest"),o("spine")).applyQuaternion(h)),a("chest",l,d),a("neck",l.clone().slerp(r(2),.5),n[1]);let u=r(2);a("head",u,n[2].clone().sub(ph.clone().applyQuaternion(u))),[["L",3,5,7,3],["R",4,6,8,5]].forEach(([p,g,y,m,f])=>{a("upperarm_"+p,r(f),n[g]);let M=r(f+1);a("forearm_"+p,M,n[y]),a("hand_"+p,M,n[m])}),[["L",9,11,13,7],["R",10,12,14,9]].forEach(([p,g,y,m,f])=>{a("thigh_"+p,r(f),n[g]);let M=r(f+1);a("shin_"+p,M,n[y]),a("foot_"+p,M,n[m])})}},Oo=[];for(let i of[-.74,.7])for(let t=0;t<8;t++){let e=t/8*Math.PI*2;Oo.push([0,.318+Math.sin(e)*.316,i+Math.cos(e)*.316,.75])}for(let i of[-1,1])Oo.push([i*.43,1.02,-.4,.5],[i*.3,.36,.12,.45],[i*.2,.86,-.2,.5],[i*.16,.8,.55,.5],[i*.27,.42,.75,.45],[i*.19,.55,-.6,.5]);Oo.push([0,.9,.86,.5],[0,.92,-.74,.5],[0,1.18,-.4,.5]);var Bo=class{constructor(){this.p=Me(),this.q=new fe,this.v=Me(),this.w=Me(),this.op=Me(),this.oq=new fe,this.C=Me(0,.52,0),this.I=Me(1/.3,1/.34,1/.13)}start(t,e,n){t.decompose(this.p,this.q,rs),this.p.add(rs.copy(this.C).applyQuaternion(this.q)),this.v.copy(e),this.w.copy(n),this.spin=1,this.op.copy(this.p),this.oq.copy(this.q)}inv(t,e){return ss.copy(this.q).invert(),e.copy(t).applyQuaternion(ss).multiply(this.I).applyQuaternion(this.q)}step(){let t=Me(),e=Me(0,1,0),n=Me(),s=Me(),r=Me();this.op.copy(this.p),this.oq.copy(this.q),this.v.y-=15*Ye;let a=0,o=0;for(let h=0;h<3;h++)for(let[d,u,p,g]of Oo){t.set(d,u,p).sub(this.C).applyQuaternion(this.q);let y=this.p.x+t.x,m=this.p.y+t.y,f=(v,b)=>{r.crossVectors(this.w,t).add(this.v);let T=r.dot(v);if(T>0&&b<.02)return;let S=(R,N)=>(n.crossVectors(t,R),this.inv(n,s),1+gh.crossVectors(s,t).dot(R)),_=(R,N)=>{this.v.addScaledVector(R,N),n.crossVectors(t,R),this.inv(n,s),this.w.addScaledVector(s,N)},E=T<-1.2?.16:0,w=Math.max(0,(-(1+E)*T+Math.min(b,.05)*14)/S(v));h===0&&(a=Math.max(a,-T)),_(v,w),r.crossVectors(this.w,t).add(this.v);let x=r.addScaledVector(v,-r.dot(v)).clone(),A=x.length();if(A>.02){x.divideScalar(-A);let R=Math.min(g*w,A/S(x));_(x,R),o=Math.max(o,A)}},M=mh(y);m<M&&f(e,M-m),y>gi.r?f(dn.set(-1,0,0).clone(),y-gi.r):y<gi.l&&f(dn.set(1,0,0).clone(),gi.l-y)}this.p.addScaledVector(this.v,Ye),this.w.multiplyScalar(1-.5*Ye);let c=this.w.length();c>14&&this.w.multiplyScalar(14/c);let l=this.w;return ss.set(l.x*Ye/2,l.y*Ye/2,l.z*Ye/2,0).multiply(this.q),this.q.set(this.q.x+ss.x,this.q.y+ss.y,this.q.z+ss.z,this.q.w+ss.w).normalize(),this.rub=_1(this.rub||0,o,.12),a}mat(t,e=1){let n=this.iq||=new fe,s=this.ip||=Me();return n.copy(this.oq).slerp(this.q,e),s.lerpVectors(this.op,this.p,e),t.makeRotationFromQuaternion(n).setPosition(rs.copy(this.C).negate().applyQuaternion(n).add(s))}},_1=(i,t,e)=>i+(t-i)*e;var nd=24.5*Math.PI/180,vh=St(0,Math.cos(nd),Math.sin(nd)),xh=St(0,.32,.7),id=i=>i<0?-1:1,Cs=1/120,ma=class{constructor(t,e,n,s,r){this.w=t,this.b=e,this.R=n,this.P=s,this.at=r,this.M=new Ot,this.B=new Ot,this.Bi=new Ot,this.gp=St(),this.pos=St(),this.com=St(),this.who=St(),this.wk=0,this.fa=0,this.fade=0,this.fx=null,this.look=0,this.lh=this.lg=-1,this.up=0}machine(t){let e=this.b,n=this.w,s=this.wk,r=x=>e.at(x,s?1:t),a=-(r("s")-n.Z),o=r("d"),c=s?0:1-Gt(.5,3,e.v),l=r("lean")-.075*c,h=this.M,d=this.P,u=this.at;if(s)this.wreck.mat(h,this.fa/Cs),this.pos.set(h.elements[12],-.15,h.elements[14]);else{let x=Math.atan((r("hf")-r("hr"))/1.44),A=r("pitch")+x;h.makeRotationFromQuaternion(new fe().setFromEuler(new hn(0,-r("yaw"),0)).multiply(new fe().setFromEuler(new hn(A,0,-l,"ZXY"))));let R=r("pitch")<0,N=St(0,0,R?-.74:.7).applyMatrix4(h);h.setPosition(o,-.158-N.y+r(R?"hf":"hr")+Math.abs(Math.sin(l))*.03,a),this.pos.set(o,-.15+r("hr"),a),this.com.set(r("y"),0,a)}let p=r("cf"),g=r("cr"),y=(g-p)/1.44,m=(x,A)=>x.multiply(new Ot().makeTranslation(A.x,A.y,A.z)),f=this.B.multiplyMatrices(h,new Ot().makeRotationX(y).setPosition(0,-(g+(p-g)*.486),0)),M=r("bar"),v=-r("spin");d[0].copy(f);let b=m(f.clone(),u[1]).multiply(new Ot().makeRotationAxis(vh,-M));d[1].copy(b);let T=m(b.clone(),vh.clone().multiplyScalar(p/vh.y));d[2].copy(T),d[3].copy(m(T.clone(),u[3].clone().sub(u[1]))).multiply(new Ot().makeRotationX(v));let S=xh.clone();S.y+=g;let _=Math.atan2(S.y-u[5].y,S.z-u[5].z)-Math.atan2(xh.y-u[5].y,xh.z-u[5].z);d[5].copy(m(f.clone(),u[5])).multiply(new Ot().makeRotationX(-_)),d[6].copy(d[5]).multiply(new Ot().makeTranslation(-u[5].x,-u[5].y,-u[5].z)),d[4].copy(m(f.clone(),S)).multiply(new Ot().makeRotationX(v*.99));let E=this.fx,w=E&&E.atk;Jf(this.R,{M:f,hang:r("hang"),lean:l,bob:(e.cfV+e.crV)*-.018,tuck:w?r("tuck")*.5:r("tuck"),bar:M,look:J(-l*.34-e.r*.25,-.42,.42)+this.look,t:n.t+(E?E.i*3.1:0),shk:Gt(20,60,e.v)*.004+e.jolt*.05,atk:w,ap:w?J(w.p+(t-1)*Cs/w.dur,0,1):0,hit:E?Math.exp(-E.hitT*5)*Gt(-.02,.05,E.hitT):0,dir:E?E.hitDir:0,wpn:E&&E.wpn,stop:c,gp:c>.01?this.gp.set(o-.37,-.15+r("hr")+.1,a+.1).applyMatrix4(this.Bi.copy(f).invert()):null}),s&&(this.body.place(this.fa/Cs),this.who.copy(this.body.w[0])),this.x=o,this.z=a,this.lean=l,this.spin=v,this.hr=r("hr"),this.yaw=r("yaw"),this.psi=r("psi")}loose(){let t=this.b,e=t.down,n=this.M;this.wreck||=new Bo,this.body||=new zo(this.R),this.wk=1,this.fa=0;let s=-e.vs,r=e.u,a=e.n[0],o=-e.n[1],c=Math.sign(t.lean)||Math.sign(a)||1,l=St(e.vx,0,s);if(e.why==="slide"||e.why==="loop")this.wreck.start(n,l.clone(),St(e.why==="loop"?id(t.pitch)*3:0,-t.r-t.beta*4,-c*3.2)),this.body.start(St(e.vx*.98-c*.4,.2,s*.97),St(-.4,-t.r,-c*2.4),c);else if(e.why==="ko"){let h=id(a);this.wreck.start(n,St(e.vx+h*.5,.1,s*.99),St(0,-h*.5,-h*1.7)),this.body.start(St(e.vx+h*(1.4+r*.25),1.2,s*.955),St(-.8,0,-h*2.6),h)}else{let h=Math.abs(o),d=St(e.vx+a*r*1.13,J(r*.05,.3,2.2)*h,s+o*r*1.13);this.wreck.start(n,d,St(-J(r*.2,.5,5)*h,-Math.sign(a||.5)*(1-h)*2.5-(this.w.t*7%1-.5)*2*h,-Math.sign(a||c)*-(1-h)*3-c*h)),this.body.start(St(e.vx+a*r*.45*(1-h),.8+J(r*.09,0,2.8)*(.35+.65*h),s+o*r*.22),St(-J(r*.22,.8,4.6)*h-.3,0,-Math.sign(a||c)*(1-h)*2.2),c)}}tumble(t){let e=this.b,n=e.down;this.wk||this.loose();{let s=Co(this.w.Z-this.wreck.p.z);gi.l=s[0]-.4,gi.r=s[1]+.3}for(this.fa+=Math.min(t,.1);this.fa>=Cs;){this.fa-=Cs;let s=this.wreck,r=s.step();this.block(s);let a=this.body.step();this.bump(this.body),r>2.2&&n.t-this.lh>.12&&(this.lh=n.t,e.ev.push({type:"clank",u:r})),a>2&&n.t-this.lg>.15&&(this.lg=n.t,e.ev.push({type:"thud",u:a}))}e.v=this.wreck.v.length(),e.rub=this.wreck.rub||0}get lying(){let t=this.b.down;return t&&t.t>1.6&&(this.b.v<.6&&this.body?.still>.7||t.t>5.6)}stand(t,e,n){let s=this.b,r=s.feel;this.wk=0,this.lh=this.lg=-1,s.reset(t,e,n),s.feel=r,s.ev.push({type:"up"})}rebase(t){if(this.wk)for(let e of[this.wreck.p,this.wreck.op,...this.body.p,...this.body.q,...this.body.o,...this.body.e])e.z+=t}near(t,e,n,s,r){let a=this.w.Z-e,o=(a%240+240)%240,c=(l,h)=>{let d=l.live?1:l.c,u=l.live?0:l.n,p=t-l.x;if(Math.abs(h)>l.R+s||Math.abs(p)>l.R+s||n>l.h)return;let g=p*d-h*u,y=p*u+h*d,m=g-J(g,-l.a,l.a),f=y-J(y,-l.b,l.b),M=Math.hypot(m,f),v;if(!(M>s)){if(M<1e-4){let b=l.a-Math.abs(g),T=l.b-Math.abs(y);b<T?(m=g<0?-1:1,f=0,v=b+s):(m=0,f=y<0?-1:1,v=T+s)}else m/=M,f/=M,v=s-M;r(m*d+f*u,-(-m*u+f*d),v,l,l.h-n)}};if(Math.abs(t)>5)for(let l of this.w.solids(a)){let h=o-l.s;h>120?h-=240:h<-120&&(h+=240),c(l,h)}for(let l of this.b.live)c(l,a-l.s)}block(t){let e=St(0,0,1).applyQuaternion(t.q);for(let n of[-.65,0,.65]){let s=t.p.x+e.x*n,r=t.p.z+e.z*n;this.near(s,r,t.p.y+e.y*n-.2,.36,(a,o,c,l)=>{t.p.x+=a*c,t.p.z+=o*c;let h=t.v.x*a+(t.v.z+(l.vs||0))*o;h<0&&(t.v.x-=a*h*1.2,t.v.z-=o*h*1.2,t.v.multiplyScalar(.96),t.w.y+=(a*e.z-o*e.x)*n*-h*.8)})}}bump(t){for(let e=0;e<15;e++){let n=t.p[e],s=t.q[e];this.near(n.x,n.z,n.y,.09,(r,a,o,c,l)=>{let h=n.y-s.y;if(l<.3&&l<o+.12&&h<.02){let p=Math.min(l,.03);n.y+=p,s.y=n.y-Math.max(h,0);let g=.02;s.x+=(n.x-s.x)*g,s.z+=(n.z+(c.vs||0)*Cs-s.z)*g;return}let d=Math.min(o,.035);n.x+=r*d,n.z+=a*d,s.x+=r*d,s.z+=a*d;let u=(n.x-s.x)*r+(n.z-s.z+(c.vs||0)*Cs)*a;u<0&&(s.x+=r*u,s.z+=a*u)})}}};var yh=80,ga=16,b1=["boots","extras","gloves","hair","helmet","jeans","shirt","skin","tank","visor"],Ps=i=>{let t=new ae(i);return[t.r,t.g,t.b]},ad="uniform highp sampler2D tT; attribute float iR; vec4 tb(int c){ return texelFetch(tT,ivec2(c,int(iR+.5)),0); } mat4 m4(int k){ vec4 a=tb(k*3),b=tb(k*3+1),c=tb(k*3+2); return mat4(a.x,b.x,c.x,0.,a.y,b.y,c.y,0.,a.z,b.z,c.z,0.,a.w,b.w,c.w,1.); }",od="vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w);",sd=i=>`attribute vec4 pos,nrm,col; attribute vec2 uv0; uniform float uSc; ${ad} ${i?"":Ve+Ge+"varying vec3 vP,vN,vRel,vO; varying vec2 vU; varying vec4 vC; flat varying float vM,vBr,vPl; flat varying vec3 vPa,vPb;"} void main(){ int id=int(pos.w+.5); mat4 M=m4(id/32); vec3 o=pos.xyz*uSc; vec3 w=(M*vec4(o,1.)).xyz; ${i?"gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);":`vO=o; vP=w; vN=mat3(M)*nrm.xyz; vU=uv0/4096.; vC=col; vM=float(id%32); vPa=tb(77).rgb; vPl=tb(77).a; vPb=tb(78).rgb; vBr=tb(73).a; ${od}`} }`,rd=i=>`attribute vec4 pos,nrm,ji,wt,fn; attribute vec3 fit; ${Io} attribute vec2 uv0; uniform float uSc; ${ad} ${i?"":Ve+Ge+"varying vec3 vP,vN,vRel,vO; varying vec2 vU; flat varying int vL; flat varying vec4 vA,vB; flat varying vec3 vJ,vH,vX; flat varying float vSt;"}
 void main(){ int l=int(pos.w+.5); vec3 p=pos.xyz*uSc,n=nrm.xyz; if(l==6){ vec4 q=tb(79); float lo=smoothstep(1.28,.86,p.y)*smoothstep(.02,.20,p.z),a1=p.y*24.+p.x*7.-q.x,a2=p.x*21.-p.y*13.+q.x*1.37; p+=n*(sin(a1)*.0075+sin(a2)*.0045)*lo*q.y; n=normalize(n-vec3(cos(a1)*7.*.0075+cos(a2)*21.*.0045,cos(a1)*24.*.0075-cos(a2)*13.*.0045,0.)*1.5*lo*q.y); } if(l==6){ float k=tb(76).a*max(fn.w,0.); p=mix(p,fit,k*.94); n=normalize(mix(n,fn.xyz,k*.8)+vec3(1e-4)); } if(l==7) p=tuck(p,n); if(l==8) p-=n*.013*smoothstep(.93,1.0,p.y); { float bk=tb(75).a; if(l==6||l==8) p+=n*bk*(.45+.75*exp(-(p.y-1.06)*(p.y-1.06)*22.)); else if(l==5) p+=n*bk*.55*smoothstep(.45,.85,p.y); else if(l==7) p+=n*bk*.25; }
  mat4 M=m4(7+int(ji.x))*wt.x+m4(7+int(ji.y))*wt.y; if(wt.z>0.) M+=m4(7+int(ji.z))*wt.z; if(wt.w>0.) M+=m4(7+int(ji.w))*wt.w; vec3 w=(M*vec4(p,1.)).xyz; ${i?"gl_Position=l==9?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w,1.);":`vO=p; vP=w; vN=mat3(M)*n; vU=uv0/4096.; vL=l; vA=tb(72); vB=tb(73); vJ=tb(74).rgb; vSt=tb(74).a; vH=tb(75).rgb; vX=tb(76).rgb; ${od}`} }`,M1=`${Pe} varying vec3 vO; varying vec2 vU; flat varying int vL; flat varying vec4 vA,vB; flat varying vec3 vJ,vH,vX; flat varying float vSt; uniform highp sampler2DArray tB,tNm,tO; ${ua} ${fh}
 void main(){ if(uMir>.5&&vP.y<-.17) discard; int l=vL; vec3 q=vec3(vU,float(l)); vec4 b4=texture(tB,q); if(l==3&&b4.a<.42) discard; vec3 N=normalize(vN),V=eye(); if(dot(N,V)<0.) N=-N; vec3 Ng=N; N=tbn(N,vU,(texture(tNm,q).rg*2.-1.)*vec2(1.,1.)); vec3 o=texture(tO,q).rgb,base=b4.rgb; float r=clamp(o.g,.06,1.),me=o.b,ao=o.r,lm=dot(base,vec3(.35,.5,.15));
  if(l==6){ ao=.45+.55*ao; base=shirt(vA.rgb,vB.rgb,vSt>5.5?0.:vSt,vO); } else if(l==8&&vSt>5.5) base=vA.rgb*(.62+.3*smoothstep(.0,.6,ao));
  else if(l==5) base=vJ*clamp(lm*17.,.25,2.4);
  else if(l==4){ float sat=(base.r-base.b)/max(base.r,.02); float red=smoothstep(.62,.85,sat)*step(.03,base.r); float cr=smoothstep(.12,.30,lm)*(1.-red); base=mix(base,vH*(lm/.52),cr); base=mix(base,vX*(base.r/.22),red); }
  else if(l==7) base*=vA.a; else if(l==0) base*=mix(vec3(1.),vX*2.,.25);
  float nv=max(dot(N,V),.03); vec3 E=irr(vP,N)*ao; float vis=sunAt(vP),nl=dot(N,uSunD),S=vis*shBike(vP+Ng*.008,.0035); vec3 R=reflect(-V,N);
  if(l==9){ float F=.05+.95*pow(1.-nv,5.); vec3 c=vec3(.010,.009,.012)*(E*2.+.3)+probe(vP,R,.05)*F*1.15+uSunE*3.14159*sunSpec(N,V,vec3(.04),.10,max(nl,0.))*S; gl_FragColor=vec4(fogged(c,vRel,vP.y),uMir>.5?1.:0.); return; }
  vec3 f0=mix(vec3(.04),base,me),dc=base*(1.-me),D; if(l==7){ vec3 wr=vec3(.42,.17,.09),sc=clamp((vec3(nl)+wr)/((1.+wr)*(1.+wr)),0.,1.); D=uSunE*vis*sc*mix(vec3(S/max(vis,.01)),vec3(1.),vec3(.18,.05,.02)); f0=vec3(.028); r=max(r*1.15,.44); } else if(l==5||l==6||l==8) D=uSunE*(S*max(nl,0.)+vis*max(-nl,0.)*.35*vec3(.9,.8,.6)*float(l==6)); else D=uSunE*S*max(nl,0.);
  vec2 eb=envB(r,nv); float so=clamp(pow(nv+ao,exp2(-16.*r-1.))-1.+ao,0.,1.); vec3 c=dc*(E+D+tailL(vP,N)*.5)+probe(vP,R,r)*(f0*eb.x+eb.y)*so+uSunE*3.14159*sunSpec(N,V,f0,max(r,.09),max(nl,0.))*S; if(l==5||l==6||l==8) c+=base*(E*.9+uSunE*vis*.5*max(dot(-V,uSunD),0.))*pow(1.-nv,3.5)*.9;
  gl_FragColor=vec4(fogged(c,vRel,vP.y),uMir>.5?1.:0.); }`;async function cd(i,t,e,n,s=512){let r=Object.keys(i.h).filter(x=>x.startsWith("kit_")).map(x=>x.slice(4)),a=new Float32Array(yh*ga*4),o=new kn(a,yh,ga,Se,wn);o.minFilter=o.magFilter=ze,o.needsUpdate=!0;let c=async x=>{let A=[];for(let R of b1)A.push(await wr(await n(`r_${R}_${x}.webp`),s,s));return A},l=Bi(await c("b"),{srgb:!0,an:4}),h=Bi(await c("n"),{an:4}),d=Bi(await c("o"),{an:2}),u=new Ee,p=new Ee,g=[],y={tT:{value:o},uC:{value:t.map(x=>new ne(...x.c,x.r))},uQ:{value:t.map(x=>new ne(x.m,x.cc,0,0))},uE:{value:t.map(x=>new G(...x.e))},tHeat:{value:e.heat},tLea:{value:e.leather},tScr:{value:e.screen},tPla:{value:e.plate},tTyr:{value:e.tyre}},m={tT:{value:o},tB:{value:l},tNm:{value:h},tO:{value:d}};u.matrixAutoUpdate=p.matrixAutoUpdate=!1;let f=x=>{let A=i.get(x.pos),R=i.get(x.nrm),N=i.get(x.ji),I=i.get(x.wt),k=i.get(x.lo[0]),U=A.length/4,V=[],F=[],X=[],j=new Int32Array(U).fill(-1);for(let it=0;it<U;it++){let Et=A[it*4+3],xt=A[it*4]*x.sc,kt=A[it*4+1]*x.sc,me=A[it*4+2]*x.sc;Et===6?(j[it]=X.length,X.push(it)):(Et===8||Et===5&&kt>.74||Et===7&&kt<1.44&&Math.abs(xt)<.3)&&(V.push(xt,kt,me),F.push(R[it*4]/127,R[it*4+1]/127,R[it*4+2]/127))}let et=new Float32Array(X.length*3),ft=new Float32Array(X.length);X.forEach((it,Et)=>{for(let xt=0;xt<3;xt++)et[Et*3+xt]=A[it*4+xt]*x.sc;for(let xt=0;xt<4;xt++)[5,6,8,9].includes(N[it*4+xt])&&(ft[Et]+=I[it*4+xt]/255)});let Tt=[];for(let it=0;it<k.length;it+=3)j[k[it]]>=0&&Tt.push(j[k[it]],j[k[it+1]],j[k[it+2]]);let Y=Po(Float32Array.from(V),Float32Array.from(F),et,Tt,ft),tt=new Float32Array(U*3),ht=new Int8Array(U*4);return X.forEach((it,Et)=>{for(let xt=0;xt<3;xt++)tt[it*3+xt]=Y.fit[Et*3+xt];for(let xt=0;xt<4;xt++)ht[it*4+xt]=Y.fn[Et*4+xt]}),{fit:tt,fn:ht}},M=i.h.err,v=["bike","rider",...r.map(x=>"kit_"+x)],b={};for(let x of v){let A=i.h[x],R=b[x]={},N=[["pos",4,!1],["nrm",4,!0],["col",4,!0],["uv",2,!1]];if(A.ji){N.push(["ji",4,!1],["wt",4,!0]);let I=f(A);R.fit=new Zt(I.fit,3),R.fn=new Zt(I.fn,4,!0)}for(let[I,k,U]of N)R[I==="uv"?"uv0":I]=new Zt(i.get(A[I]),k,U)}let T={},S={};for(let x of v){let A=i.h[x],R=x!=="rider",N={...R?y:m,uSc:{value:A.sc}};T[x]=Ie({uniforms:N,defines:{GANG:1},vertexShader:(R?sd:rd)(0),fragmentShader:R?dh(t):M1,side:te}),S[x]=new Ue({side:te,uniforms:{...Vt,...N},vertexShader:(R?sd:rd)(1),fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"})}for(let x=0;x<M.length;x++){let A=new Ke(new Float32Array(ga),1);A.setUsage(Tn);let R=[],N=[];for(let I of v){let k=i.h[I],U=I[0]==="k",V=U?new Ke(new Float32Array(ga),1):A;V.setUsage(Tn);let F=new Sn;for(let et in b[I])F.setAttribute(et,b[I][et]);k.cl&&F.setAttribute("col",new Zt(i.get(k.cl[x]),4,!0)),F.setAttribute("position",F.attributes.pos),F.setAttribute("iR",V),F.setIndex(new Zt(i.get(k.lo[x]),1)),F.instanceCount=0;let X=[],j=(et,ft)=>{let Tt=new ie(F,et);Tt.frustumCulled=!1,Tt.matrixAutoUpdate=!1,ft.add(Tt),(U?X:R).push(Tt)};j(T[I],u),x&&j(S[I],p),U&&N.push({iR:V,ms:X,n:0})}g.push({iR:A,ms:R,kt:N,n:0})}return{group:u,sh:p,look:x=>({sd:Ps(x.shirt[0]),sl:Ps(x.shirt[1]),st:x.shirt[2]||0,j:Ps(x.jeans),h:Ps(x.helmet),x:Ps(x.accent),p:Ps(x.paint),p2:Ps(x.paint2),k:x.skin||1,kit:Math.max(0,r.indexOf(x.kit)),bk:x.bulk||0}),write:(x,A)=>{x.slice(0,ga).forEach((R,N)=>{R.row=N;let I=N*yh*4,k=X=>{let j=X.elements;for(let et=0;et<3;et++)a[I++]=j[et],a[I++]=j[4+et],a[I++]=j[8+et],a[I++]=j[12+et]};for(let X of R.P)k(X);for(let X of R.R.pal)k(X);let U=R.col,V=w1(R.b.v/45),F=(X,j)=>{a[I++]=X[0],a[I++]=X[1],a[I++]=X[2],a[I++]=j};F(U.sd,U.k),F(U.sl,R.b.brk),F(U.j,U.st),F(U.h,(U.bk||0)*.45),F(U.x,Math.max(R.flat||0,.55)),F(U.p,U.pl||0),F(U.p2,0),a[I++]=(A+N*2.7)*(9+13*V),a[I++]=V}),o.needsUpdate=!0},fill:(x,A)=>{for(let R of g){R.n=0;for(let N of R.kt)N.n=0}for(let R of x){if(R.off||R.ds>420||R.row===void 0)continue;let N=A(R);if(N<0)continue;let I=g[N];I.iR.array[I.n++]=R.row;let k=I.kt[R.col.kit];k&&(k.iR.array[k.n++]=R.row)}for(let R of g){R.iR.needsUpdate=!0;for(let N of R.ms)N.geometry.instanceCount=R.n,N.visible=R.n>0;for(let N of R.kt){N.n&&(N.iR.needsUpdate=!0);for(let I of N.ms)I.geometry.instanceCount=N.n,I.visible=N.n>0}}},e:M}}var w1=i=>i<0?0:i>1?1:i;var ld=90,_h=1152,bh=["ravi","mani","devi","anu","kiran"],Ho=i=>{let t=new ae(i);return[t.r,t.g,t.b]},Mh=(i,t,e)=>i<t?t:i>e?e:i,hd=i=>`attribute vec4 iA,iB,iC,iD; attribute vec2 uv0; attribute vec4 mt; uniform highp sampler2D tV,tK; uniform float uUs,uTime; float hz(vec3 q){ return fract(sin(dot(q,vec3(127.1,311.7,74.7)))*43758.5453); } ${i?"":Ve+Ge+"varying vec3 vP,vN,vRel,vO; varying vec2 vU; varying vec3 vT; flat varying vec4 vC,vD; flat varying float vSk; flat varying int vM;"}
 void main(){ int v=gl_VertexID; ivec2 b=ivec2((v%128)*9,v/128+int(iB.x+.5)); int f0=int(iB.y)%32,f1=(f0+1)%32,r=int(iB.z+.5); float u=fract(iB.y);
  vec4 a=mix(texelFetch(tK,ivec2(0,r+f0),0),texelFetch(tK,ivec2(0,r+f1),0),u),e=mix(texelFetch(tK,ivec2(1,r+f0),0),texelFetch(tK,ivec2(1,r+f1),0),u),c=mix(texelFetch(tK,ivec2(2,r+f0),0),texelFetch(tK,ivec2(2,r+f1),0),u);
  vec4 t0=texelFetch(tV,b,0),t1=texelFetch(tV,b+ivec2(1,0),0),t2=texelFetch(tV,b+ivec2(2,0),0),t3=texelFetch(tV,b+ivec2(3,0),0),t4=texelFetch(tV,b+ivec2(4,0),0),t5=texelFetch(tV,b+ivec2(5,0),0),t6=texelFetch(tV,b+ivec2(6,0),0),t7=texelFetch(tV,b+ivec2(7,0),0),t8=texelFetch(tV,b+ivec2(8,0),0);
  vec3 p=t0.xyz+t1.xyz*a.x+t2.xyz*a.y+t3.xyz*a.z+t4.xyz*a.w+t5.xyz*e.x+t6.xyz*e.y+t7.xyz*e.z+t8.xyz*e.w; p*=mod(iB.w,10.); { int hm=int(mt.x+.5); if((hm==9||hm==10)&&mod(iB.w,100.)<9.) p=vec3(0.,1.2,0.); if(hm==4){ vec3 q=floor(p*vec3(70.,45.,70.)); p+=normalize(p-vec3(0.,1.52,-.02)+1e-4)*(.004+.011*hz(q)); } } mat3 T=mat3(1.); if(iB.w>90.){ // nobody stands still: weight goes from foot to foot, shoulders turn, heads look round
   float ph=iC.w*61.,t=uTime*.24+ph,y=p.y,si=sin(t*1.7)+.5*sin(t*2.9+1.),an=.20*sin(t*1.3+2.)*smoothstep(.72,1.35,y)+.95*sin(t*2.1)*sin(t*1.37+.6)*smoothstep(1.36,1.46,y); float ca=cos(an),sa=sin(an); T=mat3(ca,0.,-sa,0.,1.,0.,sa,0.,ca); p=T*p; p.x+=.030*si*smoothstep(0.,1.,y); p.z+=.012*sin(t*2.3+ph)*smoothstep(.2,1.4,y); p.y-=.004*si*si*smoothstep(.3,.9,y); } float C=cos(iA.w),S=sin(iA.w),cr=cos(iD.w),sr=sin(iD.w); mat3 Y=mat3(C,0.,-S,0.,1.,0.,S,0.,C)*mat3(cr,sr,0.,-sr,cr,0.,0.,0.,1.); vec3 w=Y*p+iA.xyz;
  ${i?"gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);":"vec3 n=T*(vec3(t0.w,t1.w,t2.w)+vec3(t3.w,t4.w,t5.w)*c.x+vec3(t6.w,t7.w,t8.w)*c.y); vO=p; vP=w; vN=Y*n; vU=uv0*uUs; vT=mt.yzw/255.; vT*=vT; vM=int(mt.x+.5); vC=iC; vD=iD; vSk=fract(iC.w*7.13); vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w);"} }`,S1=`${Pe} varying vec3 vP,vN,vRel,vO; varying vec2 vU; varying vec3 vT; flat varying vec4 vC,vD; flat varying float vSk; flat varying int vM; ${Je}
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
  gl_FragColor=vec4(fogged(c,vRel,vP.y),1.); }`,Vo=["#f2efe6","#7fa6c9","#c9d6b8","#d9a441","#b5482f","#4f7a5a","#8c8fae","#e6c9a8","#2f4f73","#d8d2e6","#a83e52","#e2dcc8"],ud=["#2b2f38","#4a3f35","#6b6457","#28384a","#1d1f22","#5a5f66"],wh=["#b3123f","#e0671a","#0c6b5e","#5a1f86","#d99a12","#124f8c","#a81a6b","#2f7a34","#c43a2c"],E1=["#e8b22a","#1f5c4a","#7a1236","#273a7a","#efe6d0","#c2410c"],T1=["#f4f1e6","#efe8d2","#3b6ea8","#8a2d2d","#4c7a4c"];function A1(i,t,e,n,s){let r=t*7177+Xt.k.length*131+17,a=()=>(r=r*16807%2147483647)/2147483647,o=M=>M[a()*M.length|0],c=[],l=i.Z5[n].obs,h=Xt.r.lim(e+1);for(let M=0;M<4;M++)a();let d=(M,v,b)=>{let T=(M%240+240)%240;for(let S of l){let _=Math.min(Math.abs(S.s-T),240-Math.abs(S.s-T));if(_<S.R+b&&Math.hypot(_,S.x-v)<Math.max(S.a,S.b)+b+.1)return!1}return!0},u=(M,v,b,T,S,_={})=>{let E=M==="devi"||M==="anu";c.push({who:M,clip:v,s:b,x:T,yaw:S,ph:a()*32,k:E?a():a()*.5,sz:.955+a()*.085,c1:Ho(o(M==="devi"?E1:M==="anu"?wh.concat(Vo):Vo)),c2:Ho(o(M==="mani"?T1:E?wh:ud)),..._})},p=["ravi","mani","kiran"],g=["ravi","mani","devi","anu","kiran","ravi","devi"],y={ravi:["talk","hips"],mani:["back"],devi:["talk"],anu:["phone"],kiran:["phone"]},m=M=>M<0?-Math.PI/2:Math.PI/2,f={0:[30,15],1:[6,5],2:[1,2],3:[2,2],4:[34,30]}[n];for(let M of[-1,1]){let v=f[M<0?0:1],b=n===3||n===2?6.05:6.35,T=(M<0?-h[0]:h[1])-.42;if(!(T<b))for(let S=0;S<v;S++){let _=a();for(let E=0;E<40;E++){let w=e+(S+a())/v*240,x=M*(b+a()*(T-b));if(_<.5){let A=o(g),R=Math.max(4.5,8+a()*14-E*.4),N=1;for(let I=0;I<=R;I+=1)if(!d(w+I,x,.42)){N=0;break}if(!N)continue;if(u(A,"walk",w,x,0,{len:R}),a()<.35&&d(w,x+M*.62,.4)){let I=c[c.length-1];u(o(g),"walk",w,x+M*.62*(Math.abs(x)+.7<T?1:-1),0,{len:R,ph:I.ph+9,tw:I})}}else if(_<.78){if(!d(w,x,.5)||!d(w+.95,x,.5))continue;let A=a()*.5-.25;u(o(g),0,w,x,A),u(o(g),0,w+.92,x+.1,Math.PI+A),a()<.4&&d(w+.4,x-M*.8,.4)&&u(o(g),0,w+.45,x+(Math.abs(x)+1.1<T?M*.82:-M*.8),Math.abs(x)+1.1<T?m(-M)+Math.PI*0:m(M))}else{if(!d(w,x,.45))continue;u(o(g),0,w,x,m(M)+a()*1.2-.6,{w:1})}break}}}for(let M of l)if(/^(stall|cart)/.test(M.k)){let v=M.x<0?-1:1,b=Math.abs(M.a*M.c)+Math.abs(M.b*M.n),T=M.x+v*(b+.34),S=e+M.s;if(Math.abs(T)<9.75&&u(o(["ravi","mani","devi","mani"]),0,S+a()*.6-.3,T,m(v)),a()<.6){let _=M.x-v*(b+.38);Math.abs(_)>6.1&&u(o(g),0,S+a()-.5,_,m(-v))}}if(s)for(let[M,v]of s)for(let b of[-1,1])for(let T=Math.max(M,e);T<Math.min(v,e+240);T+=.85+a()*1.1)for(let S=0;S<2;S++){if(a()<(S?.55:.2))continue;let _=b*(6.45+S*.75+a()*.35);Math.abs(_)>(b<0?-h[0]:h[1])-.3||!d(T,_,.35)||u(o(g),0,T+S*.4,_,m(b)+a()*.7-.35,{w:1,cr:1})}for(let M of c)M.clip||(M.clip=o(y[M.who]));return c}function fd(i){let t=i.h.f,e=32,n=new Ee,s=new Ee,r={};n.matrixAutoUpdate=s.matrixAutoUpdate=!1;let a=(d,u,p)=>{let g=new kn(d,u,p,Se,wn);return g.minFilter=g.magFilter=ze,g.generateMipmaps=!1,g.needsUpdate=!0,g};for(let d of bh){let u=t[d],p=Math.ceil(u.n/128),g=new Float32Array(_h*p*u.c.length*4),y=new Float32Array(3*e*u.c.length*4),m={};u.c.forEach((S,_)=>{m[S.n]={row:_*p,k:_*e,sp:S.sp};let E=(x,A,R,N)=>{for(let I=0;I<u.n;I++){let k=((_*p+(I>>7))*_h+(I&127)*9)*4;if(N)for(let U=0;U<3;U++)g[k+(A+U)*4+3]=x[I*3+U]*R;else for(let U=0;U<3;U++)g[k+A*4+U]=x[I*3+U]*R}};E(i.get(S.m),0,S.ms/32767),S.s.forEach((x,A)=>{let R=i.get(x);E(R,A+1,1/(R instanceof Int16Array?32767:127))}),E(i.get(S.nm),0,1/127,1),S.ns.forEach((x,A)=>E(i.get(x),3+A*3,1/127,1));let w=i.get(S.co);for(let x=0;x<e;x++)for(let A=0;A<10;A++)y[(_*e+x)*12+A]=w[x*10+A]*S.cs[A]/32767});let f=new Zt(i.get(u.uv),2),M=new Zt(i.get(u.mt),4),v={tV:{value:a(g,_h,p*u.c.length)},tK:{value:a(y,3,e*u.c.length)},uUs:{value:u.us}},b=Ie({uniforms:v,vertexShader:hd(0),fragmentShader:S1,side:te}),T=new Ue({uniforms:{...Vt,...v},vertexShader:hd(1),fragmentShader:"void main(){ gl_FragColor=vec4(1.); }",side:te});r[d]={clips:m,l:u.l.map((S,_)=>{let E=new Sn,w={};E.setAttribute("uv0",f),E.setAttribute("mt",M),E.setAttribute("position",M);for(let R of["iA","iB","iC","iD"]){let N=w[R]=new Ke(new Float32Array(ld*4),4);N.setUsage(Tn),E.setAttribute(R,N)}E.setIndex(new Zt(i.get(S.i),1)),E.instanceCount=0;let x=new ie(E,b),A=_?new ie(E,T):null;for(let R of[x,A])R&&(R.frustumCulled=!1,R.matrixAutoUpdate=!1);return n.add(x),A&&s.add(A),{g:E,ia:w,x,y:A,n:0}})}}let o=new Map,c="";return{group:n,sh:s,list:(d,u)=>{let p=Xt.r,g=Xt.k;g!==c&&(o.clear(),c=g);let y=d.cam.position.z,m=d.Z-y,f=[],M=Math.max(0,Math.floor((m-14)/240)),v=Math.min(p.cells-1,Math.floor((m+u)/240)),b=d.sim,T=d.wk?d.me.body.p[0]:d.mode==="ride"&&b.v<5?d.pos:null,S=d.cam.position.x,_=y,E=T?T.x-S:0,w=T?T.z-_:0,x=Math.hypot(E,w)||1;for(let R=M;R<=v;R++){let N=o.get(R);N||o.set(R,N=A1(d,R,R*240,p.zone(R*240+1),[[p.start-34,p.start+62],[p.end-72,p.end+34]])),o.size>8&&o.delete(o.keys().next().value);for(let I of N){if(I.s-m>u||I.s-m<-36||d.q<1&&I.cr&&I.ph<15)continue;let k=I.s,U=I.x,V=I.yaw,F=0,X=r[I.who].clips[I.clip];if(I.len){let et=X.sp*I.sz,ft=(d.t+I.ph*3)*et/I.len,Tt=ft%2,Y=I.tw||I,tt=Y===I?Tt:(d.t+Y.ph*3)*et/I.len%2,ht=Y===I?Tt:tt;k+=I.len*(ht<1?ht:2-ht),V=ht<1?0:Math.PI;let it=Math.min(ht,Math.abs(ht-1),2-ht)*I.len;it<.3&&(V+=(ht<.5||ht>1.5?1:-1)*(1-it/.3)*1.55*(ht<1&&ht>.5||ht>1.5?-1:1)),F=1}else if(I.w){let et=Math.atan2(U-b.y,b.s+3-k)-I.yaw;et-=Math.round(et/6.2832)*6.2832;let ft=Mh(1.6-Math.abs(b.s-k)/40,0,1);I.hy=(I.hy||0)+(Mh(et,-.95,.95)*ft-(I.hy||0))*.06,V+=I.hy}let j=k-b.s;if(Math.abs(b.y)>5.3&&Math.sign(b.y)===Math.sign(U)&&j>-3&&j<26?I.dg=Math.min(1,(I.dg||0)+.07):I.dg&&(I.dg=Math.max(0,I.dg-.01)),I.dg){let et=p.lim(k),ft=U<0?et[0]-.1:et[1]+.15;U+=(ft-U)*I.dg}if(!(d.quiet&&Math.abs(k-d.quiet)<17)){if(T||I.av){let et=0;if(T){let ft=U-S,Tt=d.Z-k-_,Y=(ft*E+Tt*w)/x,tt=(ft*w-Tt*E)/x;Y>-1.5&&Y<x+1.2&&Math.abs(tt)<1.5&&(et=1,I.as||=U*(tt>0?w:-w)>0?1:-1)}if(I.av=Mh((I.av||0)+(et?.09:-.015),0,1),I.av>0){let ft=p.lim(k),Tt=U<0?ft[0]+.1:ft[1]-.1;if(U+=(Tt-U)*Math.min(1,I.av*1.2),T&&Math.hypot(U-S,d.Z-k-_)<2.6)continue}}f.push({p:I,who:I.who,cl:X,f:F?(d.t+I.ph)*32/1.08:d.t*32/4+I.ph,x:U,y:0,z:d.Z-k,yaw:V,sz:I.sz,roll:0,c1:I.c1,c2:I.c2,k:I.k,st:!F})}}}for(let R of d.act){let N=R1[R.k];if(!(!N||R.y===void 0))for(let[I,k,U,V,F,X]of N){if(X&&R.ph%1>X)continue;let j=R.rd||={},et=j[k]||={k:R.ph*13.7%1*(I==="devi"?1:.5),a:Vo[(R.ph*97|0)%Vo.length],b:(I==="devi"?wh:ud)[(R.ph*61|0)%6]},ft=Math.cos(R.yaw),Tt=Math.sin(R.yaw);et.c1||=Ho(et.a),et.c2||=Ho(et.b),f.push({who:I,cl:r[I].clips[k],f:d.t*8+R.ph*9,x:R.x+ft*U+Tt*F,y:R.y+V+(R.heave||0),z:R.z-Tt*U+ft*F,yaw:R.yaw,sz:k==="drive"?.94:1,roll:R.roll||0,c1:et.c1,c2:et.c2,k:et.k,hat:k==="scoot"})}}let A=d.cam.position;for(let R of f)R.d=Math.hypot(R.x-A.x,R.z-A.z);return f},fill:(d,u)=>{for(let p of bh)for(let g of r[p].l)g.n=0;for(let p of d){let g=u(p);if(g<0)continue;let y=r[p.who].l[g],m=y.n;m>=ld||(y.n++,y.ia.iA.setXYZW(m,p.x,p.y,p.z,p.yaw),y.ia.iB.setXYZW(m,p.cl.row,(p.f%32+32)%32,p.cl.k,p.sz+(p.hat?10:0)+(p.st?100:0)),y.ia.iC.setXYZW(m,...p.c1,p.k),y.ia.iD.setXYZW(m,...p.c2,p.roll))}for(let p of bh)for(let g of r[p].l)if(g.g.instanceCount=g.n,g.x.visible=g.n>0,g.y&&(g.y.visible=g.n>0),g.n)for(let y in g.ia)g.ia[y].needsUpdate=!0},K:r,e:i.h.err}}var R1={scoot:[["kiran","scoot",0,.82,.22],["devi","ride",0,.86,.62,.4]],auto:[["ravi","drive",0,.78,-.22]]};var Sh=420,C1=0,va=1,xa=2,Wo=3,se=Math.random,qo=(i,t,e)=>i<t?t:i>e?e:i,P1=`attribute vec2 q; attribute vec4 iA,iB,iC,iD; ${Ve} ${Ge} varying vec2 vQ; varying vec3 vP,vRel,vN; flat varying vec4 vC; flat varying float vK,vS;
 void main(){ vec3 w; vN=vec3(0.,1.,0.); if(iB.z<.5||iB.z>2.5){ vec3 R=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),T=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]); float c=cos(iB.y),s=sin(iB.y); vec2 p=mat2(c,s,-s,c)*q*iA.w; w=iA.xyz+R*p.x+T*p.y; }
  else if(iB.z<1.5){ float a=iB.y,b=iD.x; vec3 X=vec3(cos(a),0.,sin(a)),Z=vec3(-sin(a),0.,cos(a)); vec3 Y=Z*cos(b)+vec3(0.,sin(b),0.); vN=normalize(cross(Y,X)); vec2 p=q*iA.w; w=iA.xyz+X*p.x*.42+Y*p.y+vec3(0.,p.x*p.x/iA.w*.5,0.); }
  else { vec3 d=iD.xyz; vec3 e=iA.xyz-cameraPosition; vec3 X=normalize(cross(d,e)+vec3(1e-4)); w=iA.xyz+d*q.y*.0085+X*q.x*iA.w; }
  vQ=q; vP=w; vC=iC; vK=iB.z; vS=iB.w; vRel=bend(w)-cameraPosition; gl_Position=place(w); }`,I1=`${Pe} varying vec2 vQ; varying vec3 vP,vRel,vN; flat varying vec4 vC; flat varying float vK,vS; ${Je}
 float h1(vec2 p){ vec3 q=fract(p.xyx*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); } float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
 void main(){ float a; vec3 c; if(vK>3.5){ float r2=dot(vQ,vQ),k=max(0.,1.-r2); gl_FragColor=vec4(vC.rgb*(k*k*k*.9+exp(-r2*40.)*7.)*vC.a,0.); return; } if(vK>1.5&&vK<2.5){ float w=exp(-vQ.x*vQ.x*5.)*smoothstep(1.,.2,abs(vQ.y)); c=mix(vec3(1.,.36,.06),vec3(1.,.85,.55),vC.a)*9.*vC.a*w; gl_FragColor=vec4(c,0.); return; }
  if(vK>.5&&vK<1.5){ float w=sqrt(max(1.-vQ.y*vQ.y,0.))*(1.-.35*vQ.y); if(abs(vQ.x)>w) discard; vec3 V=-normalize(vRel),n=dot(vN,V)<0.?-vN:vN; float nl=dot(n,uSunD); vec3 b=vC.rgb*(1.-.35*smoothstep(.10,.0,abs(vQ.x)))*(.8+.4*ns(vQ*3.+vS*9.)); float S=sunAt(vP+vec3(0.,.04,0.)); c=b*(irr(vP,n)+uSunE*S*(max(nl,0.)+.35*max(-nl,0.))); gl_FragColor=vec4(fogged(c,vRel,vP.y)*vC.a,vC.a); return; }
  float r=length(vQ),n=ns(vQ*1.7+vS*31.)*.6+ns(vQ*3.9+vS*17.)*.4; a=smoothstep(1.,.15,r+(n-.5)*.75)*vC.a; if(a<.003) discard; a*=smoothstep(-.16,.02,vP.y)*.7+.3; float S=sunAt(vP); vec3 V=normalize(vRel); float ph=.6+1.6*pow(max(dot(V,uSunD),0.),6.); c=vC.rgb*(irr(vP,vec3(0.,1.,0.))*.85+uSunE*S*.55*ph)+vC.rgb*tailL(vP,-V)*.6; gl_FragColor=vec4(fogged(c,vRel,vP.y)*a,a); }`,Xo={0:["#c2247c","#8f7a1e","#5f6b22","#d9b54a","#ece6d4"],1:["#7a6a24","#5d6a20","#94803a"],2:["#8c5a24","#6f7a2a","#a4713a"],3:["#d8d2c0"],4:["#e8a01c","#d9541c","#c2247c","#ece6d4","#e8c81c"]},L1=i=>{let t=new ae(i);return[t.r,t.g,t.b]};for(let i in Xo)Xo[i]=Xo[i].map(L1);function dd(){let i=new Sn,t={};i.setAttribute("q",new ke([-1,-1,1,-1,1,1,-1,1],2)),i.setAttribute("position",i.attributes.q),i.setIndex([0,1,2,0,2,3]);for(let u of["iA","iB","iC","iD"])t[u]=new Ke(new Float32Array(Sh*4),4),t[u].setUsage(Tn),i.setAttribute(u,t[u]);i.instanceCount=0,i.boundingSphere=new Fi(new G,1e6);let e=new ie(i,Ie({vertexShader:P1,fragmentShader:I1,transparent:!0,depthWrite:!1,side:te,blending:Qn,blendSrc:En,blendDst:Dn}));e.frustumCulled=!1,e.matrixAutoUpdate=!1,e.renderOrder=9;let n=[],s=new Map,r=0,a="",o=u=>{if(n.length>=Sh){let p=n.findIndex(g=>g.k!==va);if(p<0)return;n.splice(p,1)}n.push({t:0,r:se()*6.28,vr:0,sd:se(),vx:0,vy:0,vs:0,gr:0,b:0,vb:0,...u})},c=(u,p,g,y,m,f,M,v,b)=>{for(let T=0;T<f;T++)o({k:C1,s:u+(se()-.5)*.3,x:p+(se()-.5)*.25,y:g+se()*.1,vs:y*(.25+se()*.3),vx:(se()-.5)*1.2,vy:.3+se()*.8,z:M*(.7+se()*.6),gr:1.3,c:m,a:v,life:b*(.7+se()*.6),vr:(se()-.5)*1.5})},l=(u,p)=>{let g=u.sim,y=Xt.r;Xt.k!==a&&(a=Xt.k,n.length=0,r=0),p=Math.min(p,.05);let m=!!u.H.pre,f=u.Z-u.cam.position.z;(r<f||r>f+400)&&(r=f-5);let M=f+(u.q<1?45:80);for(;r<M;){r+=.7+se()*2.4;let S=y.zone(r),_=Xo[S];if(S===3&&se()<.7)continue;let E=se()<.55,w=E?(se()<.5?-1:1)*(4.4+se()*1.25):(se()-.5)*10;o({k:va,s:r,x:w,y:-.137,z:.05+se()*.06,c:_[se()*_.length|0],a:1,life:1e9,rest:1,b:se()*.25})}let v=[];for(let S of[u.me,...u.gangL])!S.off&&S.b&&v.push(S);for(let S of v){let _=S.b,E=_.s-f;if(E>110||E<-8)continue;let w=h(E),x=s.get(S)||0;if(_.down){let F=S.who&&S.wk?1:0,X=_.down,j=Math.max(0,X.vs??20)*Math.exp(-X.t*1.4);if(F&&j>3&&X.t<2.2){x+=p*j*1.6*w;let et=u.Z-S.pos.z;for(;x>1;)if(x--,se()<.45)for(let ft=0;ft<2;ft++)o({k:xa,s:et+(se()-.5),x:S.pos.x+(se()-.5)*.5,y:-.1,vs:j*(.5+se()*.5),vx:(se()-.5)*5,vy:1+se()*3,z:.006,life:.25+se()*.35,a:1,c:[1,1,1]});else c(et,S.pos.x,-.08,j*.4,m?[.42,.41,.39]:[.24,.22,.22],1,.16,.22,.9)}s.set(S,x);continue}let A=_.v,R=Math.abs(_.y)>5.6&&(y.zone(_.s)===1||y.zone(_.s)===2)?1:0,N=qo((Math.abs(_.beta)-.07)*6,0,1)+qo((_.lock||0)*(A>6?1:0),0,1),I=m?0:d(6,34,A)*.9,k=A<3||_.air?0:R*A*1.1+N*26+I*16+(Math.abs(_.y)>5.6?A*.25:0);x+=k*p*w;let U=_.s-.72,V=0;for(;x>1&&V++<6;)x--,R?c(U,_.y,-.1,A*.7,y.zone(_.s)===2?[.42,.23,.13]:[.44,.35,.24],1,.2,.34,1.1):N>.15&&se()<N?c(U,_.y,-.1,A*.5,m?[.55,.55,.57]:[.34,.34,.36],1,.15,.22,.9):I&&o({k:Wo,s:U,x:_.y+(se()-.5)*.12,y:-.1,vs:A*(.55+se()*.25),vx:(se()-.5)*1.3,vy:.8+se()*1.6,z:.07+se()*.07,gr:1.1,c:[.3,.31,.34],a:.1*I,life:.35+se()*.3});s.set(S,x>6?0:x)}let b=v.filter(S=>!S.b.down&&S.b.v>7).map(S=>[S.b.s,S.b.y,S.b.v]);for(let S of u.act)S.s!==void 0&&Math.abs(S.vs)>5&&b.push([S.s,S.x,S.vs,S.hw]);for(let S=n.length-1;S>=0;S--){let _=n[S];if(_.t+=p,_.t>_.life||_.s<f-4){n.splice(S,1);continue}if(_.k===va){for(let[E,w,x,A]of b){let R=(E-_.s)*Math.sign(x),N=_.x-w;if(R>-.4&&R<2.4&&Math.abs(N)<1.5+(A||0)&&_.kt!==E){let I=(1-Math.abs(N)/(1.7+(A||0)))*Math.min(1,Math.abs(x)/40);I>.06&&(_.rest||_.y<.4)&&(_.rest=0,_.vy=I*(1.6+se()*3.2),_.vx+=Math.sign(N||se()-.5)*I*(1+se()*2.4),_.vs+=x*I*(.16+se()*.22),_.vb=(se()-.5)*26,_.vr=(se()-.5)*14)}}if(!_.rest){let E=Math.exp(-2.4*p);_.vx=_.vx*E+Math.sin(_.t*7+_.sd*20)*p*5,_.vs*=E,_.vy=_.vy*Math.exp(-1.6*p)-3.4*p,_.y+=_.vy*p,_.b+=_.vb*p,_.r+=_.vr*p,_.y<-.137&&(_.y=-.137,_.vy=0,_.vb=0,_.vr=0,_.b=_.sd*.25,_.vx*=.8,_.vs*=.8,Math.abs(_.vs)+Math.abs(_.vx)<.3&&(_.rest=1,_.vs=_.vx=0))}}else if(_.k===xa)_.vy-=9.8*p,_.y<-.14&&_.vy<0&&(_.vy*=-.4,_.vs*=.7),_.y+=_.vy*p;else{let E=Math.exp(-(_.k===Wo?2.6:1.9)*p);_.vs*=E,_.vx*=E,_.vy=_.vy*E-(_.k===Wo?2.2:0)*p,_.y+=_.vy*p,_.z+=_.gr*p*(_.k===Wo?.7:1),_.r+=_.vr*p}_.s+=_.vs*p,_.x+=_.vx*p}let T=0;for(let S of n){let _=S.t/S.life,E=S.k===va?1:S.k===xa?1-_:S.a*Math.min(1,_*9)*(1-_)*(1-_);t.iA.setXYZW(T,S.x,S.y,u.Z-S.s,S.k===va||S.k===xa?S.z:Math.min(S.z,2.2)),t.iB.setXYZW(T,0,S.r,S.k,S.sd),t.iC.setXYZW(T,...S.c,E),t.iD.setXYZW(T,S.k===xa?S.vx:S.b,S.vy,-S.vs,0),T++}for(let S of u.gangL)if(S.cop&&!S.off){let _=Math.abs(u.Z-S.pos.z-f),E=u.t*2.3%1,w=S.b,x=w.down?.5:1;if(_>700)continue;for(let A of[-1,1]){let R=(E+(A>0?.5:0))%1,N=R<.12||R>.2&&R<.34?1:.05;for(let[I,k]of[[.62,1.02],[-.95,1]]){if(T>=Sh)break;let U=k,V=S.pos.x+A*.2*Math.cos(w.lean||0)+Math.sin(w.lean||0)*U*.9;t.iA.setXYZW(T,V,(w.down?.25:U*Math.cos(w.lean||0))+(S.pos.y||0),S.pos.z-I,.3+_*.011),t.iB.setXYZW(T,0,0,4,0),t.iC.setXYZW(T,...A<0?[1,.06,.04]:[.06,.18,1],N*x*(m?3.2:1.3)),t.iD.setXYZW(T,0,0,0,0),T++}}}i.instanceCount=T,e.visible=T>0;for(let S in t)t[S].needsUpdate=!0},h=u=>qo(1.4-u/80,.15,1),d=(u,p,g)=>(g=qo((g-u)/(p-u),0,1),g*g*(3-2*g));return{mesh:e,step:l,L:n}}var Yo=["paint","paint2","black","rubber","chrome","steel","glass","head","tail","ind","cloth","sign","canvas","dark","inside","cargo","lamp","rim"],pd=24,Eh={paint:[1,1,1,.42,0,1],paint2:[1,1,1,.42,0,1],black:[.018,.018,.019,.55,0,0],rubber:[.013,.013,.013,.82,0,0],chrome:[.72,.71,.69,.16,1,0],steel:[.36,.35,.34,.42,1,0],glass:[.01,.012,.012,.04,0,0],head:[.9,.9,.88,.12,.6,1],tail:[.38,.012,.01,.16,0,1],ind:[.62,.2,.015,.18,0,1],cloth:[1,1,1,.88,0,0],sign:[1,1,1,.5,0,.5],canvas:[.03,.031,.034,.62,0,0],dark:[.008,.008,.008,.9,0,0],inside:[1,1,1,.7,0,0],cargo:[1,1,1,.8,0,0],lamp:[1,.85,.6,.4,0,0],rim:[.46,.46,.47,.34,1,0]},Th=i=>`attribute vec4 pos,nrm,col,iA,iB,iC,iD; attribute vec2 uv0; uniform float uSc; uniform vec3 uW[8]; ${i?"":Ve+Ge+"varying vec3 vP,vN,vRel,vO; varying vec2 vU; varying vec4 vC,vI,vT; flat varying int vM; flat varying vec3 vT2;"}
 void main(){ int id=int(pos.w+.5),m=id%32,g=id/32; vec3 p=pos.xyz*uSc,n=nrm.xyz; if(g>0&&g<9){ vec3 w=uW[g-1]; float a=-iB.y*.29/w.z,c=cos(a),s=sin(a); mat3 R=mat3(1.,0.,0.,0.,c,s,0.,-s,c); if(w.y>0.){ float q=-iB.x,cc=cos(q),ss=sin(q); R=mat3(cc,0.,-ss,0.,1.,0.,ss,0.,cc)*R; } p=R*p+vec3(w.x,w.z,-w.y); n=R*n; } else { vec3 o=vec3(0.,.42,0.); vec3 q=p-o; float cp=cos(iB.w),sp=sin(iB.w),cr=cos(iC.w),sr=sin(iC.w); mat3 R=mat3(1.,0.,0.,0.,cp,sp,0.,-sp,cp)*mat3(cr,sr,0.,-sr,cr,0.,0.,0.,1.); p=R*q+o; p.y+=iD.w; n=R*n; }
  float c=cos(iA.w),s=sin(iA.w); mat3 Y=mat3(c,0.,-s,0.,1.,0.,s,0.,c); vec3 w=Y*p+iA.xyz; ${i?"gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);":"vO=pos.xyz*uSc; vP=w; vN=Y*n; vU=uv0; vC=col; vI=iB; vT=iC; vT2=iD.xyz; vM=m; vRel=bend(w)-cameraPosition; if(uMir>.5) vRel=bend(vec3(w.x,-.30-w.y,w.z))-cameraPosition; gl_Position=place(w);"} }`,md=`${Pe} varying vec3 vP,vN,vRel,vO; varying vec2 vU; varying vec4 vC,vI,vT; flat varying int vM; flat varying vec3 vT2; uniform vec4 uC[${Yo.length}]; uniform vec2 uQ[${Yo.length}]; uniform sampler2D tAt; ${Je}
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
  gl_FragColor=vec4(fogged(c+em,vRel,vP.y),1.); }`;function gd(i,t){let e={uC:{value:Yo.map(o=>new ne(...Eh[o].slice(0,4)))},uQ:{value:Yo.map(o=>new $t(Eh[o][4],Eh[o][5]))},tAt:{value:t}},n={},s=new Ee,r=new Ee;s.matrixAutoUpdate=r.matrixAutoUpdate=!1;for(let o in i.h.v){let c=i.h.v[o],l=Array.from({length:8},(g,y)=>new G(...c.w[y]||[0,0,1])),h=n[o]={l:[],w:c.w},d=c,u={pos:[d.pos,4,!1],nrm:[d.nrm,4,!0],uv0:[d.uv,2,!0],col:[d.col,4,!0]},p={};for(let g in u)p[g]=new Zt(i.get(u[g][0]),u[g][1],u[g][2]);c.lo.forEach((g,y)=>{let m={},f=new Zt(i.get(c.cl[y]),4,!0);for(let _ of["iA","iB","iC","iD"])m[_]=new Ke(new Float32Array(pd*4),4),m[_].setUsage(Tn);let M=_=>{let E=i.get(_);if(!E.length)return null;let w=new Sn;for(let x in p)w.setAttribute(x,p[x]);w.setAttribute("col",f),w.setAttribute("position",p.pos);for(let x in m)w.setAttribute(x,m[x]);return w.setIndex(new Zt(E,1)),w.instanceCount=0,w},v={...e,uSc:{value:d.sc},uW:{value:l}},b={ia:m,n:0,ms:[]},T=(_,E,w,x)=>{if(!_)return;let A=new ie(_,E);A.frustumCulled=!1,A.matrixAutoUpdate=!1,A.renderOrder=w,x.add(A),b.ms.push(A)},S=M(g);T(S,Ie({uniforms:v,vertexShader:Th(0),fragmentShader:md,side:te}),0,s),T(y<3?M(d.glass):null,Ie({uniforms:v,defines:{GLASS:1},vertexShader:Th(0),fragmentShader:md,side:te,transparent:!0,depthWrite:!1,blending:Qn,blendSrc:En,blendDst:Dn}),6,s),y>0&&T(S,new Ue({uniforms:{...Vt,...v},vertexShader:Th(1),fragmentShader:"void main(){ gl_FragColor=vec4(1.); }",side:te}),0,r),h.l.push(b)})}return{group:s,sh:r,kinds:n,fill:(o,c)=>{for(let l in n)for(let h of n[l].l)h.n=0;for(let l of o){let h=n[l.k];if(!h)continue;let d=c(l);if(d<0)continue;let u=h.l[Math.min(d,h.l.length-1)],p=u.n;if(p>=pd)continue;u.n++;let g=u.ia;g.iA.setXYZW(p,l.x,l.y,l.z,l.yaw),g.iB.setXYZW(p,l.steer||0,l.spin||0,(l.lamp?2:0)+(l.brk?.999:0),l.pitch||0),g.iC.setXYZW(p,...l.c,l.roll||0),g.iD.setXYZW(p,...l.c2||l.c,l.heave||0)}for(let l in n)for(let h of n[l].l){for(let d of h.ms)d.geometry.instanceCount=h.n,d.visible=h.n>0;if(h.n)for(let d in h.ia)h.ia[d].needsUpdate=!0}},e:i.h.err}}var Ir=i=>(globalThis.__load||(async t=>new Uint8Array(await(await fetch(t)).arrayBuffer())))(i),Is=[{px:.95,tol:2.4,far:340,cars:260,folk:120,sh:1024,me:2,mir:.4},{px:1.15,tol:1.9,far:440,cars:340,folk:170,sh:1536,me:1,mir:.5},{px:1.35,tol:1.5,far:560,cars:460,folk:220,sh:2048,me:1,mir:.5},{px:1.75,tol:1.35,far:640,cars:560,folk:260,sh:2048,me:1,mir:.5}],ya=(i,t)=>{let e=0;for(;e+1<i.length&&i[e+1]<=t;)e++;return e},Lr=[{n:"Road view",roll:.07,lag:.012},{n:"Low view",roll:.24,lag:.02},{n:"Rider's eye",roll:.55,lag:0}];var D1={kerb:.7,wall:.7,guard:.7,truss:1,lamp:1,pole:1,rk0:1,rk1:1,rk2:1,can0:.8,can1:.8,can2:.8,grass:.3,shrub:.4,start:900,finish:900,tower:1500,bhead:900},N1={truss:26,rk0:22,rk1:22,rk2:22,can0:12,can1:12,can2:12,tower:30,start:8,finish:8},Zo=class{constructor(t,e){let n=this.r=new bo({canvas:t,context:e,antialias:!1,powerPreference:"high-performance",stencil:!1});n.outputColorSpace=es,n.toneMapping=yi,n.autoClear=!1,n.sortObjects=!0,n.debug.checkShaderErrors=!!globalThis.__SHADERLOG,n.info.autoReset=!1,this.scene=new ts,this.scene.matrixWorldAutoUpdate=!1,this.cam=new bn(60,1.7,.08,6e3),this.post=new Fo(n),this.q=3,this.sim=new ns,this.t=0,this.gangL=[],this.play=null,this.cs={d:.9,roll:0,fov:58,lag:0,y:0,ps:0,j:0},this.fade=0,this.Z=0,this.mode="ride",this.view=0}get pos(){return this.me.pos}get com(){return this.me.com}get who(){return this.me.who}get wk(){return this.me.wk}set look(t){this.me.look=t}async build(t=()=>{},e="day"){let n=async _=>new Mr(await Ao(await Ir(_+".gz"))),s=async _=>wr(await Ir(_),0,0,this.half&&!/road_m|asphalt/.test(_)?.5:1);t(.02);let[r,a,o,c,l,h,d]=await Promise.all(["town","env","bike","rider","cast","folk","palms"].map(n));t(.35);let u=["plaster","concrete","brick","tiles","wood","metalpaint","rust","fabric"];this.pe=a;let[p,g,y]=await Promise.all([Promise.all(u.map(_=>s(`t_${_}_c.webp`))),Promise.all(u.map(_=>s(`t_${_}_n.webp`))),Promise.all(["t_grime.webp","t_signs.webp","t_asphalt_c.webp","t_asphalt_n.webp","t_asphalt_h.webp","t_road_m.webp"].map(_=>s(_))),this.light(e)]),m=a.h;t(.6);let f=this.lit,M={c:Bi(p,{srgb:!0}),n:Bi(g),lm:f.lm,gr:ti(y[0]),sg:ti(y[1],{srgb:!0}),ac:ti(y[2],{srgb:!0,an:16}),an:ti(y[3],{an:16}),ah:ti(y[4],{an:16}),rm:ti(y[5],{an:16}),gl:f.gl,gs:f.gs};t(.7),this.tw=Ff(r,M),this.gr=Bf(M),this.sea=Hf(),this.en=Of(M),this.scene.add(this.en),this.sky=Vf(),this.sky.material.uniforms.tSkyD.value=f.sd,this.pl=Gf(d);for(let _ of[this.tw.group,this.gr,this.sea,this.sky,this.pl.group])this.scene.add(_);t(.8),this.cars=gd(l,ti(await s("v_atlas.webp"),{srgb:!0})),this.scene.add(this.cars.group),this.dy=new ts,this.dy.matrixWorldAutoUpdate=!1,this.dy.add(this.cars.sh),this.fk=fd(h),this.scene.add(this.fk.group),this.dy.add(this.fk.sh),this.fkL=[],this.air=dd(),this.scene.add(this.air.mesh),this.dc=new vr(...this.H.sh,1,200),this.act=[],this.wr=m.layout.map((_,E)=>{let w=_.inst.filter(k=>k.n==="pole").map(k=>k.p).sort((k,U)=>k[0]-U[0]);if(!w.length)return null;let x=[],A=(k,U,V,F)=>{let X=[];for(let j=0;j<=F;j++){let et=j/F;X.push([Ht(k[0],U[0],et),Ht(k[1],U[1],et)-V*4*et*(1-et),Ht(k[2],U[2],et)])}x.push(X)},R=5,N=()=>(R=R*16807%2147483647)/2147483647;w.forEach((k,U)=>{let V=w[(U+1)%w.length],F=V[0]+(U===w.length-1?240:0);for(let[X,j]of[[-.95,9.05],[-.35,9.05],[.45,9.05],[.95,9.05],[-.95,8.25],[.95,8.25]])A([-(k[1]+X*.3)-10,j,-k[0]],[-(V[1]+X*.3)-10,j,-F],1.1+N()*.4,18);if(E===0||E===4)for(let X=0;X<5;X++)A([-k[1]-10,7.2+.05*X,-k[0]],[-9.9,4.3+N()*3,-(k[0]+N()*18-9)],.35,10)});let I=Wf(x);return this.scene.add(I),I});let v=async(_,E)=>ti(await wr(o.raw(_)),E),b=o.h.tex;this.bk=Zf(o,{heat:await v(b.mk_heat_col,{srgb:!0}),leather:await v(b.mk_leather_nor),screen:await v(b.mk_screen_col,{srgb:!0}),plate:ti(await s("plates.webp"),{srgb:!0,clamp:!0}),tyre:await v(b.mk_tyre_nor)}),t(.88);let T={};await Promise.all(Object.keys(c.h.mesh).map(async _=>{let[E,w,x]=await Promise.all(["b","n","o"].map(R=>s(`r_${_}_${R}.webp`))),A=(R,N)=>{let I=ti(R,N);return I.flipY=!1,I};T[_]={b:A(E,{srgb:!0}),n:A(w),o:A(x)}})),this.rd=await Kf(c,T),this.actor=new Ee,this.actor.add(this.bk.g,this.rd.g),this.scene.add(this.actor),this.shs=new ts,this.shs.add(this.bk.sh,this.rd.sh),this.shs.matrixWorldAutoUpdate=!1,this.sc=new vr(-1.35,1.35,1.1,-1.1,.1,14),this.Z5=m.layout.map((_,E)=>({items:_.inst.map(w=>({n:w.n,x:-w.p[1]-10,y:w.p[2],z:-w.p[0],r:Math.PI/2+w.r,s:w.s,b:w.n[0]==="b"&&w.n.length===2,zone:E})),pals:_.palms.map(([w,x,A,R,N,I])=>({v:w%3,x:-A-10,y:R,z:-x,r:N,s:I}))}));for(let _ of this.Z5)_.items.sort((E,w)=>w.z-E.z),_.pals.sort((E,w)=>w.z-E.z);this.solid(r),this.setRoute();let S=["body","steer","forkLow","wheelF","wheelR","swing","chain"];this.at=S.map(_=>this.bk.parts[_].at),this.me=new ma(this,this.sim,this.rd,S.map(_=>this.bk.parts[_].m),this.at),this.gang=await cd(new Mr(await Ao(await Ir("gang.gz"))),o.h.mat,{heat:this.bk.uni.tHeat.value,leather:this.bk.uni.tLea.value,screen:this.bk.uni.tScr.value,plate:this.bk.uni.tPla.value,tyre:this.bk.uni.tTyr.value},_=>Ir(_),this.half?256:512),this.scene.add(this.gang.group),this.dy.add(this.gang.sh),this.setQ(this.q),t(.93)}async warm(t){let e=this.r,n=e.getContext(),s=[],r=this.post,a=()=>r.view(.06),o=()=>new Promise(u=>setTimeout(u,0)),c=async()=>{let u=null;try{u=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0)}catch{}if(n.flush(),!u)return o();for(let p=0;p<2e3&&(await o(),n.clientWaitSync(u,0,0)===n.TIMEOUT_EXPIRED);p++);n.deleteSync(u)};this.advance(.001,1),this.bends(),this.sharp(),this.scene.updateMatrixWorld(),this.shs.updateMatrixWorld();let l=[],h=[],d=[];for(let u of[this.scene,this.dy,this.shs])u.traverse(p=>{if(!p.isMesh){p.visible||(d.push(p),p.visible=!0);return}let g=p.geometry;s.push([p,p.visible,g,g.instanceCount]),p.visible=!0,g.isInstancedBufferGeometry&&(g.instanceCount=1),(u===this.scene?l:h).push(p)});try{try{if(e.extensions.has("KHR_parallel_shader_compile")){let b=T=>Promise.race([e.compileAsync(T,this.cam),new Promise(S=>setTimeout(S,15e3))]);await b(this.scene),await b(this.dy),await b(this.shs)}}catch{}let u=!this.H.pre,p=new Set,g=[this.gr,this.sea,this.air.mesh];this.actor.traverse(b=>{b.isMesh&&p.add(b)}),u&&(this.gr.material.uniforms.tRef.value=r.ref.texture);let y=b=>{if(a(),u){let T=g.map(S=>S.visible);for(let S of g)S.visible=!1;Vt.uMir.value=1,e.setRenderTarget(r.ref),e.clear(),this.swap(!0),e.render(this.scene,this.cam),this.swap(!1),Vt.uMir.value=0,g.forEach((S,_)=>{S.visible=T[_]})}e.setRenderTarget(r.main),e.clear(),e.render(this.scene,this.cam)};for(let b of l)b.visible=!1;let m=l.filter(b=>!p.has(b)),f=8;for(let b=0;b<m.length;b+=f){let T=m.slice(b,b+f);for(let S of T)S.visible=!0;y();for(let S of T)S.visible=!1;t?.(b/m.length),await c()}e.setRenderTarget(this.ds),e.clear(),e.render(this.dy,this.dc),await c();let M=this.bk.kitIds,v=this.bk.on;for(let b=0;b<Math.max(4,M.length);b++){this.bk.kit(M[b%M.length]),this.bk.lod(b%4),this.rd.lod(b%4);for(let T of p)T.visible=!0;for(let T of h)T.visible=!0;e.setRenderTarget(this.sh),e.clear(),e.render(this.shs,this.sc),y(),await c()}for(let b of p)b.visible=!1;this.bk.kit(this.worn||v),this.lv=-1,r.finish(this.cam,{lane:!0,t:0,exp:1,day:!0,blur:.1,rad:.02,sun:new $t(.5,.5),sunOn:1},null),await c()}finally{for(let[u,p,g,y]of s)u.visible=p,y!==void 0&&(g.instanceCount=y);for(let u of d)u.visible=!1;r.first=!0,e.setRenderTarget(null),this.lean()}}lean(){let t=this.r.properties,e=new Set,n=a=>{a?.isTexture&&e.add(a)},s=a=>{for(let o in a)n(a[o]?.value)};s(Vt);for(let a of[this.scene,this.dy,this.shs])a.traverse(o=>{o.material?.uniforms&&s(o.material.uniforms)});let r=0;for(let a of e){let o=a.image,c=o?.data;if(!c?.byteLength||c.byteLength<4e6||a.keep)continue;let l=t.has(a)?t.get(a):0;!l||!l.__webglTexture||l.__version!==a.version||(r+=c.byteLength,a.source.data={data:null,width:o.width,height:o.height,depth:o.depth},a.mipmaps=[])}return r}async light(t){if(this.tod===t)return this.line;let e=Sr[t]||Sr.day,n=e.pre,s=this.ask=t,r=async b=>wr(await Ir(n+b),0,0,1),a=(b,T)=>Promise.all([...Array(T)].map((S,_)=>r(b+_+".webp"))),[o,c,l,h,d,u,p,g]=await Promise.all([n?Ir(n+"env.gz").then(Ao).then(b=>new Mr(b)):this.pe,a("lm",16),a("ls",16),a("lg",5),a("gs",5),a("zp",6),r("sky_d.webp"),r("zsun.webp")]);if(this.ask!==s)return;let y=o.h,m=(b,T,S,_,E,w)=>{let x=new na(b,T,S,_);return x.format=E,x.type=w,x.minFilter=x.magFilter=Ne,x.wrapS=_i,x.wrapT=x.wrapR=Ln,x.unpackAlignment=1,x.needsUpdate=!0,x},f=(b,T)=>{b.value?.dispose?.(),b.value=T};c.forEach((b,T)=>{for(let S=0;S<b.data.length;S+=4)b.data[S+3]=l[T].data[S]});{let b=new kn(o.get(y.sky.d),y.sky.w,y.sky.h,Se,jn);b.wrapS=_i,b.minFilter=b.magFilter=Ne,b.needsUpdate=!0,f(Vt.tSky,b)}{let T=100,S=u.map((E,w)=>{let x=128>>w,A=new Uint8Array(x*x*T*4),R=E.width*4;for(let N=0;N<T;N++){let I=N%20*x*4,k=(N/20|0)*x;for(let U=0;U<x;U++)A.set(E.data.subarray((k+U)*R+I,(k+U)*R+I+x*4),(N*x+U)*x*4)}return A}),_=new Ui(S[0],128,128,T);_.format=Se,_.type=Oe,_.minFilter=Mn,_.magFilter=Ne,_.generateMipmaps=!0,_.needsUpdate=!0,_.onUpdate=()=>{let E=this.r.getContext();for(let w=1;w<6;w++)E.texSubImage3D(E.TEXTURE_2D_ARRAY,w,0,0,0,128>>w,128>>w,T,E.RGBA,E.UNSIGNED_BYTE,S[w]);E.texParameteri(E.TEXTURE_2D_ARRAY,E.TEXTURE_MAX_LEVEL,5)},f(Vt.tProbe,_)}["tShR","tShG","tShB"].forEach((b,T)=>f(Vt[b],m(o.get(y.sh[T]),40,4,10,Se,jn)));{let b=new Uint8Array(276480*5);for(let T=0;T<b.length;T++)b[T]=g.data[T*4];f(Vt.tSunV,m(b,960,72,20,_r,Oe))}let M=this.lit,v=this.lit={lm:Bi(c,{clamp:!0,an:4}),gl:Bi(h,{an:4}),gs:Lf(d,{an:16}),sd:ti(p,{an:1})};if(v.gl.wrapT=v.sd.wrapT=Ln,this.H=e,this.tod=t,Nf(e),!!M){this.scene.traverse(b=>{b.material?.isShaderMaterial&&(b.material.needsUpdate=!0)});for(let b in M)M[b].dispose();this.tw.uni.tLm.value=v.lm,this.gr.material.uniforms.tGl.value=v.gl,this.gr.material.uniforms.tGs.value=v.gs,this.sky.material.uniforms.tSkyD.value=v.sd,[this.dc.left,this.dc.right,this.dc.top,this.dc.bottom]=e.sh,this.dc.updateProjectionMatrix(),this.setQ(this.q),this.post.first=!0,this.busy=(this.busy||0)+1,await(this.line=(this.line||Promise.resolve()).then(()=>this.warm()).finally(()=>{this.busy--}))}}solid(t){let e={cart:1,menu:1,chairs:1,bin:1,stall0:1,stall1:1,stall2:1},n={lamp:.13,pole:.16,roadsign:.07,bollard:.13},s=/^(kerb|wall|boat|manhole|drain|rk\d|guard|truss|can\d|grass|shrub)$/,r={};for(let a of this.Z5){let o=a.obs=[];for(let c of a.items){if(c.b||s.test(c.n)||Math.abs(c.x)>9.6)continue;let l=r[c.n]||=(()=>{let u=t.h.mesh[c.n],p=t.get(u.pos),g=9e9,y=-9e9,m=9e9,f=-9e9;for(let v=0;v<p.length;v+=4){let b=p[v]*u.sc+u.off[0],T=p[v+2]*u.sc+u.off[2];p[v+1]*u.sc+u.off[1]>1.6||(g=Math.min(g,b),y=Math.max(y,b),m=Math.min(m,T),f=Math.max(f,T))}let M=n[c.n];return M?[0,0,M,M]:[(g+y)/2,(m+f)/2,(y-g)/2*.94,(f-m)/2*.94]})(),h=Math.cos(c.r),d=Math.sin(c.r);o.push({k:c.n,x:c.x+h*l[0]+d*l[1],s:-(c.z-d*l[0]+h*l[1]),c:h,n:-d,a:l[2],b:l[3],R:Math.hypot(l[2],l[3])+.4,soft:e[c.n],h:n[c.n]?6:1.5})}for(let c of a.pals)Math.abs(c.x)<9.6&&c.y>-.5&&o.push({k:"palm",x:c.x,s:-c.z,c:1,n:0,a:.19*c.s,b:.19*c.s,R:.7,h:9});for(let c of o)c.s=(c.s%240+240)%240}}solids(t){return this.Z5[Xt.r.zone(t)].obs}setRoute(){let t=Xt.r,e=new Float32Array(2048*2*4);this.en.set(t);for(let c=0;c<2048;c++){let l=t.weights(c*8),h=c*4;e[h]=l[1],e[h+1]=l[2],e[h+2]=l[3],e[h+3]=l[4],e[8192+h]=t.height(c*8)}Vt.tRt.value?.dispose();let n=Vt.tRt.value=new kn(e,2048,2,Se,wn);n.minFilter=n.magFilter=ze,n.needsUpdate=!0,this.one=[{n:"start",s:t.start,x:0,y:0,r:Math.PI/2},{n:"finish",s:t.end,x:0,y:0,r:Math.PI/2},{n:"tower",s:t.end+62,x:27,y:-1.2,r:Math.PI/2}];for(let c of t.S)c.z===3&&this.one.push({n:"bhead",s:c.a+1,x:0,y:0,r:Math.PI/2},{n:"bhead",s:c.b-1,x:0,y:0,r:Math.PI/2});this.sim.near=c=>this.solids(c);let s=[16,12,19,14,11,20,13,15];this.rows=[];let r=77,a=()=>(r=r*16807%2147483647)/2147483647,o=-1;for(let c=0;c<t.cells;c++){let l=[];if(t.zone(c*240+1)===0)for(let h=0;h<2;h++){let d=[0,1,2,3,4,5,6,7];for(let p=7;p>0;p--){let g=a()*(p+1)|0;[d[p],d[g]]=[d[g],d[p]]}d[0]===o&&d.push(d.shift()),o=d[7];let u=h*120;for(let p of d)l.push({n:"b"+p,x:-10,y:0,z:-u,r:Math.PI/2,s:1,b:1,zone:0,tint:a()*4|0}),u+=s[p]}this.rows.push(l)}this.one=this.one.map(c=>({...c,at:c.s,s:1}));for(let c of this.Z5[4].items)c.b&&(c.tint=a()*4|0)}setQ(t){this.q=t;let e=Is[t].sh;if(this.sh&&this.sh.width===e&&this.ds.width===(t<1?1024:2048)&&this.dsH===this.H.pre)return;this.dsH=this.H.pre,this.sh&&(this.sh.dispose(),this.sh.depthTexture.dispose()),this.sh=new Nn(e,e),this.sh.depthTexture=new zi(e,e,Jn),Vt.tShadow.value=this.sh.depthTexture,this.ds&&(this.ds.dispose(),this.ds.depthTexture.dispose());let n=t<1?1024:2048,s=this.H.pre?n/2:n/4;this.ds=new Nn(n,s),this.ds.depthTexture=new zi(n,s,Jn),Vt.tDyn.value=this.ds.depthTexture}resize(t,e,n=1){this.w=t,this.h=e,this.dpr=n,this.ms??=this.q<1?2:4;let s=this.pm=Math.min(n,Is[3].px,Math.sqrt(37e5/(t*e))),r=Math.round(t*s),a=Math.round(e*s);this.r.setPixelRatio(1),this.r.setSize(r,a,!1),this.post.size(r,a,this.ms),this.cam.aspect=t/e}sharp(){let t=Math.min(1,Math.min(this.dpr,Is[this.q].px,this.pm)/this.pm*(this.sc_||1)),e=this.post;e.view(t),Vt.uRes.value.set(e.vw,e.vh)}addRider(t,e){let n={P0:this.rd.P0,idx:this.rd.idx,pal:this.rd.pal.map(()=>new Ot)},s=new ma(this,t,n,this.at.map(()=>new Ot),this.at);return s.col=this.gang.look(e),this.gangL.push(s),s}machine(t){let e=this.sim,n=this.me;n.machine(t);let s=n.wk,r=n.B,a=n.x,o=n.z,c=n.lean;this.bk.uni.uBrk.value=e.brk;{let p=n.wk?1:0;n.flat=le(n.flat||0,p,p?7:5,Math.min(.05,this.dtd||1/60)),this.rd.uni.uFit.value=Math.max(n.flat,.45);for(let g of this.gangL)g.flat=le(g.flat||0,g.wk?1:0,7,Math.min(.05,this.dtd||1/60))}this.rd.uni.uFr.value=this.t*20*Ht(.35,1.15,J(e.v/45,0,1))%this.rd.anim.frames;let l=s?n.pos.clone().lerp(n.who,.5).setY(.3):St(a+Math.sin(c)*.5,.42+n.hr,o),h=s?J(.8+n.pos.distanceTo(n.who)*.62,1.35,4):1.35;h!==this.sz&&(this.sz=h,this.sc.left=-h,this.sc.right=h,this.sc.top=h*.815,this.sc.bottom=-h*.815,this.sc.updateProjectionMatrix()),Vt.uBike.value.set(a,0,o,s||this.gone?0:1-J(n.hr*3,0,.3)),Vt.uBikeR.value.set(Math.cos(n.yaw),Math.sin(n.yaw),0,0);let d=St(0,.8,.86).applyMatrix4(r);this.rd.uni.uWnd.value.set(this.t*Ht(9,24,J(e.v/50,0,1)),J(e.v/45,0,1)*(1-.8*(this.me.flat||0))),this.bk.spin(this.mode!=="ride"?J((e.v-5)/8,0,1):0,n.spin),Vt.uTail.value.set(d.x,d.y,d.z,this.gone?0:.16+e.brk*1.5);{let p=St(0,.86,-.72).applyMatrix4(r);Vt.uLamp.value.set(p.x,p.y,p.z,s||this.gone?0:this.lamp??this.H.lamp),Vt.uLampD.value.set(Math.sin(n.psi),Math.cos(n.psi))}let u=this.sc;u.position.copy(l).addScaledVector(Vt.uSunD.value,6),u.up.set(0,1,0),u.lookAt(l),u.updateMatrixWorld(),Vt.uShM.value.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse)}wear(t,e){this.worn=e.id,this.rd.wear(t&&t.id!=="kili"?this.gang.look(t.look):null);let n=r=>{let a=new ae(r);return[a.r,a.g,a.b]},s={};for(let r in e.fin||{})s[r]=n(e.fin[r]);this.bk.wear(e.paint&&n(e.paint),e.paint2&&n(e.paint2),s),this.bk.kit(e.id)}show(t){this.actor.visible=!!t,this.rd.g.visible=this.rd.sh.visible=t==="all",this.bk.sh.visible=!!t,this.gone=!t}falling(t){let e=this.sim;if(!e.down){this.fade=Math.max(0,this.fade-t*2.6);return}if(this.me.wk||(this.cs.f=this.cs.w=null),this.me.tumble(t),(this.fade>0||(this.play?this.play.canStand:this.me.lying))&&(this.fade=Math.min(1,this.fade+t*3),this.fade>=1)){let s=this.Z-this.me.body.p[0].z+9;this.play?this.play.back(s):this.me.stand(s,.9,9),this.cs.f=this.cs.g=null,this.cs.d=e.y,this.cs.ps=0,this.cs.h=this.cs.sl=0,this.post.first=!0}}place(t){let e=Is[this.q],n=t?170:e.far,s=this.cam,r=s.position.z,a=s.position.x,o=this.Z-r,c=this.tw.kinds,l=Xt.r,h=this.mode==="ride"?34:270,d=s.matrixWorld.elements,u=Math.hypot(d[8],d[10])||1,p=-d[8]/u,g=-d[10]/u,y=this.k1*(t?2.5:1);for(let E in c){for(let w of c[E].L)w.n=0;c[E].glass&&(c[E].glass.n=0)}let m=(E,w)=>{let x=c[E.n],A=r-w,R=E.b?20:N1[E.n]||3,N=D1[E.n],I=E.b?n:N?N>5?N:N*n:n*.45;if(A>(E.n==="grass"?Math.min(130,I):E.n==="boat"?Math.min(200,n):I)||A<-h||p*(E.x-a)-g*A<-R-3)return;let k=Math.abs(E.x-a)-(R>9?0:1),U=Math.hypot(Math.max(A>0?A-1.5:-A-R,0),Math.max(k,1.2)),V=ya(c[E.n].e,U*y),F=x.L[V],X=F.n;X<256&&(F.n++,F.a.setXYZW(X,E.x,E.y,w,E.r),F.b.setXY(X,E.b?+E.n[1]+(E.zone===4?8:0)+(E.tint||0)*.25:-1,E.s??1));let j=x.glass;if(j&&U<90&&j.n<256){let et=j.n++;j.a.setXYZW(et,E.x,E.y,w,E.r),j.b.setXY(et,-1,E.s??1)}},f=this.pl.L,M=this.pl.e,v=this.pn||=f.map(E=>E.map(()=>0));for(let E of v)E.fill(0);let b=Math.max(0,Math.floor((o-h)/240)),T=Math.min(l.cells-1,Math.floor((o+n)/240)),S=[0,0,0,0,0];for(let E=b;E<=T;E++){let w=l.zone(E*240+1),x=this.Z5[w],A=this.Z-E*240;for(let R of this.rows[E])m(R,A+R.z);for(let R of x.items)R.b&&w===0||m(R,A+R.z);for(let R of x.pals){let N=A+R.z,I=r-N;if(I>n||I<-h||p*(R.x-a)-g*I<-9)continue;let k=Math.hypot(I,R.x-a),U=Math.max(t?1:0,ya(M,k*y)),V=f[R.v][U],F=v[R.v][U]++;F<200&&(V.geometry.attributes.iA.setXYZW(F,R.x,R.y,N,R.r),V.geometry.attributes.iB.setXY(F,R.s,0))}!t&&this.wr[w]&&S[w]<4&&this.wr[w].geometry.attributes.iz.setX(S[w]++,A)}for(let E of this.one)m(E,this.Z-E.at);let _=(E,w)=>{E.clearUpdateRanges(),E.addUpdateRange(0,w*E.itemSize),E.needsUpdate=!0};for(let E in c){for(let x of c[E].L)x.q.geometry.instanceCount=x.n,(x.q.visible=x.n>0)&&(_(x.a,x.n),_(x.b,x.n));let w=c[E].glass;w&&(w.q.geometry.instanceCount=w.n,(w.q.visible=w.n>0)&&(_(w.a,w.n),_(w.b,w.n)))}for(let E=0;E<3;E++)for(let w=0;w<f[E].length;w++){let x=f[E][w],A=Math.min(200,v[E][w]);x.geometry.instanceCount=A,(x.visible=A>0)&&(_(x.geometry.attributes.iA,A),_(x.geometry.attributes.iB,A))}t||(this.wr.forEach((E,w)=>{E&&(E.geometry.instanceCount=S[w],E.visible=S[w]>0,E.geometry.attributes.iz.needsUpdate=!0)}),this.gr.material.uniforms.uZ0.value=Math.round(r/16)*16)}camera(t,e){let n=this.sim,s=this.cs,r=d=>n.at(d,t),a=this.pos.z,o=this.pos.x,c=r("v"),l=r("lean"),h=this.cam;if(this.wk){let d=this.who,u=St().lerpVectors(d,this.pos,J(1.6/(1+d.distanceTo(this.pos)),0,.4));{let f=this.play?.cop,M=this.play?.held>0&&f?.act?f.act.pos:null;s.hd=le(s.hd||0,M?1:0,3.5,e),M&&(s.hp||=St()).copy(M),s.hp&&s.hd>.01&&u.lerp(s.hp,.45*s.hd)}s.f||=h.position.clone(),s.g||=u.clone(),(!s.w||s.w.distanceTo(d)>20)&&(s.w=d.clone(),s.vz=c*1),e>.001&&(s.vz=le(s.vz,J((s.w.z-d.z)/e,-8,75),14,e),s.w.copy(d),s.f.z-=s.vz*e,s.g.z-=s.vz*e),s.g.lerp(u,1-Math.exp(-9*e));let p=J(this.pos.z-d.z,0,5),g=Math.max(u.z+4.2,d.z+p*.5+3.6),y=0;for(let f of this.act){let M=f.z-d.z;Math.abs(f.x-(d.x+s.f.x)*.5)<2.1&&M>.5-(f.hl||2)&&M<g-d.z+1.2+(f.hl||2)&&(y=1)}s.up=le(s.up||0,y,5,e);let m=St(J(u.x*.72+.5,-5.5,5.5),1.75+p*.1+s.up*2.3+s.hd*.35,g+s.up*.8+s.hd*1.5);s.f.lerp(m,1-Math.exp(-(3.6+s.f.distanceTo(m)*.2)*e)),h.position.copy(s.f),h.up.set(0,1,0),h.lookAt(s.g.x,Math.max(s.g.y,.1)+.1,s.g.z),s.roll=le(s.roll,0,4,e),h.rotateZ(s.roll),s.fov=le(s.fov,52+J((1.1-h.aspect)/.6,0,1)*16,4,e),h.fov=s.fov}else if(this.mode==="ride"){let d=n.feel,u=Lr[this.view],p=this.view===0,g=this.view===2;s.f=s.g=null;{let E=c*Math.sin(n.psi)+n.vx;s.d+=E*e*.55,s.d=le(s.d,this.com.x,5,e);let w=s.d-this.com.x;Math.abs(w)>4?s.d=this.com.x:s.d=this.com.x+J(w,-.9,.9)}s.ps=le(s.ps,r("psi")*(p?.5:.62),6,e),s.lag=le(s.lag,J(n.aL*u.lag,-.45,.5),3.5,e),s.y=le(s.y,(n.cf+n.cr)*.5,9,e),s.h=le(s.h||0,r("hr"),7,e),s.j=Math.max(n.jolt,le(s.j,0,7,e));let y=J((1.1-h.aspect)/.6,0,1),m=Math.sin(s.ps),f=Math.cos(s.ps),M=this.t,v=Gt(8,54,c),b=(p?0:Gt(25,60,c)*.004)+s.j*(p?.01:.022),T=-l*u.roll*Gt(4,20,c),S=Math.sin(M*61)*b,_=Math.sin(M*73+1)*b;if(p){let E=Ht(4.6,5.55,v)+s.lag+y*1.2,w=Ht(2.62,3.12,v)+y*.35,x=.34,A=J(s.d+x*f-m*E*.6,-7.6,7.4);s.fov=le(s.fov,Ht(49,52,v)+(n.boost?4:0)+y*9,4,e),h.position.set(A+S,-.15+s.h*.7+w+_,a+E*f+x*m);let R=Math.tan(s.fov*Math.PI/360),N=Math.atan(R*Ht(.36,.3,y)),I=30+c*.5,k=An(n.s+I*.5),U=s.ps+J(k*I*.55,-.05,.05);h.up.set(0,1,0);let V=this.Z-h.position.z,F=(lh(V+34)-lh(V))/34;s.sl=le(s.sl||0,F,7,e),h.lookAt(h.position.x+Math.sin(U),h.position.y-Math.tan(N)+s.sl*.9,h.position.z-Math.cos(U))}else if(g){let E=St(0,1.62,-.06).applyMatrix4(this.rd.pal[4]);s.fov=le(s.fov,70+v*6+y*10,4,e),h.position.set(E.x+S*.5,E.y+_*.5,E.z),h.up.set(0,1,0),h.lookAt(E.x+m*10,E.y-2.6+aa(n.s+8)*10,E.z-f*10)}else{let E=2.95+c*.006+s.lag+y*.9,w=1.36-Gt(15,60,c)*.16,x=.26,A=J(s.d+x*f-m*E,-9.1,8),R=10+c*.05;h.position.set(A+S,-.15+s.h+w-(s.y-.04)*.35+_,a+E*f+x*m),s.fov=le(s.fov,52+Gt(10,60,c)*14+(n.boost?5:0)+y*12,4,e),h.up.set(0,1,0),h.lookAt(s.d+x*.3+m*R,-.15+s.h*.6+.98+y*.1+aa(n.s+6)*R,a-f*R)}s.roll=le(s.roll,T,9,e),h.rotateZ(s.roll),h.fov=s.fov}else this.shot&&this.shot(h,this.pos,this);h.near=this.mode==="ride"&&this.view===2&&!this.wk?.31:.08,h.updateProjectionMatrix(),h.updateMatrixWorld()}bends(){let t=this.cam.position.z,e=this.Z-t,n=Vt.uBd.value,s=Xt.r,r=2,a=s.height(e),o=[],c=[],l=0,h=0;for(let y=0,m=e;y<372;y++,m+=r)y%7===0&&o.push([h,l,s.height(m)-a,s.slope(m)]),l+=An(m)*r,h+=l*r;let d=0,u=0;for(let y=0,m=e;y<=24;y++,m-=r)c.push([u,d,s.height(m)-a,s.slope(m)]),d-=An(m)*r,u-=d*r;for(let y=0;y<52;y++){let m=y*14-40;if(m<0)n[y].fromArray(c[Math.min(24,Math.round(-m/r))]);else{let f=m/14,M=Math.floor(f),v=f-M,b=o[M],T=o[M+1]||b;n[y].set(Ht(b[0],T[0],v),Ht(b[1],T[1],v),Ht(b[2],T[2],v),Ht(b[3],T[3],v))}}Vt.uCamZ.value=t,Vt.uHead.value=-(this.head||0),Vt.uS0.value=this.Z,Vt.uElev.value=a;let p=null;for(let y of s.S)y.a&&(!p||Math.abs(y.a-e-170)<Math.abs(p.a-e-170))&&(p=y);let g=s.S[s.S.indexOf(p)-1];Vt.uZn.value.set(this.Z-p.a,g.z,p.z,0)}bent(t){let e=Vt.uBd.value,n=J((Vt.uCamZ.value-t.z+40)/14,0,50),s=n|0;n-=s;let r=e[s],a=e[s+1],o=n*n*(3-2*n),c=n*n*n-2*n*n+n,l=n*n*n-n*n;return t.x+=Ht(r.x,a.x,o)+14*(r.y*c+a.y*l),t.y+=Ht(r.z,a.z,o)+14*(r.w*c+a.w*l),t}advance(t,e){if(this.dtd=t,this.falling(t),this.t+=t,Vt.uTime.value=this.t%3600,Math.abs(this.sim.s-this.Z)>2400){let n=Math.floor((this.sim.s-this.Z)/240)*240;this.Z+=n,this.post.shift=-n;for(let s of this.act)s.z+=n;for(let s of[this.me,...this.gangL])s.rebase(n)}this.machine(e);for(let n of this.gangL)n.off||(n.ds=Math.abs(n.b.s-this.sim.s),n.ds<420&&n.machine(e));this.camera(e,t),this.head=(this.head||0)+An(this.sim.s)*this.sim.v*t,this.head=J(this.head,-.35,.35)}draw(t,e){if(this.busy)return;let n=this.r;n.info.reset(),this.sharp(),this.advance(t,e),this.bends(),this.scene.updateMatrixWorld(),this.shs.updateMatrixWorld(),this.k1=Is[this.q].tol/(this.post.H*this.cam.projectionMatrix.elements[5]*.5),this.finer(),this.movers(),n.setRenderTarget(this.sh),n.clear(),n.render(this.shs,this.sc);let s=this.post;if(!this.H.pre){Vt.uMir.value=1,this.gr.visible=this.sea.visible=!1;for(let d of this.wr)d&&(d.visible=!1);this.bk.fan(!1),this.place(!0),this.cars.fill(this.act,this.pickM),this.fk.fill(this.fkL,this.fpickM),this.air.mesh.visible=!1,this.gang.fill(this.gangL,this.gpickM);let h=this.lv;this.bk.lod(3),this.rd.lod(3);for(let d of this.rd.g.children)d.userData.small&&(d.visible=!1);this.q<1&&(this.pl.group.visible=!1),n.setRenderTarget(s.ref),n.setClearColor(0,1),n.clear(),this.swap(!0),n.render(this.scene,this.cam),this.swap(!1),Vt.uMir.value=0,this.gr.visible=this.sea.visible=this.pl.group.visible=!0;for(let d of this.rd.g.children)d.visible=!0;this.bk.lod(h),this.rd.lod(h),this.bk.fan(!0)}this.place(),this.cars.fill(this.act,this.pick),this.fk.fill(this.fkL,this.fpick),this.air.step(this,t),this.gang.fill(this.gangL,this.gpick),this.gr.material.uniforms.tRef.value=s.ref.texture,this.gr.material.uniforms.uSmear.value=Math.max(.002,this.mode==="ride"?this.sim.v*.0085:this.sim.v*.0085),n.setRenderTarget(s.main),n.setClearColor(0,1),n.clear(),n.render(this.scene,this.cam);let r=Vt.uSunD.value.clone(),a=Math.sin(Vt.uHead.value),o=this.cam.position.clone().addScaledVector(r,1e3).project(this.cam),c=r.clone().applyQuaternion(this.cam.quaternion.clone().conjugate()).z<0,l=new Ot;s.shift&&(s.first=!0,s.shift=0),s.finish(this.cam,{lane:this.mode==="ride"&&this.view!==1,t:this.t,exp:this.exp||this.H.exp,day:!!this.H.pre,blur:J(.0062/Math.max(t,.004),.12,.6),rad:Gt(34,62,this.sim.v)*.035+(this.sim.boost?.06:0),sun:new $t(o.x*.5+.5,o.y*.5+.5),sunOn:c?Gt(2.2,1,Math.max(Math.abs(o.x),Math.abs(o.y))):0,prev:l},this.out||null)}finer(){let t=this.cam.position,e=Math.min(t.distanceTo(this.pos),this.wk?t.distanceTo(this.who):1e9),n=this.k1*Math.max(.3,e-.9);this.lv=this.mode==="ride"?Math.max(Is[this.q].me,n>.0042?2:1):n<.0011&&this.q>0?0:n<.0026?1:2,this.bk.lod(this.lv),this.rd.lod(this.lv)}movers(){let t=this.act,e=this.cam.position,n=this.r,s=v=>Math.hypot(v.x-e.x,v.z-e.z),r=new G(0,0,-1).applyQuaternion(this.cam.quaternion),a=this.dc,o=e.x+r.x*30,c=Math.round((e.z+r.z*34)*4)/4,l=Is[this.q],h=this.k1;Vt.uDynK.value=0;for(let v of t)v.ds=s(v);for(let v of this.gangL){let b=v.wk?v.body.p[0]:v.pos,T=v.wk?v.wreck.p:v.pos,S=E=>r.x*(E.x-e.x)+r.z*(E.z-e.z),_=E=>Math.hypot(E.x-e.x,E.z-e.z);v.fd=Math.max(S(b),S(T)),v.dc=v.ds=Math.min(_(b),_(T))}let d=this.gangL.filter(v=>!v.off&&v.ds<420);this.gang.write(d,this.t);let u=this.fkL=this.fk.list(this,l.folk);(t.length||d.length||u.length)&&(a.position.set(o*.3,0,c).addScaledVector(Vt.uSunD.value,100),a.up.set(0,1,0),a.lookAt(o*.3,0,c),a.updateMatrixWorld(),Vt.uDynM.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this.cars.fill(t,v=>v.ds>110?-1:v.ds<30?2:3),this.gang.fill(this.gangL,v=>v.dc>110?-1:v.dc<34?2:3),this.fk.fill(u,v=>v.d>70?-1:v.d<26?2:3),n.setRenderTarget(this.ds),n.clear(),n.render(this.dy,a),Vt.uDynK.value=1);let p=Vt.uOc.value,g=t.concat(d.map(v=>({x:v.pos.x,z:v.pos.z,hw:v.wk?.5:.16,hl:.82,ds:v.dc})),u.filter(v=>v.y===0&&v.d<40).map(v=>({x:v.x,z:v.z,hw:.15,hl:.15,ds:v.d+14}))).filter(v=>v.ds<95&&r.x*(v.x-e.x)+r.z*(v.z-e.z)>-6).sort((v,b)=>v.ds-b.ds);for(let v=0;v<20;v++){let b=g[v];b?p[v].set(b.x,b.z,b.hw,b.hl):p[v].w=0}let y=v=>r.x*(v.x-e.x)+r.z*(v.z-e.z),m=this.cars.e,f=this.fk.e,M=this.gang.e;this.pick=v=>y(v)<-8||v.ds>l.cars?-1:ya(m,Math.max(1,v.ds-2.2)*h),this.fpick=v=>y(v)<-2?-1:ya(f,v.d*h),this.fpickM=v=>v.d>60?-1:3,this.pickM=v=>v.ds>110?-1:v.ds<26?2:3,this.gpick=v=>v.fd<-4?-1:ya(M,Math.max(1,v.dc-.9)*h),this.gpickM=v=>v.dc>90?-1:v.dc<14?2:3}swap(t){let e=this.tw.kinds;for(let n in e){let s=e[n].L[0].q.material;s.side!==te&&(s.side=t?ln:Kn)}}};var We=Math.PI*2,Te=(i,t,e)=>i<t?t:i>e?e:i,vd=(i,t,e)=>i+(t-i)*e,k1=(i,t,e,n)=>t+(i-t)*Math.exp(-e*n),Ah=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},U1=Ah,Ae=32e3,D={buf:i=>new Float32Array(Math.round(i*Ae)),noise(i,t,e=1){for(let n=0;n<i.length;n++)i[n]+=(t()*2-1)*e;return i},lp(i,t,e=t){let n=0;for(let s=0;s<i.length;s++){let r=1-Math.exp(-We*vd(t,e,s/i.length)/Ae);n+=(i[s]-n)*r,i[s]=n}return i},hp(i,t){let e=0,n=1-Math.exp(-We*t/Ae);for(let s=0;s<i.length;s++)e+=(i[s]-e)*n,i[s]-=e;return i},env(i,t,e){for(let n=0;n<i.length;n++){let s=n/Ae;i[n]*=Math.min(1,s/t)*Math.exp(-s/e)*Math.min(1,(i.length-n)/200)}return i},sine(i,t,e,n,s=1){let r=0;for(let a=0;a<i.length;a++){let o=a/Ae;r+=We*(e+(t-e)*Math.exp(-o/n))/Ae,i[a]+=Math.sin(r)*s}return i},drive(i,t){for(let e=0;e<i.length;e++)i[e]=Math.tanh(i[e]*t);return i},norm(i,t=.9){let e=1e-6;for(let n of i)e=Math.max(e,Math.abs(n));for(let n=0;n<i.length;n++)i[n]*=t/e;return i},mix(i,t,e=1,n=0){n=Math.round(n*Ae);for(let s=0;s<t.length&&s+n<i.length;s++)i[s+n]+=t[s]*e;return i},loop(i,t=.05){let e=Math.round(t*Ae),n=i.length-e,s=i.slice(0,n);for(let r=0;r<e;r++){let a=r/e;s[r]=i[r]*Math.sqrt(a)+i[n+r]*Math.sqrt(1-a)}return s},pluck(i,t,e,n,s){let r=D.buf(t),a=Ae/i-(1-n)/n,o=Math.floor(a),c=a-o,l=new Float32Array(o+1),h=0;for(let p=0;p<l.length;p++)h+=(s()*2-1-h)*e,l[p]=h;let d=0,u=0;for(let p=0;p<r.length;p++){let g=(d+1)%l.length,y=l[d]*c+l[g]*(1-c);u=y*n+u*(1-n),r[p]=y,l[d]=u*.9965,d=g}return r}},Dr={hit(i){let e=D.noise(D.buf(.42),i,1);D.lp(e,7800,700),D.env(e,6e-4,.022);let n=D.noise(D.buf(.42),i,.8);D.lp(n,1500,300),D.env(n,.002,.06);let s=D.sine(D.buf(.42),230,46,.032);return D.env(s,.001,.12),D.mix(e,n,1.1),D.mix(e,s,1.7),D.norm(D.drive(D.norm(e,1),3.4))},smash(i){let e=D.noise(D.buf(1.9),i,1);D.lp(e,5200,180),D.env(e,.001,.22);let n=D.sine(D.buf(1.9),150,32,.06);D.env(n,.001,.26),D.mix(e,n,2.1);for(let s=0;s<10;s++){let r=180+i()*900,a=D.sine(D.buf(.6),r*1.06,r,.03);for(let o=0;o<a.length;o++)a[o]*=1+.5*Math.sin(o*.09*(1+i()*.01));D.env(a,.001,.05+i()*.12),D.mix(e,a,.34,i()*.16)}D.drive(D.norm(e,1),3);for(let s=0;s<46;s++){let r=2600+i()*5600,a=D.sine(D.buf(.16),r,r,1);D.env(a,5e-4,.012+i()*.03),D.mix(e,a,.1*(.4+i()),.05+Math.pow(i(),1.7)*1.1)}return D.norm(e)},pop(i){let t=D.noise(D.buf(.16),i);D.lp(t,2600,400),D.env(t,8e-4,.02);let e=D.sine(D.buf(.16),210,84,.02);return D.env(e,.001,.035),D.norm(D.drive(D.mix(t,e,1.2),2.4),.8)},skid(i){let t=Math.round(Ae*1.6),e=new Float32Array(t),n=0,s=0,r=0;for(let a=0;a<t;a++)r+=(i()*2-1-r)*.004,n+=(1040+r*5200)/Ae,s+=(1570+r*6900)/Ae,e[a]=Math.sin(We*n)*.5+Math.sin(We*s)*.28+Math.sin(We*n*2)*.2+(i()*2-1)*.5;return D.hp(e,500),D.lp(e,4200),D.norm(D.loop(e,.2),.6)},grind(i){let t=D.noise(D.buf(1.4),i);D.hp(t,900),D.lp(t,6500);let e=1;for(let n=0;n<t.length;n++){n%260===0&&(e=.35+i()*.65);let s=n/Ae;t[n]=t[n]*e+.16*Math.sin(We*1730*s+3*Math.sin(We*31*s))*e+.1*Math.sin(We*2870*s)}return D.norm(D.loop(t,.15),.55)},hiss(i){let t=D.noise(D.buf(2),i);return D.hp(t,2600),D.lp(t,9e3),D.norm(D.loop(t,.3),.5)},clang(i){let t=D.buf(.8);for(let[e,n,s]of[[523,1,.22],[1187,.8,.3],[1931,.6,.18],[2874,.5,.12],[4127,.3,.07]]){let r=D.sine(D.buf(.8),e*1.01,e,.02,n);D.env(r,.001,s),D.mix(t,r)}return D.mix(t,Dr.hit(i),.9),D.norm(t,.8)},swing(i){let t=D.noise(D.buf(.22),i);D.lp(t,900,3600),D.hp(t,500);for(let e=0;e<t.length;e++)t[e]*=Math.sin(e/t.length*Math.PI)**2;return D.norm(t,.5)},crash(i){let t=D.noise(D.buf(1.5),i);D.lp(t,6500,260),D.env(t,.001,.3);for(let n=0;n<7;n++){let s=300+i()*2600,r=D.sine(D.buf(.5),s,s*.97,.1);D.env(r,.001,.05+i()*.09),D.mix(t,r,.28,n*.09+i()*.07)}let e=D.sine(D.buf(.6),130,38,.07);return D.env(e,.001,.16),D.mix(t,e,1.5),D.norm(D.drive(t,2))},thud(i){let t=D.sine(D.buf(.25),120,48,.03);D.env(t,.001,.07);let e=D.lp(D.noise(D.buf(.25),i),900);return D.env(e,.001,.04),D.norm(D.mix(t,e,1.4),.8)},scrape(i){let t=D.noise(D.buf(.5),i);D.hp(t,1800);for(let n=0;n<t.length;n++)t[n]*=.5+.5*Math.sin(n/Ae*We*61);let e=D.sine(D.buf(.5),2300,1700,.3,.3);return D.mix(t,e),D.env(t,.004,.16),D.norm(t,.55)},whoosh(i){let t=D.noise(D.buf(.55),i);D.lp(t,2600,350);for(let e=0;e<t.length;e++){let n=e/t.length;t[e]*=Math.sin(Math.pow(n,.6)*Math.PI)**2}return D.norm(t,.8)},land(i){let t=D.sine(D.buf(.3),90,44,.05);D.env(t,.001,.08);let e=D.lp(D.noise(D.buf(.3),i),2400,500);return D.env(e,.001,.06),D.norm(D.mix(t,e,.8),.8)},cash(){let i=D.buf(.4);for(let[t,e]of[[1318,0],[1760,.06],[2637,.12]]){let n=D.sine(D.buf(.28),t,t,1);D.mix(n,D.sine(D.buf(.28),t*2,t*2,1),.25),D.env(n,.002,.07),D.mix(i,n,.6,e)}return D.norm(i,.5)},beep(){let i=D.sine(D.buf(.22),523,523,1);return D.drive(i,3),D.lp(i,2400),D.env(i,.004,.08),D.norm(i,.5)},go(){let i=D.buf(.7);for(let t of[523,784,1046])D.mix(i,D.sine(D.buf(.7),t,t,1),.5);return D.drive(i,2.4),D.lp(i,3400,1200),D.env(i,.004,.22),D.norm(i,.6)},horn(){let i=D.buf(.62);for(let t of[349,440])for(let e=1;e<7;e++)D.mix(i,D.sine(D.buf(.62),t*e,t*e,1),.5/e);D.drive(i,1.6);for(let t=0;t<i.length;t++){let e=t/i.length;i[t]*=Math.min(1,e*30,(1-e)*12)*(e>.42&&e<.5?.1:1)}return D.norm(i,.6)},thunder(i){let t=D.noise(D.buf(3.4),i);D.lp(t,420,60),D.lp(t,500,90);let e=0;for(let n=0;n<t.length;n++){n%900===0&&(e=.35+i()*.65);let s=n/Ae;t[n]*=e*Math.min(1,s*9)*Math.exp(-s/1.1)}return D.lp(t,900),D.norm(t,.9)},siren(){let i=D.buf(1.6),t=0;for(let e=0;e<i.length;e++){let n=e/i.length,s=720+420*Math.sin(n*We);t+=We*s/Ae,i[e]=Math.tanh(Math.sin(t)*2.5)*.6+Math.sin(t*2)*.15}return D.lp(i,2600),D.norm(i,.6)},whine(i){let e=Math.round(Ae/160)*60,n=new Float32Array(e);for(let s=0;s<e;s++){let r=s/Ae;n[s]=Math.sin(We*160*r)*.5+Math.sin(We*160*2*r)*.35+Math.sin(We*160*3*r+.6)*.3+Math.sin(We*160*5*r)*.13}return D.drive(n,2),D.norm(n,.5)},wind(i){let t=D.noise(D.buf(2.4),i);return D.lp(t,900),D.hp(t,160),D.norm(D.loop(t,.3),.7)},rainl(i){let t=D.noise(D.buf(2.2),i);return D.hp(t,1500),D.lp(t,7e3),D.norm(D.loop(t,.3),.5)},kick(i){let t=D.sine(D.buf(.32),165,46,.035);return D.env(t,.001,.12),D.mix(t,D.env(D.noise(D.buf(.02),i),.001,.004),.4),D.norm(D.drive(t,1.8))},snare(i){let t=D.noise(D.buf(.26),i);D.hp(t,900),D.env(t,.001,.065);let e=D.sine(D.buf(.26),240,178,.02);return D.env(e,.001,.05),D.norm(D.mix(t,e,.9),.8)},hat(i){let t=D.noise(D.buf(.09),i);return D.hp(t,6500),D.env(t,.001,.02),D.norm(t,.5)},skinLo(i){let t=D.sine(D.buf(.3),128,92,.02);return D.mix(t,D.sine(D.buf(.3),214,196,.03),.4),D.env(t,.001,.085),D.mix(t,D.env(D.lp(D.noise(D.buf(.05),i),3e3),.001,.01),.7),D.norm(t,.8)},skinHi(i){let t=D.sine(D.buf(.16),520,392,.012);return D.mix(t,D.sine(D.buf(.16),940,860,.02),.5),D.env(t,.001,.032),D.mix(t,D.env(D.hp(D.noise(D.buf(.04),i),1500),.001,.008),.6),D.norm(t,.7)},bass(i){let t=D.pluck(55,.9,.35,.55,i);return D.mix(t,D.sine(D.buf(.9),55,55,1),.35),D.drive(t,2.4),D.lp(t,1500,500),D.env(t,.002,.4),D.norm(t,.8)},chug(i){let t=D.pluck(110,.5,.8,.5,i);return D.mix(t,D.pluck(164.81,.5,.8,.5,i),.8),D.drive(D.norm(t,1),7),D.lp(t,2100),D.lp(t,3800),D.hp(t,90),D.env(t,.002,.07),D.norm(t,.6)},power(i){let t=D.pluck(110,1.9,.9,.62,i);return D.mix(t,D.pluck(164.81,1.9,.9,.62,i),.85),D.mix(t,D.pluck(220,1.9,.9,.62,i),.6),D.drive(D.norm(t,1),9),D.lp(t,2600),D.lp(t,4200),D.hp(t,90),D.env(t,.003,1.1),D.norm(t,.6)},lead(i){let t=D.buf(1.1),e=440,n=0,s=0;for(let r=0;r<t.length;r++){let a=r/Ae,o=1+.006*Math.sin(We*5.6*a)*Math.min(1,a*5);n+=e*o/Ae,s+=e*o*1.004/Ae,t[r]=n%1-.5+(s%1-.5)*.8+(n*.5%1<.5?.25:-.25)}return D.lp(t,3400,1500),D.drive(t,1.7),D.env(t,.006,.42),D.norm(t,.5)}},xd={A:{f:[0],g:[1],rng:[1300,6200],res:[74,168,410],q:[70,120,210],k:1.25},B:{f:[0,.375],g:[1,.86],rng:[1300,8600],res:[92,236,560],q:[95,170,260],k:1.05},C:{f:[0,.25,.5,.75],g:[1,.9,.97,.88],rng:[1500,12400],res:[128,330,880],q:[150,240,340],k:.85}},Rh=[2100,5e3,9200];function F1(i,t,e){let n=xd[i],s=Ae/(Rh[t]/120),r=Math.max(8,Math.round(1.1*Ae/s)),a=Math.round(s*r),o=new Float32Array(a),c=t*.22;for(let l=0;l<r;l++)n.f.forEach((h,d)=>{let u=Math.floor((l+h+(e()-.5)*.006)*s+a)%a,p=n.g[d]*(.86+e()*.28),g=Math.min(a,Math.round(Ae*.06)),y=0;for(let m=0;m<g;m++){let f=m/Ae;y+=(e()*2-1-y)*.5,o[(u+m)%a]+=p*(Math.sin(We*n.res[0]*f)*Math.exp(-f*n.q[0])*(1-c)+(.62+c)*Math.sin(We*n.res[1]*f+.5)*Math.exp(-f*n.q[1])+(.22+c*1.3)*Math.sin(We*n.res[2]*f+1)*Math.exp(-f*n.q[2])+.34*y*Math.exp(-f*230))}});return D.norm(o,1),D.drive(o,1.7+t*.5),D.norm(o,.75)}for(let i of["A","B","C"])for(let t=0;t<3;t++)Dr["eng"+i+t]=e=>F1(i,t,e);var yd={flats:{bpm:148,key:2,sc:[0,2,4,5,7,9,10],ch:[0,0,5,3],seed:11},ridge:{bpm:154,key:7,sc:[0,2,4,6,7,9,11],ch:[0,4,1,5],seed:23},bazaar:{bpm:142,key:9,sc:[0,2,3,5,7,8,11],ch:[0,0,3,4],seed:37},causeway:{bpm:160,key:4,sc:[0,2,3,5,7,8,10],ch:[0,5,2,6],seed:41},pass:{bpm:156,key:4,sc:[0,1,4,5,7,8,10],ch:[0,1,0,6],seed:53},menu:{bpm:112,key:9,sc:[0,2,3,5,7,9,10],ch:[0,3,5,4],seed:5,soft:1}};function z1(i){let t=U1(i.seed),e=()=>{let u=4+(t()*4|0),p=[];for(let g=0;g<16;g++)(g%4===0?t()<.8:g%2===0?t()<.62:t()<.16)?(u=Te(u+[-2,-1,-1,0,1,1,2,3][t()*8|0],1,11),p.push(u)):p.push(null);return p},n=e(),s=e(),r=e(),a=n.slice();for(let u=10;u<16;u++)a[u]=u===12?7:null;let o=[n,s,n,a],c=[r,s,r,a],l=u=>i.sc[(u%7+7)%7]+12*Math.floor(u/7),h=Array.from({length:16},(u,p)=>p%4===0?1:p%2===0?t()<.6?1:0:t()<.3?1:0),d=Array.from({length:16},(u,p)=>t()<(p%2?.35:.55)?t()<.6?"skinHi":"skinLo":null);return(u,p)=>{let g=(u>>3)%4,y=u%8,m=i.ch[u%4],f=i.key+l(m),M=[],v=i.soft,b=y===7&&p>=8,T=(_,E,w)=>M.push([_,E,w]);v?p%8===0&&T("kick",0,.5):((p%8===0||p===10&&g!==2||b&&p%4===2)&&T("kick",0,.95),(p%8===4||b&&p>11)&&T("snare",0,.6),p%2===0&&T("hat",0,p%4===2?.3:.18)),d[p]&&T(d[p],0,v?.38:.5),g===2&&!v&&p%3===0&&T("skinLo",0,.4),h[p]&&T("bass",f-(f>7?12:0),.62),v?p%4===2&&T("chug",f+12,.1):g===1||g===3?(p===0&&T("power",f,.3),p===8&&T("power",i.key+l(m+(u%2?4:0))-(m>3?12:0),.22)):(h[p]||p%2===0)&&T("chug",f,p%4===0?.3:.19);let S=(g===3?c:o)[u%4][p];return S!==null&&(g!==0||y>=4||v)&&T("lead",i.key+l(S+(m%2?1:0))-12-(i.key>6?12:0),v?.16:.24),M}}Dr.surf=i=>{let t=D.noise(D.buf(7),i);D.lp(t,1500),D.hp(t,90);for(let e=0;e<t.length;e++){let n=e/t.length;t[e]*=.25+.75*Math.pow(Math.sin(n*Math.PI),2)}return D.norm(D.loop(t,.5),.6)};Object.assign(yd,{sunset:{bpm:150,key:2,sc:[0,2,4,5,7,9,10],ch:[0,5,3,4],seed:71},cliffs:{bpm:156,key:7,sc:[0,2,3,5,7,9,10],ch:[0,6,3,4],seed:88},lamps:{bpm:144,key:9,sc:[0,1,4,5,7,8,10],ch:[0,1,6,0],seed:19}});var Ko=class{constructor(){this.data={},this.sfx=1,this.mus=.7,this.L=Object.keys(Dr).filter(t=>!/^(rainl|thunder)$/.test(t))}gen(){for(let t of this.L)this.data[t]||=Dr[t](Ah(77+t.length*31+t.charCodeAt(0)))}genSoon(){return this.made||=new Promise(t=>{let e=[...this.L],n=()=>{let s=e.shift();if(!s)return t();this.data[s]||=Dr[s](Ah(77+s.length*31+s.charCodeAt(0))),setTimeout(n,4)};setTimeout(n,50)})}start(){if(this.x){this.x.state!=="running"&&this.x.resume?.()?.catch?.(()=>{});return}let t=globalThis.AudioContext||globalThis.webkitAudioContext;if(t)try{let e=this.x=new t({latencyHint:"interactive"});this.gen(),this.b={};for(let c of this.L){let l=e.createBuffer(1,this.data[c].length,Ae);l.getChannelData(0).set(this.data[c]),this.b[c]=l,this.data[c]=null}let n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.connect(e.destination),this.gS=e.createGain(),this.gM=e.createGain(),this.gS.connect(n),this.gM.connect(n),this.duck=e.createGain(),this.duck.connect(this.gM),this.vol();let s=this.cv=e.createConvolver(),r=Math.round(e.sampleRate*1.3),a=e.createBuffer(2,r,e.sampleRate);for(let c=0;c<2;c++){let l=a.getChannelData(c),h=0;for(let d=0;d<r;d++){let u=d/r;h+=(Math.random()*2-1-h)*(.7-.55*u),l[d]=h*Math.pow(1-u,3)*Math.min(1,d/300)}}s.buffer=a,this.wet=e.createGain(),this.wet.gain.value=.3,s.connect(this.wet),this.wet.connect(this.gS);let o=(c,l=this.gS,h)=>{let d=e.createBufferSource(),u=e.createGain();d.buffer=this.b[c],d.loop=!0,u.gain.value=0,d.connect(u);let p={s:d,g:u};return h&&e.createStereoPanner?(p.p=e.createStereoPanner(),u.connect(p.p),p.p.connect(l)):u.connect(l),d.start(),p};this.muf=e.createBiquadFilter(),this.muf.type="lowpass",this.muf.Q.value=.8,this.eg=e.createGain(),this.muf.connect(this.eg),this.eg.connect(this.gS),this.eg.connect(s),this.eng={};for(let c of["A","B","C"])this.eng[c]=[0,1,2].map(l=>o("eng"+c+l,this.muf));this.hs=o("hiss"),this.wn=o("wind"),this.wh=o("whine"),this.sf=o("surf"),this.sk=o("skid"),this.gd=o("grind"),this.sn=o("siren",this.gS,1),this.riv=[o("engB1",this.gS,1),o("engC1",this.gS,1),o("engA1",this.gS,1)],this.timer=setInterval(()=>this.tick(),40)}catch{this.x=null}}vol(){this.x&&(this.set(this.gS.gain,this.sfx*.8,.03),this.set(this.gM.gain,this.mus*.5,.03))}hush(t){this.x&&(t?this.x.suspend():this.x.resume())?.catch?.(()=>{})}set(t,e,n=.05){t.setTargetAtTime(e,this.x.currentTime,n)}tune(t){this.tk!==t&&(this.tk=t,this.T=yd[t],this.comp=this.T&&z1(this.T),this.bar=this.st=this.nx=0)}tick(){if(!this.x||!this.comp||this.x.state!=="running")return;let t=this.x,e=60/this.T.bpm/4;for(this.nx<t.currentTime&&(this.nx=t.currentTime+.06);this.nx<t.currentTime+.22;){if(this.mus>0)for(let[n,s,r]of this.comp(this.bar,this.st))this.play(n,r,Math.pow(2,s/12)*(n==="hat"?.96+Math.random()*.08:1),n==="lead"?.18:n==="chug"||n==="power"?-.2:n==="skinHi"?.3:0,this.nx,this.duck);this.nx+=e,++this.st===16&&(this.st=0,this.bar++)}}play(t,e=1,n=1,s=0,r=0,a){let o=this.x;if(!o||!this.b[t]||e<.01)return;let c=o.createBufferSource(),l=o.createGain();if(c.buffer=this.b[t],c.playbackRate.value=n,l.gain.value=e,c.connect(l),s&&o.createStereoPanner){let h=o.createStereoPanner();h.pan.value=Te(s,-1,1),l.connect(h),h.connect(a||this.gS)}else l.connect(a||this.gS);!a&&"hit smash crash thud clang pop horn land".includes(t)&&l.connect(this.cv),c.start(r)}ride(t,e,n,s={}){if(!this.x)return;let r=this.x,a=t.v,o=a/82,c=s.eng||"B",l=xd[c],h=!!t.down,d=n&&!h,u=t.air?.25:Te(.35+t.aL*.05,.12,1),p=t.cut>0?.25:1,g=Te(t.rpm+(t.boost?.06:0)+(t.air?.15:0),0,1.15),y=vd(l.rng[0],l.rng[1],g),m=this.ld=k1(this.ld??.4,u,10,e);if(this.rpm=g,d&&this.pl>.5&&u<.25&&g>.55)for(let v=0;v<3;v++)this.play("pop",.2,.8+Math.random()*.5,0,r.currentTime+.05+v*.07+Math.random()*.04);this.pl=u;for(let v in this.eng)this.eng[v].forEach((b,T)=>{let S=0;if(v===c){let _=Math.log2(y/Rh[T]);S=Math.max(0,1-Math.abs(_)/1.25),(T===0&&_<0||T===2&&_>0)&&(S=1),S=Math.sqrt(S),this.set(b.s.playbackRate,Te(y/Rh[T],.3,3),.03)}this.set(b.g.gain,S,.03)});this.set(this.muf.frequency,(500+2600*g)*(.55+1.5*m)*(t.boost?1.6:1),.04),this.set(this.eg.gain,d?(.2+.26*m+.07*g)*p*l.k*.92:h&&n?.08:0,.025),this.set(this.wh.s.playbackRate,.35+g*1.9+o,.04),this.set(this.wh.g.gain,d?.015+.04*o*(c==="C"?1.5:.8):0),this.set(this.wn.g.gain,n?Math.pow(o,1.8)*.62*(t.air?1.5:1):0,.12),this.set(this.wn.s.playbackRate,.7+o*.8),this.set(this.hs.g.gain,d&&!t.air?.12*Math.min(1,a/40)*(s.wet??.8):0,.08),this.set(this.hs.s.playbackRate,.6+o),this.set(this.sf.g.gain,s.sea??.3,.3);let f=d&&!t.air?Te(Math.max((Math.abs(t.beta)-.09)*1.4,t.kap*.3-.06,t.lock>.6&&t.brk>.5&&Math.abs(t.beta)>.04?.16:0),0,.28):0;this.set(this.sk.g.gain,f*Math.min(1,a/10),.04),this.set(this.sk.s.playbackRate,.74+o*.5,.05),this.set(this.gd.g.gain,n?h?Te(a/14,0,1)*.34:t.rub*.22:0,.04),this.set(this.gd.s.playbackRate,.7+o*.6),this.set(this.wet.gain,s.town?.42:.2,.3),this.set(this.duck.gain,n?h?.4:.75:1,.2);{let v=s.cop,b=v?Math.abs(v.s-t.s):1e3;this.set(this.sn.g.gain,n&&v?.34*Math.pow(Te(1-b/320,0,1),2):0,.15),v&&(this.set(this.sn.s.playbackRate,1+Te((v.s>t.s?a-v.v:v.v-a)/340,-.12,.12),.1),this.sn.p&&this.set(this.sn.p.pan,Te((v.y-t.y)*.25,-.7,.7),.1))}let M=(s.others||[]).map(v=>[Math.abs(v.s-t.s)+Math.abs(v.y-t.y),v]).filter(v=>v[0]<38).sort((v,b)=>v[0]-b[0]);this.riv.forEach((v,b)=>{let T=M[b],S=T?.[1];if(this.set(v.g.gain,n&&T?.24*Math.pow(1-T[0]/38,1.5):0,.08),S){let _=1+Te((S.s>t.s?a-S.v:S.v-a)/340,-.12,.12);this.set(v.s.playbackRate,(.7+S.b.rpm*.8)*_,.08),v.p&&this.set(v.p.pan,Te((S.y-t.y)*.3,-.85,.85),.08)}})}quiet(){if(this.x)for(let t of[...Object.values(this.eng).flat(),this.hs,this.wn,this.wh,this.sk,this.gd,this.sn,...this.riv])this.set(t.g.gain,0,.08)}event(t,e){if(!this.x)return;let n=.92+Math.random()*.16,s=t.u||0,r=t.r,a=!r||r.isP,o=h=>!h||!e?1:Te(1-Math.abs(h.s-e.s)/70,0,1),c=o(r),l=h=>h&&e?Te((h.y-e.y)*.25,-.8,.8):0;switch(t.type){case"fall":t.why==="slide"?this.play("scrape",.7*c,.8*n,l(r)):t.why==="ko"?this.play("crash",.5*c,n,l(r)):this.play("smash",(a?.95:.7)*c,n,l(r)),this.play("thud",.5*c,.8,l(r),this.x.currentTime+.12);break;case"clank":this.play("scrape",Te(s/9,.1,.6)*c,.7*n),this.play("thud",Te(s/9,.1,.5)*c,1.3*n);break;case"thud":this.play("thud",Te(s/7,.2,.8)*c,.75*n);break;case"knock":this.play("thud",Te(s/5,.2,.8)*c,1.1*n),this.play("scrape",Te(s/6,.15,.6)*c,n);break;case"kerb":case"drop":this.play("thud",(t.type==="kerb"?Te(s/6,.3,.7):.3)*c,.7*n);break;case"scrape":this.play("scrape",Te(s/5,.15,.6)*c,n);break;case"scuff":this.play("scrape",Te(s/7,.08,.4)*c,.6*n);break;case"land":a&&t.w&&this.play("land",Te(s/6,.2,.8),n);break;case"plant":a&&this.play("thud",Te(s/4,.15,.5),.9*n);break;case"shift":a&&t.up&&Math.random()<.5&&this.play("pop",.2,.9+Math.random()*.3);break;case"swing":this.play("swing",.45*c,n,l(r));break;case"hit":{let h=o(t.T)*(r.isP||t.T.isP?1:.4);this.play("hit",h,t.kind==="kick"?.78*n:n,l(t.T)),t.cnt&&this.play("clang",.5,1.5),h>.6&&this.duck.gain.setTargetAtTime(.45,this.x.currentTime,.01);break}case"bump":this.play("scrape",Te(s/8,.1,.4),1.1*n,(t.side||0)*.4),this.play("thud",Te(s/7,.1,.5),1.2*n);break;case"near":this.play("whoosh",.9,n,t.side*.7);break;case"honk":this.play("horn",.4,t.c.k==="bus"||t.c.k==="truck"?.7:t.c.k==="auto"||t.c.k==="scoot"?1.45:1.05,l({s:0,y:t.c.x}));break;case"buy":this.play("cash",.8);break;case"cash":t.big&&this.play("cash",.8);break;case"ko":this.play("cash",.8);break;case"count":this.play("beep",.7);break;case"go":this.play("go",.8);break;case"finish":this.play("go",.8,.75);break;case"boost":a&&this.play("whoosh",.5,.7);break;case"ui":this.play(t.k||"hat",t.g||.5,t.p||1);break}}};var Fn=(i,t,e,n,s,r,a,o,c)=>({shirt:i,jeans:t,helmet:e,accent:n,paint:s,paint2:r,skin:a,kit:o,bulk:c}),_d=[{id:"thatha",name:"Thatha Thunder",trait:"brawler",skill:.985,aggro:.8,line:"Have you eaten? Have some steel.",look:Fn(["#a81224","#f2b51d",1],"#23262e","#f2b51d","#a81224","#a81224","#f2b51d",.9,"kaapi",.024)},{id:"colonel",name:"Colonel Kudai",trait:"blocker",skill:.995,aggro:.5,line:"This lane is reserved. So is the next one.",look:Fn(["#3d5226","#e2d6ac",5],"#5a5034","#3d5226","#e2d6ac","#3f5a2a","#e2d6ac",.8,"idi",.042)},{id:"idli",name:"Idli",trait:"pair",skill:.99,aggro:.7,line:"I go left.",look:Fn(["#f3f1ea","#1f7a48",0],"#39424f","#f3f1ea","#1f9a58","#f0ede4","#1f7a48",.7,"puyal",.012)},{id:"vada",name:"Vada",trait:"pair",skill:.985,aggro:.7,line:"I go right.",look:Fn(["#e8641a","#fff0d8",2],"#39302a","#e8641a","#fff0d8","#e8641a","#4a2413",.7,"puyal",.012)},{id:"decibel",name:"DJ Decibel",trait:"wild",skill:1.005,aggro:.45,line:"Can you hear this? You will.",look:Fn(["#4a1f9e","#2ce0e0",3],"#1c1535","#2ce0e0","#4a1f9e","#2ce0e0","#2b1a5e",.85,"minnal",0)},{id:"filter",name:"Captain Filter",trait:"wild",skill:1.01,aggro:.6,line:"Four cups in. I can see sounds.",look:Fn(["#f4c81a","#17181b",2],"#2a2522","#17181b","#f4c81a","#f4c81a","#17181b",.8,"murukku",.004)},{id:"goli",name:"Goli Soda",trait:"brawler",skill:1,aggro:.85,line:"Small bottle. Big pop.",look:Fn(["#0fa08e","#e9fff8",4],"#18323a","#0fa08e","#e9fff8","#12b09a","#115a4a",.75,"idi",.03)},{id:"hairpin",name:"Hairpin Hari",trait:"runner",skill:1.03,aggro:.25,line:"Fight whoever you like. I will be at the finish.",look:Fn(["#121217","#f0266f",3],"#14131a","#f0266f","#121217","#f0266f","#14131a",.85,"minnal",0)}],sn=[{id:"kili",name:"Kili",note:"Good at everything, scared of nothing.",fist:1,tough:1,light:1,nerve:1,look:Fn(["#2f5f5c","#f1e4c4"],"#2b4470","#efe6d2","#a02430","#7d1016","#cdb48a",1)},{id:"surya",name:"Surya Sambar",note:"Hits like a temple bell.",fist:1.35,tough:1.05,light:.9,nerve:.95,look:Fn(["#d9480f","#ffd27a",1],"#3a2430","#ffd27a","#d9480f","#b8501a","#f4e4c0",.9)},{id:"bala",name:"Bala Bulldozer",note:"Falls rarely. Apologises never.",fist:1.12,tough:1.4,light:.84,nerve:.9,look:Fn(["#1d2c44","#d8b24a",5],"#26241f","#1d2c44","#d8a020","#2a3a48","#d8a020",.75)},{id:"mani",name:"Mani Minnal",note:"Gone before the mirror shows it.",fist:.85,tough:.9,light:1.18,nerve:1.1,look:Fn(["#c22a86","#ffffff",0],"#241c3a","#f2f0f4","#e0409a","#7a1a6a","#f2c0e0",.85)},{id:"tea",name:"Tea Kadai Raja",note:"Runs on boost and hot tea.",fist:.95,tough:.95,light:1.02,nerve:1.4,look:Fn(["#5f8a1e","#f7ecc4",2],"#4a3a26","#5f8a1e","#f7ecc4","#3c5a1e","#efe0b0",.8)}],Qe=[{id:"kaapi",eng:"A",name:"Kaapi 350",note:"Smells of coffee. Steers like a dream.",top:54,acc:1,han:1.05,tough:1,price:0},{id:"murukku",eng:"B",paint:"#b8450f",paint2:"#17181b",fin:{gold:"#2a2a2c"},name:"Murukku 400",note:"Crunchy, twisty, first off the line.",top:53.3,acc:1.24,han:1.02,tough:1,price:4e3},{id:"puyal",eng:"B",paint:"#0a4d58",paint2:"#e6d6b4",fin:{leather:"#6a3a1c"},name:"Puyal 500",note:"A small cyclone with a seat.",top:55.2,acc:1.04,han:1.1,tough:1.05,price:9e3},{id:"idi",eng:"A",paint:"#0e0f12",paint2:"#b57a12",fin:{chrome:"#26262a",alu:"#2c2d31"},name:"Idi 650",note:"Heavy as thunder. Shrugs off punches.",top:56,acc:1.04,han:.88,tough:.68,price:16e3},{id:"minnal",eng:"C",paint:"#d9d6cb",paint2:"#c8102e",fin:{gold:"#c8102e"},name:"Minnal 750",note:"You will arrive before the sound does.",top:57,acc:1.12,han:.96,tough:1.14,price:28e3}],Hi=[{id:"easy",name:"Easy",note:"The pack stays with you but tires at the end. Fall three times and you can still win.",pace:45,dash:.87,dashV:46.4,keep:51.8,wait:.84,spread:1.15,block:.1,slip:.9,cap:.985,grab:3,beat:[.45],fine:600,hurt:.6,aggro:.6,hunters:1,traffic:.7,wreck:7,purse:.7},{id:"normal",name:"Normal",note:"They ride well, stay close and fight for every place. A fall or two can be won back.",pace:47.7,dash:.84,dashV:50.6,keep:52.8,wait:.91,spread:1,block:.3,slip:.4,cap:1.01,grab:2.2,beat:[.27,.66],fine:1500,hurt:.9,aggro:.9,hunters:2,traffic:.9,wreck:10,purse:1},{id:"hard",name:"Hard",note:"They hardly ever get it wrong, block you, hit back and remember.",pace:50,dash:.8,dashV:52,keep:54.2,wait:.92,spread:.85,block:.55,slip:.15,cap:1.035,grab:1.9,beat:[.2,.47,.74],fine:3e3,hurt:1.35,aggro:1.45,hunters:3,traffic:1.05,wreck:13,purse:1.6}],Nr={hatch:{hw:.9,hl:1.88,h:1.6,v:17,w:3},auto:{hw:.72,hl:1.4,h:1.75,v:11.5,w:3},bus:{hw:1.28,hl:4.28,h:3.4,v:14,w:1.1},van:{hw:.86,hl:1.67,h:2,v:15.5,w:1.6},truck:{hw:.9,hl:1.92,h:1.8,v:14.5,w:1.6},scoot:{hw:.34,hl:.92,h:1.3,v:12,w:2}},bd={id:"cop",name:"Patrol",trait:"cop",skill:1,aggro:.85,look:Fn(["#a8894f","#8d7242",6],"#6d5a35","#f2f2ee","#17357a","#e9ebee","#17357a",.8,"idi",.014)},kr=[{id:"e",name:"Engine",price:[2500,6e3,12e3],note:["Pulls harder and goes faster.","A hotter cam. You will hear it.","As much as this engine can take."]},{id:"t",name:"Tyres",price:[1500,4e3,8e3],note:["Changes line quicker.","Softer rubber for the bends.","Race rubber. It goes where you look."]},{id:"a",name:"Frame",price:[1500,4e3,8e3],note:["Knocks hurt less and falls cost less.","Crash bars, properly welded.","You could park a bus on it."]}],Md=(i,t={})=>({...i,base:i.top,top:i.top+.35*(t.e||0),acc:i.acc*(1+.05*(t.e||0)),han:i.han*(1+.035*(t.t||0)),tough:i.tough*(1-.08*(t.a||0)),wreck:1-.12*(t.a||0)});var Ft=1/120,zn=i=>i<0?-1:1,Ch=Object.keys(Nr),B1=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},O1={...fn[0],n:"Pack",help:.95,edge:1,on:.2,up:5,slide:.3},wd=[["#8c1c1a",.1],["#d8d4c8",0],["#22405c",0],["#c89a2a",0],["#2c5c46",0],["#59585c",0],["#e8e4d8",0],["#7a3a1c",0],["#1c1d22",0],["#5b7f94",0]].map(([i])=>[1,3,5].map(t=>{let e=parseInt(i.slice(t,t+2),16)/255;return e<=.04045?e/12.92:((e+.055)/1.055)**2.4})),_a=class{constructor(t,e,n,s,r){Object.assign(this,{R:t,i:e,def:n,spec:s,isP:!!r}),this.b=new ns,this.b.feel=r?this.b.feel:{...O1},this.act=null,this.reset(0,0,0)}reset(t,e,n){this.b.reset(t,e,n),Object.assign(this,{grip:100,atk:null,cd:0,hitT:9,hitDir:0,ghost:0,nerve:.35,fin:0,place:0,ko:0,falls:0,tele:0,lastBy:null,lastT:-9,combo:0,push:0,wpn:null,downT:0,draft:0,wh:0})}get riding(){return!this.b.down&&!this.off}get s(){return this.b.s}get y(){return this.b.y}get v(){return this.b.v}},H1=3.2,V1={steer:0,thr:0,brk:1,boost:!1,atk:null},Ur=class{constructor(t){this.o=t,this.w=t.world||null,this.w&&(t.solids||=l=>this.w.solids(l)),this.L=typeof t.level=="object"?t.level:Hi[t.level??1];let e=this.L,n=this.rnd=B1((t.seed||1)*7919+13);this.route=Xt.r,this.ev=[],this.t=0,this.clock=0,this.phase="grid",this.count=3.6,this.cash=0,this.cond=100,this.kos=0,this.held=this.fined=this.busts=0,this.near=0,this.combo=0,this.comboT=0,this.acc=0,this.live=[],this.grudge=t.grudge||{},this.log={rivalFalls:0,by:{}};let s=t.rider||sn[0],r=t.bike||Qe[0],a=this.P=new _a(this,0,{id:"you",name:"You",trait:"you"},{top:r.top,base:r.base??r.top,wreck:r.wreck??1,pull:r.acc,han:r.han*s.light,tough:r.tough/s.tough,fist:s.fist,nerve:s.nerve},!0);t.ride&&(a.b=t.ride),a.reset(0,0,0),a.b.top=a.spec.top,a.b.pull=a.spec.pull,a.b.han=a.spec.han,this.all=[a],_d.forEach((l,h)=>{let d=.985+n()*.03,u=new _a(this,h+1,l,{top:e.pace*(1+((r.base??r.top)-54)/54*.3)*l.skill*d,pull:1.02,han:1.05,tough:1,fist:1,nerve:1});u.b.pull=1.02,u.b.han=1.05,u.gr=Math.min(1,(this.grudge[l.id]||0)*.34),this.all.push(u)});let o=this.route.start,c=[1,4,2,0,5,3,8,7];if([a,...this.all.slice(1)].forEach((l,h)=>{let d=l===a?6:c[h-1],u=[-3.6,-.6,2.4][d%3];l.reset(o-5-(d/3|0)*6.2-d%3*1.5,u,0),l.b.near=t.ride?.near||l.b.near,l.b.live=this.live,t.solids&&(l.b.near=t.solids),l.ai={tgt:u,plan:n()*.1,cd:2+n()*3,side:1,mood:3+n()*7,hunt:null,pref:-4.2+n()*4.4,wob:n()*9,slipT:14+n()*30,slip:0,blind:0},l.ai&&h&&(l.form=(n()-.5)*.016)}),this.all.slice(1).map(h=>[h.def.skill+(h.form||0)*2,h]).sort((h,d)=>d[0]-h[0]).forEach(([,h],d)=>{h.ai.spot=[24,10,40,-3,58,84,-16,30][d]*e.spread,h.ai.sway=[22,18,24,20,26,30,26,24][d]*e.spread}),a.b.ghost=0,t.police){let l=this.cop=new _a(this,this.all.length,bd,{top:r.top,pull:1.25,han:1.12,tough:.8,fist:.95,nerve:1});l.cop=l.off=!0,l.st="",l.reset(o-200,-4.7,0),l.b.pull=1.25,l.b.han=1.12,l.b.near=t.solids||t.ride?.near||l.b.near,l.b.live=this.live,l.ai={tgt:-4.7,plan:0,cd:1,side:1,mood:1e9,hunt:null,pref:-3,wob:0,slipT:1e9,slip:0,blind:0,spot:0,sway:0},this.beat=e.beat.map(h=>o+this.route.len*(h+(n()-.5)*.08)),this.all.push(l)}this.cars=Array.from({length:34},()=>({on:!1,x:1e6,s:1e6,R:0,c:1,n:0,a:1,b:1,h:1.6,vx:0,vs:0,live:1})),this.nextA=60,this.nextB=40,this.hunters=0;for(let l=0;l<9;l++)this.put(l%3?1:-1,o+150+l*62+n()*30);this.w&&this.bind()}bind(){let t=this.w;for(let n of t.gangL)n.off=!0;let e=0;for(let n of this.all)if(!n.isP){let s=t.gangL[e]||t.addRider(n.b,n.def.look);s.b=n.b,s.off=!!n.off,s.cop=!!n.cop,s.wk=0,s.fx=n,s.col=t.gang.look(n.def.look),s.col.pl=n.i,n.act=s,e++}t.me.fx=this.P,t.me.wk=0,t.me.lh=t.me.lg=-1,t.fade=0,t.cs.f=t.cs.g=null,this.P.act=t.me,t.play=this,t.act=this.live}parked(t){let e=Math.floor(t/240),n=this.pk||=new Map;if(!n.has(e)){let s=[];if(this.o.solids)for(let r of this.o.solids(e*240+1)){let a=Math.abs(r.a*r.c)+Math.abs(r.b*r.n),o=Math.abs(r.a*r.n)+Math.abs(r.b*r.c);Math.abs(r.x)-a<5.5&&s.push({s:e*240+r.s,x:r.x,a,b:o,vs:0,dir:0,still:1})}n.set(e,s),n.size>60&&n.delete(n.keys().next().value)}return n.get(e)}ahead(t){let e=this.parked(t);return t%240>60&&t>0?this.live.concat(e,this.parked(t+240)):this.live.concat(e)}emit(t,e){this.ev.push({type:t,...e})}order(){return this.all.filter(t=>!t.cop).sort((t,e)=>t.fin&&e.fin?t.fin-e.fin:t.fin?-1:e.fin?1:e.s-t.s)}addCash(t,e,n){this.phase==="race"&&(this.cash+=t,this.emit("cash",{n:t,why:e,big:n}))}addNerve(t,e){t.nerve=J(t.nerve+e*t.spec.nerve,0,1)}parkCop(t){let e=this.cop;for(let n=0;n<14;n++)for(let s of[-4.75,4.75]){let r=t+n*9;if(!this.ahead(r).some(a=>Math.abs(a.s-r)<a.b+5&&Math.abs(a.x-s)<a.a+.9)){e.b.reset(r,s,0),e.grip=100,e.atk=null,e.ghost=9,e.off=!1,e.st="wait",e.chase=e.bust=e.far=0,e.ai.tgt=s,e.ai.hunt=null,e.act&&(e.act.wk=0,e.act.lh=e.act.lg=-1);return}}}patrol(){let t=this.cop,e=this.P;if(!t)return;if(t.off){let r=this.beat[0];r!==void 0&&this.phase==="race"&&e.s>r-460&&(this.beat.shift(),e.s<r-200&&this.parkCop(r)),t.act&&(t.act.off=t.off);return}let n=e.s-t.s,s=()=>{t.off=!0,t.st="",t.ghost=9};if(t.b.down)t.st!=="down"&&(t.st="down",this.emit("cop",{k:"down"})),Math.abs(n)>150&&t.b.down.t>4&&(t.b.reset(this.route.start-200,-4.7,0),s());else if(t.st==="wait")t.ghost=9,n>-170&&(t.st="go",t.ghost=1.5,t.push=5,this.emit("cop",{k:"go"}));else if(t.st==="go"){t.chase+=Ft;let r=e.b.down||e.v<8,a=this.bs(e)+1.9-t.s;r&&t.v>.5&&t.v*t.v/28>=a-.4&&(t.b.v=Math.max(0,t.b.v-Ft*14)),t.far=n>150?t.far+Ft:0,this.phase!=="race"?t.st="back":(t.far>2.5||t.chase>36)&&(t.st="back",this.emit("cop",{k:"lost"}),t.far>2.5&&this.addCash(300,"Lost the patrol",1));let o=e.b.down,c=Math.abs(n);o&&c<45?t.bust+=Ft*J(1.3-c/40,.25,1):!o&&e.v<7&&c<9?t.bust+=Ft*.8:t.bust=Math.max(0,t.bust-Ft*2),t.bust>this.L.grab&&(a>1.5||a<-8||t.v>2.5||this.w?.fade>0)&&(t.bust=this.L.grab),t.bust>this.L.grab&&this.phase==="race"&&(t.st="has",t.bust=0,this.held=H1,this.fined+=this.L.fine,this.busts++,this.emit("cop",{k:"bust",n:this.L.fine}))}else t.st==="has"?this.held||(t.st="back",e.ghost=Math.max(e.ghost,2)):t.st==="back"&&Math.abs(n)>230&&s();t.act&&(t.act.off=t.off)}update(t,e){for(this.c=t,this.acc+=Math.min(e,.1);this.acc>=Ft;)this.acc-=Ft,this.step(t);if(this.w)for(let n of this.all)!n.isP&&n.b.down&&(n.act.ds<420||n.act.wk?n.act.tumble(e):n.b.v=0);return this.sync(this.acc),this.acc/Ft}sync(t){let e=this.w;if(e)for(let n of this.live)n.z=e.Z-(n.s+n.vs*t)+0,n.y=-.15}step(t){this.t+=Ft;let e=this.P;this.pace=le(this.pace??this.L.pace,e.riding?Math.max(e.v,this.L.pace*.93):this.L.pace*.97,.5,Ft);for(let n of this.all)n.b.save();if(this.phase==="grid"){let n=Math.ceil(this.count);this.count-=Ft;let s=Math.ceil(this.count);s!==n&&s<=3&&s>0&&this.emit("count",{n:s}),this.traffic();for(let r of this.all){let a={steer:0,thr:0,brk:1};r.b.t+=Ft,r.b.rpm=le(r.b.rpm,r.isP?t.thr?.75:.12:.35+.3*Math.sin(this.t*5+r.i*2),9,Ft)}this.count<=0&&(this.phase="race",this.clock=0,this.emit("go",{}));return}this.clock+=Ft,this.spawn(),this.traffic(),this.hunters=0;for(let n of this.all)n.ai&&n.ai.hunt===e&&n.riding&&Math.abs(n.s-e.s)<40&&this.hunters++;for(let n of this.all){if(n.hitT+=Ft,n.cd-=Ft,n.tele=Math.max(0,n.tele-Ft),n.off)continue;if(n.ghost>0&&(n.ghost-=Ft),n.b.ghost=n.ghost,n.b.live=n.ghost>0?Ph:this.live,n.b.down){this.fallen(n),n.b.step(t);continue}let s=n.isP&&this.held>0?V1:n.isP&&this.phase!=="done"&&!this.auto?t:this.think(n);this.ride(n,s)}this.held>0&&(this.held=this.cop.b.down?0:Math.max(0,this.held-Ft)),this.patrol(),this.contacts(),this.comboT>0&&(this.comboT-=Ft)<=0&&(this.combo=0);for(let n of this.all)!n.fin&&n.s>=this.route.end&&!n.cop&&(n.fin=this.clock,n.isP&&(n.place=this.order().indexOf(n)+1,this.phase="done",this.emit("finish",{place:n.place})))}ride(t,e){let n=t.b,s=this.q||={},r=e.boost&&t.nerve>.02&&!n.side;t.isP?r&&(t.nerve=Math.max(0,t.nerve-Ft*.3)):r=e.boost;let a=t.atk?.tgt;Object.assign(s,{steer:a&&t.atk.p<.5&&t.atk.steer!==void 0&&Math.abs(a.s-n.s)<5&&(!t.isP||Math.abs(e.steer)<.05||e.steer*(a.y-n.y)>0)?t.atk.steer:e.steer,thr:e.thr,brk:e.brk,boost:r}),t.push>0?(t.push-=Ft,n.pull=t.spec.pull*1.55):n.pull=t.spec.pull,n.top=t.isP?t.spec.top*(t.draft>.5?1.05:1):t.vT||t.spec.top,r&&!t.bst&&this.emit("boost",{r:t}),t.bst=r,n.step(s);for(let o of n.ev)o.r=t,o.type==="fall"?this.fell(t,o):o.type==="land"&&t.isP&&o.w&&n.airT0>.45?(this.addCash(Math.round(n.airT0*8)*10,"Air"),this.addNerve(t,.14)):o.type==="knock"&&(this.hurt(t,J(o.u*2.2,3,12),null,0),o.k&&Nr[o.k]&&this.emit("scrape",{r:t})),this.ev.push(o);n.ev.length=0,n.air&&(n.airT0=n.airT),t.isP&&(n.pitch>.16&&this.phase==="race"?(t.wh+=Ft,t.wh>.35&&this.addNerve(t,Ft*.06)):(t.wh>1&&this.addCash(Math.round(t.wh*4)*10,"Wheelie"),t.wh=0),n.d>.5&&n.v>28&&this.addNerve(t,Ft*.035)),t.hitT>2.4&&(t.grip=Math.min(100,t.grip+Ft*(t.isP?9:5))),this.fight(t,e)}fight(t,e){let n=t.atk,s=t.b;if(n){n.t+=Ft,n.p=n.t/n.dur;let r=n.tgt;if(r&&r.riding&&n.p<.5){let a=r.y-s.y,o=r.s-s.s,c=1.02;Math.abs(o)<5&&Math.abs(a)<3.4&&(s.vx+=J((a-zn(a)*c)*2,-1,1)*Ft*6,n.steer=J(((a-zn(a)*c)*5-(s.v*Math.sin(s.psi)-r.b.v*Math.sin(r.b.psi))*2.4)/(s.feel.turn*s.han),-1,1),s.v=Math.max(0,s.v+J(r.v-s.v+o*1.6,-9,9)*Ft*4.5))}!n.done&&n.p>=.42&&(n.done=!0,this.strike(t,n)),n.p>=1&&(t.atk=null)}else if(e.atk&&t.cd<=0){let r=this.pick(t),a=e.atk==="kick"?"kick":"punch",o=r?zn(r.y-s.y):Math.abs(s.inp)>.2?zn(s.inp):t.side||1,c=a==="punch"?.4:.5;t.isP||(c=Math.max(.6,c*1.5)/(1+(this.L.aggro-1)*.3)),t.side=o,t.atk={type:a,side:o,t:0,p:0,dur:c,tgt:r,done:!1},t.cd=c+(t.isP?.05:.2),t.isP||(t.tele=c*.42),this.emit("swing",{r:t,kind:a})}}pick(t){let e=null,n=1e9;for(let s of this.all)if(s!==t&&s.riding&&!(s.ghost>.4)){let r=Math.abs(s.s-t.s),a=Math.abs(s.y-t.y);r<5&&a<3.4&&r+a*.8<n&&(n=r+a*.8,e=s)}return e}strike(t,e){let n=e.type==="kick"?1.75:1.6,s=null,r=9;for(let c of this.all)if(c!==t&&c.riding&&c.ghost<=0){let l=Math.abs(c.s-t.s),h=(c.y-t.y)*e.side;l<1.7&&h>.1&&h<n&&l+h<r&&(r=l+h,s=c)}if(!s)return;let a=s.atk&&s.atk.p<.42&&!s.atk.done,o=(e.type==="punch"?21:14)*t.spec.fist;t.isP||(o*=s.isP?.62*this.L.hurt:.34),a&&(o*=1.6,s.atk=null,s.cd=.7),o*=s.spec.tough,s.b.shove(e.side*(e.type==="kick"?7.2:2.6)*(s.isP?.8:1),(t.s-s.s)*.3,e.type==="kick"?.55:1.3),t.b.vx-=e.side*(e.type==="kick"?1.3:.5),s.hitDir=e.side,s.b.v*=.985,this.hurt(s,o,t,e.side),this.emit("hit",{r:t,T:s,kind:e.type,cnt:a,side:e.side,dmg:o}),t.isP&&(this.combo++,this.comboT=3.5,this.addNerve(t,a?.16:.08),a&&this.addCash(60,"Counter"),s.ai&&(s.ai.hunt=this.rnd()<.7*this.L.aggro&&s.def.trait!=="runner"?t:s.ai.hunt,s.ai.mood=5))}hurt(t,e,n,s){if(!t.b.down&&(t.grip-=e,t.hitT=0,n&&(t.lastBy=n,t.lastT=this.t),t.grip<=0)){let r=t.b;r.ev.push(),r.fall(n?"ko":"spill",r.v*Math.sin(r.psi)+r.vx,r.v*Math.cos(r.psi),[s||zn(r.lean),0],4),this.fell(t,{type:"fall",why:n?"ko":"spill"}),this.ev.push({type:"fall",why:"ko",r:t}),r.ev.length=0}}fell(t,e){let n=t.lastBy&&this.t-t.lastT<2.4?t.lastBy:null;t.falls++,t.atk=null,t.grip=0,t.fallV=t.b.v,t.downS=t.s,this.log.by[e.why]=(this.log.by[e.why]||0)+(t.isP?0:1),t.isP||this.log.rivalFalls++;let s=t.b.hitO;s&&s.live&&(s.stop=2.2,s.rollV=(s.rollV||0)+zn(s.x-t.y)*.5,s.pitV=(s.pitV||0)-.5),t.b.hitO=null,t.isP&&(this.combo=0,this.cond-=this.L.wreck*t.spec.wreck*(.6+.4*J(t.fallV/50,0,1))*J(t.spec.tough,.7,1.1),this.cond<=0&&(this.cond=0,this.phase==="race"&&(this.phase="lost",this.lost="wreck",this.emit("lost",{kind:"wreck"})))),n&&n.isP&&n!==t&&(this.kos++,n.ko++,this.addNerve(n,.35),this.addCash(t.cop?800:250+(this.combo>2?100:0),t.def.name+" down",1),this.emit("ko",{T:t})),t.lastBy=null}fallen(t){let e=t.b.down;if(t.downT=e.t,t.isP){!this.w&&!(this.held>0)&&e.t>(this.c?.thr?2.3:3.2)&&this.back(t.downS+t.fallV*1.15);return}if(t.cop){t.act?.wk||(t.b.s=Math.min(t.b.s,t.downS+t.fallV*1.2*(1-Math.exp(-e.t*1.6))));return}t.act?.wk||(t.b.s=Math.min(t.b.s,t.downS+t.fallV*1.2*(1-Math.exp(-e.t*1.6))));let n=this.P,s=t.s>n.s-6&&t.s<n.s+130&&this.w,r=t.need||=3.2+this.rnd()*2.4;if(e.t>r&&(!s||e.t>r+5)){let a=t.act?.wk?this.w.Z-t.act.body.p[0].z:t.downS+t.fallV*1.1;t.need=0,this.up(t,a,13)}}get canStand(){let t=this.P.b.down,e=this.w?.me;return this.phase!=="lost"&&!(this.held>0)&&t&&t.t>1.3&&(this.c?.thr&&t.t>1.5||e?.lying)}back(t){this.up(this.P,t+2,15),this.emit("up",{r:this.P})}up(t,e,n){let s=J(t.act?.wk?t.act.body.p[0].x:t.b.y,-4.6,4.6),r=1e9;if(this.phase==="grid")return;for(let o of[s,-3.6,-.9,1.2,3.8]){let c=Math.abs(o-s)*.4+(o>0?1.5:0);for(let l of this.ahead(e))l.s>e-14&&l.s<e+60&&Math.abs(l.x-o)<l.a+.8&&(c+=20);c<r&&(r=c,t.upY=o)}t.act&&(t.act.wk=0,t.act.lh=t.act.lg=-1);let a=t.b.feel;t.b.reset(Math.max(e,this.route.start-30),t.upY,n),t.b.feel=a,t.grip=t.isP?100:78,t.ghost=t.isP?2.2:1.6,t.push=t.isP?3.2:2,t.hitT=9,t.atk=null,t.ai&&(t.ai.tgt=t.upY,t.ai.hunt=null,t.ai.blind=0)}lane(t,e,n,s){let r=this.route.zone(t);return-e*(n?r===4||r===0&&e>0?3.82-s:3.75:1.55)}put(t,e){let n=this.cars.find(u=>!u.on),s=this.route.zone(e);if(!n||e>this.route.total-80)return;let r=this.rnd()*Ch.reduce((u,p)=>u+Nr[p].w,0),a=Ch[0];for(let u of Ch)if(r-=Nr[u].w,r<=0){a=u;break}s===4&&a==="bus"&&(a="auto");let o=Nr[a],c=this.rnd()<(a==="bus"||a==="auto"||a==="scoot"?.85:t<0?.72:.58),l=this.lane(e,t,c,o.hw);for(let u of this.live)if(Math.abs(u.s-e)<(u.dir===t?24:16)&&zn(u.x)===zn(l))return;let h=wd[this.rnd()*wd.length|0],d=o.v*(.88+this.rnd()*.26)*(s===4?.75:1);Object.assign(n,{on:!0,k:a,dir:t,s:e,x:l,x0:l,out:c,a:o.hw,b:o.hl,hw:o.hw,hl:o.hl,h:o.h,R:Math.hypot(o.hw,o.hl)+.4,vs:d*t,vx:0,v0:d,soft:a==="scoot"?1:0,yaw:t>0?0:Math.PI,spin:0,brk:0,lamp:1,pitch:0,roll:0,heave:0,pitV:0,rollV:0,steer:0,c:a==="auto"?[.8,.52,.02]:h,c2:a==="auto"?[.01,.15,.04]:a==="bus"?[.75,.68,.5]:h,stop:0,honk:0,close:0,ph:this.rnd()*9}),this.live.push(n)}spawn(){let t=this.P,e=this.L.traffic,n=this.route.zone(t.s+480);this.nextA-=Math.max(0,t.v-14)*Ft,this.nextB-=(t.v+14)*Ft;let s=t.s+500+this.rnd()*60,r=n===3?1.25:1;this.nextA<=0&&(this.put(1,s),this.nextA=Ht(75,200,this.rnd())/e*r),this.nextB<=0&&(this.put(-1,s),this.nextB=Ht(130,340,this.rnd())/e*r)}bx(t){return t.isP?this.w?.wk?this.w.me.body.p[0].x:t.y:t.act?.wk?t.act.body.p[0].x:t.y}bs(t){return t.isP?this.w?.wk?this.w.Z-this.w.me.body.p[0].z:t.s:t.act?.wk?this.w.Z-t.act.body.p[0].z:t.s}traffic(){let t=this.P,e=this.live,n=this.idle||=[];n.length=0;for(let s of this.all)!s.off&&s.st!=="wait"&&(s.b.down||s.v<5)&&this.phase!=="grid"&&(n.push([this.bs(s),this.bx(s)]),s.b.down&&Math.abs(s.y-this.bx(s))>1&&n.push([s.s,s.y]));for(let s=e.length-1;s>=0;s--){let r=e[s];if(r.s<t.s-110||r.s>t.s+720){r.on=!1,e.splice(s,1);continue}let a=r.v0;r.stop>0&&(r.stop-=Ft,a=Math.min(a,3));let o=0;for(let f of e)if(f!==r&&f.dir===r.dir){let M=(f.s-r.s)*r.dir,v=r.a+f.a+.25;Math.abs(M)<r.b+f.b+1.5&&Math.abs(f.x-r.x0)<v&&Math.abs(f.x-r.x)>.5&&(o=1,(M>0||M===0&&s>e.indexOf(f))&&(a=Math.min(a,Math.max(1.5,Math.abs(f.vs)-3))))}for(let f of e)if(f!==r&&f.dir===r.dir&&Math.abs(f.x-r.x)<1.5){let M=(f.s-r.s)*r.dir-r.b-f.b;M>0&&M<16&&(a=Math.min(a,Math.abs(f.vs)*M/16))}for(let f of this.all){let M=(f.s-r.s)*r.dir-r.b;if(M>-1&&M<32&&Math.abs(f.y-r.x)<r.a+.7){let v=f.b.down?0:f.v*r.dir;v<a&&(a=Math.min(a,Math.max(0,v)+(M<5?0:M*.45)))}}let c=null;for(let[f,M]of n){let v=(f-r.s)*r.dir;v>-r.b-1.5&&v<62&&Math.abs(M)<6.2&&(c||=[]).push([v,M])}let l=1e9;if(c){let f=r.dir>0?-5.1:-1.4,M=r.dir>0?1.4:5.1,v=r.a+1.15,b=_=>_>=f&&_<=M&&c.every(E=>Math.abs(E[1]-_)>=v-.02),T=r.x0,S=null;for(let _ of[T,...c.flatMap(E=>[E[1]-v,E[1]+v])])b(_)&&(S===null||Math.abs(_-T)<Math.abs(S-T))&&(S=_);r.round=S;for(let[_,E]of c){let w=Math.abs(E-r.x)>=r.a+.85,x=_-r.b;_>-r.b&&(l=Math.min(l,x)),a=Math.min(a,w?7+Math.max(0,x)*.3:S===null?Math.max(0,x-5)*.5:x>3?Math.max(1.8,(x-3)*.42):0)}}else r.round=void 0;let h=Math.abs(r.vs),d=h+J(a-h,-20*Ft,4*Ft),u=(d-h)/Ft;r.vs=d*r.dir,r.s+=r.vs*Ft,r.spin+=d*Ft/.29,r.brk=le(r.brk,u<-3?1:0,12,Ft),r.pitV+=((J(-u*.0022,-.02,.045)-r.pitch)*90-r.pitV*5)*Ft,r.pitch+=r.pitV*Ft,r.rollV+=((J(An(r.s)*d*d*.012*r.dir,-.05,.05)+Math.sin(r.s*.13+r.ph)*.004-r.roll)*70-r.rollV*3.6)*Ft,r.roll+=r.rollV*Ft;let p=r.s-t.s;if(r.out&&(r.eye=(r.eye||0)-Ft)<=0){r.eye=.2;let f=this.lane(r.s+r.dir*12,r.dir,1,r.a),M=46,v=r.s%240,b=this.parked(r.s),T=r.dir>0?v>240-M-8?this.parked(r.s+240):Ph:v<M+8&&r.s>240?this.parked(r.s-240):Ph;for(let S of[b,T])for(let _ of S){let E=(_.s-r.s)*r.dir;if(E<-r.b-_.b-1||E>M+r.b||_.x*f<0)continue;let w=Math.abs(_.x)-_.a-r.a-.32;w<Math.abs(f)&&(f=zn(f)*w)}r.x0=f}let g=r.x0+(r.k==="auto"?Math.sin(this.t*.7+r.ph)*.14:0);r.dir<0&&p>0&&p<70&&Math.abs(t.y-r.x)<1.7&&(g=Math.min(4.6,r.x0+.8),r.honk||(r.honk=1,this.emit("honk",{c:r}))),o&&(g=r.x);let y=r.round;y!=null&&(g=y);let m=y!=null?J((g-r.x)*1.8,-1.9,1.9)*J(d/2.5,0,1):J((g-r.x)*1.4,-1.1,1.1);r.vx=le(r.vx,m,4,Ft),r.x+=r.vx*Ft,r.steer=J(r.vx/Math.max(d,4)*1.5*r.dir,-.4,.4),r.yaw=(r.dir>0?0:Math.PI)-r.vx/Math.max(d,6)*r.dir}}contacts(){let t=this.P,e=t.b;if(t.riding&&this.phase==="race"){let n=0;for(let s of this.live){let r=Math.abs(s.s-e.s),a=Math.abs(s.x-e.y);!s.close&&r<s.b+.8&&a<s.a+1.15&&Math.abs(e.v-s.vs)>17&&t.ghost<=0&&(s.close=1,this.near++,this.combo++,this.comboT=3.5,this.addNerve(t,s.dir<0?.15:.1),this.addCash(s.dir<0?40:25,"Close"),this.emit("near",{c:s,side:zn(s.x-e.y)})),s.dir>0&&s.s-e.s>2&&s.s-e.s<20&&a<1.3&&(n=1)}for(let s of this.all)s!==t&&s.riding&&s.s-e.s>1.5&&s.s-e.s<13&&Math.abs(s.y-e.y)<1&&(n=1);t.draft=le(t.draft,n,2.5,Ft),n&&this.addNerve(t,Ft*.03)}for(let n=0;n<this.all.length;n++){let s=this.all[n];if(!(!s.riding||s.ghost>0))for(let r=n+1;r<this.all.length;r++){let a=this.all[r];if(!a.riding||a.ghost>0)continue;let o=a.s-s.s,c=a.y-s.y;if(Math.abs(o)>1.95||Math.abs(c)>.64)continue;let l=s.b,h=a.b;if(Math.abs(s.b.pr.s-a.b.pr.s)>=1.9){let[d,u]=o>0?[s,a]:[a,s],p=d.b.v-u.b.v;if(p>0){if(d.b.v-=p*.7,u.b.v+=p*.25,p>5&&(d.b.shake(.3),u.b.shake(.35),u.b.cfV+=.6),p>14){let g=d.isP||u.isP?1:.3;this.hurt(u,12*g,d,zn(u.y-d.y)),this.hurt(d,9*g,null,0)}d.b.s=u.b.s-1.96,(d.isP||u.isP)&&this.emit("bump",{u:p})}}else{let d=zn(c||1),u=(.65-Math.abs(c))/2,p=s.isP?.7:1,g=a.isP?.7:1,y=l.v*Math.sin(l.psi)+l.vx,m=h.v*Math.sin(h.psi)+h.vx,f=(y-m)*d;if(l.y-=u*d*p,h.y+=u*d*g,f>0&&(l.vx-=f*d*.62*p,h.vx+=f*d*.62*g,l.leanV-=f*d*.22,h.leanV+=f*d*.22,f>1.6&&(l.shake(f*.07),h.shake(f*.07),(s.isP||a.isP)&&this.emit("bump",{u:f,side:s.isP?d:-d}),f>3))){let M=s.isP||a.isP?1:.3;this.hurt(a,f*1.6*(s.isP?1:.6)*M,s,d),this.hurt(s,f*.8*M,null,-d)}}}}}think(t){let e=t.ai,n=this.P,s=t.b,r=this.L,a=e.c||={steer:0,thr:1,brk:0,atk:null,boost:!1};a.atk=null,a.boost=!1;let o=t.def.trait,c=n.s-s.s,l=t.isP;e.cd-=Ft,e.mood-=Ft;let h=t.spec.top,d=this.route.zone(s.s);if(t.cop){if(t.st==="wait"||t.st==="has")return a.steer=0,a.thr=0,a.brk=1,a;let f=n.b.down||n.v<8,M=this.bs(n)+1.9-s.s,v=this.bx(n);e.hunt=t.st==="go"&&!f&&n.ghost<=0?n:null,h=t.st==="back"?16:f?M>.3?Math.sqrt(20*M):0:Math.min(n.spec.top*(c>12?Math.max(1.12,r.cap):r.cap+.02),n.v+J((c+1.4)*.4,c<-16?-20:-9,14)),e.pref=t.st==="back"?-4:f?J(v+(v>0?-1.6:1.6),-4.6,4.6):n.y+e.side*1.2}else if(!l&&this.phase==="race"){let f=(s.s-this.route.start)/this.route.len,M=Gt(r.dash-.04,r.dash+.04,f),v=n.spec.base*1.075,b=r.dashV*(.965+.035*t.def.skill+(t.form||0))*(1+(n.spec.base-54)/54*.3),T=e.spot+e.sway*Math.sin(this.clock*(.1+t.i*.008)+t.i*1.9),S=T+c,_=J(this.pace+J(S*.14,-8,8),r.pace*(r.wait-(e.spot<35?J((-c-70)*9e-4,0,.11):0)),Math.min(v,r.keep*(1+(n.spec.base-54)/54*.3)+J((c-8)*.12,0,7.5)));h=Ht(_,b+J((c-12)*.07,0,4.5)-J((-c-70)*.03,0,3.5),M),this.clock<8&&(h=Math.min(h,t.spec.top*(.9+this.clock*.0125))),h=Math.min(h,v)}if((this.phase==="done"||s.s>this.route.end)&&(h=s.s>this.route.end+90?0:Math.min(h,27)),!l&&!t.cop&&this.phase==="race"&&(e.slip>0?e.slip-=Ft:(e.slipT-=Ft*r.slip*(o==="wild"?1.5:o==="runner"?.7:1))<=0&&(e.slipT=20+this.rnd()*40,e.slip=1.1+this.rnd()*1.3,e.kind=this.rnd()<.55?"blind":"wide",e.dir=Math.abs(An(s.s+40))>.0012?-zn(An(s.s+40)):this.rnd()<.5?-1:1)),!l&&e.mood<=0){e.mood=3.5+this.rnd()*6;let f=t.def.aggro*r.aggro+(t.gr||0)*.5;if(e.hunt=o!=="runner"&&this.hunters<r.hunters+(o==="pair"?1:0)&&Math.abs(c)<60&&n.riding&&n.ghost<=0&&this.clock>9&&this.rnd()<f?n:null,!e.hunt&&this.rnd()<.22*t.def.aggro){let M=this.all.find(v=>v!==t&&!v.isP&&v.riding&&Math.abs(v.s-s.s)<22);M&&(e.hunt=M)}e.side=this.rnd()<.5?1:-1,t.def.id==="idli"&&(e.side=1),t.def.id==="vada"&&(e.side=-1),e.pref=o==="wild"?-4.4+this.rnd()*8.2:-4.6+this.rnd()*5,e.block=this.rnd()<r.block*(o==="blocker"?1.6:1)}let u=e.pref,p=e.hunt;if(!l&&!p&&e.block&&c<-3&&c>-26&&n.riding&&this.clock>9&&(u=n.y),p&&(!p.riding||p.ghost>0||Math.abs(p.s-s.s)>80))e.hunt=null;else if(p){let f=p.s-s.s,M=p.y-s.y;Math.abs(f)<9&&Math.abs(M)>.5&&(e.side=M>0?1:-1),u=p.y-e.side*1.12,(u<(e.near?-3.2:-5.2)||u>(e.nearR?3.2:5.2))&&(e.side*=-1,u=p.y-e.side*1.12),Math.abs(f)<60&&!t.cop?h=Math.min(n.spec.top*1.06,p.v+J(f*1.1,-12,12)):t.cop&&Math.abs(f)<12&&(h=Math.min(n.spec.top*(r.cap+.02),p.v+J((f+.7)*1.1,-10,10))),o==="blocker"&&f<4&&f>-26&&(u=p.y,h=p.v+J((-6+f*-1)*.8-1,-9,6),Math.abs(f)<3&&(u=p.y-e.side*1.15)),Math.abs(f)<1.6&&Math.abs(M)<1.6&&Math.abs(M)>.5&&e.cd<=0&&(a.atk=this.rnd()<.3||Math.abs(p.y)>4&&M*p.y>0&&this.rnd()<.5?"kick":"hit",e.cd=(Ht(2,.95,J(t.def.aggro+(t.gr||0)*.3,0,1))+this.rnd()*.9)/r.aggro*(p.isP?1.5:1.25))}if(l&&this.auto?.fight&&this.pick(t)&&t.cd<=0&&this.rnd()<.04&&(a.atk=this.rnd()<.3?"kick":"hit"),(e.plan-=Ft)<=0){e.plan=.1+t.i%4*.012;let f=e.slip>0&&e.kind==="blind",M=d===4?4.7:5,v=this.ahead(s.s),b=s.v*Math.sin(s.psi)+s.vx,T=1e9,S=s.y,_=0;for(let E=0;E<13;E++){let w=-M+E*M/6,x=Math.abs(w-u)*(p?1.5:t.cop?2.5:.5)+Math.abs(w-s.y)*.5+Math.abs(w-e.tgt)*.5+(w>0&&!p?1.2:0),A=0;for(let R of v){if(f&&!R.still)continue;let N=s.v-R.vs,I=R.s-s.s;if(I<-R.b-2||I>260||N<-2)continue;let k=Math.max(0,I-R.b-1)/Math.max(N,3);if(k>5.6)continue;let U=Math.max(0,k-.32),V=s.y+b*Math.min(k,.32),F=w-V,X=zn(F),j=X*b*U+2.6*U*U,et=V+X*Math.min(Math.abs(F),j,4.4*U),ft=R.a+.88,Tt=Math.abs(R.x+(R.vx||0)*Math.min(k,1.5)-et);Tt<ft?(x+=90/(k+.25),k<1.9&&(A=1)):Tt<ft+.5&&(x+=7/(k+.3)),(w-R.x)*(s.y-R.x)<0&&k<.85&&(x+=60)}for(let R of this.all)if(R!==t&&R!==p&&R.riding){let N=R.s-s.s;N>-2&&N<16&&Math.abs(R.y-w)<1?x+=s.v>R.v?6:2:N>0&&N<60&&R.b.down&&Math.abs(R.y-w)<1.3&&(x+=25)}x<T&&(T=x,S=w,_=A)}e.near=v.some(E=>E.still&&E.x<0&&E.s>s.s-4&&E.s<s.s+70),e.nearR=v.some(E=>E.still&&E.x>0&&E.s>s.s-4&&E.s<s.s+70),e.tgt=e.slip>0&&e.kind==="wide"?J(e.dir*(Math.abs(An(s.s))>.002?6.4:5.3),e.near?-3:-9,e.nearR?3:9):S,e.brk=_}let g=s.feel,y=g.turn*s.han,m=(e.tgt-s.y)*2.3-(s.v*Math.sin(s.psi)+s.vx+(uh*Math.tan(s.lean)-An(s.s)*s.v*s.v)*.14)*2.7+(1-g.bend)*An(s.s)*s.v*s.v;return t.vT=Math.max(h,6),a.steer=Math.abs(m)<.15?0:J(m/y,-1,1),a.thr=s.v<h&&!(e.brk&&s.v>7)?1:0,a.brk=e.brk&&s.v>9?.9:s.v>h+5?J((s.v-h)*.06,0,.8):0,t.cop&&s.v>h+1&&(a.thr=0,a.brk=J((s.v-h)*.25,0,1)),h<=0&&(a.thr=0,a.brk=t.cop?1:.5,t.vT=0),a.brk&&(a.thr=0),a}},Ph=[];var G1=i=>{i=Math.max(0,Math.min(2,i));let t=Math.min(1,i|0),e=i-t,n=Hi[t],s=Hi[t+1],r={...e<.5?n:s};for(let a in n)typeof n[a]=="number"&&(r[a]=n[a]+(s[a]-n[a])*e);return r.hunters=Math.round(r.hunters),r.fine=Math.round(r.fine/100)*100,r},je=[{road:"pier",hour:"day",need:5,t:.25},{road:"lamps",hour:"day",need:5,t:.4},{road:"goat",hour:"day",need:4,t:.55},{road:"market",hour:"sunset",need:4,t:.65},{road:"sunset",hour:"day",need:4,t:.75},{road:"cliffs",hour:"day",need:3,t:.85},{road:"twins",hour:"sunset",need:3,t:.82},{road:"cloud",hour:"day",need:3,t:1},{road:"home",hour:"day",need:2,t:1.05},{road:"whole",hour:"sunset",need:1,t:1.25}],Sd=(i,t,e)=>G1(je[i].t+(t-1)*.4+e*.25);var dt=i=>document.querySelector(i),ii=i=>[...document.querySelectorAll(i)],os=globalThis.__FILES,Fs=document.body,Wt=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n},vn=Object.keys(Sr),Fd=/^(d_|(zp|lg|gs|lm|ls)\d|zsun|sky_d)/,W1=i=>new Set(Object.keys(os).filter(t=>!Fd.test(t)||t.startsWith("d_")===(vn[i]==="day")).map(t=>os[t])),Gh=1,Ed=0,Td=new Set,Ad={},jo=i=>{dt("#bar i").style.transform=`scaleX(${i})`};globalThis.__load=async i=>{let t=os[i];Ad[t]||=globalThis.__imp(t).then(s=>(Ed++,jo(.8*Math.min(1,Ed/Gh)),s.default));let e=await Ad[t],n=Pf(e[i]);return!Fd.test(i)&&(!/^r_/.test(i)||Td.has(i))&&(e[i]=null),Td.add(i),n};var Ma=dt("#c"),Xn=matchMedia("(pointer:coarse)").matches,mn=new URLSearchParams(location.search),ye=new Ko,cs=Object.keys(di),W={map:0,hour:0,bike:0,rider:0,level:1,cash:0,races:0,wins:0,best:{},grudge:{},feel:0,view:0,sfx:1,mus:.7,q:-1,own:null,up:{},sea:null};try{Object.assign(W,JSON.parse(localStorage.getItem("mk_save")||"{}"))}catch{}var Yn=()=>{if(!mn.has("ride"))try{localStorage.setItem("mk_save",JSON.stringify(W))}catch{}};for(let[i,t]of[["map",cs.length],["hour",vn.length],["bike",Qe.length],["rider",sn.length],["level",3],["feel",fn.length],["view",Lr.length]])W[i]=J(W[i]|0,0,t-1);{let i=Qe.map(e=>e.id);W.own=[...new Set([i[0],...Array.isArray(W.own)?W.own:[i[W.bike]]])].filter(e=>i.includes(e)),W.cash=Math.max(0,W.cash|0),(!W.up||typeof W.up!="object")&&(W.up={});let t=W.sea&&typeof W.sea=="object"?W.sea:{};W.sea={at:J(t.at|0,0,je.length-1),n:Math.max(0,t.n|0),res:Array.isArray(t.res)?t.res.slice(0,je.length).map(e=>J(e|0,0,9)):[]}}vn.includes(mn.get("hour"))&&(W.hour=vn.indexOf(mn.get("hour")));var de=-1,Ea=()=>de<0?cs[W.map]:je[de].road,kh=()=>de<0?W.hour:Math.max(0,vn.indexOf(je[de].hour)),q1=()=>de<0?W.level:Sd(de,W.level,W.sea.n),ot,yt=null,zt="open",Ra=[],Ds=0,ni={},Ns={},ks=!1,Vi=0,Bn=!0,zr=0,Rd=0,Or=i=>i+(i===1?"st":i===2?"nd":i===3?"rd":"th");var Uh=i=>`${i/60|0}:${(i%60).toFixed(1).padStart(4,"0")}`,si=(i,t,e)=>ye.event({type:"ui",k:i,g:t,p:e}),Cd=()=>{let i=innerWidth,t=innerHeight;Ma.style.width=i+"px",Ma.style.height=t+"px",ot.resize(i,t,devicePixelRatio||1)},ls=i=>{clearTimeout(Rd);let t=dt("#fade");t.style.transition="opacity .16s",t.style.opacity=1,Rd=setTimeout(()=>{i(),ot.post.first=!0,t.style.transition="opacity .5s",t.style.opacity=0},170)},Mi=(i,t,e,n,s,r,a,o)=>{i.up.set(0,1,0),i.position.set(t,e,n),i.lookAt(s,r,a),i.fov=o*(i.aspect<1?1.45:1)},Cn=()=>performance.now()/1e3;var Fh=[(i,t,e)=>Mi(i,t.x+2.4-e*.25,.62,t.z-5.4+e*.55,t.x-.3,.95,t.z+1.5,44),(i,t,e)=>Mi(i,J(t.x-3.4,-6.5,5),1+e*.1,t.z+3.4-e*.7,t.x+.4,.8,t.z-2,52),(i,t,e)=>Mi(i,J(t.x*.4+2,-5,5),3.4+e*.5,t.z+9+e*.4,t.x*.6,.9,t.z-12,46),(i,t,e)=>Mi(i,t.x+1.7,.46,t.z+1.9-e*.32,t.x-.15,.74,t.z-.5,48)],tc=0,Gr=0,zs=i=>{ot.mode="x",ot.shot=i,Gr=Cn(),ot.post.first=!0},zd=()=>{ot.mode="ride",ot.view=W.view,ot.post.first=!0,ot.cs.roll=0,ot.cs.f=ot.cs.g=null},Bd=i=>zs((t,e)=>{i(t,e,Cn()-Gr),t.aspect>1.2&&t.rotateY(.15)}),Ta=()=>{Bn=!0,ot.quiet=0,de=-1,ra(cs[W.map]),ot.setRoute(),ot.show("all"),ot.wear(sn[W.rider],Qe[W.bike]);let i=Xt.r.len;yt=new Ur({ride:ot.sim,world:ot,level:1,seed:Math.random()*1e6|0,rider:sn[W.rider],bike:Qe[W.bike]}),yt.auto={fight:1};let t=i*[.03,.16,.3,.62,.72][Math.random()*5|0];yt.all.forEach((e,n)=>{e.reset(Xt.r.start+t-n*3.4+8,-3.2+n%3*2.3,40),e.ai&&(e.ai.mood=1+n*.4)}),yt.phase="race",yt.clock=12,yt.cars.forEach(e=>{e.on=!1}),yt.live.length=0;for(let e=0;e<5;e++)yt.put(e%2?1:-1,ot.sim.s+120+e*70);ot.sim.feel=fn[0],tc=0,Bd(Fh[0]),ye.quiet()},nc=i=>{let t=i?640:0;Bn=!1,yt=null,ot.play=null,ot.act=[];for(let e of ot.gangL)e.off=!0;ot.me.fx=null,ra(t?"sunset":Ea()),ot.setRoute(),ot.quiet=t?Xt.r.start+t:0,ot.sim.reset(Xt.r.start+(t||-1.5),-1.3,0),ot.sim.v=0,ot.show(i),ot.wear(sn[W.rider],Qe[W.bike])},X1={sea:()=>`${W.sea.n?"Season "+(W.sea.n+1)+". ":""}Race ${W.sea.at+1} of ${je.length}, ${di[je[W.sea.at].road].name}`,race:()=>"Any road, any rivals",shop:()=>`${gn(W.cash)} to spend`,how:()=>"",set:()=>"",resume:()=>"",again:()=>"",quit:()=>""},en=(i,t)=>{!t&&zt!==i&&Ra.push(zt),zt=i;for(let n of ii(".scr"))n.classList.toggle("on",n.id===i);if(Fs.classList.toggle("race",!i),!i){document.activeElement?.blur();return}let e=dt("#"+i);Y1(e)},Y1=i=>{let t=i.querySelector("[data-a].sel")||i.querySelector(".list button, .btn");t?.closest(".list")?Bs(t):i.querySelector(".btn")?.focus({preventScroll:!0}),i.querySelector(".sheet")&&(i.querySelector(".sheet").scrollTop=0)},Bs=i=>{i.closest(".list").querySelectorAll("button").forEach(e=>e.classList.toggle("sel",e===i));let t=i.closest(".scr").querySelector(".say");t&&(t.textContent=X1[i.dataset.a]?.()||"")},gn=i=>"\u20B9"+Math.round(i).toLocaleString("en-IN"),Rn=()=>Qe[W.bike],Gi=(i=Rn())=>W.own.includes(i.id),Wh=(i=Rn())=>W.up[i.id]||{},$1=()=>Md(Rn(),Gi()?Wh():{}),zh=i=>W.cash>=i?"":` You have ${gn(W.cash)}, ${gn(i-W.cash)} short.`,Od=(i,t)=>W.cash<i?(si("thud",.5,1.2),!1):(W.cash-=i,t(),Yn(),ye.event({type:"buy"}),!0),Hd=()=>Od(Rn().price,()=>W.own.push(Rn().id)),wi=[{k:"map",t:"Road",n:cs.length,v:()=>di[cs[W.map]].name,note:()=>{let i=di[cs[W.map]],t=W.best[cs[W.map]+W.level];return`${(i.len/1e3).toFixed(1)} km. ${i.note}`+(t?` Your best is ${Uh(t.t)}.`:"")}},{k:"hour",t:"Time of day",n:vn.length,v:()=>Sr[vn[W.hour]].n,note:()=>vn[W.hour]==="day"?"Clear sky and a dry road.":"Low sun, wet road, lamps on."},{k:"level",t:"Rivals",n:3,v:()=>Hi[W.level].name,note:()=>Hi[W.level].note},{k:"bike",t:"Bike",n:Qe.length,v:()=>Qe[W.bike].name,note:()=>Gi()?Rn().note:`${Rn().note} ${gn(Rn().price)} to buy.${zh(Rn().price)}`},{k:"rider",t:"Rider",n:sn.length,v:()=>sn[W.rider].name,note:()=>sn[W.rider].note}],On=0,Aa="",Pd=i=>{dt(zt==="sea"?"#seaN":"#nt").textContent=i},Ca=i=>{let t=kh();if(ot.tod===vn[t]&&!ot.busy)return i?.();Gh=1e9,Pd("Changing the light"),ot.light(vn[t]).then(()=>{kh()===t&&(ot.post.first=!0,zt==="ready"?Os():zt==="sea"&&Pa(),i?.())}).catch(()=>{de<0&&(W.hour=vn.indexOf(ot.tod),Yn()),zt==="ready"&&Os(),(zt==="ready"||zt==="sea")&&Pd("That light could not be loaded. Try again.")})},qh=()=>{nc(""),zr=Xt.r.start+260,ot.sim.s=zr,zs((i,t)=>{let e=Math.sin(Cn()*.17)*3.2;Mi(i,e,7.4+Math.sin(Cn()*.23)*1.6,t.z,e*.4,2.6,t.z-34,56)})},Xh=()=>{let i=wi[On].k,t=i==="map"||i==="hour"||i==="level"?"road":i;Aa!==t+(t==="road"?W.map:"")&&(Aa=t+(t==="road"?W.map:""),ls(()=>{t==="road"?qh():t==="bike"?(nc("bike"),zs((e,n)=>{let s=-2.15+Math.sin((Cn()-Gr)*.22)*.5,r=e.aspect<1?3.4:2.9;Mi(e,n.x+Math.sin(s)*r,.86,n.z+Math.cos(s)*r,n.x,.34,n.z,40)})):(nc("all"),zs((e,n)=>{let s=-2.62+Math.sin((Cn()-Gr)*.22)*.42,r=2.5;Mi(e,n.x+Math.sin(s)*r,1.25,n.z+Math.cos(s)*r,n.x,.72,n.z,42)}))}))},Os=()=>{ii("#opts .opt").forEach((i,t)=>{i.classList.toggle("sel",t===On),i.querySelector("b").textContent=wi[t].v()}),dt("#nt").textContent=wi[On].note(),dt("#plan").classList.toggle("on",On===0),On===0&&Wd(),Vd(dt("#go"),Gi()?"Race":"Buy "+gn(Rn().price),Gi()||W.cash>=Rn().price)},Vd=(i,t,e)=>{i.firstChild.data=t,i.disabled=!e},Yh=i=>{On=(i+wi.length)%wi.length,Os(),Xh()},Gd=i=>{let t=wi[On];W[t.k]=(W[t.k]+i+t.n)%t.n,Yn(),si("swing",.4,1+i*.1),Os(),t.k==="hour"?Ca():(t.k==="bike"||t.k==="rider")&&ot.wear(sn[W.rider],Qe[W.bike]),Xh()},Z1=()=>{de=-1,Aa="",en("ready",!0),On=0,Os(),Xh(),ot.tod!==vn[W.hour]&&Ca()};wi.forEach((i,t)=>{let e=Wt("div","opt"),n=Wt("span");e.append(Wt("small","",i.t),Wt("b"));for(let[s,r,a]of[["\u2039",-1,"Previous "],["\u203A",1,"Next "]]){let o=Wt("button","arr",s);o.setAttribute("aria-label",a+i.t.toLowerCase()),o.onclick=c=>{c.stopPropagation(),On!==t&&(On=t),Gd(r)},n.append(o)}e.append(n),e.onclick=()=>Yh(t),dt("#opts").append(e)});{let i=Wt("button","btn","Race");i.id="go",i.append(Wt("kbd","","Enter")),i.onclick=()=>hs(),dt("#opts").append(i)}var Wd=()=>{let i=Xt.k===Ea()?Xt.r:ra(Ea()),t=[],e=[],n=0,s=0,r=0;for(let y=i.start;y<=i.end;y+=20)r+=i.curv(y)*20*2.2,n+=Math.cos(r)*20,s+=Math.sin(r)*20,t.push([n,s,y]),e.push(i.height(y));let a=(y,m,f)=>{let M=Math.min(...y.map(_=>_[0])),v=Math.max(...y.map(_=>_[0])),b=Math.min(...y.map(_=>_[1])),T=Math.max(...y.map(_=>_[1])),S=Math.min(m/(v-M),f/Math.max(T-b,1));return _=>[(_[0]-M)*S+(m-(v-M)*S)/2,(_[1]-b)*S+(f-(T-b)*S)/2]},o=a(t,410,96),c=t.map(y=>{let[m,f]=o(y);return[m+10,f+22]}),l=y=>y.map((m,f)=>(f?"L":"M")+m[0].toFixed(1)+" "+m[1].toFixed(1)).join(""),h=Math.max(...e,8),d=`<path d="${l(c)}" fill="none" stroke="#11151a" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/><path d="${l(c)}" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`;for(let y of i.S)if(y.a>i.start){let m=J(Math.round((y.a-i.start)/20),0,c.length-1);d+=`<circle cx="${c[m][0].toFixed(1)}" cy="${c[m][1].toFixed(1)}" r="5.5" fill="#11151a" stroke="#fff" stroke-width="3"/>`}let u=c[0],p=c[c.length-1];d+=`<circle cx="${u[0]}" cy="${u[1]}" r="9" fill="#ffd12b" stroke="#11151a" stroke-width="3"/><circle cx="${p[0]}" cy="${p[1]}" r="9" fill="#ff4530" stroke="#11151a" stroke-width="3"/>`;let g=e.map((y,m)=>[10+m/(e.length-1)*410,180-(y+1)/(h+1)*30]);d+=`<path d="${l(g)}L420 184L10 184Z" fill="#fff" opacity=".38"/>`,ii(".plan").forEach(y=>{y.innerHTML=d})},qd=i=>{let t=je[i].need;return t===1?"Win it":`Finish ${Or(t)} or better`},Pa=()=>{let i=je[de],t=di[i.road],e=W.sea.res[de],n=de===je.length-1;dt("#seaT").textContent=t.name,dt("#seaN").textContent=`Race ${de+1} of ${je.length}. ${(t.len/1e3).toFixed(1)} km, ${i.hour==="day"?"bright day":"sunset"}. `+(e&&de<W.sea.at?`You finished ${Or(e)}.`:`${qd(de)} ${n?"to take the season":"to go on"}.${e?` Your best so far is ${Or(e)}.`:""}`),ii("#stops .stp").forEach((s,r)=>{let a=r<W.sea.at;s.classList.toggle("sel",r===de),s.classList.toggle("done",a),s.disabled=r>W.sea.at,s.lastChild.textContent=a?Or(W.sea.res[r]||je[r].need):"",s.setAttribute("aria-label",`Race ${r+1}, ${di[je[r].road].name}`)}),dt("#stops .opt b").textContent=Hi[W.level].name,Wd()},Id=0,Xd=i=>{i=J(i,0,W.sea.at),i!==de&&(de=i,si("hat",.5),Pa(),ls(qh),clearTimeout(Id),Id=setTimeout(()=>{zt==="sea"&&Ca()},350))},Yd=i=>{W.level=(W.level+i+3)%3,Yn(),si("swing",.4,1+i*.1),Pa()},$d=i=>{de=J(i??W.sea.at,0,W.sea.at),Aa="",en("sea",!0),Pa(),ls(qh),Ca()};je.forEach((i,t)=>{let e=Wt("button","stp");e.append(Wt("b","",t+1),Wt("small")),e.onclick=()=>Xd(t),dt("#stops").append(e)});{let i=Wt("div","opt"),t=Wt("span");i.append(Wt("small","","Rivals"),Wt("b"));for(let[n,s,r]of[["\u2039",-1,"Easier rivals"],["\u203A",1,"Harder rivals"]]){let a=Wt("button","arr",n);a.setAttribute("aria-label",r),a.onclick=()=>Yd(s),t.append(a)}i.append(t);let e=Wt("button","btn","Race");e.append(Wt("kbd","","Enter")),e.onclick=()=>hs(),dt("#stops").append(i,e)}var $e=0,K1=["Bike",...kr.map(i=>i.name)],wa=i=>Wh()[kr[i].id]||0,Ia=()=>{let i=Gi(),t=Rn();dt("#purse").replaceChildren(Wt("small","","In your pocket"),gn(W.cash)),ii("#gars .opt").forEach((a,o)=>{if(a.classList.toggle("sel",o===$e),!o)a.querySelector("b").textContent=t.name;else{let c=wa(o-1);a.querySelector("b").textContent=i?c>2?"Full":gn(kr[o-1].price[c]):"\u2013",a.querySelectorAll(".pips i").forEach((l,h)=>l.classList.toggle("on",i&&h<c))}});let e=$e&&kr[$e-1],n=$e?wa($e-1):0,s=$e?e.price[n]:t.price,r=dt("#buy");dt("#gt").textContent=i?$e?n>2?`Nothing left to do to the ${e.name.toLowerCase()}.`:e.note[n]+zh(s):`${t.note} It's yours.`:`${t.note} ${gn(t.price)} to buy.${zh(t.price)}`,Vd(r,i?$e&&n<3?"Buy "+gn(s):"Race":"Buy "+gn(t.price),i?!$e||n>2||W.cash>=s:W.cash>=t.price)},Zd=i=>{$e=(i+4)%4,Ia()},Kd=i=>{W.bike=(W.bike+i+Qe.length)%Qe.length,si("swing",.4,1+i*.1),ot.wear(sn[W.rider],Rn()),Gi()&&Yn(),Ia()},Jd=()=>{if(!Gi())Hd();else if($e&&wa($e-1)<3){let i=kr[$e-1];Od(i.price[wa($e-1)],()=>{W.up[Rn().id]={...Wh(),[i.id]:wa($e-1)+1}})}else return de<0?hs():$d();Ia()},J1=(i,t)=>{let e=-2.15+Math.sin((Cn()-Gr)*.22)*.5,n=i.aspect<1?3.4:2.9;Mi(i,t.x+Math.sin(e)*n,.86,t.z+Math.cos(e)*n,t.x,.34,t.z,40)},Q1=()=>{en("shop",!0),$e=0,Ia(),Aa="shop",ls(()=>{nc("bike"),zs(J1)})};K1.forEach((i,t)=>{let e=Wt("div","opt");if(e.append(Wt("small","",i),Wt("b")),t){let n=Wt("div","pips");n.append(Wt("i"),Wt("i"),Wt("i")),e.append(n)}else{let n=Wt("span");for(let[s,r,a]of[["\u2039",-1,"Previous bike"],["\u203A",1,"Next bike"]]){let o=Wt("button","arr",s);o.setAttribute("aria-label",a),o.onclick=c=>{c.stopPropagation(),$e=0,Kd(r)},n.append(o)}e.append(n)}e.onclick=()=>Zd(t),dt("#gars").append(e)});{let i=Wt("button","btn","Buy");i.id="buy",i.append(Wt("kbd","","Enter")),i.onclick=()=>Jd(),dt("#gars").append(i)}var $h=(i,t,e,n)=>t.map((s,r)=>{let a=Wt("button","",s);return a.onclick=()=>{n(r),Yn(),rc()},dt(i).append(a),a}),j1=["Automatic","Low","Medium","High","Best"],ty=$h("#fb",fn.map(i=>i.n),0,i=>Qd(i)),ey=$h("#vb",Lr.map(i=>i.n),0,i=>Zh(i)),ny=$h("#qb",j1,0,i=>{W.q=i-1,ot.sc_=1,W.gfx=0,ot.setQ(i?i-1:ka(Qh(ot.r.getContext()),Xn)),tn.lock=!!i,Yn()}),rc=()=>{ty.forEach((i,t)=>i.setAttribute("aria-pressed",t===W.feel)),ey.forEach((i,t)=>i.setAttribute("aria-pressed",t===W.view)),ny.forEach((i,t)=>i.setAttribute("aria-pressed",t===W.q+1)),dt("#ft").textContent=fn[W.feel].t,dt("#sx").value=W.sfx,dt("#mx").value=W.mus},Qd=i=>{W.feel=(i+fn.length)%fn.length,yt&&!Bn&&(ot.sim.feel=fn[W.feel])},Zh=i=>{W.view=(i+Lr.length)%Lr.length,ot.mode==="ride"&&zd()};for(let[i,t]of[["#sx","sfx"],["#mx","mus"]])dt(i).oninput=e=>{W[t]=ye[t]=+e.target.value,ye.vol(),Yn(),t==="sfx"&&si("thud",.6)};ye.sfx=W.sfx;ye.mus=W.mus;var iy={keys:[[["\u2190","\u2192"],"Steer",["ArrowLeft","ArrowRight"]],[["\u2191"],"Gas",["ArrowUp"]],[["\u2193"],"Brake",["ArrowDown"]],[["Space"],"Boost",["Space"]],[["X"],"Punch",["KeyX"]],[["C"],"Kick",["KeyC"]],[["V"],"Change the camera",["KeyV"]],[["F"],"Change the handling",["KeyF"]],[["P"],"Pause",["KeyP"]],[["W","A","S","D"],"Ride with these instead",["KeyW","KeyA","KeyS","KeyD"]]],pads:[[["Stick"],"Steer",[]],[["RT"],"Gas",[]],[["LT"],"Brake",[]],[["A"],"Boost",[]],[["X"],"Punch",[]],[["B"],"Kick",[]],[["Y"],"Change the camera",[]],[["Menu"],"Pause",[]]]},Kh=i=>{ii("#hw button").forEach(e=>e.setAttribute("aria-pressed",e.dataset.h===i)),dt("#hand").style.display=i==="hand"?"":"none";let t=dt("#keys");t.hidden=i==="hand",t.replaceChildren();for(let[e,n,s]of iy[i]||[]){let r=Wt("div"),a=Wt("span");e.forEach((o,c)=>{let l=Wt("b","cap",o);l.dataset.c=s[c]||"",a.append(l)}),r.append(a,n),t.append(r)}};ii("#hw button").forEach(i=>{i.onclick=()=>Kh(i.dataset.h)});var rn={pos:dt("#pos b"),sp:dt("#sp"),bo:dt(".bo"),dn:dt("#dn"),big:dt("#big"),log:dt("#log"),tags:dt("#tags"),way:dt("#way")},Hr=[],Ih=[],Sa="",Bh={},as=(i,t,e)=>{Bh[i]!==t&&(Bh[i]=t,e(t))},Ls=(i,t)=>{let e=rn.big;e.className=t?"name":"",e.textContent=i,e.offsetWidth,e.classList.add("see")},ic=(i,t)=>{let e=Wt("div","",i+" ");for(t&&e.append(Wt("b","","+"+t)),rn.log.append(e);rn.log.children.length>2;)rn.log.firstChild.remove();setTimeout(()=>e.remove(),2400)},hs=()=>{if(!Gi()){if(zt==="ready"){Yh(3),Hd()&&(Os(),ot.wear(sn[W.rider],Rn()));return}W.bike=0}if(ot.tod!==vn[kh()]||ot.busy){let i=zt;return Ca(()=>{zt===i&&hs()})}zt===""&&!Vi&&yt&&!Bn&&!ks&&yt.clock<.1||(Yn(),window.dispatchEvent(new window.Event("mk:race")),si("go",.4,.8),ni={},Ns={},Ra=[],en("",!0),ls(()=>{Bn=!1,ks=!1,Vi=0,ot.quiet=0,ra(Ea()),ot.setRoute(),ot.show("all"),ot.wear(sn[W.rider],Qe[W.bike]),ot.fade=0,ot.sim.feel=fn[W.feel],yt=new Ur({ride:ot.sim,world:ot,level:q1(),seed:W.races*7+W.map+1+(Math.random()*1e3|0),rider:sn[W.rider],bike:$1(),grudge:W.grudge,police:1}),ot.sim.feel=fn[W.feel],ye.tune(Xt.r.tune),Sa="",Bh={},rn.log.replaceChildren(),rn.way.querySelectorAll("em").forEach(e=>e.remove()),Hr=yt.all.map((e,n)=>Wt("em",e.cop?"cop":n?"":"me")),Hr.slice(1).forEach(e=>rn.way.append(e)),rn.way.append(Hr[0]);let i=ot.sim,t=Cn();zs((e,n)=>{let s=J((Cn()-t)/2.5,0,1),r=s*s*(3-2*s),a=Ht(2.55,Math.PI*2,r),o=Ht(6.4,4.9,r),c=Ht(.7,2.5,r);Mi(e,J(n.x*(1-r*.1)+Math.sin(a)*o*.8,-7,7.4),c,n.z+Math.cos(a)*o-Ht(3,0,r),n.x*.7,Ht(.9,.8,r),n.z-Ht(1.5,7,r),Ht(38,50,r))}),!Xn&&W.races<2?Hs("Arrow keys to ride, X to punch, C to kick, Space to boost",9):Xn&&W.races<2&&Hs("Slide your left thumb to steer",6)}))},Hs=(i,t)=>{let e=dt("#hint");e.textContent=i,e.classList.add("see"),clearTimeout(Hs.t),Hs.t=setTimeout(()=>e.classList.remove("see"),t*1e3)},us=i=>{Bn||!yt||Vi&&i||(ks=i,ni={},i?(Ra=[],en("pause",!0),Bs(dt("#pause [data-a=resume]")),ye.quiet()):(en("",!0),Ds=0))},Lh=25e3,jd=()=>{Vi=2;let i=yt.order(),t=yt.P,e=yt.phase==="lost",n=e?9:t.place,s=i.map(f=>({r:f,t:f.fin||yt.clock+Math.max(0,Xt.r.end-f.s)/45,est:!f.fin}));if(e){let f=s.findIndex(M=>M.r===t);s.push(...s.splice(f,1))}else s.sort((f,M)=>f.t-M.t);let r=e?0:Math.round([6e3,4e3,2800,1800,1200,800,500,300,150][n-1]*yt.L.purse),a=yt.cash+r,o=Math.min(yt.fined,W.cash+a);W.cash+=a-o,W.races++,n===1&&W.wins++;for(let f of yt.all)if(f.def.id!=="you"&&!f.cop){let M=f.def.id;W.grudge[M]=J((W.grudge[M]||0)*.6+(f.byYou||0),0,3)}let c=de>=0,l=c&&!e&&n<=je[de].need,h=l&&de===W.sea.at,d=h&&de===je.length-1;if(c){let f=W.sea;e||(f.res[de]=Math.min(f.res[de]||9,n)),d?(W.cash+=Lh,W.sea={at:0,n:f.n+1,res:[]}):h&&f.at++}let u=Ea()+(c?"s":W.level),p=W.best[u],g=!e&&(!p||t.fin<p.t);e||(W.best[u]={t:Math.min(t.fin,p?.t??1e9),p:Math.min(n,p?.p??9)}),Yn(),dt("#end h2").textContent=d?"Champion":e?"Wrecked":n===1?"You won":Or(n),dt("#etx").textContent=e?`The bike gave up at ${Xt.r.at(t.s).name}, ${Math.round((t.s-Xt.r.start)/Xt.r.len*100)}% of the way. Fewer falls, or Easy, and it will make it.`:n===1?t.falls?`${t.falls===1?"One fall":t.falls+" falls"} on the way and still first over the line.`:"First over the line, and not one fall.":`${i[0].def.name} took it by ${t.fin-i[0].fin<.1?"a wheel":t.fin-i[0].fin<.95?"less than a second":(t.fin-i[0].fin).toFixed(1)+" seconds"}.${g&&p?" Your best time on this road, though.":""}`,c&&(dt("#etx").textContent+=d?` The season is yours, and ${gn(Lh)} with it. The next one is harder.`:h?` You're through. Next is ${di[je[W.sea.at].road].name}.`:l||de<W.sea.at?"":` ${qd(de)} to go on.`);{let[f,M]=ii("#end .btn"),v=h;f.dataset.a=v?"sea":"again",f.firstChild.data=d?"New season":v?"Next race":c?"Try again":"Race again",M.dataset.a=c?"sea":"race",M.textContent=c?"Season":"Change setup",M.hidden=v,v&&(de=-1)}let y=dt("#sum");y.replaceChildren();for(let[f,M]of[["Time",e?"\u2013":Uh(t.fin)],["Falls",t.falls],["Knocked off",yt.kos],["Close passes",yt.near],["Earned",gn(a)],...o?[["Fine",gn(o)]]:[],...d?[["Season prize",gn(Lh)]]:[],["In your pocket",gn(W.cash)]]){let v=Wt("div");v.append(Wt("dd","",M),f),y.append(v)}let m=dt("#tab");m.replaceChildren(),s.forEach((f,M)=>{let v=Wt("li",f.r===t?"me":"");v.append(Wt("span","",M+1),Wt("span","",f.r===t?sn[W.rider].name+" (you)":f.r.def.name),Wt("span","",f.r===t&&e?"Out":M?"+"+(f.t-s[0].t).toFixed(1):Uh(f.t))),m.append(v)}),Ra=[],en("end",!0),ep=Cn(),ye.tune("menu")},tp=i=>{let t=yt.P,e=ot.sim,n=yt.order(),s=n.indexOf(t);as("pos",s+1,u=>{rn.pos.textContent=u}),as("sp",Math.round(e.v*3.6),u=>{rn.sp.textContent=u}),dt(".bo b").style.transform=`scaleX(${t.nerve})`,as("fb",t.nerve>.97,u=>rn.bo.classList.toggle("full",u)),as("gs",t.grip<96,u=>dt(".gp").classList.toggle("see",u)),as("bs",yt.cond<60,u=>dt(".bk").classList.toggle("see",u)),dt(".gp b").style.transform=`scaleX(${J(t.grip/100,0,1)})`,dt(".bk b").style.transform=`scaleX(${yt.cond/100})`,as("bc",yt.cond<30,u=>{dt(".bk b").style.background=u?"var(--hot)":""});let r=u=>J((u-Xt.r.start)/Xt.r.len,0,1);rn.way.querySelector(".ln i").style.transform=`scaleX(${r(t.s)})`,Hr.forEach((u,p)=>{let g=yt.all[p];u.style.left=r(g.s)*100+"%",g.cop&&(u.style.opacity=g.off||g.st==="wait"?0:1)});let a=yt.cop,o=a&&!a.off&&(a.st==="go"||a.st==="has")&&yt.phase==="race",c=o?Math.round((t.s-a.s)/5)*5:0;as("cp",o?a.st==="has"?`Caught. ${gn(yt.L.fine)} fine`:a.bust>.25?t.riding?"Move, or they have you":"Patrol closing in":c>12?`Patrol ${c} m behind`:c<-12?"Patrol ahead":"Patrol beside you":"",u=>{u&&(dt("#cop span").textContent=u),dt("#cop").classList.toggle("see",!!u)}),o&&(dt("#cop i").style.transform=`scaleX(${J(a.st==="has"?yt.held/3.2:a.bust/yt.L.grab,0,1)})`);let l=Xt.r.at(e.s).name;l!==Sa&&yt.phase==="race"&&(Sa||yt.clock>1.5)&&(Sa=l,Ls(l,!0));let h=e.down;as("dn",h&&yt.phase==="race"&&h.t>.7&&!yt.held?Xn?"Getting up":"Hold the gas to get back on":"",u=>{u&&(rn.dn.textContent=u),rn.dn.classList.toggle("see",!!u)});let d=ot.mode!=="ride"?[]:yt.all.filter(u=>!u.isP&&u.riding&&u.s>t.s-1&&u.s<t.s+48&&u.act&&!u.act.off).sort((u,p)=>u.s-p.s).slice(0,3);for(;Ih.length<3;){let u=Wt("div","tag");u.append("",Wt("i")),u.lastChild.append(Wt("b")),rn.tags.append(u),Ih.push(u)}Ih.forEach((u,p)=>{let g=d[p];if(!g){u.style.opacity=0;return}let y=ot.bent(St(g.act.pos.x,1.95+(g.act.hr||0),g.act.pos.z)).project(ot.cam);if(y.z>1||Math.abs(y.x)>1.05){u.style.opacity=0;return}let m=g.s-t.s;u.n!==g&&(u.n=g,u.firstChild.textContent=g.def.name),u.classList.toggle("hunt",g.ai?.hunt===t),u.style.opacity=g.ai?.hunt===t?J((48-m)/14,0,1):J((20-m)/6,0,1),u.lastChild.style.opacity=m<14||g.grip<99?1:0,u.lastChild.firstChild.style.transform=`scaleX(${J(g.grip/100,0,1)})`,u.style.transform=`translate(${((y.x+1)/2*innerWidth).toFixed(1)}px,${((1-y.y)/2*innerHeight).toFixed(1)}px) scale(${J(1.15-m*.012,.7,1.1).toFixed(2)}) translate(-50%,-100%)`})},sy=i=>{for(let t of yt.ev)if((i||zt==="end")&&ye.event(t,yt.P),!!i){if(t.type==="count")Ls(t.n);else if(t.type==="go")Ls("Go"),zd(),Sa=Xt.r.at(ot.sim.s).name;else if(t.type==="cash")ic(t.why,t.n);else if(t.type==="ko")t.T.byYou=(t.T.byYou||0)+1;else if(t.type==="finish"){Vi=1,Oh=2.4,Ls(t.place===1?"First":Or(t.place));let e=Cn();zs((n,s)=>{let r=Cn()-e;Mi(n,J(s.x+3+r*.2,-7,7),1+r*.12,s.z-5.5+r*1.6,s.x,.85,s.z,44)})}else t.type==="lost"?(Vi=1,Oh=3.4,Ls("Wrecked")):t.type==="cop"&&t.k==="bust"?(Ls("Caught"),si("thud",.6,.8)):t.type==="cop"&&t.k==="go"&&(ye.event({type:"ui",k:"horn",g:.25,p:1.6}),W.met||(W.met=1,Hs("The patrol has seen you. Keep moving, or knock them down",5)));Xn&&t.r?.isP&&(t.type==="fall"||t.type==="hit"||t.type==="knock")&&navigator.vibrate?.(t.type==="fall"?60:20),t.type==="fall"&&!t.r.isP&&Math.abs(t.r.s-yt.P.s)<160&&t.why!=="ko"&&ic(t.r.def.name+" is down")}yt.ev.length=0},Oh=0,ep=-9,Hh={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",Space:"b",ShiftLeft:"b",ShiftRight:"b",KeyX:"hit",KeyJ:"hit",KeyC:"kick",KeyK:"kick"},np=()=>{if(si("hat",.5,.8),zt==="pause")return us(!1);if(zt==="how"||zt==="set"){let i=Ra.pop()||"menu";en(i,!0);return}if(zt==="ready"||zt==="shop"||zt==="sea"){Gi()||(W.bike=Math.max(0,Qe.findIndex(i=>i.id===W.own[W.own.length-1]))),en("menu",!0),ls(Ta);return}zt==="end"&&(en("menu",!0),ls(Ta))},Vh=i=>{zt==="end"&&Cn()-ep<.7||(si("skinLo",.7),i==="sea"?$d(de>=0?de:void 0):i==="race"?Z1():i==="shop"?Q1():i==="how"?(Kh(Xn?"hand":"keys"),en("how")):i==="set"?(rc(),en("set")):i==="back"?np():i==="resume"?us(!1):i==="again"?hs():i==="quit"&&(ye.tune("menu"),ks=!1,en("menu",!0),ls(Ta)))};ii("[data-a]").forEach(i=>{i.addEventListener("click",()=>Vh(i.dataset.a)),i.addEventListener("pointerenter",()=>{i.closest(".list")&&Bs(i)}),i.addEventListener("focus",()=>{i.closest(".list")&&Bs(i)})});var ip=()=>{zt!=="open"||dt("#tap").hidden||(ye.start(),ye.tune("menu"),si("go",.5,.75),en("menu",!0),dt("#menu [data-a=race]")&&Bs(dt("#menu [data-a=sea]")))};dt("#open").addEventListener("pointerup",ip);for(let i of["pointerdown","keydown"])addEventListener(i,()=>{ye.x&&ye.x.state!=="running"&&ye.start()},!0);var ry=i=>{let t=dt("#"+zt),e=[...t.querySelectorAll(".list button")];if(!e.length)return;let n=e.findIndex(s=>s.classList.contains("sel"));Bs(e[(n+i+e.length)%e.length]),si("hat",.5)},Ld=0,Br=new Set;addEventListener("keydown",i=>{if(i.metaKey||i.ctrlKey||i.altKey)return;let t=Hh[i.code];if(zt===""){if(t){Br.add(i.code),i.repeat?ni[t]=ni[t]||++Ld:((t==="hit"||t==="kick")&&(Ns.atk=t),ni[t]=++Ld),i.preventDefault();return}if(i.repeat)return;i.code==="KeyV"?(Zh(W.view+1),Yn()):i.code==="KeyF"?(Qd(W.feel+1),Yn(),Hs(`${fn[W.feel].n}. ${fn[W.feel].t}`,3.5)):i.code==="KeyP"||i.code==="Escape"?us(!0):i.code==="KeyM"?(ye.mus=ye.sfx=ye.sfx?0:1,ye.sfx&&(ye.sfx=W.sfx||1,ye.mus=W.mus),ye.vol()):i.code==="KeyH"&&i.shiftKey&&Fs.classList.toggle("clean");return}if(Br.has(i.code)&&!i.repeat&&Br.delete(i.code),i.repeat&&(i.code==="Space"||i.code==="Enter")||Br.has(i.code)){i.preventDefault();return}if(zt==="open"){i.repeat||ip();return}if(zt==="how"&&(ii(".cap").forEach(e=>{e.dataset.c===i.code&&e.classList.add("hit")}),i.code==="Space")){i.preventDefault();return}if(i.code==="Escape"||i.code==="Backspace"){i.preventDefault(),np();return}if(zt==="ready"){if(t==="l"||t==="r"){i.preventDefault(),Yh(On+(t==="l"?-1:1));return}if(t==="u"||t==="d"){i.preventDefault(),Gd(t==="u"?1:-1);return}if(i.repeat)return;if(i.code==="Enter"||i.code==="Space"){i.preventDefault(),hs();return}}if(zt==="sea"){if(t==="l"||t==="r"){i.preventDefault(),Xd(de+(t==="l"?-1:1));return}if(t==="u"||t==="d"){i.preventDefault(),Yd(t==="u"?1:-1);return}if(i.repeat)return;if(i.code==="Enter"||i.code==="Space"){i.preventDefault(),hs();return}}if(zt==="shop"){if(t==="l"||t==="r"){i.preventDefault(),Zd($e+(t==="l"?-1:1));return}if(t==="u"||t==="d"){i.preventDefault(),$e||Kd(t==="u"?1:-1);return}if(i.repeat)return;if(i.code==="Enter"||i.code==="Space"){i.preventDefault(),Jd();return}}if(zt==="menu"||zt==="pause"){if(t==="u"||t==="d"){i.preventDefault(),ry(t==="d"?1:-1);return}if((i.code==="Enter"||i.code==="Space")&&!i.repeat){i.preventDefault();let e=dt(`#${zt} .sel`);e&&Vh(e.dataset.a);return}i.code==="KeyP"&&zt==="pause"&&us(!1)}zt==="end"&&i.code==="Enter"&&!i.repeat&&document.activeElement?.tagName!=="BUTTON"&&Vh(dt("#end .btn").dataset.a)});addEventListener("keyup",i=>{Br.delete(i.code)&&i.preventDefault(),Hh[i.code]&&(ni[Hh[i.code]]=0),ii(".cap.hit").forEach(t=>{t.dataset.c===i.code&&t.classList.remove("hit")})});addEventListener("blur",()=>{ni={},Br.clear(),zt===""&&!Bn&&!Vi&&yt?.phase==="race"&&us(!0)});var Vr={steer:0},ba=new Map;{let i=dt("#ts"),t=dt("#nub"),e=()=>{let n=0;for(let s of ba.values()){let r=J((s.x-s.x0)/58,-1,1);n=Math.sign(r)*Math.pow(Math.abs(r),1.25)}Vr.steer=n};i.addEventListener("pointerdown",n=>{n.preventDefault();try{i.setPointerCapture(n.pointerId)}catch{}ba.clear(),ba.set(n.pointerId,{x:n.clientX,x0:n.clientX}),t.hidden=!1,t.style.left=n.clientX+"px",t.style.top=n.clientY+"px",e()}),i.addEventListener("pointermove",n=>{let s=ba.get(n.pointerId);s&&(s.x=n.clientX,e(),dt("#nub i").style.transform=`translateX(${J((s.x-s.x0)/58,-1,1)*34}px)`)});for(let n of["pointerup","pointercancel"])i.addEventListener(n,s=>{ba.delete(s.pointerId),t.hidden=!0,dt("#nub i").style.transform="",e()});for(let n of ii(".tb")){let s=n.dataset.t;n.addEventListener("pointerdown",r=>{r.preventDefault();try{n.setPointerCapture(r.pointerId)}catch{}n.classList.add("d"),s==="hit"||s==="kick"?Ns.atk=s:Vr[s]=1});for(let r of["pointerup","pointercancel"])n.addEventListener(r,()=>{n.classList.remove("d"),s!=="hit"&&s!=="kick"&&(Vr[s]=0)})}}dt("#pz").onclick=()=>us(!0);document.addEventListener("visibilitychange",()=>{document.hidden?(zt===""&&us(!0),ye.hush(!0)):(ye.hush(!1),Ds=0,tn?.hold(1200))});Xn&&Fs.classList.add("touch");var Fr={},ay=()=>{let i={steer:J(Math.sign((ni.r||0)-(ni.l||0))+Vr.steer,-1,1),brk:ni.d||Vr.brk?1:0,thr:ni.u||Xn?1:0,boost:!!(ni.b||Vr.boost),atk:Ns.atk||null},t=navigator.getGamepads?.()?.[0];if(t?.connected){let e=t.axes[0],n=t.buttons,s=r=>n[r]?.pressed;Math.abs(e)>.12&&(i.steer=J(e,-1,1)),i.thr=Math.max(i.thr,n[7]?.value||0),i.brk=Math.max(i.brk,n[6]?.value||0),s(0)&&(i.boost=!0),s(2)&&!Fr[2]&&(Ns.atk=i.atk="hit"),s(1)&&!Fr[1]&&(Ns.atk=i.atk="kick"),s(3)&&!Fr[3]&&Zh(W.view+1),s(9)&&!Fr[9]&&us(!0),Fr={1:s(1),2:s(2),3:s(3),9:s(9)}}return i.brk>.1?i.thr=0:i.boost&&(i.thr=1),i},Dh={12:"ArrowUp",13:"ArrowDown",14:"ArrowLeft",15:"ArrowRight",0:"Enter",1:"Escape",9:"KeyP"},Jo={},Dd=0,oy=()=>{let i=navigator.getGamepads?.()?.[0],t=zt;if(!i?.connected)return;let e=i.axes[0]||0,n=i.axes[1]||0,s={};for(let a in Dh)s[a]=!!i.buttons[a]?.pressed;n<-.6&&(s[12]=!0),n>.6&&(s[13]=!0),e<-.6&&(s[14]=!0),e>.6&&(s[15]=!0);let r=Cn();for(let a in Dh){let o=Jo[a]&&a>11&&r>Dd;if(s[a]&&(!Jo[a]||o)&&zt!==""){Dd=r+(Jo[a]?.16:.42);let c=Dh[a],l=document.activeElement;if(a==="0"&&l?.tagName==="BUTTON"&&l.closest(".scr.on")&&["end","how","set"].includes(zt))l.click();else if(a>11&&["end","how","set"].includes(zt)){let h=[...dt("#"+zt).querySelectorAll("button, input")].filter(p=>p.offsetParent&&!p.disabled),d=h.indexOf(l),u=a==="12"||a==="14"?-1:1;l?.type==="range"&&a>13?(l.value=+l.value+u*.1,l.oninput({target:l})):h[(d+u+h.length)%h.length]?.focus()}else window.dispatchEvent(new window.KeyboardEvent("keydown",{code:c,cancelable:!0}))}}Jo=s,t!==""&&(Fr={1:s[1],2:!!i.buttons[2]?.pressed,3:!!i.buttons[3]?.pressed,9:s[9]})},Nh=0,Nd=0,sp={steer:0,thr:0,brk:1};function rp(i){if(ap||(requestAnimationFrame(rp),document.hidden)||!tn.tick(i))return;let t=Ds?i-Ds:16;Ds=i,tn.begin();let e=Math.min(t/1e3,.05),n=1,s=!Bn&&yt&&!ks&&!(Vi===2&&!1);oy();let r=()=>performance.now(),a=r();if(yt&&!ks){let h=Bn?sp:ay();n=yt.update(h,e),(yt.P.atk||h.atk&&yt.P.cd>.25)&&(Ns.atk=null),sy(!Bn&&zt===""),Bn&&Cn()-Gr>5.5&&(tc=(tc+1)%Fh.length,Bd(Fh[tc])),Bn&&(yt.P.fin||ot.sim.s>Xt.r.end-200)&&Ta(),Vi===1&&(Oh-=e)<=0&&jd()}else!yt&&(zt==="sea"||zt==="ready"&&wi[On].k!=="bike"&&wi[On].k!=="rider")&&(ot.sim.save(),zr+=e*46,zr>Xt.r.end&&(zr=Xt.r.start+100),ot.sim.s=zr,ot.sim.y=ot.sim.d=0,ot.sim.save());let o=r();ot.draw(ks?1e-4:Math.max(e,.001),n);let c=r();s&&zt===""&&tp(e),ot.fade!==Nh&&!Bn&&(Nh=ot.fade,dt("#fade").style.transition="none",dt("#fade").style.opacity=Nh),ye.x&&ye.ride(ot.sim,e,s&&(zt===""||zt==="end"),{eng:Qe[W.bike].eng,others:s?yt.all.filter(h=>!h.isP&&h.riding):[],cop:s&&yt.cop&&!yt.cop.off&&(yt.cop.st==="go"||yt.cop.st==="has")?{s:yt.cop.s,y:yt.cop.y,v:yt.cop.v}:null,town:[0,4].includes(Xt.r.zone(ot.sim.s)),sea:.3*(1-J(ot.sim.v/45,0,.85))});let l=r();tn.end(),(ot.busy||zt==="open")&&tn.hold(1500),tn.step(t,s&&zt===""&&yt.phase==="race"&&yt.clock>2),i-Nd>8e3&&tn.proven&&(Nd=i,W.gfx=[Jh,ot.q,+(ot.sc_||1).toFixed(2),Date.now()],Yn()),hy(t,i,[o-a,c-o,l-c]),sc&&uy(t)}var cy=i=>{let t=new ns;ot={sim:t,mode:"x",me:{},cs:{},post:{},fade:0,wear(){},show(){},setRoute(){},setQ(){},draw(){},async light(e){ot.tod=e}},Fs.classList.add("ready"),Bn=!1,yt=new Ur({ride:t,level:W.level,seed:4,rider:sn[W.rider],bike:Qe[W.bike]}),yt.auto={};for(let e=0;e<(i==="end"?60*400:2400)&&yt.phase!=="done";e++)yt.update(sp,1/60);yt.ev.length=0,Hr=yt.all.map((e,n)=>Wt("em",n?"":"me")),rn.way.append(...Hr),i==="end"?jd():i==="race"?(en("",!0),tp(1),ic("Close",25),ic("Goli Soda down",250),Hs("Arrow keys to ride, X to punch, C to kick, Space to boost",99),rn.big.style.animationDuration="99s",Ls("Palm Mile",!0)):((i==="how"||i==="hand")&&Kh(i==="how"?"keys":"hand"),i==="set"&&rc(),i==="shop"&&Ia(),i==="sea"&&(ot.tod=vn[W.hour],de=W.sea.at,Pa()),["map","hour","level","bike","rider"].includes(i)?(ot.tod=vn[W.hour],en("ready",!0),On=wi.findIndex(e=>e.k===i),Os()):en(i==="hand"?"how":i,!0),i==="menu"&&Bs(dt("#menu [data-a=race]")))},Jh="my6wyueo",sc=mn.has("stats")?Wt("pre","stats"):null,Qh=i=>{let t="";try{let e=i.getExtension("WEBGL_debug_renderer_info");t=String(i.getParameter(e?e.UNMASKED_RENDERER_WEBGL:i.RENDERER))}catch{}return t},ap=!1,tn=null,ly=i=>{let t=W.gfx;return t&&t[0]===Jh&&Date.now()-t[3]<864e5?J(t[1]|0,0,3):ka(Qh(i),Xn)},Us=[],kd={};try{new PerformanceObserver(i=>{for(let t of i.getEntries())Us.push({block:Math.round(t.duration),at:Math.round(t.startTime),scripts:(t.scripts||[]).map(e=>`${e.invoker||e.name} ${Math.round(e.duration)} layout ${Math.round(e.forcedStyleAndLayoutDuration||0)} char ${e.sourceCharPosition}`).slice(0,4),draw:t.renderStart?Math.round(t.startTime+t.duration-t.renderStart):0}),Us.length>80&&Us.shift()}).observe({type:"long-animation-frame"})}catch{}var hy=(i,t,e)=>{let n=ot.r.info,s={js:+(tn.js||0).toFixed(1),race:+e[0].toFixed(1),draw:+e[1].toFixed(1),page:+e[2].toFixed(1),busy:ot.busy||0,prog:n.programs.length,tex:n.memory.textures,geo:n.memory.geometries,heap:Math.round((performance.memory?.usedJSHeapSize||0)/1e6),tri:n.render.triangles,calls:n.render.calls,lv:tn.key,scr:zt};i>40&&(Us.push({ms:+i.toFixed(1),at:Math.round(t),s:Math.round(ot.sim.s),map:W.map,before:{...kd},now:s,down:!!ot.sim.down}),Us.length>80&&Us.shift()),Object.assign(kd,s)},Ud=0,Qo=[],uy=i=>{if(Qo.push(i),Qo.length>240&&Qo.shift(),Ds-Ud<500)return;Ud=Ds;let t=[...Qo].sort((r,a)=>r-a),e=ot.r.info.render,n=ot.post,s=r=>t[Math.min(t.length-1,t.length*r|0)].toFixed(1);sc.textContent=`frame ${s(.5)} ms, 95% ${s(.95)}, worst ${s(1)}
${tn.gpu?"graphics "+tn.gpu.toFixed(1)+" ms, ":""}script ${tn.cpu.toFixed(1)} ms
level ${ot.q} of 3, scale ${(ot.sc_||1).toFixed(2)}, screen beat ${tn.per.toFixed(1)}${tn.k>1?", drawn every "+tn.k:""}
drawn ${n.vw} x ${n.vh}, canvas ${n.W} x ${n.H}
${(e.triangles/1e6).toFixed(2)} M triangles, ${e.calls} calls`},fy=()=>{ap=!0,Fs.classList.remove("ready"),en("open",!0),ec("The graphics stopped. Reload the page to carry on, your picks are saved."),dt("#msg").hidden=!1},dy=async()=>{let i=[...new Set(Object.values(os))],t=[],e=0;for(let n of i)try{let s=(await globalThis.__imp(n)).default;for(let r in s)e+=s[r].length*.75,os[r]!==n&&t.push(r);for(let r in os)os[r]===n&&!s[r]&&t.push(r)}catch{t.push(n)}dt("#msg").textContent=`${Object.keys(os).length} files in ${i.length} parts, ${(e/1e6).toFixed(1)} MB, missing: ${t.join(", ")||"none"}, build ${Jh}`},ec=i=>{if(mn.get("screen")==="files")return dy();if(mn.has("screen"))return cy(mn.get("screen"));dt("#tap").hidden=!0,dt("#bar").hidden=!0,dt("#msg").textContent=i};(async()=>{try{let i=Ma.getContext("webgl2",{antialias:!1,powerPreference:"high-performance",alpha:!1});if(!i)return ec("This browser has 3D graphics turned off, so the game cannot run.");if(!i.getExtension("EXT_color_buffer_float")&&!i.getExtension("EXT_color_buffer_half_float"))return ec("This device cannot draw this game yet.");i.getExtension("OES_texture_float_linear"),ot=new Zo(Ma,i),ot.q=mn.has("q")?J(+mn.get("q"),0,3):W.q>=0?W.q:ly(i),mn.has("sc")&&(ot.sc_=J(+mn.get("sc")||1,.3,1)),tn=new Na(ot,{gl:i,time:mn.get("stats")==="gpu",lock:mn.has("q")||mn.has("sc")||W.q>=0,top:Xn?2:3,min:ka(Qh(i),Xn)>2?1:0}),Ma.addEventListener("webglcontextlost",e=>{e.preventDefault(),fy()}),ot.half=Xn&&ot.q<1,Gh=W1(W.hour).size;let t=ye.genSoon();await ot.build(e=>jo(.8+e*.1),vn[W.hour]),Cd(),addEventListener("resize",Cd),Ta(),await ot.warm(e=>jo(.9+e*.1)),await t,jo(1),ot.draw(.016,1),sc&&Fs.append(sc),dt("#bar").hidden=!0,dt("#msg").hidden=!0,dt("#tap").textContent=Xn?"Tap to start":"Press any key",dt("#tap").hidden=!1,Fs.classList.add("ready"),globalThis.__w=ot,globalThis.__g={S:W,get R(){return yt},get scr(){return zt},long:Us,get pace(){return tn}},rc(),mn.has("ride")&&(W.map=J(+mn.get("ride")||0,0,cs.length-1),setTimeout(()=>{hs(),setTimeout(()=>{yt.auto={fight:1}},900)},1500)),requestAnimationFrame(rp)}catch(i){console.error(i),ec("The game could not be loaded. Reload the page to try again.")}})();
