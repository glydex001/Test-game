(()=>{var Du="170";var X0=0,bd=1,q0=2;var $o=1,Rc=2,zi=3,yi=0,an=1,Lt=2,vi=0,Cr=1,Mn=2,wd=3,Sd=4,Y0=5,Hs=100,K0=101,Z0=102,$0=103,J0=104,j0=200,Q0=201,eg=202,tg=203,uh=204,fh=205,ng=206,ig=207,sg=208,rg=209,og=210,ag=211,cg=212,lg=213,hg=214,dh=0,ph=1,mh=2,Dr=3,gh=4,xh=5,vh=6,yh=7,qp=0,ug=1,fg=2,as=0,Nu=1,Uu=2,zu=3,Jo=4,dg=5,Fu=6,Ou=7,Ed="attached",pg="detached",Yp=300,Nr=301,Ur=302,_h=303,Mh=304,Cc=306,Hi=1e3,Oi=1001,Ws=1002,pn=1003,ku=1004;var Tr=1005;var Cn=1006,Do=1007;var xi=1008;var Zn=1009,Kp=1010,Zp=1011,ko=1012,Bu=1013,Xs=1014,hi=1015,Hn=1016,Hu=1017,Gu=1018,zr=1020,$p=35902,Jp=1021,jp=1022,Yn=1023,Qp=1024,em=1025,Ir=1026,Fr=1027,Vu=1028,Wu=1029,tm=1030,Xu=1031;var qu=1033,Ya=33776,Ka=33777,Za=33778,$a=33779,bh=35840,wh=35841,Sh=35842,Eh=35843,Th=36196,Ah=37492,Rh=37496,Ch=37808,Ih=37809,Ph=37810,Lh=37811,Dh=37812,Nh=37813,Uh=37814,zh=37815,Fh=37816,Oh=37817,kh=37818,Bh=37819,Hh=37820,Gh=37821,Ja=36492,Vh=36494,Wh=36495,nm=36283,Xh=36284,qh=36285,Yh=36286;var Or=2300,kr=2301,Il=2302,Td=2400,Ad=2401,Rd=2402,mg=2500;var im=0,Ic=1,jo=2,gg=3200,xg=3201;var sm=0,vg=1,rs="",_t="srgb",gn="srgb-linear",Pc="linear",Et="srgb";var ur=7680;var Cd=519,yg=512,_g=513,Mg=514,rm=515,bg=516,wg=517,Sg=518,Eg=519,Kh=35044;var Id="300 es",ki=2e3,ja=2001,ls=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pd=1234567,No=Math.PI/180,Br=180/Math.PI;function Kn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function dn(i,e,t){return Math.max(e,Math.min(t,i))}function Yu(i,e){return(i%e+e)%e}function Tg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ag(i,e,t){return i!==e?(t-i)/(e-i):0}function Uo(i,e,t){return(1-t)*i+t*e}function Rg(i,e,t,n){return Uo(i,e,1-Math.exp(-t*n))}function Cg(i,e=1){return e-Math.abs(Yu(i,e*2)-e)}function Ig(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Pg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Lg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Dg(i,e){return i+Math.random()*(e-i)}function Ng(i){return i*(.5-Math.random())}function Ug(i){i!==void 0&&(Pd=i);let e=Pd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zg(i){return i*No}function Fg(i){return i*Br}function Og(i){return(i&i-1)===0&&i!==0}function kg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Bg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Hg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function li(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ct(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Qo={DEG2RAD:No,RAD2DEG:Br,generateUUID:Kn,clamp:dn,euclideanModulo:Yu,mapLinear:Tg,inverseLerp:Ag,lerp:Uo,damp:Rg,pingpong:Cg,smoothstep:Ig,smootherstep:Pg,randInt:Lg,randFloat:Dg,randFloatSpread:Ng,seededRandom:Ug,degToRad:zg,radToDeg:Fg,isPowerOfTwo:Og,ceilPowerOfTwo:kg,floorPowerOfTwo:Bg,setQuaternionFromProperEuler:Hg,normalize:Ct,denormalize:li},ae=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},it=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],v=s[0],g=s[3],p=s[6],S=s[1],M=s[4],y=s[7],T=s[2],x=s[5],w=s[8];return r[0]=o*v+a*S+c*T,r[3]=o*g+a*M+c*x,r[6]=o*p+a*y+c*w,r[1]=l*v+h*S+u*T,r[4]=l*g+h*M+u*x,r[7]=l*p+h*y+u*w,r[2]=f*v+d*S+m*T,r[5]=f*g+d*M+m*x,r[8]=f*p+d*y+m*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=t*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(s*l-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Pl.makeScale(e,t)),this}rotate(e){return this.premultiply(Pl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pl=new it;function om(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Bo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gg(){let i=Bo("canvas");return i.style.display="block",i}var Ld={};function Po(i){i in Ld||(Ld[i]=!0,console.warn(i))}function Vg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Wg(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Xg(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ot={enabled:!0,workingColorSpace:gn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Et&&(i.r=Bi(i.r),i.g=Bi(i.g),i.b=Bi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Et&&(i.r=Pr(i.r),i.g=Pr(i.g),i.b=Pr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===rs?Pc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Dd=[.64,.33,.3,.6,.15,.06],Nd=[.2126,.7152,.0722],Ud=[.3127,.329],zd=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fd=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ot.define({[gn]:{primaries:Dd,whitePoint:Ud,transfer:Pc,toXYZ:zd,fromXYZ:Fd,luminanceCoefficients:Nd,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:Dd,whitePoint:Ud,transfer:Et,toXYZ:zd,fromXYZ:Fd,luminanceCoefficients:Nd,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}});var fr,Zh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{fr===void 0&&(fr=Bo("canvas")),fr.width=e.width,fr.height=e.height;let n=fr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=fr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Bo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qg=0,Qa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Kn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ll(s[o].image)):r.push(Ll(s[o]))}else r=Ll(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ll(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Zh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Yg=0,cn=class i extends ls{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Oi,s=Oi,r=Cn,o=xi,a=Yn,c=Zn,l=i.DEFAULT_ANISOTROPY,h=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=Kn(),this.name="",this.source=new Qa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hi:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case Ws:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hi:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case Ws:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Yp;cn.DEFAULT_ANISOTROPY=1;var gt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,y=(d+1)/2,T=(p+1)/2,x=(h+f)/4,w=(u+v)/4,E=(m+g)/4;return M>y&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=x/n,r=w/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=x/s,r=E/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=w/r,s=E/r),this.set(n,s,r,t),this}let S=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(u-v)/S,this.z=(f-h)/S,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$h=class extends ls{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new cn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Qa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends $h{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ec=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jh=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var en=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(u!==v||c!==f||l!==d||h!==m){let g=1-a,p=c*f+l*d+h*m+u*v,S=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let T=Math.sqrt(M),x=Math.atan2(T,p*S);g=Math.sin(g*x)/T,a=Math.sin(a*x)/T}let y=a*S;if(c=c*g+f*y,l=l*g+d*y,h=h*g+m*y,u=u*g+v*y,g===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-a*d,e[t+2]=l*m+h*d+a*f-c*u,e[t+3]=h*m-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Od.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Od.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dl.copy(this).projectOnVector(e),this.sub(Dl)}reflect(e){return this.sub(Dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dl=new N,Od=new en,mn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,oi):oi.fromBufferAttribute(r,o),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)),xa.applyMatrix4(e.matrixWorld),this.union(xa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wo),va.subVectors(this.max,wo),dr.subVectors(e.a,wo),pr.subVectors(e.b,wo),mr.subVectors(e.c,wo),Qi.subVectors(pr,dr),es.subVectors(mr,pr),Ns.subVectors(dr,mr);let t=[0,-Qi.z,Qi.y,0,-es.z,es.y,0,-Ns.z,Ns.y,Qi.z,0,-Qi.x,es.z,0,-es.x,Ns.z,0,-Ns.x,-Qi.y,Qi.x,0,-es.y,es.x,0,-Ns.y,Ns.x,0];return!Nl(t,dr,pr,mr,va)||(t=[1,0,0,0,1,0,0,0,1],!Nl(t,dr,pr,mr,va))?!1:(ya.crossVectors(Qi,es),t=[ya.x,ya.y,ya.z],Nl(t,dr,pr,mr,va))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ii=[new N,new N,new N,new N,new N,new N,new N,new N],oi=new N,xa=new mn,dr=new N,pr=new N,mr=new N,Qi=new N,es=new N,Ns=new N,wo=new N,va=new N,ya=new N,Us=new N;function Nl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Us.fromArray(i,r);let a=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),c=e.dot(Us),l=t.dot(Us),h=n.dot(Us);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Kg=new mn,So=new N,Ul=new N,On=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Kg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;So.subVectors(e,this.center);let t=So.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(So,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ul.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(So.copy(e.center).add(Ul)),this.expandByPoint(So.copy(e.center).sub(Ul))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pi=new N,zl=new N,_a=new N,ts=new N,Fl=new N,Ma=new N,Ol=new N,Hr=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){zl.copy(e).add(t).multiplyScalar(.5),_a.copy(t).sub(e).normalize(),ts.copy(this.origin).sub(zl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(_a),a=ts.dot(this.direction),c=-ts.dot(_a),l=ts.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zl).addScaledVector(_a,f),d}intersectSphere(e,t){Pi.subVectors(e.center,this.origin);let n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,n,s,r){Fl.subVectors(t,e),Ma.subVectors(n,e),Ol.crossVectors(Fl,Ma);let o=this.direction.dot(Ol),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ts.subVectors(this.origin,e);let c=a*this.direction.dot(Ma.crossVectors(ts,Ma));if(c<0)return null;let l=a*this.direction.dot(Fl.cross(ts));if(l<0||c+l>o)return null;let h=-a*ts.dot(Ol);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,m,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,m,v,g)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/gr.setFromMatrixColumn(e,0).length(),r=1/gr.setFromMatrixColumn(e,1).length(),o=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,m=l*h,v=l*u;t[0]=f+v*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,m=l*h,v=l*u;t[0]=f-v*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,v=a*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*h,t[4]=v-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zg,e,$g)}lookAt(e,t,n){let s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),ns.crossVectors(n,zn),ns.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),ns.crossVectors(n,zn)),ns.normalize(),ba.crossVectors(zn,ns),s[0]=ns.x,s[4]=ba.x,s[8]=zn.x,s[1]=ns.y,s[5]=ba.y,s[9]=zn.y,s[2]=ns.z,s[6]=ba.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],S=n[3],M=n[7],y=n[11],T=n[15],x=s[0],w=s[4],E=s[8],b=s[12],_=s[1],R=s[5],P=s[9],L=s[13],F=s[2],V=s[6],B=s[10],H=s[14],O=s[3],Q=s[7],ee=s[11],ne=s[15];return r[0]=o*x+a*_+c*F+l*O,r[4]=o*w+a*R+c*V+l*Q,r[8]=o*E+a*P+c*B+l*ee,r[12]=o*b+a*L+c*H+l*ne,r[1]=h*x+u*_+f*F+d*O,r[5]=h*w+u*R+f*V+d*Q,r[9]=h*E+u*P+f*B+d*ee,r[13]=h*b+u*L+f*H+d*ne,r[2]=m*x+v*_+g*F+p*O,r[6]=m*w+v*R+g*V+p*Q,r[10]=m*E+v*P+g*B+p*ee,r[14]=m*b+v*L+g*H+p*ne,r[3]=S*x+M*_+y*F+T*O,r[7]=S*w+M*R+y*V+T*Q,r[11]=S*E+M*P+y*B+T*ee,r[15]=S*b+M*L+y*H+T*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+v*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+g*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],v=e[13],g=e[14],p=e[15],S=u*g*l-v*f*l+v*c*d-a*g*d-u*c*p+a*f*p,M=m*f*l-h*g*l-m*c*d+o*g*d+h*c*p-o*f*p,y=h*v*l-m*u*l+m*a*d-o*v*d-h*a*p+o*u*p,T=m*u*c-h*v*c-m*a*f+o*v*f+h*a*g-o*u*g,x=t*S+n*M+s*y+r*T;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/x;return e[0]=S*w,e[1]=(v*f*r-u*g*r-v*s*d+n*g*d+u*s*p-n*f*p)*w,e[2]=(a*g*r-v*c*r+v*s*l-n*g*l-a*s*p+n*c*p)*w,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*w,e[4]=M*w,e[5]=(h*g*r-m*f*r+m*s*d-t*g*d-h*s*p+t*f*p)*w,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*p-t*c*p)*w,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*w,e[8]=y*w,e[9]=(m*u*r-h*v*r-m*n*d+t*v*d+h*n*p-t*u*p)*w,e[10]=(o*v*r-m*a*r+m*n*l-t*v*l-o*n*p+t*a*p)*w,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*w,e[12]=T*w,e[13]=(h*v*s-m*u*s+m*n*f-t*v*f-h*n*g+t*u*g)*w,e[14]=(m*a*s-o*v*s-m*n*c+t*v*c+o*n*g-t*a*g)*w,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*w,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,v=o*h,g=o*u,p=a*u,S=c*l,M=c*h,y=c*u,T=n.x,x=n.y,w=n.z;return s[0]=(1-(v+p))*T,s[1]=(d+y)*T,s[2]=(m-M)*T,s[3]=0,s[4]=(d-y)*x,s[5]=(1-(f+p))*x,s[6]=(g+S)*x,s[7]=0,s[8]=(m+M)*w,s[9]=(g-S)*w,s[10]=(1-(f+v))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=gr.set(s[0],s[1],s[2]).length(),o=gr.set(s[4],s[5],s[6]).length(),a=gr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ai.copy(this);let l=1/r,h=1/o,u=1/a;return ai.elements[0]*=l,ai.elements[1]*=l,ai.elements[2]*=l,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,t.setFromRotationMatrix(ai),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ki){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,m;if(a===ki)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===ja)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ki){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*l,d=(n+s)*h,m,v;if(a===ki)m=(o+r)*u,v=-2*u;else if(a===ja)m=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gr=new N,ai=new Xe,Zg=new N(0,0,0),$g=new N(1,1,1),ns=new N,ba=new N,zn=new N,kd=new Xe,Bd=new en,ln=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-dn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(dn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bd.setFromEuler(this),this.setFromQuaternion(Bd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var tc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jg=0,Hd=new N,xr=new en,Li=new Xe,wa=new N,Eo=new N,jg=new N,Qg=new en,Gd=new N(1,0,0),Vd=new N(0,1,0),Wd=new N(0,0,1),Xd={type:"added"},ex={type:"removed"},vr={type:"childadded",child:null},kl={type:"childremoved",child:null},Ht=class i extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new ln,n=new en,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new it}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(Gd,e)}rotateY(e){return this.rotateOnAxis(Vd,e)}rotateZ(e){return this.rotateOnAxis(Wd,e)}translateOnAxis(e,t){return Hd.copy(e).applyQuaternion(this.quaternion),this.position.add(Hd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gd,e)}translateY(e){return this.translateOnAxis(Vd,e)}translateZ(e){return this.translateOnAxis(Wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wa.copy(e):wa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Eo,wa,this.up):Li.lookAt(wa,Eo,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(Li),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xd),vr.child=e,this.dispatchEvent(vr),vr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ex),kl.child=e,this.dispatchEvent(kl),kl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xd),vr.child=e,this.dispatchEvent(vr),vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,e,jg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,Qg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ht.DEFAULT_UP=new N(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=new N,Di=new N,Bl=new N,Ni=new N,yr=new N,_r=new N,qd=new N,Hl=new N,Gl=new N,Vl=new N,Wl=new gt,Xl=new gt,ql=new gt,Gs=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ci.subVectors(e,t),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ci.subVectors(s,t),Di.subVectors(n,t),Bl.subVectors(e,t);let o=ci.dot(ci),a=ci.dot(Di),c=ci.dot(Bl),l=Di.dot(Di),h=Di.dot(Bl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ni.x),c.addScaledVector(o,Ni.y),c.addScaledVector(a,Ni.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Wl.setScalar(0),Xl.setScalar(0),ql.setScalar(0),Wl.fromBufferAttribute(e,t),Xl.fromBufferAttribute(e,n),ql.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Wl,r.x),o.addScaledVector(Xl,r.y),o.addScaledVector(ql,r.z),o}static isFrontFacing(e,t,n,s){return ci.subVectors(n,t),Di.subVectors(e,t),ci.cross(Di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ci.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;yr.subVectors(s,n),_r.subVectors(r,n),Hl.subVectors(e,n);let c=yr.dot(Hl),l=_r.dot(Hl);if(c<=0&&l<=0)return t.copy(n);Gl.subVectors(e,s);let h=yr.dot(Gl),u=_r.dot(Gl);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(yr,o);Vl.subVectors(e,r);let d=yr.dot(Vl),m=_r.dot(Vl);if(m>=0&&d<=m)return t.copy(r);let v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(_r,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return qd.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(qd,a);let p=1/(g+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(yr,o).addScaledVector(_r,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},am={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function Yl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=Yu(e,1),t=dn(t,0,1),n=dn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Yl(o,r,e+1/3),this.g=Yl(o,r,e),this.b=Yl(o,r,e-1/3)}return ot.toWorkingColorSpace(this,s),this}setStyle(e,t=_t){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=am[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return ot.fromWorkingColorSpace(_n.copy(this),e),Math.round(dn(_n.r*255,0,255))*65536+Math.round(dn(_n.g*255,0,255))*256+Math.round(dn(_n.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.fromWorkingColorSpace(_n.copy(this),t);let n=_n.r,s=_n.g,r=_n.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.fromWorkingColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=_t){ot.fromWorkingColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,s=_n.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(is),this.setHSL(is.h+e,is.s+t,is.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(is),e.getHSL(Sa);let n=Uo(is.h,Sa.h,t),s=Uo(is.s,Sa.s,t),r=Uo(is.l,Sa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Ae;Ae.NAMES=am;var tx=0,kn=class extends ls{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=Kn(),this.name="",this.blending=Cr,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uh,this.blendDst=fh,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Cr&&(n.blending=this.blending),this.side!==yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==uh&&(n.blendSrc=this.blendSrc),this.blendDst!==fh&&(n.blendDst=this.blendDst),this.blendEquation!==Hs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Dr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ur&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ur&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ur&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Tt=class extends kn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=qp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Qt=new N,Ea=new ae,Ve=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Kh,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=li(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=li(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=li(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=li(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=li(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),s=Ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),s=Ct(s,this.array),r=Ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Kh&&(e.usage=this.usage),e}};var nc=class extends Ve{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ic=class extends Ve{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ft=class extends Ve{constructor(e,t,n){super(new Float32Array(e),t,n)}},nx=0,qn=new Xe,Kl=new Ht,Mr=new N,Fn=new mn,To=new mn,fn=new N,at=class i extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(om(e)?ic:nc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return Kl.lookAt(e),Kl.updateMatrix(),this.applyMatrix4(Kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];To.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(Fn.min,To.min),Fn.expandByPoint(fn),fn.addVectors(Fn.max,To.max),Fn.expandByPoint(fn)):(Fn.expandByPoint(To.min),Fn.expandByPoint(To.max))}Fn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)fn.fromBufferAttribute(a,l),c&&(Mr.fromBufferAttribute(e,l),fn.add(Mr)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new N,c[E]=new N;let l=new N,h=new N,u=new N,f=new ae,d=new ae,m=new ae,v=new N,g=new N;function p(E,b,_){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,_),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,_),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let R=1/(d.x*m.y-m.x*d.y);isFinite(R)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(R),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(R),a[E].add(v),a[b].add(v),a[_].add(v),c[E].add(g),c[b].add(g),c[_].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let E=0,b=S.length;E<b;++E){let _=S[E],R=_.start,P=_.count;for(let L=R,F=R+P;L<F;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let M=new N,y=new N,T=new N,x=new N;function w(E){T.fromBufferAttribute(s,E),x.copy(T);let b=a[E];M.copy(b),M.sub(T.multiplyScalar(T.dot(b))).normalize(),y.crossVectors(x,b);let R=y.dot(c[E])<0?-1:1;o.setXYZW(E,M.x,M.y,M.z,R)}for(let E=0,b=S.length;E<b;++E){let _=S[E],R=_.start,P=_.count;for(let L=R,F=R+P;L<F;L+=3)w(e.getX(L+0)),w(e.getX(L+1)),w(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ve(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,h=new N,u=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new Ve(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yd=new Xe,zs=new Hr,Ta=new On,Kd=new N,Aa=new N,Ra=new N,Ca=new N,Zl=new N,Ia=new N,Zd=new N,Pa=new N,re=class extends Ht{constructor(e=new at,t=new Tt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ia.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Zl.fromBufferAttribute(u,e),o?Ia.addScaledVector(Zl,h):Ia.addScaledVector(Zl.sub(t),h))}t.add(Ia)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(r),zs.copy(e.ray).recast(e.near),!(Ta.containsPoint(zs.origin)===!1&&(zs.intersectSphere(Ta,Kd)===null||zs.origin.distanceToSquared(Kd)>(e.far-e.near)**2))&&(Yd.copy(r).invert(),zs.copy(e.ray).applyMatrix4(Yd),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],S=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=S,T=M;y<T;y+=3){let x=a.getX(y),w=a.getX(y+1),E=a.getX(y+2);s=La(this,p,e,n,l,h,u,x,w,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let S=a.getX(g),M=a.getX(g+1),y=a.getX(g+2);s=La(this,o,e,n,l,h,u,S,M,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],S=Math.max(g.start,d.start),M=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=S,T=M;y<T;y+=3){let x=y,w=y+1,E=y+2;s=La(this,p,e,n,l,h,u,x,w,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let S=g,M=g+1,y=g+2;s=La(this,o,e,n,l,h,u,S,M,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function ix(i,e,t,n,s,r,o,a){let c;if(e.side===an?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===yi,a),c===null)return null;Pa.copy(a),Pa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Pa);return l<t.near||l>t.far?null:{distance:l,point:Pa.clone(),object:i}}function La(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Aa),i.getVertexPosition(c,Ra),i.getVertexPosition(l,Ca);let h=ix(i,e,t,n,Aa,Ra,Ca,Zd);if(h){let u=new N;Gs.getBarycoord(Zd,Aa,Ra,Ca,u),s&&(h.uv=Gs.getInterpolatedAttribute(s,a,c,l,u,new ae)),r&&(h.uv1=Gs.getInterpolatedAttribute(r,a,c,l,u,new ae)),o&&(h.normal=Gs.getInterpolatedAttribute(o,a,c,l,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new N,materialIndex:0};Gs.getNormal(Aa,Ra,Ca,f.normal),h.face=f,h.barycoord=u}return h}var $e=class i extends at{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(u,2));function m(v,g,p,S,M,y,T,x,w,E,b){let _=y/w,R=T/E,P=y/2,L=T/2,F=x/2,V=w+1,B=E+1,H=0,O=0,Q=new N;for(let ee=0;ee<B;ee++){let ne=ee*R-L;for(let ce=0;ce<V;ce++){let de=ce*_-P;Q[v]=de*S,Q[g]=ne*M,Q[p]=F,l.push(Q.x,Q.y,Q.z),Q[v]=0,Q[g]=0,Q[p]=x>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(ce/w),u.push(1-ee/E),H+=1}}for(let ee=0;ee<E;ee++)for(let ne=0;ne<w;ne++){let ce=f+ne+V*ee,de=f+ne+V*(ee+1),Y=f+(ne+1)+V*(ee+1),oe=f+(ne+1)+V*ee;c.push(ce,de,oe),c.push(de,Y,oe),O+=6}a.addGroup(d,O,b),d+=O,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Gr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function En(i){let e={};for(let t=0;t<i.length;t++){let n=Gr(i[t]);for(let s in n)e[s]=n[s]}return e}function sx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function cm(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var _i={clone:Gr,merge:En},rx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ox=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ut=class extends kn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rx,this.fragmentShader=ox,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gr(e.uniforms),this.uniformsGroups=sx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},sc=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=ki}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ss=new N,$d=new ae,Jd=new ae,on=class extends sc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(No*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Br*2*Math.atan(Math.tan(No*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,$d,Jd),t.subVectors(Jd,$d)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(No*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},br=-90,wr=1,jh=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(br,wr,e,t);s.layers=this.layers,this.add(s);let r=new on(br,wr,e,t);r.layers=this.layers,this.add(r);let o=new on(br,wr,e,t);o.layers=this.layers,this.add(o);let a=new on(br,wr,e,t);a.layers=this.layers,this.add(a);let c=new on(br,wr,e,t);c.layers=this.layers,this.add(c);let l=new on(br,wr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ki)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ja)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},rc=class extends cn{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Nr,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qh=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new rc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Cn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $e(5,5,5),r=new Ut({name:"CubemapFromEquirect",uniforms:Gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:vi});r.uniforms.tEquirect.value=t;let o=new re(s,r),a=t.minFilter;return t.minFilter===xi&&(t.minFilter=Cn),new jh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},$l=new N,ax=new N,cx=new it,Fi=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=$l.subVectors(n,t).cross(ax.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta($l),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cx.getNormalMatrix(e),s=this.coplanarPoint($l).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fs=new On,Da=new N,Ho=class{constructor(e=new Fi,t=new Fi,n=new Fi,s=new Fi,r=new Fi,o=new Fi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ki){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],v=s[10],g=s[11],p=s[12],S=s[13],M=s[14],y=s[15];if(n[0].setComponents(c-r,f-l,g-d,y-p).normalize(),n[1].setComponents(c+r,f+l,g+d,y+p).normalize(),n[2].setComponents(c+o,f+h,g+m,y+S).normalize(),n[3].setComponents(c-o,f-h,g-m,y-S).normalize(),n[4].setComponents(c-a,f-u,g-v,y-M).normalize(),t===ki)n[5].setComponents(c+a,f+u,g+v,y+M).normalize();else if(t===ja)n[5].setComponents(a,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){return Fs.center.set(0,0,0),Fs.radius=.7071067811865476,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Da.x=s.normal.x>0?e.max.x:e.min.x,Da.y=s.normal.y>0?e.max.y:e.min.y,Da.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function lm(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function lx(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],v=u[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let v=u[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Dt=class i extends at{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let S=p*f-o;for(let M=0;M<l;M++){let y=M*u-r;m.push(y,-S,0),v.push(0,0,1),g.push(M/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){let M=S+l*p,y=S+l*(p+1),T=S+1+l*(p+1),x=S+1+l*p;d.push(M,y,x),d.push(y,T,x)}this.setIndex(d),this.setAttribute("position",new ft(m,3)),this.setAttribute("normal",new ft(v,3)),this.setAttribute("uv",new ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},hx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ux=`#ifdef USE_ALPHAHASH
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
#endif`,fx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,px=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gx=`#ifdef USE_AOMAP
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
#endif`,xx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vx=`#ifdef USE_BATCHING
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
#endif`,yx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_x=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wx=`#ifdef USE_IRIDESCENCE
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
#endif`,Sx=`#ifdef USE_BUMPMAP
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
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ix=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Px=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Dx=`#define PI 3.141592653589793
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
} // validated`,Nx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ux=`vec3 transformedNormal = objectNormal;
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
#endif`,zx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ox=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gx=`#ifdef USE_ENVMAP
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
#endif`,Vx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wx=`#ifdef USE_ENVMAP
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
#endif`,Xx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$x=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jx=`#ifdef USE_GRADIENTMAP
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
}`,jx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tv=`uniform bool receiveShadow;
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
#endif`,nv=`#ifdef USE_ENVMAP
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
#endif`,iv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,av=`PhysicalMaterial material;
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
#endif`,cv=`struct PhysicalMaterial {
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
}`,lv=`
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
#endif`,hv=`#if defined( RE_IndirectDiffuse )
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
#endif`,uv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yv=`#if defined( USE_POINTS_UV )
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
#endif`,_v=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ev=`#ifdef USE_MORPHTARGETS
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
#endif`,Tv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Av=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lv=`#ifdef USE_NORMALMAP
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
#endif`,Dv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Uv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ov=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kv=`float getShadowMask() {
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
}`,Zv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$v=`#ifdef USE_SKINNING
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
#endif`,Jv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jv=`#ifdef USE_SKINNING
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
#endif`,Qv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ey=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ty=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ny=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,iy=`#ifdef USE_TRANSMISSION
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
#endif`,sy=`#ifdef USE_TRANSMISSION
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
#endif`,ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ly=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hy=`uniform sampler2D t2D;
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
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,py=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,my=`#include <common>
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
}`,gy=`#if DEPTH_PACKING == 3200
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
}`,xy=`#define DISTANCE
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
}`,vy=`#define DISTANCE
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
}`,yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_y=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,My=`uniform float scale;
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
}`,by=`uniform vec3 diffuse;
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
}`,wy=`#include <common>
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
}`,Sy=`uniform vec3 diffuse;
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
}`,Ey=`#define LAMBERT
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
}`,Ty=`#define LAMBERT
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
}`,Ay=`#define MATCAP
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
}`,Ry=`#define MATCAP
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
}`,Cy=`#define NORMAL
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
}`,Iy=`#define NORMAL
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
}`,Py=`#define PHONG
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
}`,Ly=`#define PHONG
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
}`,Dy=`#define STANDARD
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
}`,Ny=`#define STANDARD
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
}`,Uy=`#define TOON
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
}`,zy=`#define TOON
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
}`,Fy=`uniform float size;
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
}`,Oy=`uniform vec3 diffuse;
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
}`,ky=`#include <common>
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
}`,By=`uniform vec3 color;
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
}`,Hy=`uniform float rotation;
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
}`,Gy=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:hx,alphahash_pars_fragment:ux,alphamap_fragment:fx,alphamap_pars_fragment:dx,alphatest_fragment:px,alphatest_pars_fragment:mx,aomap_fragment:gx,aomap_pars_fragment:xx,batching_pars_vertex:vx,batching_vertex:yx,begin_vertex:_x,beginnormal_vertex:Mx,bsdfs:bx,iridescence_fragment:wx,bumpmap_pars_fragment:Sx,clipping_planes_fragment:Ex,clipping_planes_pars_fragment:Tx,clipping_planes_pars_vertex:Ax,clipping_planes_vertex:Rx,color_fragment:Cx,color_pars_fragment:Ix,color_pars_vertex:Px,color_vertex:Lx,common:Dx,cube_uv_reflection_fragment:Nx,defaultnormal_vertex:Ux,displacementmap_pars_vertex:zx,displacementmap_vertex:Fx,emissivemap_fragment:Ox,emissivemap_pars_fragment:kx,colorspace_fragment:Bx,colorspace_pars_fragment:Hx,envmap_fragment:Gx,envmap_common_pars_fragment:Vx,envmap_pars_fragment:Wx,envmap_pars_vertex:Xx,envmap_physical_pars_fragment:nv,envmap_vertex:qx,fog_vertex:Yx,fog_pars_vertex:Kx,fog_fragment:Zx,fog_pars_fragment:$x,gradientmap_pars_fragment:Jx,lightmap_pars_fragment:jx,lights_lambert_fragment:Qx,lights_lambert_pars_fragment:ev,lights_pars_begin:tv,lights_toon_fragment:iv,lights_toon_pars_fragment:sv,lights_phong_fragment:rv,lights_phong_pars_fragment:ov,lights_physical_fragment:av,lights_physical_pars_fragment:cv,lights_fragment_begin:lv,lights_fragment_maps:hv,lights_fragment_end:uv,logdepthbuf_fragment:fv,logdepthbuf_pars_fragment:dv,logdepthbuf_pars_vertex:pv,logdepthbuf_vertex:mv,map_fragment:gv,map_pars_fragment:xv,map_particle_fragment:vv,map_particle_pars_fragment:yv,metalnessmap_fragment:_v,metalnessmap_pars_fragment:Mv,morphinstance_vertex:bv,morphcolor_vertex:wv,morphnormal_vertex:Sv,morphtarget_pars_vertex:Ev,morphtarget_vertex:Tv,normal_fragment_begin:Av,normal_fragment_maps:Rv,normal_pars_fragment:Cv,normal_pars_vertex:Iv,normal_vertex:Pv,normalmap_pars_fragment:Lv,clearcoat_normal_fragment_begin:Dv,clearcoat_normal_fragment_maps:Nv,clearcoat_pars_fragment:Uv,iridescence_pars_fragment:zv,opaque_fragment:Fv,packing:Ov,premultiplied_alpha_fragment:kv,project_vertex:Bv,dithering_fragment:Hv,dithering_pars_fragment:Gv,roughnessmap_fragment:Vv,roughnessmap_pars_fragment:Wv,shadowmap_pars_fragment:Xv,shadowmap_pars_vertex:qv,shadowmap_vertex:Yv,shadowmask_pars_fragment:Kv,skinbase_vertex:Zv,skinning_pars_vertex:$v,skinning_vertex:Jv,skinnormal_vertex:jv,specularmap_fragment:Qv,specularmap_pars_fragment:ey,tonemapping_fragment:ty,tonemapping_pars_fragment:ny,transmission_fragment:iy,transmission_pars_fragment:sy,uv_pars_fragment:ry,uv_pars_vertex:oy,uv_vertex:ay,worldpos_vertex:cy,background_vert:ly,background_frag:hy,backgroundCube_vert:uy,backgroundCube_frag:fy,cube_vert:dy,cube_frag:py,depth_vert:my,depth_frag:gy,distanceRGBA_vert:xy,distanceRGBA_frag:vy,equirect_vert:yy,equirect_frag:_y,linedashed_vert:My,linedashed_frag:by,meshbasic_vert:wy,meshbasic_frag:Sy,meshlambert_vert:Ey,meshlambert_frag:Ty,meshmatcap_vert:Ay,meshmatcap_frag:Ry,meshnormal_vert:Cy,meshnormal_frag:Iy,meshphong_vert:Py,meshphong_frag:Ly,meshphysical_vert:Dy,meshphysical_frag:Ny,meshtoon_vert:Uy,meshtoon_frag:zy,points_vert:Fy,points_frag:Oy,shadow_vert:ky,shadow_frag:By,sprite_vert:Hy,sprite_frag:Gy},Te={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},gi={basic:{uniforms:En([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:En([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ae(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:En([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:En([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:En([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Ae(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:En([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:En([Te.points,Te.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:En([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:En([Te.common,Te.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:En([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:En([Te.sprite,Te.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:En([Te.common,Te.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:En([Te.lights,Te.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};gi.physical={uniforms:En([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Na={r:0,b:0,g:0},Os=new ln,Vy=new Xe;function Wy(i,e,t,n,s,r,o){let a=new Ae(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?t:e).get(M)),M}function v(S){let M=!1,y=m(S);y===null?p(a,c):y&&y.isColor&&(p(y,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(S,M){let y=m(M);y&&(y.isCubeTexture||y.mapping===Cc)?(h===void 0&&(h=new re(new $e(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:Gr(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,x,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Os.copy(M.backgroundRotation),Os.x*=-1,Os.y*=-1,Os.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Vy.makeRotationFromEuler(Os)),h.material.toneMapped=ot.getTransfer(y.colorSpace)!==Et,(u!==y||f!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new re(new Dt(2,2),new Ut({name:"BackgroundMaterial",uniforms:Gr(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ot.getTransfer(y.colorSpace)!==Et,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,M){S.getRGB(Na,cm(i)),n.buffers.color.setClear(Na.r,Na.g,Na.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(a,c)},render:v,addToRenderList:g}}function Xy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(_,R,P,L,F){let V=!1,B=u(L,P,R);r!==B&&(r=B,l(r.object)),V=d(_,L,P,F),V&&m(_,L,P,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(_,R,P,L),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,R,P){let L=P.wireframe===!0,F=n[_.id];F===void 0&&(F={},n[_.id]=F);let V=F[R.id];V===void 0&&(V={},F[R.id]=V);let B=V[L];return B===void 0&&(B=f(c()),V[L]=B),B}function f(_){let R=[],P=[],L=[];for(let F=0;F<t;F++)R[F]=0,P[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:L,object:_,attributes:{},index:null}}function d(_,R,P,L){let F=r.attributes,V=R.attributes,B=0,H=P.getAttributes();for(let O in H)if(H[O].location>=0){let ee=F[O],ne=V[O];if(ne===void 0&&(O==="instanceMatrix"&&_.instanceMatrix&&(ne=_.instanceMatrix),O==="instanceColor"&&_.instanceColor&&(ne=_.instanceColor)),ee===void 0||ee.attribute!==ne||ne&&ee.data!==ne.data)return!0;B++}return r.attributesNum!==B||r.index!==L}function m(_,R,P,L){let F={},V=R.attributes,B=0,H=P.getAttributes();for(let O in H)if(H[O].location>=0){let ee=V[O];ee===void 0&&(O==="instanceMatrix"&&_.instanceMatrix&&(ee=_.instanceMatrix),O==="instanceColor"&&_.instanceColor&&(ee=_.instanceColor));let ne={};ne.attribute=ee,ee&&ee.data&&(ne.data=ee.data),F[O]=ne,B++}r.attributes=F,r.attributesNum=B,r.index=L}function v(){let _=r.newAttributes;for(let R=0,P=_.length;R<P;R++)_[R]=0}function g(_){p(_,0)}function p(_,R){let P=r.newAttributes,L=r.enabledAttributes,F=r.attributeDivisors;P[_]=1,L[_]===0&&(i.enableVertexAttribArray(_),L[_]=1),F[_]!==R&&(i.vertexAttribDivisor(_,R),F[_]=R)}function S(){let _=r.newAttributes,R=r.enabledAttributes;for(let P=0,L=R.length;P<L;P++)R[P]!==_[P]&&(i.disableVertexAttribArray(P),R[P]=0)}function M(_,R,P,L,F,V,B){B===!0?i.vertexAttribIPointer(_,R,P,F,V):i.vertexAttribPointer(_,R,P,L,F,V)}function y(_,R,P,L){v();let F=L.attributes,V=P.getAttributes(),B=R.defaultAttributeValues;for(let H in V){let O=V[H];if(O.location>=0){let Q=F[H];if(Q===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor)),Q!==void 0){let ee=Q.normalized,ne=Q.itemSize,ce=e.get(Q);if(ce===void 0)continue;let de=ce.buffer,Y=ce.type,oe=ce.bytesPerElement,ye=Y===i.INT||Y===i.UNSIGNED_INT||Q.gpuType===Bu;if(Q.isInterleavedBufferAttribute){let fe=Q.data,Le=fe.stride,He=Q.offset;if(fe.isInstancedInterleavedBuffer){for(let Fe=0;Fe<O.locationSize;Fe++)p(O.location+Fe,fe.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Fe=0;Fe<O.locationSize;Fe++)g(O.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,de);for(let Fe=0;Fe<O.locationSize;Fe++)M(O.location+Fe,ne/O.locationSize,Y,ee,Le*oe,(He+ne/O.locationSize*Fe)*oe,ye)}else{if(Q.isInstancedBufferAttribute){for(let fe=0;fe<O.locationSize;fe++)p(O.location+fe,Q.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let fe=0;fe<O.locationSize;fe++)g(O.location+fe);i.bindBuffer(i.ARRAY_BUFFER,de);for(let fe=0;fe<O.locationSize;fe++)M(O.location+fe,ne/O.locationSize,Y,ee,ne*oe,ne/O.locationSize*fe*oe,ye)}}else if(B!==void 0){let ee=B[H];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(O.location,ee);break;case 3:i.vertexAttrib3fv(O.location,ee);break;case 4:i.vertexAttrib4fv(O.location,ee);break;default:i.vertexAttrib1fv(O.location,ee)}}}}S()}function T(){E();for(let _ in n){let R=n[_];for(let P in R){let L=R[P];for(let F in L)h(L[F].object),delete L[F];delete R[P]}delete n[_]}}function x(_){if(n[_.id]===void 0)return;let R=n[_.id];for(let P in R){let L=R[P];for(let F in L)h(L[F].object),delete L[F];delete R[P]}delete n[_.id]}function w(_){for(let R in n){let P=n[R];if(P[_.id]===void 0)continue;let L=P[_.id];for(let F in L)h(L[F].object),delete L[F];delete P[_.id]}}function E(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:x,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:g,disableUnusedAttributes:S}}function qy(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*f[v];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Yy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Yn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let E=w===Hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Zn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==hi&&!E)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,x=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:T,maxSamples:x}}function Ky(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Fi,a=new it,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let S=r?0:n,M=S*4,y=p.clippingState||null;c.value=y,y=h(m,f,M,d);for(let T=0;T!==M;++T)y[T]=t[T];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let p=d+v*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,y=d;M!==v;++M,y+=4)o.copy(u[M]).applyMatrix4(S,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Zy(i){let e=new WeakMap;function t(o,a){return a===_h?o.mapping=Nr:a===Mh&&(o.mapping=Ur),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===_h||a===Mh)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Qh(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var hs=class extends sc{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ar=4,jd=[.125,.215,.35,.446,.526,.582],Vs=20,Jl=new hs,Qd=new Ae,jl=null,Ql=0,eh=0,th=!1,Bs=(1+Math.sqrt(5))/2,Sr=1/Bs,ep=[new N(-Bs,Sr,0),new N(Bs,Sr,0),new N(-Sr,0,Bs),new N(Sr,0,Bs),new N(0,Bs,-Sr),new N(0,Bs,Sr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Vr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){jl=this._renderer.getRenderTarget(),Ql=this._renderer.getActiveCubeFace(),eh=this._renderer.getActiveMipmapLevel(),th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ip(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=np(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(jl,Ql,eh),this._renderer.xr.enabled=th,e.scissorTest=!1,Ua(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Nr||e.mapping===Ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),jl=this._renderer.getRenderTarget(),Ql=this._renderer.getActiveCubeFace(),eh=this._renderer.getActiveMipmapLevel(),th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Hn,format:Yn,colorSpace:gn,depthBuffer:!1},s=tp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$y(r)),this._blurMaterial=Jy(r,e,t)}return s}_compileMaterial(e){let t=new re(this._lodPlanes[0],e);this._renderer.compile(t,Jl)}_sceneToCubeUV(e,t,n,s){let a=new on(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Qd),h.toneMapping=as,h.autoClear=!1;let d=new Tt({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),m=new re(new $e,d),v=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,v=!0):(d.color.copy(Qd),v=!0);for(let p=0;p<6;p++){let S=p%3;S===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):S===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let M=this._cubeSize;Ua(s,S*M,p>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Nr||e.mapping===Ur;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ip()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=np());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Ua(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Jl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ep[(s-r-1)%ep.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new re(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Vs-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):Vs;g>Vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Vs}`);let p=[],S=0;for(let w=0;w<Vs;++w){let E=w/v,b=Math.exp(-E*E/2);p.push(b),w===0?S+=b:w<g&&(S+=2*b)}for(let w=0;w<p.length;w++)p[w]=p[w]/S;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=m,f.mipInt.value=M-n;let y=this._sizeLods[s],T=3*y*(s>M-Ar?s-M+Ar:0),x=4*(this._cubeSize-y);Ua(t,T,x,3*y,2*y),c.setRenderTarget(t),c.render(u,Jl)}};function $y(i){let e=[],t=[],n=[],s=i,r=i-Ar+1+jd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Ar?c=jd[o-i+Ar-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,v=3,g=2,p=1,S=new Float32Array(v*m*d),M=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let x=0;x<d;x++){let w=x%3*2/3-1,E=x>2?0:-1,b=[w,E,0,w+2/3,E,0,w+2/3,E+1,0,w,E,0,w+2/3,E+1,0,w,E+1,0];S.set(b,v*m*x),M.set(f,g*m*x);let _=[x,x,x,x,x,x];y.set(_,p*m*x)}let T=new at;T.setAttribute("position",new Ve(S,v)),T.setAttribute("uv",new Ve(M,g)),T.setAttribute("faceIndex",new Ve(y,p)),e.push(T),s>Ar&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function tp(i,e,t){let n=new xn(i,e,t);return n.texture.mapping=Cc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ua(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Jy(i,e,t){let n=new Float32Array(Vs),s=new N(0,1,0);return new Ut({name:"SphericalGaussianBlur",defines:{n:Vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ku(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function np(){return new Ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ku(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function ip(){return new Ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ku(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Ku(){return`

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
	`}function jy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===_h||c===Mh,h=c===Nr||c===Ur;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Vr(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Vr(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Qy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Po("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function e_(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);for(let m in f.morphAttributes){let v=f.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)e.remove(v[g])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let m in f)e.update(f[m],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let v=d[m];for(let g=0,p=v.length;g<p;g++)e.update(v[g],i.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,m=u.attributes.position,v=0;if(d!==null){let S=d.array;v=d.version;for(let M=0,y=S.length;M<y;M+=3){let T=S[M+0],x=S[M+1],w=S[M+2];f.push(T,x,x,w,w,T)}}else if(m!==void 0){let S=m.array;v=m.version;for(let M=0,y=S.length/3-1;M<y;M+=3){let T=M+0,x=M+1,w=M+2;f.push(T,x,x,w,w,T)}}else return;let g=new(om(f)?ic:nc)(f,1);g.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function t_(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,m);let p=0;for(let S=0;S<m;S++)p+=d[S]*v[S];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function n_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function i_(i,e,t){let n=new WeakMap,s=new gt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let b=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],M=0;d===!0&&(M=1),m===!0&&(M=2),v===!0&&(M=3);let y=a.attributes.position.count*M,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let x=new Float32Array(y*T*4*u),w=new ec(x,y,T,u);w.type=hi,w.needsUpdate=!0;let E=M*4;for(let _=0;_<u;_++){let R=g[_],P=p[_],L=S[_],F=y*T*4*_;for(let V=0;V<R.count;V++){let B=V*E;d===!0&&(s.fromBufferAttribute(R,V),x[F+B+0]=s.x,x[F+B+1]=s.y,x[F+B+2]=s.z,x[F+B+3]=0),m===!0&&(s.fromBufferAttribute(P,V),x[F+B+4]=s.x,x[F+B+5]=s.y,x[F+B+6]=s.z,x[F+B+7]=0),v===!0&&(s.fromBufferAttribute(L,V),x[F+B+8]=s.x,x[F+B+9]=s.y,x[F+B+10]=s.z,x[F+B+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:w,size:new ae(y,T)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function s_(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var oc=class extends cn{constructor(e,t,n,s,r,o,a,c,l,h=Ir){if(h!==Ir&&h!==Fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ir&&(n=Xs),n===void 0&&h===Fr&&(n=zr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:pn,this.minFilter=c!==void 0?c:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},hm=new cn,sp=new oc(1,1),um=new ec,fm=new Jh,dm=new rc,rp=[],op=[],ap=new Float32Array(16),cp=new Float32Array(9),lp=new Float32Array(4);function eo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=rp[s];if(r===void 0&&(r=new Float32Array(s),rp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function hn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function un(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Lc(i,e){let t=op[e];t===void 0&&(t=new Int32Array(e),op[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function r_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function o_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2fv(this.addr,e),un(t,e)}}function a_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;i.uniform3fv(this.addr,e),un(t,e)}}function c_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4fv(this.addr,e),un(t,e)}}function l_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;lp.set(n),i.uniformMatrix2fv(this.addr,!1,lp),un(t,n)}}function h_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;cp.set(n),i.uniformMatrix3fv(this.addr,!1,cp),un(t,n)}}function u_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;ap.set(n),i.uniformMatrix4fv(this.addr,!1,ap),un(t,n)}}function f_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function d_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2iv(this.addr,e),un(t,e)}}function p_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3iv(this.addr,e),un(t,e)}}function m_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4iv(this.addr,e),un(t,e)}}function g_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function x_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2uiv(this.addr,e),un(t,e)}}function v_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3uiv(this.addr,e),un(t,e)}}function y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4uiv(this.addr,e),un(t,e)}}function __(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(sp.compareFunction=rm,r=sp):r=hm,t.setTexture2D(e||r,s)}function M_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||fm,s)}function b_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||dm,s)}function w_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||um,s)}function S_(i){switch(i){case 5126:return r_;case 35664:return o_;case 35665:return a_;case 35666:return c_;case 35674:return l_;case 35675:return h_;case 35676:return u_;case 5124:case 35670:return f_;case 35667:case 35671:return d_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return g_;case 36294:return x_;case 36295:return v_;case 36296:return y_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return w_}}function E_(i,e){i.uniform1fv(this.addr,e)}function T_(i,e){let t=eo(e,this.size,2);i.uniform2fv(this.addr,t)}function A_(i,e){let t=eo(e,this.size,3);i.uniform3fv(this.addr,t)}function R_(i,e){let t=eo(e,this.size,4);i.uniform4fv(this.addr,t)}function C_(i,e){let t=eo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function I_(i,e){let t=eo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function P_(i,e){let t=eo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function L_(i,e){i.uniform1iv(this.addr,e)}function D_(i,e){i.uniform2iv(this.addr,e)}function N_(i,e){i.uniform3iv(this.addr,e)}function U_(i,e){i.uniform4iv(this.addr,e)}function z_(i,e){i.uniform1uiv(this.addr,e)}function F_(i,e){i.uniform2uiv(this.addr,e)}function O_(i,e){i.uniform3uiv(this.addr,e)}function k_(i,e){i.uniform4uiv(this.addr,e)}function B_(i,e,t){let n=this.cache,s=e.length,r=Lc(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||hm,r[o])}function H_(i,e,t){let n=this.cache,s=e.length,r=Lc(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||fm,r[o])}function G_(i,e,t){let n=this.cache,s=e.length,r=Lc(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||dm,r[o])}function V_(i,e,t){let n=this.cache,s=e.length,r=Lc(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||um,r[o])}function W_(i){switch(i){case 5126:return E_;case 35664:return T_;case 35665:return A_;case 35666:return R_;case 35674:return C_;case 35675:return I_;case 35676:return P_;case 5124:case 35670:return L_;case 35667:case 35671:return D_;case 35668:case 35672:return N_;case 35669:case 35673:return U_;case 5125:return z_;case 36294:return F_;case 36295:return O_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return V_}}var eu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=S_(t.type)}},tu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=W_(t.type)}},nu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},nh=/(\w+)(\])?(\[|\.)?/g;function hp(i,e){i.seq.push(e),i.map[e.id]=e}function X_(i,e,t){let n=i.name,s=n.length;for(nh.lastIndex=0;;){let r=nh.exec(n),o=nh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){hp(t,l===void 0?new eu(a,i,e):new tu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new nu(a),hp(t,u)),t=u}}}var Lr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);X_(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function up(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var q_=37297,Y_=0;function K_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var fp=new it;function Z_(i){ot._getMatrix(fp,ot.workingColorSpace,i);let e=`mat3( ${fp.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case Pc:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function dp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+K_(i.getShaderSource(e),o)}else return s}function $_(i,e){let t=Z_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function J_(i,e){let t;switch(e){case Nu:t="Linear";break;case Uu:t="Reinhard";break;case zu:t="Cineon";break;case Jo:t="ACESFilmic";break;case Fu:t="AgX";break;case Ou:t="Neutral";break;case dg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var za=new N;function j_(){ot.getLuminanceCoefficients(za);let i=za.x.toFixed(4),e=za.y.toFixed(4),t=za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function eM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function tM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Lo(i){return i!==""}function pp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var nM=/^[ \t]*#include +<([\w\d./]+)>/gm;function iu(i){return i.replace(nM,sM)}var iM=new Map;function sM(i,e){let t=rt[e];if(t===void 0){let n=iM.get(e);if(n!==void 0)t=rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return iu(t)}var rM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gp(i){return i.replace(rM,oM)}function oM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xp(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function aM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$o?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Rc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zi&&(e="SHADOWMAP_TYPE_VSM"),e}function cM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Nr:case Ur:e="ENVMAP_TYPE_CUBE";break;case Cc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function lM(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ur:e="ENVMAP_MODE_REFRACTION";break}return e}function hM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qp:e="ENVMAP_BLENDING_MULTIPLY";break;case ug:e="ENVMAP_BLENDING_MIX";break;case fg:e="ENVMAP_BLENDING_ADD";break}return e}function uM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function fM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=aM(t),l=cM(t),h=lM(t),u=hM(t),f=uM(t),d=Q_(t),m=eM(r),v=s.createProgram(),g,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Lo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Lo).join(`
`),p.length>0&&(p+=`
`)):(g=[xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),p=[xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==as?"#define TONE_MAPPING":"",t.toneMapping!==as?rt.tonemapping_pars_fragment:"",t.toneMapping!==as?J_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,$_("linearToOutputTexel",t.outputColorSpace),j_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lo).join(`
`)),o=iu(o),o=pp(o,t),o=mp(o,t),a=iu(a),a=pp(a,t),a=mp(a,t),o=gp(o),a=gp(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Id?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Id?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=S+g+o,y=S+p+a,T=up(s,s.VERTEX_SHADER,M),x=up(s,s.FRAGMENT_SHADER,y);s.attachShader(v,T),s.attachShader(v,x),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(R){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(v).trim(),L=s.getShaderInfoLog(T).trim(),F=s.getShaderInfoLog(x).trim(),V=!0,B=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,x);else{let H=dp(s,T,"vertex"),O=dp(s,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+H+`
`+O)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(L===""||F==="")&&(B=!1);B&&(R.diagnostics={runnable:V,programLog:P,vertexShader:{log:L,prefix:g},fragmentShader:{log:F,prefix:p}})}s.deleteShader(T),s.deleteShader(x),E=new Lr(s,v),b=tM(s,v)}let E;this.getUniforms=function(){return E===void 0&&w(this),E};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,q_)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Y_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=x,this}var dM=0,su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ru(e),t.set(e,n)),n}},ru=class{constructor(e){this.id=dM++,this.code=e,this.usedTimes=0}};function pM(i,e,t,n,s,r,o){let a=new tc,c=new su,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,_,R,P,L){let F=P.fog,V=L.geometry,B=b.isMeshStandardMaterial?P.environment:null,H=(b.isMeshStandardMaterial?t:e).get(b.envMap||B),O=H&&H.mapping===Cc?H.image.height:null,Q=m[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let ee=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ne=ee!==void 0?ee.length:0,ce=0;V.morphAttributes.position!==void 0&&(ce=1),V.morphAttributes.normal!==void 0&&(ce=2),V.morphAttributes.color!==void 0&&(ce=3);let de,Y,oe,ye;if(Q){let Rt=gi[Q];de=Rt.vertexShader,Y=Rt.fragmentShader}else de=b.vertexShader,Y=b.fragmentShader,c.update(b),oe=c.getVertexShaderID(b),ye=c.getFragmentShaderID(b);let fe=i.getRenderTarget(),Le=i.state.buffers.depth.getReversed(),He=L.isInstancedMesh===!0,Fe=L.isBatchedMesh===!0,Ke=!!b.map,se=!!b.matcap,xe=!!H,D=!!b.aoMap,Ne=!!b.lightMap,le=!!b.bumpMap,we=!!b.normalMap,ue=!!b.displacementMap,Ue=!!b.emissiveMap,Se=!!b.metalnessMap,C=!!b.roughnessMap,A=b.anisotropy>0,k=b.clearcoat>0,q=b.dispersion>0,K=b.iridescence>0,Z=b.sheen>0,ve=b.transmission>0,ge=A&&!!b.anisotropyMap,Ee=k&&!!b.clearcoatMap,qe=k&&!!b.clearcoatNormalMap,me=k&&!!b.clearcoatRoughnessMap,Me=K&&!!b.iridescenceMap,We=K&&!!b.iridescenceThicknessMap,Ye=Z&&!!b.sheenColorMap,De=Z&&!!b.sheenRoughnessMap,lt=!!b.specularMap,Je=!!b.specularColorMap,Pt=!!b.specularIntensityMap,G=ve&&!!b.transmissionMap,Re=ve&&!!b.thicknessMap,te=!!b.gradientMap,he=!!b.alphaMap,Pe=b.alphaTest>0,Ce=!!b.alphaHash,tt=!!b.extensions,Kt=as;b.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Kt=i.toneMapping);let vn={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:de,fragmentShader:Y,defines:b.defines,customVertexShaderID:oe,customFragmentShaderID:ye,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Fe,batchingColor:Fe&&L._colorsTexture!==null,instancing:He,instancingColor:He&&L.instanceColor!==null,instancingMorph:He&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:gn,alphaToCoverage:!!b.alphaToCoverage,map:Ke,matcap:se,envMap:xe,envMapMode:xe&&H.mapping,envMapCubeUVHeight:O,aoMap:D,lightMap:Ne,bumpMap:le,normalMap:we,displacementMap:f&&ue,emissiveMap:Ue,normalMapObjectSpace:we&&b.normalMapType===vg,normalMapTangentSpace:we&&b.normalMapType===sm,metalnessMap:Se,roughnessMap:C,anisotropy:A,anisotropyMap:ge,clearcoat:k,clearcoatMap:Ee,clearcoatNormalMap:qe,clearcoatRoughnessMap:me,dispersion:q,iridescence:K,iridescenceMap:Me,iridescenceThicknessMap:We,sheen:Z,sheenColorMap:Ye,sheenRoughnessMap:De,specularMap:lt,specularColorMap:Je,specularIntensityMap:Pt,transmission:ve,transmissionMap:G,thicknessMap:Re,gradientMap:te,opaque:b.transparent===!1&&b.blending===Cr&&b.alphaToCoverage===!1,alphaMap:he,alphaTest:Pe,alphaHash:Ce,combine:b.combine,mapUv:Ke&&v(b.map.channel),aoMapUv:D&&v(b.aoMap.channel),lightMapUv:Ne&&v(b.lightMap.channel),bumpMapUv:le&&v(b.bumpMap.channel),normalMapUv:we&&v(b.normalMap.channel),displacementMapUv:ue&&v(b.displacementMap.channel),emissiveMapUv:Ue&&v(b.emissiveMap.channel),metalnessMapUv:Se&&v(b.metalnessMap.channel),roughnessMapUv:C&&v(b.roughnessMap.channel),anisotropyMapUv:ge&&v(b.anisotropyMap.channel),clearcoatMapUv:Ee&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:qe&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:We&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ye&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:De&&v(b.sheenRoughnessMap.channel),specularMapUv:lt&&v(b.specularMap.channel),specularColorMapUv:Je&&v(b.specularColorMap.channel),specularIntensityMapUv:Pt&&v(b.specularIntensityMap.channel),transmissionMapUv:G&&v(b.transmissionMap.channel),thicknessMapUv:Re&&v(b.thicknessMap.channel),alphaMapUv:he&&v(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(we||A),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!V.attributes.uv&&(Ke||he),fog:!!F,useFog:b.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Le,skinning:L.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ce,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Kt,decodeVideoTexture:Ke&&b.map.isVideoTexture===!0&&ot.getTransfer(b.map.colorSpace)===Et,decodeVideoTextureEmissive:Ue&&b.emissiveMap.isVideoTexture===!0&&ot.getTransfer(b.emissiveMap.colorSpace)===Et,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Lt,flipSided:b.side===an,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:tt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&b.extensions.multiDraw===!0||Fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return vn.vertexUv1s=l.has(1),vn.vertexUv2s=l.has(2),vn.vertexUv3s=l.has(3),l.clear(),vn}function p(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)_.push(R),_.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(S(_,b),M(_,b),_.push(i.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function S(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function M(b,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let _=m[b.type],R;if(_){let P=gi[_];R=_i.clone(P.uniforms)}else R=b.uniforms;return R}function T(b,_){let R;for(let P=0,L=h.length;P<L;P++){let F=h[P];if(F.cacheKey===_){R=F,++R.usedTimes;break}}return R===void 0&&(R=new fM(i,_,b,r),h.push(R)),R}function x(b){if(--b.usedTimes===0){let _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function w(b){c.remove(b)}function E(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:T,releaseProgram:x,releaseShaderCache:w,programs:h,dispose:E}}function mM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function gM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function vp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function yp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,m,v,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),e++,p}function a(u,f,d,m,v,g){let p=o(u,f,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,m,v,g){let p=o(u,f,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||gM),n.length>1&&n.sort(f||vp),s.length>1&&s.sort(f||vp)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function xM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new yp,i.set(n,[o])):s>=r.length?(o=new yp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function vM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Ae};break;case"SpotLight":t={position:new N,direction:new N,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function yM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var _M=0;function MM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function bM(i){let e=new vM,t=yM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let s=new N,r=new Xe,o=new Xe;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,S=0,M=0,y=0,T=0,x=0,w=0;l.sort(MM);for(let b=0,_=l.length;b<_;b++){let R=l[b],P=R.color,L=R.intensity,F=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=P.r*L,u+=P.g*L,f+=P.b*L;else if(R.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(R.sh.coefficients[B],L);w++}else if(R.isDirectionalLight){let B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let H=R.shadow,O=t.get(R);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=R.shadow.matrix,S++}n.directional[d]=B,d++}else if(R.isSpotLight){let B=e.get(R);B.position.setFromMatrixPosition(R.matrixWorld),B.color.copy(P).multiplyScalar(L),B.distance=F,B.coneCos=Math.cos(R.angle),B.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),B.decay=R.decay,n.spot[v]=B;let H=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,H.updateMatrices(R),R.castShadow&&x++),n.spotLightMatrix[v]=H.matrix,R.castShadow){let O=t.get(R);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=V,y++}v++}else if(R.isRectAreaLight){let B=e.get(R);B.color.copy(P).multiplyScalar(L),B.halfWidth.set(R.width*.5,0,0),B.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=B,g++}else if(R.isPointLight){let B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),B.distance=R.distance,B.decay=R.decay,R.castShadow){let H=R.shadow,O=t.get(R);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,O.shadowCameraNear=H.camera.near,O.shadowCameraFar=H.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=R.shadow.matrix,M++}n.point[m]=B,m++}else if(R.isHemisphereLight){let B=e.get(R);B.skyColor.copy(R.color).multiplyScalar(L),B.groundColor.copy(R.groundColor).multiplyScalar(L),n.hemi[p]=B,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let E=n.hash;(E.directionalLength!==d||E.pointLength!==m||E.spotLength!==v||E.rectAreaLength!==g||E.hemiLength!==p||E.numDirectionalShadows!==S||E.numPointShadows!==M||E.numSpotShadows!==y||E.numSpotMaps!==T||E.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+T-x,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=w,E.directionalLength=d,E.pointLength=m,E.spotLength=v,E.rectAreaLength=g,E.hemiLength=p,E.numDirectionalShadows=S,E.numPointShadows=M,E.numSpotShadows=y,E.numSpotMaps=T,E.numLightProbes=w,n.version=_M++)}function c(l,h){let u=0,f=0,d=0,m=0,v=0,g=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){let M=l[p];if(M.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(M.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function _p(i){let e=new bM(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function wM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new _p(i),e.set(s,[a])):r>=o.length?(a=new _p(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ou=class extends kn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=gg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},au=class extends kn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},SM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,EM=`uniform sampler2D shadow_pass;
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
}`;function TM(i,e,t){let n=new Ho,s=new ae,r=new ae,o=new gt,a=new ou({depthPacking:xg}),c=new au,l={},h=t.maxTextureSize,u={[yi]:an,[an]:yi,[Lt]:Lt},f=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:SM,fragmentShader:EM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new at;m.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new re(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$o;let p=this.type;this.render=function(x,w,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||x.length===0)return;let b=i.getRenderTarget(),_=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),P=i.state;P.setBlending(vi),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=p!==zi&&this.type===zi,F=p===zi&&this.type!==zi;for(let V=0,B=x.length;V<B;V++){let H=x[V],O=H.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let Q=O.getFrameExtents();if(s.multiply(Q),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,O.mapSize.y=r.y)),O.map===null||L===!0||F===!0){let ne=this.type!==zi?{minFilter:pn,magFilter:pn}:{};O.map!==null&&O.map.dispose(),O.map=new xn(s.x,s.y,ne),O.map.texture.name=H.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let ee=O.getViewportCount();for(let ne=0;ne<ee;ne++){let ce=O.getViewport(ne);o.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),P.viewport(o),O.updateMatrices(H,ne),n=O.getFrustum(),y(w,E,O.camera,H,this.type)}O.isPointLightShadow!==!0&&this.type===zi&&S(O,E),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(b,_,R)};function S(x,w){let E=e.update(v);f.defines.VSM_SAMPLES!==x.blurSamples&&(f.defines.VSM_SAMPLES=x.blurSamples,d.defines.VSM_SAMPLES=x.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new xn(s.x,s.y)),f.uniforms.shadow_pass.value=x.map.texture,f.uniforms.resolution.value=x.mapSize,f.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(w,null,E,f,v,null),d.uniforms.shadow_pass.value=x.mapPass.texture,d.uniforms.resolution.value=x.mapSize,d.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(w,null,E,d,v,null)}function M(x,w,E,b){let _=null,R=E.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(R!==void 0)_=R;else if(_=E.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let P=_.uuid,L=w.uuid,F=l[P];F===void 0&&(F={},l[P]=F);let V=F[L];V===void 0&&(V=_.clone(),F[L]=V,w.addEventListener("dispose",T)),_=V}if(_.visible=w.visible,_.wireframe=w.wireframe,b===zi?_.side=w.shadowSide!==null?w.shadowSide:w.side:_.side=w.shadowSide!==null?w.shadowSide:u[w.side],_.alphaMap=w.alphaMap,_.alphaTest=w.alphaTest,_.map=w.map,_.clipShadows=w.clipShadows,_.clippingPlanes=w.clippingPlanes,_.clipIntersection=w.clipIntersection,_.displacementMap=w.displacementMap,_.displacementScale=w.displacementScale,_.displacementBias=w.displacementBias,_.wireframeLinewidth=w.wireframeLinewidth,_.linewidth=w.linewidth,E.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let P=i.properties.get(_);P.light=E}return _}function y(x,w,E,b,_){if(x.visible===!1)return;if(x.layers.test(w.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&_===zi)&&(!x.frustumCulled||n.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,x.matrixWorld);let L=e.update(x),F=x.material;if(Array.isArray(F)){let V=L.groups;for(let B=0,H=V.length;B<H;B++){let O=V[B],Q=F[O.materialIndex];if(Q&&Q.visible){let ee=M(x,Q,b,_);x.onBeforeShadow(i,x,w,E,L,ee,O),i.renderBufferDirect(E,null,L,ee,x,O),x.onAfterShadow(i,x,w,E,L,ee,O)}}}else if(F.visible){let V=M(x,F,b,_);x.onBeforeShadow(i,x,w,E,L,V,null),i.renderBufferDirect(E,null,L,V,x,null),x.onAfterShadow(i,x,w,E,L,V,null)}}let P=x.children;for(let L=0,F=P.length;L<F;L++)y(P[L],w,E,b,_)}function T(x){x.target.removeEventListener("dispose",T);for(let E in l){let b=l[E],_=x.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}var AM={[dh]:ph,[mh]:vh,[gh]:yh,[Dr]:xh,[ph]:dh,[vh]:mh,[yh]:gh,[xh]:Dr};function RM(i,e){function t(){let G=!1,Re=new gt,te=null,he=new gt(0,0,0,0);return{setMask:function(Pe){te!==Pe&&!G&&(i.colorMask(Pe,Pe,Pe,Pe),te=Pe)},setLocked:function(Pe){G=Pe},setClear:function(Pe,Ce,tt,Kt,vn){vn===!0&&(Pe*=Kt,Ce*=Kt,tt*=Kt),Re.set(Pe,Ce,tt,Kt),he.equals(Re)===!1&&(i.clearColor(Pe,Ce,tt,Kt),he.copy(Re))},reset:function(){G=!1,te=null,he.set(-1,0,0,0)}}}function n(){let G=!1,Re=!1,te=null,he=null,Pe=null;return{setReversed:function(Ce){if(Re!==Ce){let tt=e.get("EXT_clip_control");Re?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT);let Kt=Pe;Pe=null,this.setClear(Kt)}Re=Ce},getReversed:function(){return Re},setTest:function(Ce){Ce?fe(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(Ce){te!==Ce&&!G&&(i.depthMask(Ce),te=Ce)},setFunc:function(Ce){if(Re&&(Ce=AM[Ce]),he!==Ce){switch(Ce){case dh:i.depthFunc(i.NEVER);break;case ph:i.depthFunc(i.ALWAYS);break;case mh:i.depthFunc(i.LESS);break;case Dr:i.depthFunc(i.LEQUAL);break;case gh:i.depthFunc(i.EQUAL);break;case xh:i.depthFunc(i.GEQUAL);break;case vh:i.depthFunc(i.GREATER);break;case yh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=Ce}},setLocked:function(Ce){G=Ce},setClear:function(Ce){Pe!==Ce&&(Re&&(Ce=1-Ce),i.clearDepth(Ce),Pe=Ce)},reset:function(){G=!1,te=null,he=null,Pe=null,Re=!1}}}function s(){let G=!1,Re=null,te=null,he=null,Pe=null,Ce=null,tt=null,Kt=null,vn=null;return{setTest:function(Rt){G||(Rt?fe(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(Rt){Re!==Rt&&!G&&(i.stencilMask(Rt),Re=Rt)},setFunc:function(Rt,si,Ri){(te!==Rt||he!==si||Pe!==Ri)&&(i.stencilFunc(Rt,si,Ri),te=Rt,he=si,Pe=Ri)},setOp:function(Rt,si,Ri){(Ce!==Rt||tt!==si||Kt!==Ri)&&(i.stencilOp(Rt,si,Ri),Ce=Rt,tt=si,Kt=Ri)},setLocked:function(Rt){G=Rt},setClear:function(Rt){vn!==Rt&&(i.clearStencil(Rt),vn=Rt)},reset:function(){G=!1,Re=null,te=null,he=null,Pe=null,Ce=null,tt=null,Kt=null,vn=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,S=null,M=null,y=null,T=null,x=null,w=new Ae(0,0,0),E=0,b=!1,_=null,R=null,P=null,L=null,F=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,H=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(O)[1]),B=H>=1):O.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),B=H>=2);let Q=null,ee={},ne=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),de=new gt().fromArray(ne),Y=new gt().fromArray(ce);function oe(G,Re,te,he){let Pe=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(G,Ce),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<te;tt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Re,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(Re+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return Ce}let ye={};ye[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),ye[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ye[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(i.DEPTH_TEST),o.setFunc(Dr),le(!1),we(bd),fe(i.CULL_FACE),D(vi);function fe(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function Le(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function He(G,Re){return u[G]!==Re?(i.bindFramebuffer(G,Re),u[G]=Re,G===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Re),G===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Re),!0):!1}function Fe(G,Re){let te=d,he=!1;if(G){te=f.get(Re),te===void 0&&(te=[],f.set(Re,te));let Pe=G.textures;if(te.length!==Pe.length||te[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,tt=Pe.length;Ce<tt;Ce++)te[Ce]=i.COLOR_ATTACHMENT0+Ce;te.length=Pe.length,he=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,he=!0);he&&i.drawBuffers(te)}function Ke(G){return m!==G?(i.useProgram(G),m=G,!0):!1}let se={[Hs]:i.FUNC_ADD,[K0]:i.FUNC_SUBTRACT,[Z0]:i.FUNC_REVERSE_SUBTRACT};se[$0]=i.MIN,se[J0]=i.MAX;let xe={[j0]:i.ZERO,[Q0]:i.ONE,[eg]:i.SRC_COLOR,[uh]:i.SRC_ALPHA,[og]:i.SRC_ALPHA_SATURATE,[sg]:i.DST_COLOR,[ng]:i.DST_ALPHA,[tg]:i.ONE_MINUS_SRC_COLOR,[fh]:i.ONE_MINUS_SRC_ALPHA,[rg]:i.ONE_MINUS_DST_COLOR,[ig]:i.ONE_MINUS_DST_ALPHA,[ag]:i.CONSTANT_COLOR,[cg]:i.ONE_MINUS_CONSTANT_COLOR,[lg]:i.CONSTANT_ALPHA,[hg]:i.ONE_MINUS_CONSTANT_ALPHA};function D(G,Re,te,he,Pe,Ce,tt,Kt,vn,Rt){if(G===vi){v===!0&&(Le(i.BLEND),v=!1);return}if(v===!1&&(fe(i.BLEND),v=!0),G!==Y0){if(G!==g||Rt!==b){if((p!==Hs||y!==Hs)&&(i.blendEquation(i.FUNC_ADD),p=Hs,y=Hs),Rt)switch(G){case Cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mn:i.blendFunc(i.ONE,i.ONE);break;case wd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case wd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}S=null,M=null,T=null,x=null,w.set(0,0,0),E=0,g=G,b=Rt}return}Pe=Pe||Re,Ce=Ce||te,tt=tt||he,(Re!==p||Pe!==y)&&(i.blendEquationSeparate(se[Re],se[Pe]),p=Re,y=Pe),(te!==S||he!==M||Ce!==T||tt!==x)&&(i.blendFuncSeparate(xe[te],xe[he],xe[Ce],xe[tt]),S=te,M=he,T=Ce,x=tt),(Kt.equals(w)===!1||vn!==E)&&(i.blendColor(Kt.r,Kt.g,Kt.b,vn),w.copy(Kt),E=vn),g=G,b=!1}function Ne(G,Re){G.side===Lt?Le(i.CULL_FACE):fe(i.CULL_FACE);let te=G.side===an;Re&&(te=!te),le(te),G.blending===Cr&&G.transparent===!1?D(vi):D(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let he=G.stencilWrite;a.setTest(he),he&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ue(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(G){_!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),_=G)}function we(G){G!==X0?(fe(i.CULL_FACE),G!==R&&(G===bd?i.cullFace(i.BACK):G===q0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),R=G}function ue(G){G!==P&&(B&&i.lineWidth(G),P=G)}function Ue(G,Re,te){G?(fe(i.POLYGON_OFFSET_FILL),(L!==Re||F!==te)&&(i.polygonOffset(Re,te),L=Re,F=te)):Le(i.POLYGON_OFFSET_FILL)}function Se(G){G?fe(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function C(G){G===void 0&&(G=i.TEXTURE0+V-1),Q!==G&&(i.activeTexture(G),Q=G)}function A(G,Re,te){te===void 0&&(Q===null?te=i.TEXTURE0+V-1:te=Q);let he=ee[te];he===void 0&&(he={type:void 0,texture:void 0},ee[te]=he),(he.type!==G||he.texture!==Re)&&(Q!==te&&(i.activeTexture(te),Q=te),i.bindTexture(G,Re||ye[G]),he.type=G,he.texture=Re)}function k(){let G=ee[Q];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ve(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ge(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ee(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function qe(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function me(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Me(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function We(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ye(G){de.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),de.copy(G))}function De(G){Y.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Y.copy(G))}function lt(G,Re){let te=l.get(Re);te===void 0&&(te=new WeakMap,l.set(Re,te));let he=te.get(G);he===void 0&&(he=i.getUniformBlockIndex(Re,G.name),te.set(G,he))}function Je(G,Re){let he=l.get(Re).get(G);c.get(Re)!==he&&(i.uniformBlockBinding(Re,he,G.__bindingPointIndex),c.set(Re,he))}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,ee={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,S=null,M=null,y=null,T=null,x=null,w=new Ae(0,0,0),E=0,b=!1,_=null,R=null,P=null,L=null,F=null,de.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:fe,disable:Le,bindFramebuffer:He,drawBuffers:Fe,useProgram:Ke,setBlending:D,setMaterial:Ne,setFlipSided:le,setCullFace:we,setLineWidth:ue,setPolygonOffset:Ue,setScissorTest:Se,activeTexture:C,bindTexture:A,unbindTexture:k,compressedTexImage2D:q,compressedTexImage3D:K,texImage2D:Me,texImage3D:We,updateUBOMapping:lt,uniformBlockBinding:Je,texStorage2D:qe,texStorage3D:me,texSubImage2D:Z,texSubImage3D:ve,compressedTexSubImage2D:ge,compressedTexSubImage3D:Ee,scissor:Ye,viewport:De,reset:Pt}}function Mp(i,e,t,n){let s=CM(n);switch(t){case Jp:return i*e;case Qp:return i*e;case em:return i*e*2;case Vu:return i*e/s.components*s.byteLength;case Wu:return i*e/s.components*s.byteLength;case tm:return i*e*2/s.components*s.byteLength;case Xu:return i*e*2/s.components*s.byteLength;case jp:return i*e*3/s.components*s.byteLength;case Yn:return i*e*4/s.components*s.byteLength;case qu:return i*e*4/s.components*s.byteLength;case Ya:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Za:case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wh:case Eh:return Math.max(i,16)*Math.max(e,8)/4;case bh:case Sh:return Math.max(i,8)*Math.max(e,8)/2;case Th:case Ah:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ch:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ih:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ph:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Uh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case zh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Fh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case kh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Bh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Hh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Gh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ja:case Vh:case Wh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case nm:case Xh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case qh:case Yh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function CM(i){switch(i){case Zn:case Kp:return{byteLength:1,components:1};case ko:case Zp:case Hn:return{byteLength:2,components:1};case Hu:case Gu:return{byteLength:2,components:4};case Xs:case Bu:case hi:return{byteLength:4,components:1};case $p:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function IM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ae,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function m(C,A){return d?new OffscreenCanvas(C,A):Bo("canvas")}function v(C,A,k){let q=1,K=Se(C);if((K.width>k||K.height>k)&&(q=k/Math.max(K.width,K.height)),q<1)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!="undefined"&&C instanceof VideoFrame){let Z=Math.floor(q*K.width),ve=Math.floor(q*K.height);u===void 0&&(u=m(Z,ve));let ge=A?m(Z,ve):u;return ge.width=Z,ge.height=ve,ge.getContext("2d").drawImage(C,0,0,Z,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+Z+"x"+ve+")."),ge}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,A,k,q,K=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=A;if(A===i.RED&&(k===i.FLOAT&&(Z=i.R32F),k===i.HALF_FLOAT&&(Z=i.R16F),k===i.UNSIGNED_BYTE&&(Z=i.R8)),A===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.R8UI),k===i.UNSIGNED_SHORT&&(Z=i.R16UI),k===i.UNSIGNED_INT&&(Z=i.R32UI),k===i.BYTE&&(Z=i.R8I),k===i.SHORT&&(Z=i.R16I),k===i.INT&&(Z=i.R32I)),A===i.RG&&(k===i.FLOAT&&(Z=i.RG32F),k===i.HALF_FLOAT&&(Z=i.RG16F),k===i.UNSIGNED_BYTE&&(Z=i.RG8)),A===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RG8UI),k===i.UNSIGNED_SHORT&&(Z=i.RG16UI),k===i.UNSIGNED_INT&&(Z=i.RG32UI),k===i.BYTE&&(Z=i.RG8I),k===i.SHORT&&(Z=i.RG16I),k===i.INT&&(Z=i.RG32I)),A===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),k===i.UNSIGNED_INT&&(Z=i.RGB32UI),k===i.BYTE&&(Z=i.RGB8I),k===i.SHORT&&(Z=i.RGB16I),k===i.INT&&(Z=i.RGB32I)),A===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),k===i.UNSIGNED_INT&&(Z=i.RGBA32UI),k===i.BYTE&&(Z=i.RGBA8I),k===i.SHORT&&(Z=i.RGBA16I),k===i.INT&&(Z=i.RGBA32I)),A===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),A===i.RGBA){let ve=K?Pc:ot.getTransfer(q);k===i.FLOAT&&(Z=i.RGBA32F),k===i.HALF_FLOAT&&(Z=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Z=ve===Et?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(C,A){let k;return C?A===null||A===Xs||A===zr?k=i.DEPTH24_STENCIL8:A===hi?k=i.DEPTH32F_STENCIL8:A===ko&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Xs||A===zr?k=i.DEPTH_COMPONENT24:A===hi?k=i.DEPTH_COMPONENT32F:A===ko&&(k=i.DEPTH_COMPONENT16),k}function T(C,A){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==pn&&C.minFilter!==Cn?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function x(C){let A=C.target;A.removeEventListener("dispose",x),E(A),A.isVideoTexture&&h.delete(A)}function w(C){let A=C.target;A.removeEventListener("dispose",w),_(A)}function E(C){let A=n.get(C);if(A.__webglInit===void 0)return;let k=C.source,q=f.get(k);if(q){let K=q[A.__cacheKey];K.usedTimes--,K.usedTimes===0&&b(C),Object.keys(q).length===0&&f.delete(k)}n.remove(C)}function b(C){let A=n.get(C);i.deleteTexture(A.__webglTexture);let k=C.source,q=f.get(k);delete q[A.__cacheKey],o.memory.textures--}function _(C){let A=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(A.__webglFramebuffer[q]))for(let K=0;K<A.__webglFramebuffer[q].length;K++)i.deleteFramebuffer(A.__webglFramebuffer[q][K]);else i.deleteFramebuffer(A.__webglFramebuffer[q]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[q])}else{if(Array.isArray(A.__webglFramebuffer))for(let q=0;q<A.__webglFramebuffer.length;q++)i.deleteFramebuffer(A.__webglFramebuffer[q]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let q=0;q<A.__webglColorRenderbuffer.length;q++)A.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[q]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let k=C.textures;for(let q=0,K=k.length;q<K;q++){let Z=n.get(k[q]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(k[q])}n.remove(C)}let R=0;function P(){R=0}function L(){let C=R;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),R+=1,C}function F(C){let A=[];return A.push(C.wrapS),A.push(C.wrapT),A.push(C.wrapR||0),A.push(C.magFilter),A.push(C.minFilter),A.push(C.anisotropy),A.push(C.internalFormat),A.push(C.format),A.push(C.type),A.push(C.generateMipmaps),A.push(C.premultiplyAlpha),A.push(C.flipY),A.push(C.unpackAlignment),A.push(C.colorSpace),A.join()}function V(C,A){let k=n.get(C);if(C.isVideoTexture&&ue(C),C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){let q=C.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(k,C,A);return}}t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+A)}function B(C,A){let k=n.get(C);if(C.version>0&&k.__version!==C.version){Y(k,C,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+A)}function H(C,A){let k=n.get(C);if(C.version>0&&k.__version!==C.version){Y(k,C,A);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+A)}function O(C,A){let k=n.get(C);if(C.version>0&&k.__version!==C.version){oe(k,C,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+A)}let Q={[Hi]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[Ws]:i.MIRRORED_REPEAT},ee={[pn]:i.NEAREST,[ku]:i.NEAREST_MIPMAP_NEAREST,[Tr]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[Do]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},ne={[yg]:i.NEVER,[Eg]:i.ALWAYS,[_g]:i.LESS,[rm]:i.LEQUAL,[Mg]:i.EQUAL,[Sg]:i.GEQUAL,[bg]:i.GREATER,[wg]:i.NOTEQUAL};function ce(C,A){if(A.type===hi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Cn||A.magFilter===Do||A.magFilter===Tr||A.magFilter===xi||A.minFilter===Cn||A.minFilter===Do||A.minFilter===Tr||A.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Q[A.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Q[A.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Q[A.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ee[A.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ee[A.minFilter]),A.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ne[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===pn||A.minFilter!==Tr&&A.minFilter!==xi||A.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function de(C,A){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",x));let q=A.source,K=f.get(q);K===void 0&&(K={},f.set(q,K));let Z=F(A);if(Z!==C.__cacheKey){K[Z]===void 0&&(K[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),K[Z].usedTimes++;let ve=K[C.__cacheKey];ve!==void 0&&(K[C.__cacheKey].usedTimes--,ve.usedTimes===0&&b(A)),C.__cacheKey=Z,C.__webglTexture=K[Z].texture}return k}function Y(C,A,k){let q=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(q=i.TEXTURE_3D);let K=de(C,A),Z=A.source;t.bindTexture(q,C.__webglTexture,i.TEXTURE0+k);let ve=n.get(Z);if(Z.version!==ve.__version||K===!0){t.activeTexture(i.TEXTURE0+k);let ge=ot.getPrimaries(ot.workingColorSpace),Ee=A.colorSpace===rs?null:ot.getPrimaries(A.colorSpace),qe=A.colorSpace===rs||ge===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let me=v(A.image,!1,s.maxTextureSize);me=Ue(A,me);let Me=r.convert(A.format,A.colorSpace),We=r.convert(A.type),Ye=M(A.internalFormat,Me,We,A.colorSpace,A.isVideoTexture);ce(q,A);let De,lt=A.mipmaps,Je=A.isVideoTexture!==!0,Pt=ve.__version===void 0||K===!0,G=Z.dataReady,Re=T(A,me);if(A.isDepthTexture)Ye=y(A.format===Fr,A.type),Pt&&(Je?t.texStorage2D(i.TEXTURE_2D,1,Ye,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,Ye,me.width,me.height,0,Me,We,null));else if(A.isDataTexture)if(lt.length>0){Je&&Pt&&t.texStorage2D(i.TEXTURE_2D,Re,Ye,lt[0].width,lt[0].height);for(let te=0,he=lt.length;te<he;te++)De=lt[te],Je?G&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,De.width,De.height,Me,We,De.data):t.texImage2D(i.TEXTURE_2D,te,Ye,De.width,De.height,0,Me,We,De.data);A.generateMipmaps=!1}else Je?(Pt&&t.texStorage2D(i.TEXTURE_2D,Re,Ye,me.width,me.height),G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me.width,me.height,Me,We,me.data)):t.texImage2D(i.TEXTURE_2D,0,Ye,me.width,me.height,0,Me,We,me.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Je&&Pt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Ye,lt[0].width,lt[0].height,me.depth);for(let te=0,he=lt.length;te<he;te++)if(De=lt[te],A.format!==Yn)if(Me!==null)if(Je){if(G)if(A.layerUpdates.size>0){let Pe=Mp(De.width,De.height,A.format,A.type);for(let Ce of A.layerUpdates){let tt=De.data.subarray(Ce*Pe/De.data.BYTES_PER_ELEMENT,(Ce+1)*Pe/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,Ce,De.width,De.height,1,Me,tt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,De.width,De.height,me.depth,Me,De.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,Ye,De.width,De.height,me.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Je?G&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,De.width,De.height,me.depth,Me,We,De.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,Ye,De.width,De.height,me.depth,0,Me,We,De.data)}else{Je&&Pt&&t.texStorage2D(i.TEXTURE_2D,Re,Ye,lt[0].width,lt[0].height);for(let te=0,he=lt.length;te<he;te++)De=lt[te],A.format!==Yn?Me!==null?Je?G&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,De.width,De.height,Me,De.data):t.compressedTexImage2D(i.TEXTURE_2D,te,Ye,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?G&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,De.width,De.height,Me,We,De.data):t.texImage2D(i.TEXTURE_2D,te,Ye,De.width,De.height,0,Me,We,De.data)}else if(A.isDataArrayTexture)if(Je){if(Pt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Ye,me.width,me.height,me.depth),G)if(A.layerUpdates.size>0){let te=Mp(me.width,me.height,A.format,A.type);for(let he of A.layerUpdates){let Pe=me.data.subarray(he*te/me.data.BYTES_PER_ELEMENT,(he+1)*te/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,me.width,me.height,1,Me,We,Pe)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Me,We,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ye,me.width,me.height,me.depth,0,Me,We,me.data);else if(A.isData3DTexture)Je?(Pt&&t.texStorage3D(i.TEXTURE_3D,Re,Ye,me.width,me.height,me.depth),G&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Me,We,me.data)):t.texImage3D(i.TEXTURE_3D,0,Ye,me.width,me.height,me.depth,0,Me,We,me.data);else if(A.isFramebufferTexture){if(Pt)if(Je)t.texStorage2D(i.TEXTURE_2D,Re,Ye,me.width,me.height);else{let te=me.width,he=me.height;for(let Pe=0;Pe<Re;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,Ye,te,he,0,Me,We,null),te>>=1,he>>=1}}else if(lt.length>0){if(Je&&Pt){let te=Se(lt[0]);t.texStorage2D(i.TEXTURE_2D,Re,Ye,te.width,te.height)}for(let te=0,he=lt.length;te<he;te++)De=lt[te],Je?G&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Me,We,De):t.texImage2D(i.TEXTURE_2D,te,Ye,Me,We,De);A.generateMipmaps=!1}else if(Je){if(Pt){let te=Se(me);t.texStorage2D(i.TEXTURE_2D,Re,Ye,te.width,te.height)}G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,We,me)}else t.texImage2D(i.TEXTURE_2D,0,Ye,Me,We,me);g(A)&&p(q),ve.__version=Z.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function oe(C,A,k){if(A.image.length!==6)return;let q=de(C,A),K=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+k);let Z=n.get(K);if(K.version!==Z.__version||q===!0){t.activeTexture(i.TEXTURE0+k);let ve=ot.getPrimaries(ot.workingColorSpace),ge=A.colorSpace===rs?null:ot.getPrimaries(A.colorSpace),Ee=A.colorSpace===rs||ve===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let qe=A.isCompressedTexture||A.image[0].isCompressedTexture,me=A.image[0]&&A.image[0].isDataTexture,Me=[];for(let he=0;he<6;he++)!qe&&!me?Me[he]=v(A.image[he],!0,s.maxCubemapSize):Me[he]=me?A.image[he].image:A.image[he],Me[he]=Ue(A,Me[he]);let We=Me[0],Ye=r.convert(A.format,A.colorSpace),De=r.convert(A.type),lt=M(A.internalFormat,Ye,De,A.colorSpace),Je=A.isVideoTexture!==!0,Pt=Z.__version===void 0||q===!0,G=K.dataReady,Re=T(A,We);ce(i.TEXTURE_CUBE_MAP,A);let te;if(qe){Je&&Pt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,lt,We.width,We.height);for(let he=0;he<6;he++){te=Me[he].mipmaps;for(let Pe=0;Pe<te.length;Pe++){let Ce=te[Pe];A.format!==Yn?Ye!==null?Je?G&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe,0,0,Ce.width,Ce.height,Ye,Ce.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe,lt,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe,0,0,Ce.width,Ce.height,Ye,De,Ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe,lt,Ce.width,Ce.height,0,Ye,De,Ce.data)}}}else{if(te=A.mipmaps,Je&&Pt){te.length>0&&Re++;let he=Se(Me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,lt,he.width,he.height)}for(let he=0;he<6;he++)if(me){Je?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Me[he].width,Me[he].height,Ye,De,Me[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,lt,Me[he].width,Me[he].height,0,Ye,De,Me[he].data);for(let Pe=0;Pe<te.length;Pe++){let tt=te[Pe].image[he].image;Je?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe+1,0,0,tt.width,tt.height,Ye,De,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe+1,lt,tt.width,tt.height,0,Ye,De,tt.data)}}else{Je?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ye,De,Me[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,lt,Ye,De,Me[he]);for(let Pe=0;Pe<te.length;Pe++){let Ce=te[Pe];Je?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe+1,0,0,Ye,De,Ce.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe+1,lt,Ye,De,Ce.image[he])}}}g(A)&&p(i.TEXTURE_CUBE_MAP),Z.__version=K.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function ye(C,A,k,q,K,Z){let ve=r.convert(k.format,k.colorSpace),ge=r.convert(k.type),Ee=M(k.internalFormat,ve,ge,k.colorSpace),qe=n.get(A),me=n.get(k);if(me.__renderTarget=A,!qe.__hasExternalTextures){let Me=Math.max(1,A.width>>Z),We=Math.max(1,A.height>>Z);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,Z,Ee,Me,We,A.depth,0,ve,ge,null):t.texImage2D(K,Z,Ee,Me,We,0,ve,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),we(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,K,me.__webglTexture,0,le(A)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,K,me.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(C,A,k){if(i.bindRenderbuffer(i.RENDERBUFFER,C),A.depthBuffer){let q=A.depthTexture,K=q&&q.isDepthTexture?q.type:null,Z=y(A.stencilBuffer,K),ve=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=le(A);we(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,Z,A.width,A.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,Z,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Z,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,C)}else{let q=A.textures;for(let K=0;K<q.length;K++){let Z=q[K],ve=r.convert(Z.format,Z.colorSpace),ge=r.convert(Z.type),Ee=M(Z.internalFormat,ve,ge,Z.colorSpace),qe=le(A);k&&we(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,Ee,A.width,A.height):we(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe,Ee,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(C,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(A.depthTexture);q.__renderTarget=A,(!q.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),V(A.depthTexture,0);let K=q.__webglTexture,Z=le(A);if(A.depthTexture.format===Ir)we(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(A.depthTexture.format===Fr)we(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function He(C){let A=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==C.depthTexture){let q=C.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),q){let K=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,q.removeEventListener("dispose",K)};q.addEventListener("dispose",K),A.__depthDisposeCallback=K}A.__boundDepthTexture=q}if(C.depthTexture&&!A.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Le(A.__webglFramebuffer,C)}else if(k){A.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[q]),A.__webglDepthbuffer[q]===void 0)A.__webglDepthbuffer[q]=i.createRenderbuffer(),fe(A.__webglDepthbuffer[q],C,!1);else{let K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=A.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),fe(A.__webglDepthbuffer,C,!1);else{let q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,K)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(C,A,k){let q=n.get(C);A!==void 0&&ye(q.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&He(C)}function Ke(C){let A=C.texture,k=n.get(C),q=n.get(A);C.addEventListener("dispose",w);let K=C.textures,Z=C.isWebGLCubeRenderTarget===!0,ve=K.length>1;if(ve||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=A.version,o.memory.textures++),Z){k.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(A.mipmaps&&A.mipmaps.length>0){k.__webglFramebuffer[ge]=[];for(let Ee=0;Ee<A.mipmaps.length;Ee++)k.__webglFramebuffer[ge][Ee]=i.createFramebuffer()}else k.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){k.__webglFramebuffer=[];for(let ge=0;ge<A.mipmaps.length;ge++)k.__webglFramebuffer[ge]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ve)for(let ge=0,Ee=K.length;ge<Ee;ge++){let qe=n.get(K[ge]);qe.__webglTexture===void 0&&(qe.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&we(C)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ge=0;ge<K.length;ge++){let Ee=K[ge];k.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ge]);let qe=r.convert(Ee.format,Ee.colorSpace),me=r.convert(Ee.type),Me=M(Ee.internalFormat,qe,me,Ee.colorSpace,C.isXRRenderTarget===!0),We=le(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,We,Me,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,k.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(k.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),ce(i.TEXTURE_CUBE_MAP,A);for(let ge=0;ge<6;ge++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ee=0;Ee<A.mipmaps.length;Ee++)ye(k.__webglFramebuffer[ge][Ee],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee);else ye(k.__webglFramebuffer[ge],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);g(A)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let ge=0,Ee=K.length;ge<Ee;ge++){let qe=K[ge],me=n.get(qe);t.bindTexture(i.TEXTURE_2D,me.__webglTexture),ce(i.TEXTURE_2D,qe),ye(k.__webglFramebuffer,C,qe,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,0),g(qe)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ge=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,q.__webglTexture),ce(ge,A),A.mipmaps&&A.mipmaps.length>0)for(let Ee=0;Ee<A.mipmaps.length;Ee++)ye(k.__webglFramebuffer[Ee],C,A,i.COLOR_ATTACHMENT0,ge,Ee);else ye(k.__webglFramebuffer,C,A,i.COLOR_ATTACHMENT0,ge,0);g(A)&&p(ge),t.unbindTexture()}C.depthBuffer&&He(C)}function se(C){let A=C.textures;for(let k=0,q=A.length;k<q;k++){let K=A[k];if(g(K)){let Z=S(C),ve=n.get(K).__webglTexture;t.bindTexture(Z,ve),p(Z),t.unbindTexture()}}}let xe=[],D=[];function Ne(C){if(C.samples>0){if(we(C)===!1){let A=C.textures,k=C.width,q=C.height,K=i.COLOR_BUFFER_BIT,Z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(C),ge=A.length>1;if(ge)for(let Ee=0;Ee<A.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ee=0;Ee<A.length;Ee++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Ee]);let qe=n.get(A[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qe,0)}i.blitFramebuffer(0,0,k,q,0,0,k,q,K,i.NEAREST),c===!0&&(xe.length=0,D.length=0,xe.push(i.COLOR_ATTACHMENT0+Ee),C.depthBuffer&&C.resolveDepthBuffer===!1&&(xe.push(Z),D.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let Ee=0;Ee<A.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Ee]);let qe=n.get(A[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let A=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function le(C){return Math.min(s.maxSamples,C.samples)}function we(C){let A=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ue(C){let A=o.render.frame;h.get(C)!==A&&(h.set(C,A),C.update())}function Ue(C,A){let k=C.colorSpace,q=C.format,K=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==gn&&k!==rs&&(ot.getTransfer(k)===Et?(q!==Yn||K!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),A}function Se(C){return typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame!="undefined"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=P,this.setTexture2D=V,this.setTexture2DArray=B,this.setTexture3D=H,this.setTextureCube=O,this.rebindTextures=Fe,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=we}function PM(i,e){function t(n,s=rs){let r,o=ot.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===Hu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$p)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kp)return i.BYTE;if(n===Zp)return i.SHORT;if(n===ko)return i.UNSIGNED_SHORT;if(n===Bu)return i.INT;if(n===Xs)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===Hn)return i.HALF_FLOAT;if(n===Jp)return i.ALPHA;if(n===jp)return i.RGB;if(n===Yn)return i.RGBA;if(n===Qp)return i.LUMINANCE;if(n===em)return i.LUMINANCE_ALPHA;if(n===Ir)return i.DEPTH_COMPONENT;if(n===Fr)return i.DEPTH_STENCIL;if(n===Vu)return i.RED;if(n===Wu)return i.RED_INTEGER;if(n===tm)return i.RG;if(n===Xu)return i.RG_INTEGER;if(n===qu)return i.RGBA_INTEGER;if(n===Ya||n===Ka||n===Za||n===$a)if(o===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bh||n===wh||n===Sh||n===Eh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Eh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Th||n===Ah||n===Rh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Th||n===Ah)return o===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ch||n===Ih||n===Ph||n===Lh||n===Dh||n===Nh||n===Uh||n===zh||n===Fh||n===Oh||n===kh||n===Bh||n===Hh||n===Gh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ch)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ih)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ph)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gh)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ja||n===Vh||n===Wh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ja)return o===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nm||n===Xh||n===qh||n===Yh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ja)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var cu=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ut=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},LM={type:"move"},zo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(LM)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},DM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,NM=`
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

}`,lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new cn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ut({vertexShader:DM,fragmentShader:NM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new re(new Dt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hu=class extends ls{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,v=new lu,g=t.getContextAttributes(),p=null,S=null,M=[],y=[],T=new ae,x=null,w=new on;w.viewport=new gt;let E=new on;E.viewport=new gt;let b=[w,E],_=new cu,R=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let oe=M[Y];return oe===void 0&&(oe=new zo,M[Y]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Y){let oe=M[Y];return oe===void 0&&(oe=new zo,M[Y]=oe),oe.getGripSpace()},this.getHand=function(Y){let oe=M[Y];return oe===void 0&&(oe=new zo,M[Y]=oe),oe.getHandSpace()};function L(Y){let oe=y.indexOf(Y.inputSource);if(oe===-1)return;let ye=M[oe];ye!==void 0&&(ye.update(Y.inputSource,Y.frame,l||o),ye.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",V);for(let Y=0;Y<M.length;Y++){let oe=y[Y];oe!==null&&(y[Y]=null,M[Y].disconnect(oe))}R=null,P=null,v.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,S=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",F),s.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(T),s.renderState.layers===void 0){let oe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new xn(d.framebufferWidth,d.framebufferHeight,{format:Yn,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let oe=null,ye=null,fe=null;g.depth&&(fe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=g.stencil?Fr:Ir,ye=g.stencil?zr:Xs);let Le={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(Le),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new xn(f.textureWidth,f.textureHeight,{format:Yn,type:Zn,depthTexture:new oc(f.textureWidth,f.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),de.setContext(s),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(Y){for(let oe=0;oe<Y.removed.length;oe++){let ye=Y.removed[oe],fe=y.indexOf(ye);fe>=0&&(y[fe]=null,M[fe].disconnect(ye))}for(let oe=0;oe<Y.added.length;oe++){let ye=Y.added[oe],fe=y.indexOf(ye);if(fe===-1){for(let He=0;He<M.length;He++)if(He>=y.length){y.push(ye),fe=He;break}else if(y[He]===null){y[He]=ye,fe=He;break}if(fe===-1)break}let Le=M[fe];Le&&Le.connect(ye)}}let B=new N,H=new N;function O(Y,oe,ye){B.setFromMatrixPosition(oe.matrixWorld),H.setFromMatrixPosition(ye.matrixWorld);let fe=B.distanceTo(H),Le=oe.projectionMatrix.elements,He=ye.projectionMatrix.elements,Fe=Le[14]/(Le[10]-1),Ke=Le[14]/(Le[10]+1),se=(Le[9]+1)/Le[5],xe=(Le[9]-1)/Le[5],D=(Le[8]-1)/Le[0],Ne=(He[8]+1)/He[0],le=Fe*D,we=Fe*Ne,ue=fe/(-D+Ne),Ue=ue*-D;if(oe.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ue),Y.translateZ(ue),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Le[10]===-1)Y.projectionMatrix.copy(oe.projectionMatrix),Y.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let Se=Fe+ue,C=Ke+ue,A=le-Ue,k=we+(fe-Ue),q=se*Ke/C*Se,K=xe*Ke/C*Se;Y.projectionMatrix.makePerspective(A,k,q,K,Se,C),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Q(Y,oe){oe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(oe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let oe=Y.near,ye=Y.far;v.texture!==null&&(v.depthNear>0&&(oe=v.depthNear),v.depthFar>0&&(ye=v.depthFar)),_.near=E.near=w.near=oe,_.far=E.far=w.far=ye,(R!==_.near||P!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),R=_.near,P=_.far),w.layers.mask=Y.layers.mask|2,E.layers.mask=Y.layers.mask|4,_.layers.mask=w.layers.mask|E.layers.mask;let fe=Y.parent,Le=_.cameras;Q(_,fe);for(let He=0;He<Le.length;He++)Q(Le[He],fe);Le.length===2?O(_,w,E):_.projectionMatrix.copy(w.projectionMatrix),ee(Y,_,fe)};function ee(Y,oe,ye){ye===null?Y.matrix.copy(oe.matrixWorld):(Y.matrix.copy(ye.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(oe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(oe.projectionMatrix),Y.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Br*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let ne=null;function ce(Y,oe){if(h=oe.getViewerPose(l||o),m=oe,h!==null){let ye=h.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let fe=!1;ye.length!==_.cameras.length&&(_.cameras.length=0,fe=!0);for(let He=0;He<ye.length;He++){let Fe=ye[He],Ke=null;if(d!==null)Ke=d.getViewport(Fe);else{let xe=u.getViewSubImage(f,Fe);Ke=xe.viewport,He===0&&(e.setRenderTargetTextures(S,xe.colorTexture,f.ignoreDepthValues?void 0:xe.depthStencilTexture),e.setRenderTarget(S))}let se=b[He];se===void 0&&(se=new on,se.layers.enable(He),se.viewport=new gt,b[He]=se),se.matrix.fromArray(Fe.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Fe.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),He===0&&(_.matrix.copy(se.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),fe===!0&&_.cameras.push(se)}let Le=s.enabledFeatures;if(Le&&Le.includes("depth-sensing")){let He=u.getDepthInformation(ye[0]);He&&He.isValid&&He.texture&&v.init(e,He,s.renderState)}}for(let ye=0;ye<M.length;ye++){let fe=y[ye],Le=M[ye];fe!==null&&Le!==void 0&&Le.update(fe,oe,l||o)}ne&&ne(Y,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),m=null}let de=new lm;de.setAnimationLoop(ce),this.setAnimationLoop=function(Y){ne=Y},this.dispose=function(){}}},ks=new ln,UM=new Xe;function zM(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,cm(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,S,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,S,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===an&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===an&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let S=e.get(p),M=S.envMap,y=S.envMapRotation;M&&(g.envMap.value=M,ks.copy(y),ks.x*=-1,ks.y*=-1,ks.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),g.envMapRotation.value.setFromMatrix4(UM.makeRotationFromEuler(ks)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,S,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let S=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function FM(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,M){let y=M.program;n.uniformBlockBinding(S,y)}function l(S,M){let y=s[S.id];y===void 0&&(m(S),y=h(S),s[S.id]=y,S.addEventListener("dispose",g));let T=M.program;n.updateUBOMapping(S,T);let x=e.render.frame;r[S.id]!==x&&(f(S),r[S.id]=x)}function h(S){let M=u();S.__bindingPointIndex=M;let y=i.createBuffer(),T=S.__size,x=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,T,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let M=s[S.id],y=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let x=0,w=y.length;x<w;x++){let E=Array.isArray(y[x])?y[x]:[y[x]];for(let b=0,_=E.length;b<_;b++){let R=E[b];if(d(R,x,b,T)===!0){let P=R.__offset,L=Array.isArray(R.value)?R.value:[R.value],F=0;for(let V=0;V<L.length;V++){let B=L[V],H=v(B);typeof B=="number"||typeof B=="boolean"?(R.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,P+F,R.__data)):B.isMatrix3?(R.__data[0]=B.elements[0],R.__data[1]=B.elements[1],R.__data[2]=B.elements[2],R.__data[3]=0,R.__data[4]=B.elements[3],R.__data[5]=B.elements[4],R.__data[6]=B.elements[5],R.__data[7]=0,R.__data[8]=B.elements[6],R.__data[9]=B.elements[7],R.__data[10]=B.elements[8],R.__data[11]=0):(B.toArray(R.__data,F),F+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,M,y,T){let x=S.value,w=M+"_"+y;if(T[w]===void 0)return typeof x=="number"||typeof x=="boolean"?T[w]=x:T[w]=x.clone(),!0;{let E=T[w];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return T[w]=x,!0}else if(E.equals(x)===!1)return E.copy(x),!0}return!1}function m(S){let M=S.uniforms,y=0,T=16;for(let w=0,E=M.length;w<E;w++){let b=Array.isArray(M[w])?M[w]:[M[w]];for(let _=0,R=b.length;_<R;_++){let P=b[_],L=Array.isArray(P.value)?P.value:[P.value];for(let F=0,V=L.length;F<V;F++){let B=L[F],H=v(B),O=y%T,Q=O%H.boundary,ee=O+Q;y+=Q,ee!==0&&T-ee<H.storage&&(y+=T-ee),P.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=H.storage}}}let x=y%T;return x>0&&(y+=T-x),S.__size=y,S.__cache={},this}function v(S){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function g(S){let M=S.target;M.removeEventListener("dispose",g);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ac=class{constructor(e={}){let{canvas:t=Gg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,S=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_t,this.toneMapping=as,this.toneMappingExposure=1;let y=this,T=!1,x=0,w=0,E=null,b=-1,_=null,R=new gt,P=new gt,L=null,F=new Ae(0),V=0,B=t.width,H=t.height,O=1,Q=null,ee=null,ne=new gt(0,0,B,H),ce=new gt(0,0,B,H),de=!1,Y=new Ho,oe=!1,ye=!1,fe=new Xe,Le=new Xe,He=new N,Fe=new gt,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function xe(){return E===null?O:1}let D=n;function Ne(I,W){return t.getContext(I,W)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Du}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),D===null){let W="webgl2";if(D=Ne(W,I),D===null)throw Ne(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let le,we,ue,Ue,Se,C,A,k,q,K,Z,ve,ge,Ee,qe,me,Me,We,Ye,De,lt,Je,Pt,G;function Re(){le=new Qy(D),le.init(),Je=new PM(D,le),we=new Yy(D,le,e,Je),ue=new RM(D,le),we.reverseDepthBuffer&&f&&ue.buffers.depth.setReversed(!0),Ue=new n_(D),Se=new mM,C=new IM(D,le,ue,Se,we,Je,Ue),A=new Zy(y),k=new jy(y),q=new lx(D),Pt=new Xy(D,q),K=new e_(D,q,Ue,Pt),Z=new s_(D,K,q,Ue),Ye=new i_(D,we,C),me=new Ky(Se),ve=new pM(y,A,k,le,we,Pt,me),ge=new zM(y,Se),Ee=new xM,qe=new wM(le),We=new Wy(y,A,k,ue,Z,d,c),Me=new TM(y,Z,we),G=new FM(D,Ue,we,ue),De=new qy(D,le,Ue),lt=new t_(D,le,Ue),Ue.programs=ve.programs,y.capabilities=we,y.extensions=le,y.properties=Se,y.renderLists=Ee,y.shadowMap=Me,y.state=ue,y.info=Ue}Re();let te=new hu(y,D);this.xr=te,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let I=le.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=le.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(I){I!==void 0&&(O=I,this.setSize(B,H,!1))},this.getSize=function(I){return I.set(B,H)},this.setSize=function(I,W,$=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=I,H=W,t.width=Math.floor(I*O),t.height=Math.floor(W*O),$===!0&&(t.style.width=I+"px",t.style.height=W+"px"),this.setViewport(0,0,I,W)},this.getDrawingBufferSize=function(I){return I.set(B*O,H*O).floor()},this.setDrawingBufferSize=function(I,W,$){B=I,H=W,O=$,t.width=Math.floor(I*$),t.height=Math.floor(W*$),this.setViewport(0,0,I,W)},this.getCurrentViewport=function(I){return I.copy(R)},this.getViewport=function(I){return I.copy(ne)},this.setViewport=function(I,W,$,j){I.isVector4?ne.set(I.x,I.y,I.z,I.w):ne.set(I,W,$,j),ue.viewport(R.copy(ne).multiplyScalar(O).round())},this.getScissor=function(I){return I.copy(ce)},this.setScissor=function(I,W,$,j){I.isVector4?ce.set(I.x,I.y,I.z,I.w):ce.set(I,W,$,j),ue.scissor(P.copy(ce).multiplyScalar(O).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(I){ue.setScissorTest(de=I)},this.setOpaqueSort=function(I){Q=I},this.setTransparentSort=function(I){ee=I},this.getClearColor=function(I){return I.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor.apply(We,arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha.apply(We,arguments)},this.clear=function(I=!0,W=!0,$=!0){let j=0;if(I){let X=!1;if(E!==null){let _e=E.texture.format;X=_e===qu||_e===Xu||_e===Wu}if(X){let _e=E.texture.type,Ie=_e===Zn||_e===Xs||_e===ko||_e===zr||_e===Hu||_e===Gu,Oe=We.getClearColor(),ke=We.getClearAlpha(),je=Oe.r,nt=Oe.g,Be=Oe.b;Ie?(m[0]=je,m[1]=nt,m[2]=Be,m[3]=ke,D.clearBufferuiv(D.COLOR,0,m)):(v[0]=je,v[1]=nt,v[2]=Be,v[3]=ke,D.clearBufferiv(D.COLOR,0,v))}else j|=D.COLOR_BUFFER_BIT}W&&(j|=D.DEPTH_BUFFER_BIT),$&&(j|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),Ee.dispose(),qe.dispose(),Se.dispose(),A.dispose(),k.dispose(),Z.dispose(),Pt.dispose(),G.dispose(),ve.dispose(),te.dispose(),te.removeEventListener("sessionstart",pd),te.removeEventListener("sessionend",md),Ds.stop()};function he(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let I=Ue.autoReset,W=Me.enabled,$=Me.autoUpdate,j=Me.needsUpdate,X=Me.type;Re(),Ue.autoReset=I,Me.enabled=W,Me.autoUpdate=$,Me.needsUpdate=j,Me.type=X}function Ce(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function tt(I){let W=I.target;W.removeEventListener("dispose",tt),Kt(W)}function Kt(I){vn(I),Se.remove(I)}function vn(I){let W=Se.get(I).programs;W!==void 0&&(W.forEach(function($){ve.releaseProgram($)}),I.isShaderMaterial&&ve.releaseShaderCache(I))}this.renderBufferDirect=function(I,W,$,j,X,_e){W===null&&(W=Ke);let Ie=X.isMesh&&X.matrixWorld.determinant()<0,Oe=G0(I,W,$,j,X);ue.setMaterial(j,Ie);let ke=$.index,je=1;if(j.wireframe===!0){if(ke=K.getWireframeAttribute($),ke===void 0)return;je=2}let nt=$.drawRange,Be=$.attributes.position,vt=nt.start*je,zt=(nt.start+nt.count)*je;_e!==null&&(vt=Math.max(vt,_e.start*je),zt=Math.min(zt,(_e.start+_e.count)*je)),ke!==null?(vt=Math.max(vt,0),zt=Math.min(zt,ke.count)):Be!=null&&(vt=Math.max(vt,0),zt=Math.min(zt,Be.count));let kt=zt-vt;if(kt<0||kt===1/0)return;Pt.setup(X,j,Oe,$,ke);let Rn,wt=De;if(ke!==null&&(Rn=q.get(ke),wt=lt,wt.setIndex(Rn)),X.isMesh)j.wireframe===!0?(ue.setLineWidth(j.wireframeLinewidth*xe()),wt.setMode(D.LINES)):wt.setMode(D.TRIANGLES);else if(X.isLine){let Ge=j.linewidth;Ge===void 0&&(Ge=1),ue.setLineWidth(Ge*xe()),X.isLineSegments?wt.setMode(D.LINES):X.isLineLoop?wt.setMode(D.LINE_LOOP):wt.setMode(D.LINE_STRIP)}else X.isPoints?wt.setMode(D.POINTS):X.isSprite&&wt.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)wt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))wt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ge=X._multiDrawStarts,Ci=X._multiDrawCounts,St=X._multiDrawCount,ri=ke?q.get(ke).bytesPerElement:1,hr=Se.get(j).currentProgram.getUniforms();for(let Un=0;Un<St;Un++)hr.setValue(D,"_gl_DrawID",Un),wt.render(Ge[Un]/ri,Ci[Un])}else if(X.isInstancedMesh)wt.renderInstances(vt,kt,X.count);else if($.isInstancedBufferGeometry){let Ge=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ci=Math.min($.instanceCount,Ge);wt.renderInstances(vt,kt,Ci)}else wt.render(vt,kt)};function Rt(I,W,$){I.transparent===!0&&I.side===Lt&&I.forceSinglePass===!1?(I.side=an,I.needsUpdate=!0,ga(I,W,$),I.side=yi,I.needsUpdate=!0,ga(I,W,$),I.side=Lt):ga(I,W,$)}this.compile=function(I,W,$=null){$===null&&($=I),p=qe.get($),p.init(W),M.push(p),$.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),I!==$&&I.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let j=new Set;return I.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let _e=X.material;if(_e)if(Array.isArray(_e))for(let Ie=0;Ie<_e.length;Ie++){let Oe=_e[Ie];Rt(Oe,$,X),j.add(Oe)}else Rt(_e,$,X),j.add(_e)}),M.pop(),p=null,j},this.compileAsync=function(I,W,$=null){let j=this.compile(I,W,$);return new Promise(X=>{function _e(){if(j.forEach(function(Ie){Se.get(Ie).currentProgram.isReady()&&j.delete(Ie)}),j.size===0){X(I);return}setTimeout(_e,10)}le.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let si=null;function Ri(I){si&&si(I)}function pd(){Ds.stop()}function md(){Ds.start()}let Ds=new lm;Ds.setAnimationLoop(Ri),typeof self!="undefined"&&Ds.setContext(self),this.setAnimationLoop=function(I){si=I,te.setAnimationLoop(I),I===null?Ds.stop():Ds.start()},te.addEventListener("sessionstart",pd),te.addEventListener("sessionend",md),this.render=function(I,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(W),W=te.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,W,E),p=qe.get(I,M.length),p.init(W),M.push(p),Le.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Y.setFromProjectionMatrix(Le),ye=this.localClippingEnabled,oe=me.init(this.clippingPlanes,ye),g=Ee.get(I,S.length),g.init(),S.push(g),te.enabled===!0&&te.isPresenting===!0){let _e=y.xr.getDepthSensingMesh();_e!==null&&Cl(_e,W,-1/0,y.sortObjects)}Cl(I,W,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(Q,ee),se=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,se&&We.addToRenderList(g,I),this.info.render.frame++,oe===!0&&me.beginShadows();let $=p.state.shadowsArray;Me.render($,I,W),oe===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=g.opaque,X=g.transmissive;if(p.setupLights(),W.isArrayCamera){let _e=W.cameras;if(X.length>0)for(let Ie=0,Oe=_e.length;Ie<Oe;Ie++){let ke=_e[Ie];xd(j,X,I,ke)}se&&We.render(I);for(let Ie=0,Oe=_e.length;Ie<Oe;Ie++){let ke=_e[Ie];gd(g,I,ke,ke.viewport)}}else X.length>0&&xd(j,X,I,W),se&&We.render(I),gd(g,I,W);E!==null&&(C.updateMultisampleRenderTarget(E),C.updateRenderTargetMipmap(E)),I.isScene===!0&&I.onAfterRender(y,I,W),Pt.resetDefaultState(),b=-1,_=null,M.pop(),M.length>0?(p=M[M.length-1],oe===!0&&me.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function Cl(I,W,$,j){if(I.visible===!1)return;if(I.layers.test(W.layers)){if(I.isGroup)$=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(W);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Y.intersectsSprite(I)){j&&Fe.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Le);let Ie=Z.update(I),Oe=I.material;Oe.visible&&g.push(I,Ie,Oe,$,Fe.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Y.intersectsObject(I))){let Ie=Z.update(I),Oe=I.material;if(j&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Fe.copy(I.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Fe.copy(Ie.boundingSphere.center)),Fe.applyMatrix4(I.matrixWorld).applyMatrix4(Le)),Array.isArray(Oe)){let ke=Ie.groups;for(let je=0,nt=ke.length;je<nt;je++){let Be=ke[je],vt=Oe[Be.materialIndex];vt&&vt.visible&&g.push(I,Ie,vt,$,Fe.z,Be)}}else Oe.visible&&g.push(I,Ie,Oe,$,Fe.z,null)}}let _e=I.children;for(let Ie=0,Oe=_e.length;Ie<Oe;Ie++)Cl(_e[Ie],W,$,j)}function gd(I,W,$,j){let X=I.opaque,_e=I.transmissive,Ie=I.transparent;p.setupLightsView($),oe===!0&&me.setGlobalState(y.clippingPlanes,$),j&&ue.viewport(R.copy(j)),X.length>0&&ma(X,W,$),_e.length>0&&ma(_e,W,$),Ie.length>0&&ma(Ie,W,$),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function xd(I,W,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new xn(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?Hn:Zn,minFilter:xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let _e=p.state.transmissionRenderTarget[j.id],Ie=j.viewport||R;_e.setSize(Ie.z,Ie.w);let Oe=y.getRenderTarget();y.setRenderTarget(_e),y.getClearColor(F),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),se&&We.render($);let ke=y.toneMapping;y.toneMapping=as;let je=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),oe===!0&&me.setGlobalState(y.clippingPlanes,j),ma(I,$,j),C.updateMultisampleRenderTarget(_e),C.updateRenderTargetMipmap(_e),le.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let Be=0,vt=W.length;Be<vt;Be++){let zt=W[Be],kt=zt.object,Rn=zt.geometry,wt=zt.material,Ge=zt.group;if(wt.side===Lt&&kt.layers.test(j.layers)){let Ci=wt.side;wt.side=an,wt.needsUpdate=!0,vd(kt,$,j,Rn,wt,Ge),wt.side=Ci,wt.needsUpdate=!0,nt=!0}}nt===!0&&(C.updateMultisampleRenderTarget(_e),C.updateRenderTargetMipmap(_e))}y.setRenderTarget(Oe),y.setClearColor(F,V),je!==void 0&&(j.viewport=je),y.toneMapping=ke}function ma(I,W,$){let j=W.isScene===!0?W.overrideMaterial:null;for(let X=0,_e=I.length;X<_e;X++){let Ie=I[X],Oe=Ie.object,ke=Ie.geometry,je=j===null?Ie.material:j,nt=Ie.group;Oe.layers.test($.layers)&&vd(Oe,W,$,ke,je,nt)}}function vd(I,W,$,j,X,_e){I.onBeforeRender(y,W,$,j,X,_e),I.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),X.onBeforeRender(y,W,$,j,I,_e),X.transparent===!0&&X.side===Lt&&X.forceSinglePass===!1?(X.side=an,X.needsUpdate=!0,y.renderBufferDirect($,W,j,X,I,_e),X.side=yi,X.needsUpdate=!0,y.renderBufferDirect($,W,j,X,I,_e),X.side=Lt):y.renderBufferDirect($,W,j,X,I,_e),I.onAfterRender(y,W,$,j,X,_e)}function ga(I,W,$){W.isScene!==!0&&(W=Ke);let j=Se.get(I),X=p.state.lights,_e=p.state.shadowsArray,Ie=X.state.version,Oe=ve.getParameters(I,X.state,_e,W,$),ke=ve.getProgramCacheKey(Oe),je=j.programs;j.environment=I.isMeshStandardMaterial?W.environment:null,j.fog=W.fog,j.envMap=(I.isMeshStandardMaterial?k:A).get(I.envMap||j.environment),j.envMapRotation=j.environment!==null&&I.envMap===null?W.environmentRotation:I.envMapRotation,je===void 0&&(I.addEventListener("dispose",tt),je=new Map,j.programs=je);let nt=je.get(ke);if(nt!==void 0){if(j.currentProgram===nt&&j.lightsStateVersion===Ie)return _d(I,Oe),nt}else Oe.uniforms=ve.getUniforms(I),I.onBeforeCompile(Oe,y),nt=ve.acquireProgram(Oe,ke),je.set(ke,nt),j.uniforms=Oe.uniforms;let Be=j.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Be.clippingPlanes=me.uniform),_d(I,Oe),j.needsLights=W0(I),j.lightsStateVersion=Ie,j.needsLights&&(Be.ambientLightColor.value=X.state.ambient,Be.lightProbe.value=X.state.probe,Be.directionalLights.value=X.state.directional,Be.directionalLightShadows.value=X.state.directionalShadow,Be.spotLights.value=X.state.spot,Be.spotLightShadows.value=X.state.spotShadow,Be.rectAreaLights.value=X.state.rectArea,Be.ltc_1.value=X.state.rectAreaLTC1,Be.ltc_2.value=X.state.rectAreaLTC2,Be.pointLights.value=X.state.point,Be.pointLightShadows.value=X.state.pointShadow,Be.hemisphereLights.value=X.state.hemi,Be.directionalShadowMap.value=X.state.directionalShadowMap,Be.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Be.spotShadowMap.value=X.state.spotShadowMap,Be.spotLightMatrix.value=X.state.spotLightMatrix,Be.spotLightMap.value=X.state.spotLightMap,Be.pointShadowMap.value=X.state.pointShadowMap,Be.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=nt,j.uniformsList=null,nt}function yd(I){if(I.uniformsList===null){let W=I.currentProgram.getUniforms();I.uniformsList=Lr.seqWithValue(W.seq,I.uniforms)}return I.uniformsList}function _d(I,W){let $=Se.get(I);$.outputColorSpace=W.outputColorSpace,$.batching=W.batching,$.batchingColor=W.batchingColor,$.instancing=W.instancing,$.instancingColor=W.instancingColor,$.instancingMorph=W.instancingMorph,$.skinning=W.skinning,$.morphTargets=W.morphTargets,$.morphNormals=W.morphNormals,$.morphColors=W.morphColors,$.morphTargetsCount=W.morphTargetsCount,$.numClippingPlanes=W.numClippingPlanes,$.numIntersection=W.numClipIntersection,$.vertexAlphas=W.vertexAlphas,$.vertexTangents=W.vertexTangents,$.toneMapping=W.toneMapping}function G0(I,W,$,j,X){W.isScene!==!0&&(W=Ke),C.resetTextureUnits();let _e=W.fog,Ie=j.isMeshStandardMaterial?W.environment:null,Oe=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:gn,ke=(j.isMeshStandardMaterial?k:A).get(j.envMap||Ie),je=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,nt=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Be=!!$.morphAttributes.position,vt=!!$.morphAttributes.normal,zt=!!$.morphAttributes.color,kt=as;j.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(kt=y.toneMapping);let Rn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,wt=Rn!==void 0?Rn.length:0,Ge=Se.get(j),Ci=p.state.lights;if(oe===!0&&(ye===!0||I!==_)){let Xn=I===_&&j.id===b;me.setState(j,I,Xn)}let St=!1;j.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Ci.state.version||Ge.outputColorSpace!==Oe||X.isBatchedMesh&&Ge.batching===!1||!X.isBatchedMesh&&Ge.batching===!0||X.isBatchedMesh&&Ge.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ge.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ge.instancing===!1||!X.isInstancedMesh&&Ge.instancing===!0||X.isSkinnedMesh&&Ge.skinning===!1||!X.isSkinnedMesh&&Ge.skinning===!0||X.isInstancedMesh&&Ge.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ge.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ge.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ge.instancingMorph===!1&&X.morphTexture!==null||Ge.envMap!==ke||j.fog===!0&&Ge.fog!==_e||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==me.numPlanes||Ge.numIntersection!==me.numIntersection)||Ge.vertexAlphas!==je||Ge.vertexTangents!==nt||Ge.morphTargets!==Be||Ge.morphNormals!==vt||Ge.morphColors!==zt||Ge.toneMapping!==kt||Ge.morphTargetsCount!==wt)&&(St=!0):(St=!0,Ge.__version=j.version);let ri=Ge.currentProgram;St===!0&&(ri=ga(j,W,X));let hr=!1,Un=!1,Mo=!1,Bt=ri.getUniforms(),mi=Ge.uniforms;if(ue.useProgram(ri.program)&&(hr=!0,Un=!0,Mo=!0),j.id!==b&&(b=j.id,Un=!0),hr||_!==I){ue.buffers.depth.getReversed()?(fe.copy(I.projectionMatrix),Wg(fe),Xg(fe),Bt.setValue(D,"projectionMatrix",fe)):Bt.setValue(D,"projectionMatrix",I.projectionMatrix),Bt.setValue(D,"viewMatrix",I.matrixWorldInverse);let Ji=Bt.map.cameraPosition;Ji!==void 0&&Ji.setValue(D,He.setFromMatrixPosition(I.matrixWorld)),we.logarithmicDepthBuffer&&Bt.setValue(D,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Bt.setValue(D,"isOrthographic",I.isOrthographicCamera===!0),_!==I&&(_=I,Un=!0,Mo=!0)}if(X.isSkinnedMesh){Bt.setOptional(D,X,"bindMatrix"),Bt.setOptional(D,X,"bindMatrixInverse");let Xn=X.skeleton;Xn&&(Xn.boneTexture===null&&Xn.computeBoneTexture(),Bt.setValue(D,"boneTexture",Xn.boneTexture,C))}X.isBatchedMesh&&(Bt.setOptional(D,X,"batchingTexture"),Bt.setValue(D,"batchingTexture",X._matricesTexture,C),Bt.setOptional(D,X,"batchingIdTexture"),Bt.setValue(D,"batchingIdTexture",X._indirectTexture,C),Bt.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&Bt.setValue(D,"batchingColorTexture",X._colorsTexture,C));let bo=$.morphAttributes;if((bo.position!==void 0||bo.normal!==void 0||bo.color!==void 0)&&Ye.update(X,$,ri),(Un||Ge.receiveShadow!==X.receiveShadow)&&(Ge.receiveShadow=X.receiveShadow,Bt.setValue(D,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(mi.envMap.value=ke,mi.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&W.environment!==null&&(mi.envMapIntensity.value=W.environmentIntensity),Un&&(Bt.setValue(D,"toneMappingExposure",y.toneMappingExposure),Ge.needsLights&&V0(mi,Mo),_e&&j.fog===!0&&ge.refreshFogUniforms(mi,_e),ge.refreshMaterialUniforms(mi,j,O,H,p.state.transmissionRenderTarget[I.id]),Lr.upload(D,yd(Ge),mi,C)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Lr.upload(D,yd(Ge),mi,C),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Bt.setValue(D,"center",X.center),Bt.setValue(D,"modelViewMatrix",X.modelViewMatrix),Bt.setValue(D,"normalMatrix",X.normalMatrix),Bt.setValue(D,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Xn=j.uniformsGroups;for(let Ji=0,ji=Xn.length;Ji<ji;Ji++){let Md=Xn[Ji];G.update(Md,ri),G.bind(Md,ri)}}return ri}function V0(I,W){I.ambientLightColor.needsUpdate=W,I.lightProbe.needsUpdate=W,I.directionalLights.needsUpdate=W,I.directionalLightShadows.needsUpdate=W,I.pointLights.needsUpdate=W,I.pointLightShadows.needsUpdate=W,I.spotLights.needsUpdate=W,I.spotLightShadows.needsUpdate=W,I.rectAreaLights.needsUpdate=W,I.hemisphereLights.needsUpdate=W}function W0(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(I,W,$){Se.get(I.texture).__webglTexture=W,Se.get(I.depthTexture).__webglTexture=$;let j=Se.get(I);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=$===void 0,j.__autoAllocateDepthBuffer||le.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,W){let $=Se.get(I);$.__webglFramebuffer=W,$.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(I,W=0,$=0){E=I,x=W,w=$;let j=!0,X=null,_e=!1,Ie=!1;if(I){let ke=Se.get(I);if(ke.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(D.FRAMEBUFFER,null),j=!1;else if(ke.__webglFramebuffer===void 0)C.setupRenderTarget(I);else if(ke.__hasExternalTextures)C.rebindTextures(I,Se.get(I.texture).__webglTexture,Se.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Be=I.depthTexture;if(ke.__boundDepthTexture!==Be){if(Be!==null&&Se.has(Be)&&(I.width!==Be.image.width||I.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(I)}}let je=I.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Ie=!0);let nt=Se.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(nt[W])?X=nt[W][$]:X=nt[W],_e=!0):I.samples>0&&C.useMultisampledRTT(I)===!1?X=Se.get(I).__webglMultisampledFramebuffer:Array.isArray(nt)?X=nt[$]:X=nt,R.copy(I.viewport),P.copy(I.scissor),L=I.scissorTest}else R.copy(ne).multiplyScalar(O).floor(),P.copy(ce).multiplyScalar(O).floor(),L=de;if(ue.bindFramebuffer(D.FRAMEBUFFER,X)&&j&&ue.drawBuffers(I,X),ue.viewport(R),ue.scissor(P),ue.setScissorTest(L),_e){let ke=Se.get(I.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+W,ke.__webglTexture,$)}else if(Ie){let ke=Se.get(I.texture),je=W||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,ke.__webglTexture,$||0,je)}b=-1},this.readRenderTargetPixels=function(I,W,$,j,X,_e,Ie){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Se.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ie!==void 0&&(Oe=Oe[Ie]),Oe){ue.bindFramebuffer(D.FRAMEBUFFER,Oe);try{let ke=I.texture,je=ke.format,nt=ke.type;if(!we.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!we.textureTypeReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=I.width-j&&$>=0&&$<=I.height-X&&D.readPixels(W,$,j,X,Je.convert(je),Je.convert(nt),_e)}finally{let ke=E!==null?Se.get(E).__webglFramebuffer:null;ue.bindFramebuffer(D.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(I,W,$,j,X,_e,Ie){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Se.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ie!==void 0&&(Oe=Oe[Ie]),Oe){let ke=I.texture,je=ke.format,nt=ke.type;if(!we.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!we.textureTypeReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=I.width-j&&$>=0&&$<=I.height-X){ue.bindFramebuffer(D.FRAMEBUFFER,Oe);let Be=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Be),D.bufferData(D.PIXEL_PACK_BUFFER,_e.byteLength,D.STREAM_READ),D.readPixels(W,$,j,X,Je.convert(je),Je.convert(nt),0);let vt=E!==null?Se.get(E).__webglFramebuffer:null;ue.bindFramebuffer(D.FRAMEBUFFER,vt);let zt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Vg(D,zt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Be),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,_e),D.deleteBuffer(Be),D.deleteSync(zt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,W=null,$=0){I.isTexture!==!0&&(Po("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,I=arguments[1]);let j=Math.pow(2,-$),X=Math.floor(I.image.width*j),_e=Math.floor(I.image.height*j),Ie=W!==null?W.x:0,Oe=W!==null?W.y:0;C.setTexture2D(I,0),D.copyTexSubImage2D(D.TEXTURE_2D,$,0,0,Ie,Oe,X,_e),ue.unbindTexture()},this.copyTextureToTexture=function(I,W,$=null,j=null,X=0){I.isTexture!==!0&&(Po("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,I=arguments[1],W=arguments[2],X=arguments[3]||0,$=null);let _e,Ie,Oe,ke,je,nt,Be,vt,zt,kt=I.isCompressedTexture?I.mipmaps[X]:I.image;$!==null?(_e=$.max.x-$.min.x,Ie=$.max.y-$.min.y,Oe=$.isBox3?$.max.z-$.min.z:1,ke=$.min.x,je=$.min.y,nt=$.isBox3?$.min.z:0):(_e=kt.width,Ie=kt.height,Oe=kt.depth||1,ke=0,je=0,nt=0),j!==null?(Be=j.x,vt=j.y,zt=j.z):(Be=0,vt=0,zt=0);let Rn=Je.convert(W.format),wt=Je.convert(W.type),Ge;W.isData3DTexture?(C.setTexture3D(W,0),Ge=D.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(C.setTexture2DArray(W,0),Ge=D.TEXTURE_2D_ARRAY):(C.setTexture2D(W,0),Ge=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,W.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,W.unpackAlignment);let Ci=D.getParameter(D.UNPACK_ROW_LENGTH),St=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ri=D.getParameter(D.UNPACK_SKIP_PIXELS),hr=D.getParameter(D.UNPACK_SKIP_ROWS),Un=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,kt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,kt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ke),D.pixelStorei(D.UNPACK_SKIP_ROWS,je),D.pixelStorei(D.UNPACK_SKIP_IMAGES,nt);let Mo=I.isDataArrayTexture||I.isData3DTexture,Bt=W.isDataArrayTexture||W.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let mi=Se.get(I),bo=Se.get(W),Xn=Se.get(mi.__renderTarget),Ji=Se.get(bo.__renderTarget);ue.bindFramebuffer(D.READ_FRAMEBUFFER,Xn.__webglFramebuffer),ue.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ji.__webglFramebuffer);for(let ji=0;ji<Oe;ji++)Mo&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Se.get(I).__webglTexture,X,nt+ji),I.isDepthTexture?(Bt&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Se.get(W).__webglTexture,X,zt+ji),D.blitFramebuffer(ke,je,_e,Ie,Be,vt,_e,Ie,D.DEPTH_BUFFER_BIT,D.NEAREST)):Bt?D.copyTexSubImage3D(Ge,X,Be,vt,zt+ji,ke,je,_e,Ie):D.copyTexSubImage2D(Ge,X,Be,vt,zt+ji,ke,je,_e,Ie);ue.bindFramebuffer(D.READ_FRAMEBUFFER,null),ue.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Bt?I.isDataTexture||I.isData3DTexture?D.texSubImage3D(Ge,X,Be,vt,zt,_e,Ie,Oe,Rn,wt,kt.data):W.isCompressedArrayTexture?D.compressedTexSubImage3D(Ge,X,Be,vt,zt,_e,Ie,Oe,Rn,kt.data):D.texSubImage3D(Ge,X,Be,vt,zt,_e,Ie,Oe,Rn,wt,kt):I.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,X,Be,vt,_e,Ie,Rn,wt,kt.data):I.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,X,Be,vt,kt.width,kt.height,Rn,kt.data):D.texSubImage2D(D.TEXTURE_2D,X,Be,vt,_e,Ie,Rn,wt,kt);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ci),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,St),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ri),D.pixelStorei(D.UNPACK_SKIP_ROWS,hr),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Un),X===0&&W.generateMipmaps&&D.generateMipmap(Ge),ue.unbindTexture()},this.copyTextureToTexture3D=function(I,W,$=null,j=null,X=0){return I.isTexture!==!0&&(Po("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,j=arguments[1]||null,I=arguments[2],W=arguments[3],X=arguments[4]||0),Po('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,W,$,j,X)},this.initRenderTarget=function(I){Se.get(I).__webglFramebuffer===void 0&&C.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?C.setTextureCube(I,0):I.isData3DTexture?C.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?C.setTexture2DArray(I,0):C.setTexture2D(I,0),ue.unbindTexture()},this.resetState=function(){x=0,w=0,E=null,ue.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var cc=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ae(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Wr=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},qs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Kh,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Sn=new N,us=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=li(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=li(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=li(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=li(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=li(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),s=Ct(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),s=Ct(s,this.array),r=Ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ve(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var bp=new N,wp=new gt,Sp=new gt,OM=new N,Ep=new Xe,Fa=new N,ih=new On,Tp=new Xe,sh=new Hr,lc=class extends re{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ed,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new mn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fa),this.boundingBox.expandByPoint(Fa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new On),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fa),this.boundingSphere.expandByPoint(Fa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ih.copy(this.boundingSphere),ih.applyMatrix4(s),e.ray.intersectsSphere(ih)!==!1&&(Tp.copy(s).invert(),sh.copy(e.ray).applyMatrix4(Tp),!(this.boundingBox!==null&&sh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,sh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ed?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;wp.fromBufferAttribute(s.attributes.skinIndex,e),Sp.fromBufferAttribute(s.attributes.skinWeight,e),bp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Sp.getComponent(r);if(o!==0){let a=wp.getComponent(r);Ep.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(OM.copy(bp).applyMatrix4(Ep),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Go=class extends Ht{constructor(){super(),this.isBone=!0,this.type="Bone"}},hc=class extends cn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=pn,h=pn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ap=new Xe,kM=new Xe,uc=class i{constructor(e=[],t=[]){this.uuid=Kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:kM;Ap.multiplyMatrices(a,t[r]),Ap.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new hc(t,e,e,Yn,hi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Go),this.bones.push(o),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Ys=class extends Ve{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Er=new Xe,Rp=new Xe,Oa=[],Cp=new mn,BM=new Xe,Ao=new re,Ro=new On,Qe=class extends re{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ys(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,BM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Er),Cp.copy(e.boundingBox).applyMatrix4(Er),this.boundingBox.union(Cp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Er),Ro.copy(e.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(Ro)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ao.geometry=this.geometry,Ao.material=this.material,Ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ro.copy(this.boundingSphere),Ro.applyMatrix4(n),e.ray.intersectsSphere(Ro)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Er),Rp.multiplyMatrices(n,Er),Ao.matrixWorld=Rp,Ao.raycast(e,Oa);for(let o=0,a=Oa.length;o<a;o++){let c=Oa[o];c.instanceId=r,c.object=this,t.push(c)}Oa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hc(new Float32Array(s*this.count),s,this.count,Vu,hi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ks=class extends kn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fc=new N,dc=new N,Ip=new Xe,Co=new Hr,ka=new On,rh=new N,Pp=new N,Xr=class extends Ht{constructor(e=new at,t=new Ks){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)fc.fromBufferAttribute(t,s-1),dc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=fc.distanceTo(dc);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(s),ka.radius+=r,e.ray.intersectsSphere(ka)===!1)return;Ip.copy(s).invert(),Co.copy(e.ray).applyMatrix4(Ip);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){let p=h.getX(v),S=h.getX(v+1),M=Ba(this,e,Co,c,p,S);M&&t.push(M)}if(this.isLineLoop){let v=h.getX(m-1),g=h.getX(d),p=Ba(this,e,Co,c,v,g);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){let p=Ba(this,e,Co,c,v,v+1);p&&t.push(p)}if(this.isLineLoop){let v=Ba(this,e,Co,c,m-1,d);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ba(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(fc.fromBufferAttribute(o,s),dc.fromBufferAttribute(o,r),t.distanceSqToSegment(fc,dc,rh,Pp)>n)return;rh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(rh);if(!(c<e.near||c>e.far))return{distance:c,point:Pp.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Lp=new N,Dp=new N,qr=class extends Xr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Lp.fromBufferAttribute(t,s),Dp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Lp.distanceTo(Dp);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},pc=class extends Xr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Vo=class extends kn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Np=new Xe,uu=new Hr,Ha=new On,Ga=new N,Yr=class extends Ht{constructor(e=new at,t=new Vo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),Ha.radius+=r,e.ray.intersectsSphere(Ha)===!1)return;Np.copy(s).invert(),uu.copy(e.ray).applyMatrix4(Np);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,v=d;m<v;m++){let g=l.getX(m);Ga.fromBufferAttribute(u,g),Up(Ga,g,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,v=d;m<v;m++)Ga.fromBufferAttribute(u,m),Up(Ga,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Up(i,e,t,n,s,r,o){let a=uu.distanceSqToPoint(i);if(a<t){let c=new N;uu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Wo=class extends cn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=pn,this.minFilter=pn,this.generateMipmaps=!1,this.needsUpdate=!0}};var Tn=class extends cn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},$n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ae:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new N,s=[],r=[],o=[],a=new N,c=new Xe;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(dn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(dn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Xo=class extends $n{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fu=class extends Xo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Zu(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Va=new N,oh=new Zu,ah=new Zu,ch=new Zu,du=class extends $n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Va.subVectors(s[0],s[1]).add(s[0]),l=Va);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Va.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Va),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),oh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,v,g),ah.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,v,g),ch.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(oh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),ah.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ch.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(oh.calc(c),ah.calc(c),ch.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function zp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function HM(i,e){let t=1-i;return t*t*e}function GM(i,e){return 2*(1-i)*i*e}function VM(i,e){return i*i*e}function Fo(i,e,t,n){return HM(i,e)+GM(i,t)+VM(i,n)}function WM(i,e){let t=1-i;return t*t*t*e}function XM(i,e){let t=1-i;return 3*t*t*i*e}function qM(i,e){return 3*(1-i)*i*i*e}function YM(i,e){return i*i*i*e}function Oo(i,e,t,n,s){return WM(i,e)+XM(i,t)+qM(i,n)+YM(i,s)}var mc=class extends $n{constructor(e=new ae,t=new ae,n=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ae){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Oo(e,s.x,r.x,o.x,a.x),Oo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pu=class extends $n{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Oo(e,s.x,r.x,o.x,a.x),Oo(e,s.y,r.y,o.y,a.y),Oo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gc=class extends $n{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mu=class extends $n{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xc=class extends $n{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Fo(e,s.x,r.x,o.x),Fo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gu=class extends $n{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Fo(e,s.x,r.x,o.x),Fo(e,s.y,r.y,o.y),Fo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vc=class extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(zp(a,c.x,l.x,h.x,u.x),zp(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ae().fromArray(s))}return this}},xu=Object.freeze({__proto__:null,ArcCurve:fu,CatmullRomCurve3:du,CubicBezierCurve:mc,CubicBezierCurve3:pu,EllipseCurve:Xo,LineCurve:gc,LineCurve3:mu,QuadraticBezierCurve:xc,QuadraticBezierCurve3:gu,SplineCurve:vc}),vu=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new xu[s.type]().fromJSON(s))}return this}},yc=class extends vu{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new gc(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new xc(this.currentPoint.clone(),new ae(e,t),new ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new mc(this.currentPoint.clone(),new ae(e,t),new ae(n,s),new ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new vc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Xo(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Zs=class i extends at{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new N,h=new ae;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(a,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Gt=class i extends at{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,v=[],g=n/2,p=0;S(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(d,2));function S(){let y=new N,T=new N,x=0,w=(t-e)/n;for(let E=0;E<=r;E++){let b=[],_=E/r,R=_*(t-e)+e;for(let P=0;P<=s;P++){let L=P/s,F=L*c+a,V=Math.sin(F),B=Math.cos(F);T.x=R*V,T.y=-_*n+g,T.z=R*B,u.push(T.x,T.y,T.z),y.set(V,w,B).normalize(),f.push(y.x,y.y,y.z),d.push(L,1-_),b.push(m++)}v.push(b)}for(let E=0;E<s;E++)for(let b=0;b<r;b++){let _=v[b][E],R=v[b+1][E],P=v[b+1][E+1],L=v[b][E+1];(e>0||b!==0)&&(h.push(_,R,L),x+=3),(t>0||b!==r-1)&&(h.push(R,P,L),x+=3)}l.addGroup(p,x,0),p+=x}function M(y){let T=m,x=new ae,w=new N,E=0,b=y===!0?e:t,_=y===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,g*_,0),f.push(0,_,0),d.push(.5,.5),m++;let R=m;for(let P=0;P<=s;P++){let F=P/s*c+a,V=Math.cos(F),B=Math.sin(F);w.x=b*B,w.y=g*_,w.z=b*V,u.push(w.x,w.y,w.z),f.push(0,_,0),x.x=V*.5+.5,x.y=B*.5*_+.5,d.push(x.x,x.y),m++}for(let P=0;P<s;P++){let L=T+P,F=R+P;y===!0?h.push(F,F+1,L):h.push(F+1,F,L),E+=3}l.addGroup(p,E,y===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Kr=class i extends Gt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},yu=class i extends at{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ft(r,3)),this.setAttribute("normal",new ft(r.slice(),3)),this.setAttribute("uv",new ft(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let M=new N,y=new N,T=new N;for(let x=0;x<t.length;x+=3)d(t[x+0],M),d(t[x+1],y),d(t[x+2],T),c(M,y,T,S)}function c(S,M,y,T){let x=T+1,w=[];for(let E=0;E<=x;E++){w[E]=[];let b=S.clone().lerp(y,E/x),_=M.clone().lerp(y,E/x),R=x-E;for(let P=0;P<=R;P++)P===0&&E===x?w[E][P]=b:w[E][P]=b.clone().lerp(_,P/R)}for(let E=0;E<x;E++)for(let b=0;b<2*(x-E)-1;b++){let _=Math.floor(b/2);b%2===0?(f(w[E][_+1]),f(w[E+1][_]),f(w[E][_])):(f(w[E][_+1]),f(w[E+1][_+1]),f(w[E+1][_]))}}function l(S){let M=new N;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(S),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let S=new N;for(let M=0;M<r.length;M+=3){S.x=r[M+0],S.y=r[M+1],S.z=r[M+2];let y=g(S)/2/Math.PI+.5,T=p(S)/Math.PI+.5;o.push(y,1-T)}m(),u()}function u(){for(let S=0;S<o.length;S+=6){let M=o[S+0],y=o[S+2],T=o[S+4],x=Math.max(M,y,T),w=Math.min(M,y,T);x>.9&&w<.1&&(M<.2&&(o[S+0]+=1),y<.2&&(o[S+2]+=1),T<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,M){let y=S*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function m(){let S=new N,M=new N,y=new N,T=new N,x=new ae,w=new ae,E=new ae;for(let b=0,_=0;b<r.length;b+=9,_+=6){S.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),x.set(o[_+0],o[_+1]),w.set(o[_+2],o[_+3]),E.set(o[_+4],o[_+5]),T.copy(S).add(M).add(y).divideScalar(3);let R=g(T);v(x,_+0,S,R),v(w,_+2,M,R),v(E,_+4,y,R)}}function v(S,M,y,T){T<0&&S.x===1&&(o[M]=S.x-1),y.x===0&&y.z===0&&(o[M]=T/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},_c=class i extends yu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ui=class extends yc{constructor(e){super(e),this.uuid=Kn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new yc().fromJSON(s))}return this}},KM={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=pm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(n&&(r=QM(i,e,r,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let m=t;m<s;m+=t)u=i[m],f=i[m+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return qo(r,o,t,a,c,d,0),o}};function pm(i,e,t,n,s){let r,o;if(s===h1(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Fp(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Fp(r,i[r],i[r+1],o);return o&&Dc(o,o.next)&&(Ko(o),o=o.next),o}function $s(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Dc(t,t.next)||qt(t.prev,t,t.next)===0)){if(Ko(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function qo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&s1(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?$M(i,n,s,r):ZM(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Ko(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=JM($s(i),e,t),qo(i,e,t,n,s,r,2)):o===2&&jM(i,e,t,n,s,r):qo($s(i),e,t,n,s,r,1);break}}}function ZM(i){let e=i.prev,t=i,n=i.next;if(qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Rr(s,a,r,c,o,l,m.x,m.y)&&qt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function $M(i,e,t,n){let s=i.prev,r=i,o=i.next;if(qt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,m=h<u?h<f?h:f:u<f?u:f,v=a>c?a>l?a:l:c>l?c:l,g=h>u?h>f?h:f:u>f?u:f,p=_u(d,m,e,t,n),S=_u(v,g,e,t,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=p&&y&&y.z<=S;){if(M.x>=d&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Rr(a,h,c,u,l,f,M.x,M.y)&&qt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Rr(a,h,c,u,l,f,y.x,y.y)&&qt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Rr(a,h,c,u,l,f,M.x,M.y)&&qt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=S;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Rr(a,h,c,u,l,f,y.x,y.y)&&qt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function JM(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Dc(s,r)&&mm(s,n,n.next,r)&&Yo(s,r)&&Yo(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ko(n),Ko(n.next),n=i=r),n=n.next}while(n!==i);return $s(n)}function jM(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&a1(o,a)){let c=gm(o,a);o=$s(o,o.next),c=$s(c,c.next),qo(o,e,t,n,s,r,0),qo(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function QM(i,e,t,n){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=pm(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(o1(l));for(s.sort(e1),r=0;r<s.length;r++)t=t1(s[r],t);return t}function e1(i,e){return i.x-e.x}function t1(i,e){let t=n1(i,e);if(!t)return e;let n=gm(t,i);return $s(n,n.next),$s(t,t.next)}function n1(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Rr(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Yo(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&i1(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function i1(i,e){return qt(i.prev,i,e.prev)<0&&qt(e.next,i,i.next)<0}function s1(i,e,t,n){let s=i;do s.z===0&&(s.z=_u(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,r1(s)}function r1(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function _u(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function o1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Rr(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function a1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!c1(i,e)&&(Yo(i,e)&&Yo(e,i)&&l1(i,e)&&(qt(i.prev,i,e.prev)||qt(i,e.prev,e))||Dc(i,e)&&qt(i.prev,i,i.next)>0&&qt(e.prev,e,e.next)>0)}function qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Dc(i,e){return i.x===e.x&&i.y===e.y}function mm(i,e,t,n){let s=Xa(qt(i,e,t)),r=Xa(qt(i,e,n)),o=Xa(qt(t,n,i)),a=Xa(qt(t,n,e));return!!(s!==r&&o!==a||s===0&&Wa(i,t,e)||r===0&&Wa(i,n,e)||o===0&&Wa(t,i,n)||a===0&&Wa(t,e,n))}function Wa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Xa(i){return i>0?1:i<0?-1:0}function c1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&mm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Yo(i,e){return qt(i.prev,i,i.next)<0?qt(i,e,i.next)>=0&&qt(i,i.prev,e)>=0:qt(i,e,i.prev)<0||qt(i,i.next,e)<0}function l1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function gm(i,e){let t=new Mu(i.i,i.x,i.y),n=new Mu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Fp(i,e,t,n){let s=new Mu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ko(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mu(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function h1(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var cs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Op(e),kp(n,e);let o=e.length;t.forEach(Op);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,kp(n,t[c]);let a=KM.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Op(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function kp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var fs=class i extends at{constructor(e=new ui([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new ft(s,3)),this.setAttribute("uv",new ft(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:u1,M,y=!1,T,x,w,E;p&&(M=p.getSpacedPoints(h),y=!0,f=!1,T=p.computeFrenetFrames(h,!1),x=new N,w=new N,E=new N),f||(g=0,d=0,m=0,v=0);let b=a.extractPoints(l),_=b.shape,R=b.holes;if(!cs.isClockWise(_)){_=_.reverse();for(let se=0,xe=R.length;se<xe;se++){let D=R[se];cs.isClockWise(D)&&(R[se]=D.reverse())}}let L=cs.triangulateShape(_,R),F=_;for(let se=0,xe=R.length;se<xe;se++){let D=R[se];_=_.concat(D)}function V(se,xe,D){return xe||console.error("THREE.ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(xe,D)}let B=_.length,H=L.length;function O(se,xe,D){let Ne,le,we,ue=se.x-xe.x,Ue=se.y-xe.y,Se=D.x-se.x,C=D.y-se.y,A=ue*ue+Ue*Ue,k=ue*C-Ue*Se;if(Math.abs(k)>Number.EPSILON){let q=Math.sqrt(A),K=Math.sqrt(Se*Se+C*C),Z=xe.x-Ue/q,ve=xe.y+ue/q,ge=D.x-C/K,Ee=D.y+Se/K,qe=((ge-Z)*C-(Ee-ve)*Se)/(ue*C-Ue*Se);Ne=Z+ue*qe-se.x,le=ve+Ue*qe-se.y;let me=Ne*Ne+le*le;if(me<=2)return new ae(Ne,le);we=Math.sqrt(me/2)}else{let q=!1;ue>Number.EPSILON?Se>Number.EPSILON&&(q=!0):ue<-Number.EPSILON?Se<-Number.EPSILON&&(q=!0):Math.sign(Ue)===Math.sign(C)&&(q=!0),q?(Ne=-Ue,le=ue,we=Math.sqrt(A)):(Ne=ue,le=Ue,we=Math.sqrt(A/2))}return new ae(Ne/we,le/we)}let Q=[];for(let se=0,xe=F.length,D=xe-1,Ne=se+1;se<xe;se++,D++,Ne++)D===xe&&(D=0),Ne===xe&&(Ne=0),Q[se]=O(F[se],F[D],F[Ne]);let ee=[],ne,ce=Q.concat();for(let se=0,xe=R.length;se<xe;se++){let D=R[se];ne=[];for(let Ne=0,le=D.length,we=le-1,ue=Ne+1;Ne<le;Ne++,we++,ue++)we===le&&(we=0),ue===le&&(ue=0),ne[Ne]=O(D[Ne],D[we],D[ue]);ee.push(ne),ce=ce.concat(ne)}for(let se=0;se<g;se++){let xe=se/g,D=d*Math.cos(xe*Math.PI/2),Ne=m*Math.sin(xe*Math.PI/2)+v;for(let le=0,we=F.length;le<we;le++){let ue=V(F[le],Q[le],Ne);fe(ue.x,ue.y,-D)}for(let le=0,we=R.length;le<we;le++){let ue=R[le];ne=ee[le];for(let Ue=0,Se=ue.length;Ue<Se;Ue++){let C=V(ue[Ue],ne[Ue],Ne);fe(C.x,C.y,-D)}}}let de=m+v;for(let se=0;se<B;se++){let xe=f?V(_[se],ce[se],de):_[se];y?(w.copy(T.normals[0]).multiplyScalar(xe.x),x.copy(T.binormals[0]).multiplyScalar(xe.y),E.copy(M[0]).add(w).add(x),fe(E.x,E.y,E.z)):fe(xe.x,xe.y,0)}for(let se=1;se<=h;se++)for(let xe=0;xe<B;xe++){let D=f?V(_[xe],ce[xe],de):_[xe];y?(w.copy(T.normals[se]).multiplyScalar(D.x),x.copy(T.binormals[se]).multiplyScalar(D.y),E.copy(M[se]).add(w).add(x),fe(E.x,E.y,E.z)):fe(D.x,D.y,u/h*se)}for(let se=g-1;se>=0;se--){let xe=se/g,D=d*Math.cos(xe*Math.PI/2),Ne=m*Math.sin(xe*Math.PI/2)+v;for(let le=0,we=F.length;le<we;le++){let ue=V(F[le],Q[le],Ne);fe(ue.x,ue.y,u+D)}for(let le=0,we=R.length;le<we;le++){let ue=R[le];ne=ee[le];for(let Ue=0,Se=ue.length;Ue<Se;Ue++){let C=V(ue[Ue],ne[Ue],Ne);y?fe(C.x,C.y+M[h-1].y,M[h-1].x+D):fe(C.x,C.y,u+D)}}}Y(),oe();function Y(){let se=s.length/3;if(f){let xe=0,D=B*xe;for(let Ne=0;Ne<H;Ne++){let le=L[Ne];Le(le[2]+D,le[1]+D,le[0]+D)}xe=h+g*2,D=B*xe;for(let Ne=0;Ne<H;Ne++){let le=L[Ne];Le(le[0]+D,le[1]+D,le[2]+D)}}else{for(let xe=0;xe<H;xe++){let D=L[xe];Le(D[2],D[1],D[0])}for(let xe=0;xe<H;xe++){let D=L[xe];Le(D[0]+B*h,D[1]+B*h,D[2]+B*h)}}n.addGroup(se,s.length/3-se,0)}function oe(){let se=s.length/3,xe=0;ye(F,xe),xe+=F.length;for(let D=0,Ne=R.length;D<Ne;D++){let le=R[D];ye(le,xe),xe+=le.length}n.addGroup(se,s.length/3-se,1)}function ye(se,xe){let D=se.length;for(;--D>=0;){let Ne=D,le=D-1;le<0&&(le=se.length-1);for(let we=0,ue=h+g*2;we<ue;we++){let Ue=B*we,Se=B*(we+1),C=xe+Ne+Ue,A=xe+le+Ue,k=xe+le+Se,q=xe+Ne+Se;He(C,A,k,q)}}}function fe(se,xe,D){c.push(se),c.push(xe),c.push(D)}function Le(se,xe,D){Fe(se),Fe(xe),Fe(D);let Ne=s.length/3,le=S.generateTopUV(n,s,Ne-3,Ne-2,Ne-1);Ke(le[0]),Ke(le[1]),Ke(le[2])}function He(se,xe,D,Ne){Fe(se),Fe(xe),Fe(Ne),Fe(xe),Fe(D),Fe(Ne);let le=s.length/3,we=S.generateSideWallUV(n,s,le-6,le-3,le-2,le-1);Ke(we[0]),Ke(we[1]),Ke(we[3]),Ke(we[1]),Ke(we[2]),Ke(we[3])}function Fe(se){s.push(c[se*3+0]),s.push(c[se*3+1]),s.push(c[se*3+2])}function Ke(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return f1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new xu[s.type]().fromJSON(s)),new i(n,e.options)}},u1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ae(r,o),new ae(a,c),new ae(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],v=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ae(o,1-c),new ae(l,1-u),new ae(f,1-m),new ae(v,1-p)]:[new ae(a,1-c),new ae(h,1-u),new ae(d,1-m),new ae(g,1-p)]}};function f1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Mc=class i extends at{constructor(e=new ui([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ft(s,3)),this.setAttribute("normal",new ft(r,3)),this.setAttribute("uv",new ft(o,2));function l(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,m=f.holes;cs.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let S=m[g];cs.isClockWise(S)===!0&&(m[g]=S.reverse())}let v=cs.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let S=m[g];d=d.concat(S)}for(let g=0,p=d.length;g<p;g++){let S=d[g];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let g=0,p=v.length;g<p;g++){let S=v[g],M=S[0]+u,y=S[1]+u,T=S[2]+u;n.push(M,y,T),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return d1(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function d1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var In=class i extends at{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new N,f=new N,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let S=[],M=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let x=T/t;u.x=-e*Math.cos(s+x*r)*Math.sin(o+M*a),u.y=e*Math.cos(o+M*a),u.z=e*Math.sin(s+x*r)*Math.sin(o+M*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(x+y,1-M),S.push(l++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let M=h[p][S+1],y=h[p][S],T=h[p+1][S],x=h[p+1][S+1];(p!==0||o>0)&&d.push(M,y,x),(p!==n-1||c<Math.PI)&&d.push(y,T,x)}this.setIndex(d),this.setAttribute("position",new ft(m,3)),this.setAttribute("normal",new ft(v,3)),this.setAttribute("uv",new ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ds=class i extends at{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new N,u=new N,f=new N;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let v=m/s*r,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(v),u.y=(e+t*Math.cos(g))*Math.sin(v),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let v=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,S=(s+1)*d+m;o.push(v,g,S),o.push(g,p,S)}this.setIndex(o),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ps=class extends Ut{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},ct=class extends kn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sm,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bn=class extends ct{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function qa(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function p1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function m1(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Bp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function xm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var ms=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bu=class extends ms{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Td,endingEnd:Td}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ad:r=e,a=2*t-n;break;case Rd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ad:o=e,c=2*n-t;break;case Rd:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),v=m*m,g=v*m,p=-f*g+2*f*v-f*m,S=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,M=(-1-d)*g+(1.5+d)*v+.5*m,y=d*g-d*v;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+S*o[l+T]+M*o[c+T]+y*o[u+T];return r}},wu=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Su=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qa(t,this.TimeBufferType),this.values=qa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qa(e.times,Array),values:qa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Su(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Or:t=this.InterpolantFactoryMethodDiscrete;break;case kr:t=this.InterpolantFactoryMethodLinear;break;case Il:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return kr;case this.InterpolantFactoryMethodSmooth:return Il}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&p1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Il,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let v=t[u+m];if(v!==t[f+m]||v!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=kr;var gs=class extends Jn{constructor(e,t,n){super(e,t,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Or;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends Jn{};bc.prototype.ValueTypeName="color";var Gi=class extends Jn{};Gi.prototype.ValueTypeName="number";var Eu=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)en.slerpFlat(r,0,o,l-a,o,l,c);return r}},Vi=class extends Jn{InterpolantFactoryMethodLinear(e){return new Eu(this.times,this.values,this.getValueSize(),e)}};Vi.prototype.ValueTypeName="quaternion";Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Jn{constructor(e,t,n){super(e,t,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Or;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Jn{};Wi.prototype.ValueTypeName="vector";var wc=class{constructor(e="",t=-1,n=[],s=mg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Kn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(x1(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Jn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=m1(c);c=Bp(c,1,h),l=Bp(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Gi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,v){if(d.length!==0){let g=[],p=[];xm(d,g,p,m),g.length!==0&&v.push(new u(f,g,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let v=0;v<f[m].morphTargets.length;v++)d[f[m].morphTargets[v]]=-1;for(let v in d){let g=[],p=[];for(let S=0;S!==f[m].morphTargets.length;++S){let M=f[m];g.push(M.time),p.push(M.morphTarget===v?1:0)}s.push(new Gi(".morphTargetInfluence["+v+"]",g,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(Wi,d+".position",f,"pos",s),n(Vi,d+".quaternion",f,"rot",s),n(Wi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function g1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gi;case"vector":case"vector2":case"vector3":case"vector4":return Wi;case"color":return bc;case"quaternion":return Vi;case"bool":case"boolean":return gs;case"string":return xs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function x1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=g1(i.type);if(i.times===void 0){let t=[],n=[];xm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var os={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Tu=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},v1=new Tu,fi=class{constructor(e){this.manager=e!==void 0?e:v1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};fi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ui={},Au=class extends Error{constructor(e,t){super(e),this.response=t}},vs=class extends fi{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=os.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ui[e]!==void 0){Ui[e].push({onLoad:t,onProgress:n,onError:s});return}Ui[e]=[],Ui[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ui[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,v=0,g=new ReadableStream({start(p){S();function S(){u.read().then(({done:M,value:y})=>{if(M)p.close();else{v+=y.byteLength;let T=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:d});for(let x=0,w=h.length;x<w;x++){let E=h[x];E.onProgress&&E.onProgress(T)}p.enqueue(y),S()}},M=>{p.error(M)})}}});return new Response(g)}else throw new Au(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{os.add(e,l);let h=Ui[e];delete Ui[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Ui[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ui[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ru=class extends fi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=os.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Bo("img");function c(){h(),os.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Zr=class extends fi{constructor(e){super(e)}load(e,t,n,s){let r=new cn,o=new Ru(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},$r=class extends Ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Sc=class extends $r{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},lh=new Xe,Hp=new N,Gp=new N,Zo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ho,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Hp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hp),Gp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gp),t.updateMatrixWorld(),lh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(lh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cu=class extends Zo{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Br*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Jr=class extends $r{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Cu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Vp=new Xe,Io=new N,hh=new N,Iu=class extends Zo{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ae(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Io.setFromMatrixPosition(e.matrixWorld),n.position.copy(Io),hh.copy(n.position),hh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(hh),n.updateMatrixWorld(),s.makeTranslation(-Io.x,-Io.y,-Io.z),Vp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vp)}},Ec=class extends $r{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Iu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Pu=class extends Zo{constructor(){super(new hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jr=class extends $r{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new Pu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ys=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder!="undefined")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch(n){return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Tc=class extends fi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=os.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return os.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),os.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});os.add(e,c),r.manager.itemStart(e)}};var Qr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Wp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Wp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Wp(){return performance.now()}var $u="\\[\\]\\.:\\/",y1=new RegExp("["+$u+"]","g"),Ju="[^"+$u+"]",_1="[^"+$u.replace("\\.","")+"]",M1=/((?:WC+[\/:])*)/.source.replace("WC",Ju),b1=/(WCOD+)?/.source.replace("WCOD",_1),w1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ju),S1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ju),E1=new RegExp("^"+M1+b1+w1+S1+"$"),T1=["material","materials","bones","map"],Lu=class{constructor(e,t,n){let s=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(y1,"")}static parseTrackName(e){let t=E1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);T1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=Lu;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pb=new Float32Array(1);var Xp=new ae,Ac=class{constructor(e=new ae(1/0,1/0),t=new ae(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xp.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xp).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Du}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Du);function Nc(i,e,t,n,s){if(!window.GLB_JSON)return i.load(e,t,n,s);let r=e.match(/([^/]+)\.glb$/),o=window.GLB_ALIAS&&window.GLB_ALIAS[r[1]]||r[1];fetch(e.replace(/[^/]+\.glb$/,o+".json")).then(a=>{if(!a.ok)throw new Error(a.status+" "+e);return a.json()}).then(a=>{let c=atob(a.b64),l=new Uint8Array(c.length);for(let h=0;h<c.length;h++)l[h]=c.charCodeAt(h);i.parse(l.buffer,"",t,s)}).catch(a=>s&&s(a))}function ju(i,e){if(e===im)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===jo||e===Ic){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===jo)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var no=class extends fi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new of(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new _f(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=ys.extractUrlBase(e);o=ys.resolveURL(l,this.path)}else o=ys.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new vs(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===bm){try{o[dt.KHR_BINARY_GLTF]=new Mf(e)}catch(u){s&&s(u);return}r=JSON.parse(o[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Rf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case dt.KHR_MATERIALS_UNLIT:o[u]=new sf;break;case dt.KHR_DRACO_MESH_COMPRESSION:o[u]=new bf(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:o[u]=new wf;break;case dt.KHR_MESH_QUANTIZATION:o[u]=new Sf;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function A1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},nf=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ae(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],gn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new jr(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ec(h),l.distance=u;break;case"spot":l=new Jr(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,qi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},sf=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return Tt}extendParams(e,t,n){let s=[];e.color=new Ae(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],gn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,_t))}return Promise.all(s)}},rf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},of=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ae(a,a)}return Promise.all(r)}},af=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},cf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},lf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ae(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],gn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,_t)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},hf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},uf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ae().setRGB(a[0],a[1],a[2],gn),Promise.all(r)}},ff=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},df=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ae().setRGB(a[0],a[1],a[2],gn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,_t)),Promise.all(r)}},pf=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},mf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},gf=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},xf=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},vf=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},yf=class{constructor(e){this.name=dt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},_f=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==jn.TRIANGLES&&l.mode!==jn.TRIANGLE_STRIP&&l.mode!==jn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let m of u){let v=new Xe,g=new N,p=new en,S=new N(1,1,1),M=new Qe(m.geometry,m.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&S.fromBufferAttribute(c.SCALE,y),M.setMatrixAt(y,v.compose(g,p,S));for(let y in c)if(y==="_COLOR_0"){let T=c[y];M.instanceColor=new Ys(T.array,T.itemSize,T.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&m.geometry.setAttribute(y,c[y]);Ht.prototype.copy.call(M,m),this.parser.assignFinalMaterial(M),d.push(M)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},bm="glTF",ea=12,vm={JSON:1313821514,BIN:5130562},Mf=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ea),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==bm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ea,r=new DataView(e,ea),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===vm.JSON){let l=new Uint8Array(e,ea+o,a);this.content=n.decode(l)}else if(c===vm.BIN){let l=ea+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},bf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Tf[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Tf[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=to[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let v=d.attributes[m],g=c[m];g!==void 0&&(v.normalized=g)}u(d)},a,l,gn,f)})})}},wf=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Sf=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},Uc=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,m=e*l,v=m-l,g=-2*d+3*f,p=d-f,S=1-g,M=p-f+u;for(let y=0;y!==a;y++){let T=o[v+y+a],x=o[v+y+c]*h,w=o[m+y+a],E=o[m+y]*h;r[y]=S*T+M*x+g*w+p*E}return r}},R1=new en,Ef=class extends Uc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return R1.fromArray(r).normalize().toArray(r),r}},jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},to={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ym={9728:pn,9729:Cn,9984:ku,9985:Do,9986:Tr,9987:xi},_m={33071:Oi,33648:Ws,10497:Hi},Qu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Tf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},_s={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},C1={CUBICSPLINE:void 0,LINEAR:kr,STEP:Or},ef={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function I1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ct({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:yi})),i.DefaultMaterial}function Js(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function qi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function P1(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function L1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function D1(i){let e,t=i.extensions&&i.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+tf(t.attributes):e=i.indices+":"+tf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+tf(i.targets[n]);return e}function tf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Af(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function N1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var U1=new Xe,Rf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new A1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator!="undefined"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||n&&s<17||r&&o<98?this.textureLoader=new Zr(this.options.manager):this.textureLoader=new Tc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new vs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Js(r,a,s),qi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ys.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Qu[s.type],a=to[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Ve(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Qu[s.type],l=to[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,v,g;if(d&&d!==u){let p=Math.floor(f/d),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,M=t.cache.get(S);M||(v=new l(a,p*d,s.count*d/h),M=new qs(v,d/h),t.cache.add(S,M)),g=new us(M,c,f%d/h,m)}else a===null?v=new l(s.count*c):v=new l(a,f,s.count*c),g=new Ve(v,c,m);if(s.sparse!==void 0){let p=Qu.SCALAR,S=to[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,T=new S(o[1],M,s.sparse.count*p),x=new l(o[2],y,s.sparse.count*c);a!==null&&(g=new Ve(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let w=0,E=T.length;w<E;w++){let b=T[w];if(g.setX(b,x[w*c]),c>=2&&g.setY(b,x[w*c+1]),c>=3&&g.setZ(b,x[w*c+2]),c>=4&&g.setW(b,x[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=ym[f.magFilter]||Cn,h.minFilter=ym[f.minFilter]||xi,h.wrapS=_m[f.wrapS]||Hi,h.wrapT=_m[f.wrapT]||Hi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==pn&&h.minFilter!==Cn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(v){let g=new cn(v);g.needsUpdate=!0,f(g)}),t.load(ys.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),qi(u,o),u.userData.mimeType=o.mimeType||N1(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Vo,kn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ks,kn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return ct}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[dt.KHR_MATERIALS_UNLIT]){let u=s[dt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ae(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],gn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,_t)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Lt);let h=r.alphaMode||ef.OPAQUE;if(h===ef.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===ef.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Tt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ae(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Tt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Tt){let u=r.emissiveFactor;a.emissive=new Ae().setRGB(u[0],u[1],u[2],gn)}return r.emissiveTexture!==void 0&&o!==Tt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,_t)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),qi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Js(s,u,r),u})}createUniqueName(e){let t=Ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Mm(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=D1(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Mm(new at,l,t),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?I1(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let v=h[d],g=o[d],p,S=l[d];if(g.mode===jn.TRIANGLES||g.mode===jn.TRIANGLE_STRIP||g.mode===jn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new lc(v,S):new re(v,S),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===jn.TRIANGLE_STRIP?p.geometry=ju(p.geometry,Ic):g.mode===jn.TRIANGLE_FAN&&(p.geometry=ju(p.geometry,jo));else if(g.mode===jn.LINES)p=new qr(v,S);else if(g.mode===jn.LINE_STRIP)p=new Xr(v,S);else if(g.mode===jn.LINE_LOOP)p=new pc(v,S);else if(g.mode===jn.POINTS)p=new Yr(v,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&L1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),qi(p,r),g.extensions&&Js(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Js(s,u[0],r),u[0];let f=new ut;r.extensions&&Js(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new on(Qo.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new hs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),qi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new Xe;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new uc(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],m=s.samplers[d.sampler],v=d.target,g=v.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,S=s.parameters!==void 0?s.parameters[m.output]:m.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",S)),l.push(m),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],v=u[3],g=u[4],p=[];for(let S=0,M=f.length;S<M;S++){let y=f[S],T=d[S],x=m[S],w=v[S],E=g[S];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let b=n._createAnimationTracks(y,T,x,w,E);if(b)for(let _=0;_<b.length;_++)p.push(b[_])}return new wc(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,U1)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Go:l.length>1?h=new ut:l.length===1?h=l[0]:h=new Ht,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),qi(h,r),r.extensions&&Js(n,h,r),r.matrix!==void 0){let u=new Xe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ut;n.name&&(r.name=s.createUniqueName(n.name)),qi(r,n),n.extensions&&Js(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof kn||f instanceof cn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];_s[r.path]===_s.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(_s[r.path]){case _s.weights:l=Gi;break;case _s.rotation:l=Vi;break;case _s.position:case _s.scale:l=Wi;break;default:switch(n.itemSize){case 1:l=Gi;break;case 2:case 3:default:l=Wi;break}break}let h=s.interpolation!==void 0?C1[s.interpolation]:kr,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+_s[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Af(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Vi?Ef:Uc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function z1(i,e,t){let n=e.attributes,s=new mn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new N(c[0],c[1],c[2]),new N(l[0],l[1],l[2])),a.normalized){let h=Af(to[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new N,c=new N;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let v=Af(to[f.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new On;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Mm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Tf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return ot.workingColorSpace!==gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),qi(i,e),z1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?P1(i,e.targets,t):i})}var Cf=new WeakMap,io=class extends fi{constructor(e){super(e),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){return this.decoderPath=e,this}setDecoderConfig(e){return this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,s){let r=new vs(this.manager);r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,o=>{this.parse(o,t,s)},n,s)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,_t,n).catch(n)}decodeDracoFile(e,t,n,s,r=gn,o=()=>{}){let a={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:s||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(e,a).then(t).catch(o)}decodeGeometry(e,t){let n=JSON.stringify(t);if(Cf.has(e)){let c=Cf.get(e);if(c.key===n)return c.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let s,r=this.workerNextTaskID++,o=e.byteLength,a=this._getWorker(r,o).then(c=>(s=c,new Promise((l,h)=>{s._callbacks[r]={resolve:l,reject:h},s.postMessage({type:"decode",id:r,taskConfig:t,buffer:e},[e])}))).then(c=>this._createGeometry(c.geometry));return a.catch(()=>!0).then(()=>{s&&r&&this._releaseTask(s,r)}),Cf.set(e,{key:n,promise:a}),a}_createGeometry(e){let t=new at;e.index&&t.setIndex(new Ve(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let s=e.attributes[n],r=s.name,o=s.array,a=s.itemSize,c=new Ve(o,a);r==="color"&&(this._assignVertexColorSpace(c,s.vertexColorSpace),c.normalized=!(o instanceof Float32Array)),t.setAttribute(r,c)}return t}_assignVertexColorSpace(e,t){if(t!==_t)return;let n=new Ae;for(let s=0,r=e.count;s<r;s++)n.fromBufferAttribute(e,s),ot.toWorkingColorSpace(n,_t),e.setXYZ(s,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new vs(this.manager);return n.setPath(this.decoderPath),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((s,r)=>{n.load(e,s,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[];return e?t.push(this._loadLibrary("draco_decoder.js","text")):(t.push(this._loadLibrary("draco_wasm_wrapper.js","text")),t.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(t).then(n=>{let s=n[0];e||(this.decoderConfig.wasmBinary=n[1]);let r=F1.toString(),o=["/* draco decoder */",s,"","/* worker */",r.substring(r.indexOf("{")+1,r.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([o]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let s=new Worker(this.workerSourceURL);s._callbacks={},s._taskCosts={},s._taskLoad=0,s.postMessage({type:"init",decoderConfig:this.decoderConfig}),s.onmessage=function(r){let o=r.data;switch(o.type){case"decode":s._callbacks[o.id].resolve(o);break;case"error":s._callbacks[o.id].reject(o);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+o.type+'"')}},this.workerPool.push(s)}else this.workerPool.sort(function(s,r){return s._taskLoad>r._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function F1(){let i,e;onmessage=function(o){let a=o.data;switch(a.type){case"init":i=a.decoderConfig,e=new Promise(function(h){i.onModuleLoaded=function(u){h({draco:u})},DracoDecoderModule(i)});break;case"decode":let c=a.buffer,l=a.taskConfig;e.then(h=>{let u=h.draco,f=new u.Decoder;try{let d=t(u,f,new Int8Array(c),l),m=d.attributes.map(v=>v.array.buffer);d.index&&m.push(d.index.array.buffer),self.postMessage({type:"decode",id:a.id,geometry:d},m)}catch(d){console.error(d),self.postMessage({type:"error",id:a.id,error:d.message})}finally{u.destroy(f)}});break}};function t(o,a,c,l){let h=l.attributeIDs,u=l.attributeTypes,f,d,m=a.GetEncodedGeometryType(c);if(m===o.TRIANGULAR_MESH)f=new o.Mesh,d=a.DecodeArrayToMesh(c,c.byteLength,f);else if(m===o.POINT_CLOUD)f=new o.PointCloud,d=a.DecodeArrayToPointCloud(c,c.byteLength,f);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!d.ok()||f.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+d.error_msg());let v={index:null,attributes:[]};for(let g in h){let p=self[u[g]],S,M;if(l.useUniqueIDs)M=h[g],S=a.GetAttributeByUniqueId(f,M);else{if(M=a.GetAttributeId(f,o[h[g]]),M===-1)continue;S=a.GetAttribute(f,M)}let y=s(o,a,f,g,p,S);g==="color"&&(y.vertexColorSpace=l.vertexColorSpace),v.attributes.push(y)}return m===o.TRIANGULAR_MESH&&(v.index=n(o,a,f)),o.destroy(f),v}function n(o,a,c){let h=c.num_faces()*3,u=h*4,f=o._malloc(u);a.GetTrianglesUInt32Array(c,u,f);let d=new Uint32Array(o.HEAPF32.buffer,f,h).slice();return o._free(f),{array:d,itemSize:1}}function s(o,a,c,l,h,u){let f=u.num_components(),m=c.num_points()*f,v=m*h.BYTES_PER_ELEMENT,g=r(o,h),p=o._malloc(v);a.GetAttributeDataArrayForAllPoints(c,u,g,v,p);let S=new h(o.HEAPF32.buffer,p,m).slice();return o._free(p),{name:l,array:S,itemSize:f}}function r(o,a){switch(a){case Float32Array:return o.DT_FLOAT32;case Int8Array:return o.DT_INT8;case Int16Array:return o.DT_INT16;case Int32Array:return o.DT_INT32;case Uint8Array:return o.DT_UINT8;case Uint16Array:return o.DT_UINT16;case Uint32Array:return o.DT_UINT32}}}var Vt=[{id:"ferrari458",name:"Ferrari 458",w:2.26,len:4.53,maxKmh:300,accel:13,handling:10},{id:"aventador",name:"Lamborghini Aventador",w:2.27,len:4.78,maxKmh:320,accel:14,handling:9.5},{id:"valhalla",name:"Aston Martin Valhalla",w:2.2,len:4.7,maxKmh:330,accel:15,handling:10.5},{id:"porsche911",name:"Porsche 911 Turbo",w:2.14,len:4.29,maxKmh:250,accel:11,handling:10},{id:"tesla3",name:"Tesla Model 3",w:2.18,len:4.69,maxKmh:240,accel:12,handling:9},{id:"urus",name:"Lamborghini Urus",w:2.26,len:5.11,maxKmh:280,accel:11,handling:8.5},{id:"peugeot3008",name:"Peugeot 3008",w:2.1,len:4.45,maxKmh:190,accel:8,handling:8},{id:"bolide",name:"Bugatti Bolide",w:2.12,len:4.76,maxKmh:500,accel:17,handling:10.5},{id:"roadster",name:"Tesla Roadster",w:1.88,len:4.6,maxKmh:400,accel:18,handling:9.5},{id:"ferrari599",name:"Ferrari 599 GTO",w:2.14,len:4.71,maxKmh:335,accel:14,handling:9.5},{id:"gt40",name:"Ford GT40",w:1.81,len:4.18,maxKmh:330,accel:13,handling:9},{id:"gtr",name:"Nissan GT-R",w:2.05,len:4.71,maxKmh:315,accel:14,handling:10},{id:"challenger",name:"Dodge Challenger",w:2.08,len:5.03,maxKmh:280,accel:11,handling:7.5},{id:"lancia037",name:"Lancia 037 Rally",w:1.88,len:3.92,maxKmh:220,accel:9,handling:9.5},{id:"kombi",name:"VW Kombi",w:2,len:4.5,maxKmh:120,accel:4.5,handling:6.5},{id:"beetle",name:"VW Beetle",w:1.56,len:4.08,maxKmh:130,accel:5,handling:7},{id:"kwid",name:"Renault Kwid",w:1.71,len:3.68,maxKmh:150,accel:6,handling:7.5},{id:"corolla",name:"Toyota Corolla",w:1.9,len:4.63,maxKmh:170,accel:7,handling:8},{id:"swift",name:"Suzuki Swift",w:1.8,len:3.85,maxKmh:180,accel:8,handling:9},{id:"ranger",name:"Ford Ranger",w:2.1,len:5.37,maxKmh:180,accel:8,handling:7},{id:"polo",name:"VW Polo",w:1.9,len:4.05,maxKmh:190,accel:8.5,handling:8.5},{id:"cullinan",name:"Rolls-Royce Cullinan",w:2.1,len:5.34,maxKmh:250,accel:10,handling:7.5},{id:"gt3",name:"Porsche 911 GT3 RS",w:1.99,len:4.57,maxKmh:312,accel:14,handling:10.5},{id:"huayra",name:"Pagani Huayra",w:2.2,len:4.6,maxKmh:383,accel:16,handling:10},{id:"chiron",name:"Bugatti Chiron",w:2.1,len:4.54,maxKmh:440,accel:17.5,handling:10},{id:"jesko",name:"Koenigsegg Jesko",w:2.2,len:4.61,maxKmh:480,accel:18,handling:10.5}],wm=new io;wm.setDecoderPath("draco/");var Sm=new no;Sm.setDRACOLoader(wm);var di={},so={};function O1(i,e){let t=i.scene,n=[],s=[];return t.traverse(r=>{if(!r.isMesh)return;r.castShadow=!0,r.receiveShadow=!1,r.frustumCulled=!1;let o=Array.isArray(r.material)?r.material:[r.material];for(let a of o){if(!a)continue;a.transparent&&a.opacity<.99&&(a.depthWrite=!1),a.transmission>0&&(a.transmission=0,a.transparent=!0,a.opacity=Math.min(a.opacity,.45),a.depthWrite=!1,a.needsUpdate=!0);let c=(a.name||"").toLowerCase();/tail|brake|rear.?light|back.?light|lights_?glass_?back|stop|red_glass/.test(c)&&!/front/.test(c)?s.push(a):(/head|front.?light|light.*front|lights?front|led|lamp|phare|lights_red|lichter|projector|lightemissive|lighta_material|headlights/.test(c)||/^light/.test(c))&&n.push(a),a.envMapIntensity===void 0&&(a.envMapIntensity=1)}}),{scene:t,headMats:n,tailMats:s}}function ta(i,e,t){let n=i+(e?"_lo":"");return di[n]?Promise.resolve(di[n]):(so[n]||(so[n]=new Promise((s,r)=>{Nc(Sm,`models/${n}.glb`,o=>{di[n]=O1(o,!e),delete so[n],s(di[n])},t,o=>{delete so[n],r(o)})})),so[n])}var js=(i,e)=>!!di[i+(e?"_lo":"")],zc=null;function k1(){if(zc)return zc;let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,10,64,64,64);return t.addColorStop(0,"rgba(0,0,0,0.55)"),t.addColorStop(.6,"rgba(0,0,0,0.3)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),zc=new Tn(i),zc}function Qs(i,e,t){let n=di[i+(e?"_lo":"")]||di[i+"_lo"],s=Vt.find(u=>u.id===i),r=n.scene.clone(!0),o=new Map;r.traverse(u=>{if(!u.isMesh)return;let f=d=>{if(d&&/^BODY_PAINT/.test(d.name)){if(!o.has(d)){let m=d.clone();m.color.setHex(t),m.metalness=Math.max(m.metalness,.5),m.roughness=Math.min(m.roughness,.35),m.envMapIntensity=1.2,o.set(d,m)}return o.get(d)}return d};u.material=Array.isArray(u.material)?u.material.map(f):f(u.material)});let a=[],c=[];r.traverse(u=>{/^wheel_(FL|FR|RL|RR)$/.test(u.name)&&c.push(u)});for(let u of c){let f=new ut;f.position.copy(u.position),u.position.set(0,0,0),r.add(f),f.add(u);let d=new mn().setFromObject(u);f.userData.spin=u,f.userData.front=/F/.test(u.name),f.userData.radius=Math.max(.25,(d.max.y-d.min.y)/2),a.push(f)}let l=new re(new Dt(s.w+.9,s.len+.9),new Tt({map:k1(),transparent:!0,depthWrite:!1,opacity:.9}));l.rotation.x=-Math.PI/2,l.position.y=.06,l.renderOrder=1,l.userData.own=!0,r.add(l);let h=new re(new In(.3,10,8),new Tt({color:5609983,transparent:!0,opacity:0,depthWrite:!1,blending:Mn}));return h.position.set(0,.38,s.len/2+.35),h.scale.set(1.6,.45,2.2),h.userData.own=!0,r.add(h),r.userData={spec:s,wheels:a,glow:h,paint:[...o.values()],proto:n},r}function Em(i){for(let e in di){let t=di[e];for(let n of t.headMats)n.emissive=n.emissive||new Ae,n.emissive.setHex(16773840),n.emissiveIntensity=i?4:0;for(let n of t.tailMats)n.emissive=n.emissive||new Ae,n.emissive.setHex(16722458),n.emissiveIntensity=i?2.5:0}}function Tm(i){for(let e in di)di[e].scene.traverse(t=>{if(t.isMesh){let n=Array.isArray(t.material)?t.material:[t.material];for(let s of n)s&&(s.envMapIntensity=i)}})}function er(i){if(i){for(let e of i.userData.paint||[])e.dispose();i.traverse(e=>{e.isMesh&&e.userData.own&&(e.geometry.dispose(),e.material&&e.material.dispose&&e.material.dispose())})}}var na=class i extends re{constructor(){let e=i.SkyShader,t=new Ut({name:e.name,uniforms:_i.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:an,depthWrite:!1});super(new $e(1,1,1),t),this.isSky=!0}};na.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new N},up:{value:new N(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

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
		// this pre-calcuation replaces older TotalRayleigh(vec3 lambda) function:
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

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorbtion + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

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
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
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
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Fc=i=>i[Math.floor(Math.random()*i.length)],zm="kidcars-progress-v1",ie={stars:0,missions:0,deliveries:0,km:0,bestKmh:0,boosts:0,horns:0,worlds:{},cars:{},nightKm:0,photos:0,duas:0,masjids:0,goodStops:0,pads:0,stickers:{}};try{Object.assign(ie,JSON.parse(localStorage.getItem(zm)||"{}"))}catch(i){}function Yi(){try{localStorage.setItem(zm,JSON.stringify(ie))}catch(i){}}var kc=[{id:"star1",e:"\u2B50",n:"First Star",ok:()=>ie.stars>=1},{id:"star50",e:"\u{1F31F}",n:"Star Collector",ok:()=>ie.stars>=50},{id:"star200",e:"\u2728",n:"Star Hunter",ok:()=>ie.stars>=200},{id:"star500",e:"\u{1F4AB}",n:"Star Master",ok:()=>ie.stars>=500},{id:"star1000",e:"\u{1F320}",n:"Star Legend",ok:()=>ie.stars>=1e3},{id:"m1",e:"\u{1F3AF}",n:"First Mission",ok:()=>ie.missions>=1},{id:"m5",e:"\u{1F3C5}",n:"Five Missions",ok:()=>ie.missions>=5},{id:"m20",e:"\u{1F3C6}",n:"Mission Champ",ok:()=>ie.missions>=20},{id:"km5",e:"\u{1F6E3}\uFE0F",n:"5 km Driven",ok:()=>ie.km>=5},{id:"km25",e:"\u{1F5FA}\uFE0F",n:"25 km Driven",ok:()=>ie.km>=25},{id:"km100",e:"\u{1F30D}",n:"100 km Driven",ok:()=>ie.km>=100},{id:"sp100",e:"\u{1F4A8}",n:"100 km/h",ok:()=>ie.bestKmh>=100},{id:"sp200",e:"\u{1F680}",n:"200 km/h",ok:()=>ie.bestKmh>=200},{id:"sp300",e:"\u26A1",n:"300 km/h",ok:()=>ie.bestKmh>=300},{id:"wc",e:"\u{1F333}",n:"Country Driver",ok:()=>(ie.worlds.country||0)>=1},{id:"wd",e:"\u{1F335}",n:"Desert Driver",ok:()=>(ie.worlds.desert||0)>=1},{id:"wci",e:"\u{1F3D9}\uFE0F",n:"City Driver",ok:()=>(ie.worlds.city||0)>=1},{id:"ws",e:"\u26C4",n:"Snow Driver",ok:()=>(ie.worlds.snow||0)>=1},{id:"wl",e:"\u{1F3D8}\uFE0F",n:"Lenasia Driver",ok:()=>(ie.worlds.lenasia||0)>=1},{id:"night",e:"\u{1F319}",n:"Night Owl",ok:()=>ie.nightKm>=1},{id:"d1",e:"\u{1F6CB}\uFE0F",n:"Recliner Delivered",ok:()=>ie.deliveries>=1},{id:"d10",e:"\u{1F69A}",n:"Delivery Pro",ok:()=>ie.deliveries>=10},{id:"cars",e:"\u{1F697}",n:"Drove 14 Cars",ok:()=>Object.keys(ie.cars).length>=14},{id:"cars26",e:"\u{1F3CE}\uFE0F",n:"Drove Every Car",ok:()=>Object.keys(ie.cars).length>=26},{id:"fast",e:"\u{1F3CE}\uFE0F",n:"Speed Demon",ok:()=>ie.bestKmh>=400},{id:"horn",e:"\u{1F4E3}",n:"Beep Beep",ok:()=>ie.horns>=20},{id:"photo",e:"\u{1F4F8}",n:"Photographer",ok:()=>ie.photos>=1},{id:"dua",e:"\u{1F932}",n:"Bismillah",ok:()=>(ie.duas||0)>=5},{id:"masjid",e:"\u{1F54C}",n:"Masjid Visitor",ok:()=>(ie.masjids||0)>=10},{id:"stop",e:"\u{1F6A6}",n:"Good Driver",ok:()=>(ie.goodStops||0)>=5},{id:"pad",e:"\u26A1",n:"Zoom Zoom",ok:()=>(ie.pads||0)>=10},{id:"jump",e:"\u{1FABD}",n:"High Flyer",ok:()=>(ie.jumps||0)>=5},{id:"kind1",e:"\u{1F496}",n:"Kind Driver",ok:()=>(ie.kindStars||0)>=1},{id:"kind10",e:"\u{1F49D}",n:"Super Kind",ok:()=>(ie.kindStars||0)>=10},{id:"gentle",e:"\u{1F422}",n:"Gentle Driver",ok:()=>(ie.gentleKm||0)>=10},{id:"days",e:"\u{1F381}",n:"Came Back 5 Days",ok:()=>(ie.days||0)>=5},{id:"race1",e:"\u{1F3C1}",n:"First Win",ok:()=>(ie.raceWins||0)>=1},{id:"race5",e:"\u{1F3C6}",n:"Race Champion",ok:()=>(ie.raceWins||0)>=5},{id:"drift",e:"\u{1F300}",n:"Drift Star",ok:()=>(ie.driftM||0)>=300},{id:"trap3",e:"\u26A1",n:"Zoom Gate Star",ok:()=>(ie.trap3||0)>=1},{id:"park",e:"\u{1F17F}\uFE0F",n:"Perfect Parker",ok:()=>(ie.perfectParks||0)>=1},{id:"near",e:"\u{1F62E}",n:"Close Call",ok:()=>(ie.nears||0)>=10},{id:"combo",e:"\u{1F525}",n:"Combo King",ok:()=>(ie.bestChain||0)>=1e3},{id:"dash",e:"\u23F1\uFE0F",n:"Dash Champion",ok:()=>(ie.dashes||0)>=3}];function ro(){let i=[];for(let e of kc)!ie.stickers[e.id]&&e.ok()&&(ie.stickers[e.id]=1,i.push(e));return i.length&&Yi(),i}var Fm=400,pi=null,tr=[],Am=new Xe,Rm=new N,Cm=new en,B1=new N(1,1,1),Im=new ln;function Om(i){let e=new ui;for(let s=0;s<10;s++){let r=s%2?.3:.7,o=s/10*Math.PI*2-Math.PI/2,a=Math.cos(o)*r,c=Math.sin(o)*r;s?e.lineTo(a,c):e.moveTo(a,c)}e.closePath();let t=new fs(e,{depth:.16,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2});t.center();let n=new ct({color:16762940,emissive:16751104,emissiveIntensity:.8,roughness:.3,metalness:.4});return pi=new Qe(t,n,Fm),pi.frustumCulled=!1,pi.count=0,i.add(pi),pi}function nr(i,e,t){tr.length>=Fm||tr.push({x:i,z:e,g:t,alive:!0,ph:Math.random()*6.28})}function Ms(i){for(let e=tr.length-1;e>=0;e--)tr[e].g===i&&tr.splice(e,1)}function km(){tr.length=0,pi&&(pi.count=0)}var If=0;function Bm(i,e,t){if(!pi)return 0;If+=i*2.2;let n=0,s=0;for(let r of tr){if(!r.alive)continue;let o=!1;for(let[a,c]of e){let l=r.x-a,h=r.z-c;if(l*l+h*h<2.3*2.3){o=!0;break}}if(o){r.alive=!1,s++,t&&t(r.x,r.z);continue}Rm.set(r.x,1.05+Math.sin(If*1.4+r.ph)*.14,r.z),Im.set(0,If+r.ph,0),Cm.setFromEuler(Im),Am.compose(Rm,Cm,B1),pi.setMatrixAt(n++,Am)}return pi.count=n,pi.instanceMatrix.needsUpdate=!0,s}function Hm(i){let e=new ut,t=new Tt({color:16766282,transparent:!0,opacity:.32,depthWrite:!1,blending:Mn,side:Lt,fog:!1}),n=new re(new Gt(1.6,2.2,60,16,1,!0),t);n.position.y=30,e.add(n);let s=new re(new ds(3.2,.25,8,32),new ct({color:16766282,emissive:16756736,emissiveIntensity:1.2,roughness:.3}));return s.rotation.x=Math.PI/2,s.position.y=.4,e.add(s),e.visible=!1,i.add(e),e.userData.tick=(r,o)=>{s.position.y=.5+Math.sin(o*2.5)*.3,s.rotation.z+=r,t.opacity=.26+Math.sin(o*3)*.08},e}function Gm(){let i=new ut,e=new ct({color:5913382,roughness:.55,metalness:.05}),t=new ct({color:2825492,roughness:.7}),n=new ct({color:13677676,roughness:.35,metalness:.7}),s=(r,o,a,c,l,h,u,f=0)=>{let d=new re(new $e(r,o,a),c);return d.position.set(l,h,u),d.rotation.x=f,d.castShadow=!0,i.add(d),d};return s(.95,.12,.9,t,0,.06,0),s(.8,.3,.8,e,0,.3,.05),s(.8,.85,.28,e,0,.78,-.42,-.22),s(.2,.42,.85,e,-.45,.42,0),s(.2,.42,.85,e,.45,.42,0),s(.7,.14,.42,e,0,.36,.62,.35),s(.5,.06,.06,n,0,1.18,-.5),i.scale.setScalar(.85),i}var Pf=26,Mi=null,Pm=new Xe,Lm=new N,Dm=new en,Nm=new N,Um=new ln;function Vm(i){let e=new ui;e.moveTo(0,.9),e.lineTo(.75,-.1),e.lineTo(.3,-.1),e.lineTo(.3,-.9),e.lineTo(-.3,-.9),e.lineTo(-.3,-.1),e.lineTo(-.75,-.1),e.closePath();let t=new fs(e,{depth:.14,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:1});t.rotateX(-Math.PI/2),t.rotateY(Math.PI),t.scale(2,1.6,2);let n=new ct({color:16766282,emissive:16752640,emissiveIntensity:.7,roughness:.35,metalness:.3,transparent:!0,opacity:.95});return Mi=new Qe(t,n,Pf),Mi.frustumCulled=!1,Mi.count=0,i.add(Mi),Mi}function Lf(i,e,t,n){if(!i||i.length<2)return null;let s={d:1/0,i:0,t:0};for(let u=0;u<i.length-1;u++){let f=i[u],d=i[u+1],m=d[0]-f[0],v=d[1]-f[1],g=m*m+v*v||1,p=((e-f[0])*m+(t-f[1])*v)/g;p=Math.max(0,Math.min(1,p));let S=Math.hypot(e-f[0]-m*p,t-f[1]-v*p);S<s.d&&(s={d:S,i:u,t:p})}let r=s.i,o=i[r],a=i[r+1],c=n,l=o[0]+(a[0]-o[0])*s.t,h=o[1]+(a[1]-o[1])*s.t;for(;r<i.length-1;){let u=i[r+1],f=Math.hypot(u[0]-l,u[1]-h);if(f>=c){l+=(u[0]-l)*c/(f||1),h+=(u[1]-h)*c/(f||1),c=0;break}c-=f,l=u[0],h=u[1],r++}return{d:s.d,x:l,z:h}}function ia(i,e,t,n){if(!Mi)return;if(!i||i.length<2){Mi.count=0;return}let s=0,r=7,o=9,a=[];{let h={d:1/0,i:0,t:0};for(let d=0;d<i.length-1;d++){let m=i[d],v=i[d+1],g=v[0]-m[0],p=v[1]-m[1],S=g*g+p*p||1,M=((e-m[0])*g+(t-m[1])*p)/S;M=Math.max(0,Math.min(1,M));let y=Math.hypot(e-m[0]-g*M,t-m[1]-p*M);y<h.d&&(h={d:y,i:d,t:M})}let u=i[h.i],f=i[h.i+1];a.push([u[0]+(f[0]-u[0])*h.t,u[1]+(f[1]-u[1])*h.t]);for(let d=h.i+1;d<i.length;d++)a.push(i[d])}let c=0,l=r;for(let h=0;h<a.length-1&&s<Pf;h++){let u=a[h],f=a[h+1],d=Math.hypot(f[0]-u[0],f[1]-u[1]);if(d<.01)continue;let m=(f[0]-u[0])/d,v=(f[1]-u[1])/d,g=Math.atan2(-m,-v);for(;l<=c+d&&s<Pf;){let p=l-c;Lm.set(u[0]+m*p,.75+Math.sin(n*4+s*.9)*.12,u[1]+v*p),Um.set(0,g,0),Dm.setFromEuler(Um);let S=1+Math.sin(n*4+s*.9)*.08;Nm.set(S,1,S),Pm.compose(Lm,Dm,Nm),Mi.setMatrixAt(s++,Pm),l+=o}c+=d}Mi.count=s,Mi.instanceMatrix.needsUpdate=!0}var H1=i=>{let e=(i.name||"").toLowerCase(),t=i.k;return/masjid|mosque|islam|sufi|jumma/.test(e)||t==="mosque"||t==="place_of_worship"?"\u{1F54C}":{mall:"\u{1F6CD}\uFE0F",school:"\u{1F3EB}",park:"\u{1F333}",supermarket:"\u{1F6D2}",hospital:"\u{1F3E5}",clinic:"\u{1F3E5}",library:"\u{1F4DA}",police:"\u{1F693}",fuel:"\u26FD",sports_centre:"\u26BD",community_centre:"\u{1F3DB}\uFE0F",childcare:"\u{1F9F8}",retail:"\u{1F3EA}",commercial:"\u{1F3EA}",chemist:"\u{1F48A}",butcher:"\u{1F969}",stationery:"\u270F\uFE0F"}[t]||"\u{1F4CD}"},G1=/cemetery|parking|residential/,Oc=class{constructor(){this.cur=null,this.seq=0,this.ownStars=0}next(e){let t=this.seq++,n={stars:()=>({kind:"stars",icon:"\u2B50",text:`Collect ${10+5*(t%3)} stars`,need:10+5*(t%3),have:0,reward:20}),km:()=>({kind:"km",icon:"\u{1F6E3}\uFE0F",text:`Drive ${t>6?2:1} km`,need:(t>6?2:1)*1e3,have:0,reward:20,unit:"km"}),speed:()=>{let a=Math.round(e.maxKmh*(.5+Math.min(.3,t*.03))/10)*10;return{kind:"speed",icon:"\u{1F4A8}",text:`Reach ${a} km/h`,need:a,have:0,reward:20,unit:"kmh"}},clean:()=>({kind:"clean",icon:"\u{1F422}",text:"Gentle driver: 600 m with no bumps",need:600,have:0,reward:25,unit:"m"}),boost:()=>({kind:"boost",icon:"\u26A1",text:"Use boost 3 times",need:3,have:0,reward:15}),horn:()=>({kind:"horn",icon:"\u{1F4E3}",text:"Honk the horn 5 times",need:5,have:0,reward:10}),pass:()=>({kind:"pass",icon:"\u{1F697}",text:`Pass ${3+t%2*2} cars`,need:3+t%2*2,have:0,reward:25}),race:()=>({kind:"race",icon:"\u{1F3C1}",text:"Race to the finish line!",need:1,have:0,reward:60}),trap:()=>({kind:"trap",icon:"\u26A1",text:`Get ${t>8?"\u2B50\u2B50\u2B50":"\u2B50\u2B50"} at a zoom gate`,need:t>8?3:2,have:0,reward:30,unit:"rating"}),drift:()=>({kind:"drift",icon:"\u{1F300}",text:`Drift for ${t>8?150:80} m`,need:t>8?150:80,have:0,reward:30,unit:"m",hint:"Turn hard and tap STOP to slide!"}),near:()=>({kind:"near",icon:"\u{1F62E}",text:`${t>8?5:3} close passes`,need:t>8?5:3,have:0,reward:30,hint:"Zoom past cars, close but no touching!"}),skill:()=>({kind:"skill",icon:"\u{1F525}",text:`Make a ${t>8?800:400}-point combo`,need:t>8?800:400,have:0,reward:35,unit:"pts",hint:"Drift, jump and pass cars in a row!"})},r=["stars","race","drift","trap","km","near","speed","skill","clean","race","boost","pass","drift","horn"].filter(a=>e.traffic||a!=="pass"&&a!=="near").filter(a=>!e.isMap||a!=="trap"&&a!=="pass"&&a!=="race").map(a=>n[a]),o=null;if(e.force&&(o=e.force==="raceMap"?this.raceMission(e):n[e.force]?n[e.force]():null),!o)if(e.isMap){let a=t%6;if(a===0?o=this.gotoMission(e):a===1?o=this.deliverMission(e):a===2?o=this.raceMission(e):a===3?o=this.starStreetMission(e):a===4&&(o=this.gotoMission(e,!0)),!o&&t%12===11&&e.showroomAt){let c=this.snap(e.road,e.showroomAt[0],e.showroomAt[1],!0),l=c?Math.hypot(c[0]-e.x,c[1]-e.z):0;c&&l>300&&l<9e3&&(o={kind:"goto",icon:"\u{1F6CB}\uFE0F",text:"Big trip: drive to Glyde-X Recliners",target:[c[0],c[1]],poi:e.showroomAt,need:1,have:0,reward:80})}o||(o=Fc([n.drift,n.skill,n.stars,n.near].filter(c=>e.traffic||c!==n.near))())}else o=r[t%r.length]();return o.phase=0,this.cur=o,this.ownStars=0,o}snap(e,t,n,s){let r=e.nearest(t,n,{skipMinor:!0});return s&&(!r||r.d>60)&&(r=e.nearest(t,n)),!r||r.d>1e8||r.d>90?null:[r.px,r.pz,r.name]}nearPoi(e,t,n){let r=e.road.data.pois.filter(o=>o.name&&!G1.test(o.k)&&o.name.length<34).map(o=>({p:o,d:Math.hypot(o.c[0]-e.x,o.c[1]-e.z)})).filter(o=>o.d>t&&o.d<n);for(let o=0;o<12&&r.length;o++){let a=Fc(r),c=this.snap(e.road,a.p.c[0],a.p.c[1]);if(c)return{p:a.p,t:c,d:a.d}}return null}gotoMission(e,t){let n=this.nearPoi(e,150,t?500:650);if(!n)return null;let s={kind:"goto",icon:H1(n.p),text:`Drive to ${n.p.name}`,target:[n.t[0],n.t[1]],poi:n.p.c,need:1,have:0,reward:25};return t&&(s.text=`Dash to ${n.p.name}!`,s.timer=Math.round(Math.max(30,n.d/6)),s.timeLimit=s.timer,s.reward=50,s.icon="\u23F1\uFE0F"),s}starStreetMission(e){let t=e.road.nodes,n=[];for(let u of e.road.roads){if(!u.name||!/residential|tertiary|secondary|unclassified/.test(u.t)||u.len<120)continue;let f=t[u.n[Math.floor(u.n.length/2)]],d=Math.hypot(f[0]-e.x,f[1]-e.z);d<150||d>600||n.push({r:u,p:f,d})}if(!n.length)return null;let{r:s,p:r}=Fc(n),o=s.n.map(u=>t[u]),a=0;for(let u of s.seg)a+=u;let c=a/2-30,l=0,h=[];for(let u=0;u<o.length-1&&h.length<10;u++){let f=o[u],d=o[u+1],m=s.seg[u],v=(d[0]-f[0])/m,g=(d[1]-f[1])/m;for(;c<l+m&&h.length<10;){if(c>=l){let p=c-l;h.push([f[0]+v*p-g*s.w/4,f[1]+g*p+v*s.w/4])}c+=6}l+=m}if(h.length<5)return null;for(let u of h)nr(u[0],u[1],"mission");return{kind:"stars",icon:"\u2B50",text:`Collect ${h.length} stars on ${s.name}`,target:[h[Math.floor(h.length/2)][0],h[Math.floor(h.length/2)][1]],need:h.length,have:0,reward:30,placed:!0}}raceMission(e){let t=this.nearPoi(e,300,700);if(!t)return null;let n=e.road.route(e.x,e.z,t.t[0],t.t[1]);if(!n||n.length<3)return null;let s=0;for(let r=1;r<n.length;r++)s+=Math.hypot(n[r][0]-n[r-1][0],n[r][1]-n[r-1][1]);return s<250||s>1400?null:{kind:"race",icon:"\u{1F3C1}",text:`Race to ${t.p.name}!`,target:[t.t[0],t.t[1]],poi:t.p.c,route:n,need:1,have:0,reward:60}}deliverMission(e){if(!e.showroomAt)return null;let t=null,n=!1,s="";if(Math.hypot(e.showroomAt[0]-e.x,e.showroomAt[1]-e.z)<900&&(t=this.snap(e.road,e.showroomAt[0],e.showroomAt[1],!0)),!t){let h=this.nearPoi(e,120,500);if(!h)return null;t=h.t,n=!0,s=h.p.name}let o=e.road.nodes,a=[];for(let h of e.road.roads){if(!h.name||!/residential|living_street|unclassified/.test(h.t)||h.len<80)continue;let u=o[h.n[Math.floor(h.n.length/2)]],f=Math.hypot(u[0]-t[0],u[1]-t[1]);f<200||f>(n?600:3200)||a.push({r:h,p:u})}if(!a.length)return null;a.sort((h,u)=>Math.hypot(h.p[0]-t[0],h.p[1]-t[1])-Math.hypot(u.p[0]-t[0],u.p[1]-t[1]));let{r:c,p:l}=Fc(a.slice(0,Math.max(6,Math.ceil(a.length/4))));return{kind:"deliver",icon:"\u{1F6CB}\uFE0F",text:n?`Fetch a recliner from the Glyde-X van at ${s}`:"Pick up a recliner at Glyde-X",text2:`Deliver it to a house on ${c.name}`,target:[t[0],t[1]],target2:[l[0],l[1]],need:2,have:0,reward:40,van:n}}event(e,t){let n=this.cur;if(!n||n.done)return!1;switch(n.kind){case"stars":e==="star"&&n.have++;break;case"km":e==="dist"&&(n.have+=t);break;case"speed":e==="speed"&&(n.have=Math.max(n.have,t));break;case"clean":e==="dist"&&(n.have+=t),e==="hit"&&(n.have=0);break;case"boost":e==="boost"&&n.have++;break;case"horn":e==="horn"&&n.have++;break;case"pass":e==="pass"&&n.have++;break;case"goto":e==="pos"&&(Math.hypot(t[0]-n.target[0],t[1]-n.target[1])<22||Math.hypot(t[0]-n.poi[0],t[1]-n.poi[1])<45)&&(n.have=1);break;case"deliver":if(e==="pos"){let s=n.phase===0?n.target:n.target2;if(n.phase===0&&Math.hypot(t[0]-s[0],t[1]-s[1])<22)return n.phase=1,n.have=1,"pickup";n.phase===1&&!n.bay&&Math.hypot(t[0]-s[0],t[1]-s[1])<22&&(n.have=2)}e==="parked"&&n.phase===1&&(n.have=2);break;case"race":e==="race"&&(n.have=1,n.won=!!t,t||(n.reward=15));break;case"trap":e==="trap"&&(n.have=Math.max(n.have,t));break;case"drift":e==="driftm"&&(n.have+=t);break;case"near":e==="near"&&n.have++;break;case"skill":e==="bank"&&(n.have=Math.max(n.have,t));break}return n.have>=n.need?(n.done=!0,"done"):!1}target(){let e=this.cur;return!e||e.done?null:e.kind==="goto"||e.kind==="race"&&e.target||e.kind==="stars"&&e.placed&&e.have===0?e.target:e.kind==="deliver"?e.phase===0?e.target:e.target2:null}tick(e){let t=this.cur;return!t||t.done||t.timer==null?null:(t.timer-=e,t.timer<=0?(t.timer=null,t.reward=25,t.text=t.text.replace(/^Dash to (.*)!$/,"Drive to $1"),t.icon="\u{1F4CD}","timeout"):null)}label(){let e=this.cur;if(!e)return{icon:"",text:"",prog:""};let t=e.kind==="deliver"&&e.phase===1?e.text2:e.text,n="";return e.unit==="km"?n=`${(Math.min(e.have,e.need)/1e3).toFixed(1)} / ${(e.need/1e3).toFixed(0)} km`:e.unit==="m"?n=`${Math.min(e.have,e.need).toFixed(0)} / ${e.need} m`:e.unit==="rating"?n=e.have?"\u2B50".repeat(e.have):"":e.kind==="race"?n="":e.unit==="kmh"?n=`${Math.round(e.have)} / ${e.need}`:e.timer!=null?n=`${Math.floor(e.timer/60)}:${String(Math.ceil(e.timer%60)).padStart(2,"0")}`:e.kind==="goto"||e.kind==="deliver"?n="":n=`${e.have} / ${e.need}`,{icon:e.icon,text:t,prog:n}}};var bi=4,ir=64,Nt=13.5,tn=[-4.3,0,4.3],oo=Nt/2+3.3,et=(i,e)=>i+Math.random()*(e-i);var wi=new en,Si=new N,Ei=new N(1,1,1),Qn=new Xe,ei=new ln;function bs(i,e,t,n,s,r,o){Si.set(t,n,s),ei.set(0,r,0),wi.setFromEuler(ei),Ei.set(o,o,o),Qn.compose(Si,wi,Ei),i.setMatrixAt(e,Qn)}function Wm(i,e){let t=new Qe(i.trunk.geometry,i.trunk.material,e.length),n=new Qe(i.cards.geometry,i.cards.material,e.length*i.cards.n),s=0;return e.forEach((r,o)=>{let{x:a,z:c,scale:l}=r;Si.set(a,0,c),ei.set(0,r.rot||0,0),wi.setFromEuler(ei),Ei.set(l,i.trunk.h*l,l),Qn.compose(Si,wi,Ei),t.setMatrixAt(o,Qn);let h=i.cards;for(let u=0;u<h.n;u++){let f=et(0,6.28),d=et(-1,1),m=Math.sqrt(1-d*d)*et(.35,1),v=h.yc+d*h.ry,g=h.rx;if(h.cone){let S=(u+.5)/h.n;v=h.yc-h.ry+S*h.ry*2,g=h.rx*(1.15-S)}Si.set(a+Math.cos(f)*m*g*l,v*l,c+Math.sin(f)*m*g*l),h.flat?ei.set(Math.PI/2-et(.15,.45),et(0,6.28),0,"YXZ"):ei.set(et(-h.tilt,h.tilt),et(0,6.28),et(-.3,.3),"YXZ"),wi.setFromEuler(ei);let p=l*et(.8,1.15);Ei.set(p,p,p),Qn.compose(Si,wi,Ei),n.setMatrixAt(s++,Qn)}}),t.castShadow=!0,n.castShadow=!0,t.frustumCulled=!1,n.frustumCulled=!1,[t,n]}var Bc=class{constructor(e,t){this.scene=e,this.style=t,this.group=new ut,e.add(this.group),this.samples=[],this.chunks=new Map,this.gen={x:0,z:0,h:0,s:0,k:0,kTarget:0,left:0,rampLen:40},this.piece=null,this.piece={type:"straight",left:200},this.extend(1500)}nextPiece(){if(Math.random()<.35)return{type:"straight",left:et(80,260)};let t=et(140,480),n=et(12,65)*Math.PI/180;return{type:"curve",k:(Math.random()<.5?-1:1)/t,left:t*n,ramp:40}}extend(e){let t=this.gen;for(;t.s<e;){(!this.piece||this.piece.left<=0)&&(this.piece=this.nextPiece());let n=this.piece,s=n.type==="curve"?n.k:0;t.k+=(s-t.k)*Math.min(1,bi/35),t.h+=t.k*bi,t.x+=-Math.sin(t.h)*bi,t.z+=-Math.cos(t.h)*bi,t.s+=bi,n.left-=bi,this.samples.push({x:t.x,z:t.z,h:t.h,s:t.s,k:t.k})}}pointAt(e){let t=e/bi,n=Math.floor(t),s=t-n;n<0&&(n=0),n>=this.samples.length-1&&(n=this.samples.length-2);let r=this.samples[n],o=this.samples[n+1],a=o.h-r.h;a>Math.PI&&(a-=Math.PI*2),a<-Math.PI&&(a+=Math.PI*2);let c=r.h+a*s;return{x:r.x+(o.x-r.x)*s,z:r.z+(o.z-r.z)*s,h:c,rx:Math.cos(c),rz:-Math.sin(c),fx:-Math.sin(c),fz:-Math.cos(c)}}nearest(e,t,n){let s=this.samples.length,r=-1,o=1/0,a=Math.max(0,n-40),c=Math.min(s-1,n+40);for(let g=a;g<=c;g++){let p=this.samples[g],S=(p.x-e)**2+(p.z-t)**2;S<o&&(o=S,r=g)}let l=this.samples[r],h=Math.cos(l.h),u=-Math.sin(l.h),f=-Math.sin(l.h),d=-Math.cos(l.h),m=e-l.x,v=t-l.z;return{i:r,d:m*h+v*u,along:m*f+v*d,s:l.s+(m*f+v*d),h:l.h,fx:f,fz:d,rx:h,rz:u,k:l.k}}ensure(e){let t=Math.max(0,Math.floor((e-70)/ir)),n=Math.floor((e+330)/ir);this.extend((n+2)*ir*bi);for(let[s,r]of this.chunks)(s<t||s>n+1)&&(this.disposeChunk(r),this.chunks.delete(s));for(let s=t;s<=n;s++)this.chunks.has(s)||this.chunks.set(s,this.buildChunk(s))}disposeChunk(e){this.group.remove(e.group),Ms("c"+e.ci),e.group.traverse(t=>{if(t.isInstancedMesh){t.dispose();return}t.isMesh&&!t.userData.shared&&t.geometry.dispose()})}obstaclesNear(e){let t=[],n=Math.floor((e-20)/ir),s=Math.floor((e+20)/ir);for(let r=n;r<=s;r++){let o=this.chunks.get(r);if(o)for(let a of o.obstacles)t.push(a)}return t}ribbon(e,t,n,s,r,o,a=!1){let c=t-e+1,l=new Float32Array(c*2*3),h=new Float32Array(c*2*2),u=[];for(let d=0;d<c;d++){let m=this.samples[e+d],v=Math.cos(m.h),g=-Math.sin(m.h);l.set([m.x+v*n,r,m.z+g*n,m.x+v*s,r,m.z+g*s],d*6);let p=m.s*o;if(h.set([0,p,1,p],d*4),d<c-1){let S=d*2;s>n?u.push(S,S+1,S+2,S+1,S+3,S+2):u.push(S,S+2,S+1,S+1,S+2,S+3)}}let f=new at;return f.setAttribute("position",new Ve(l,3)),f.setAttribute("uv",new Ve(h,2)),f.setIndex(u),f.computeVertexNormals(),f}shortRibbon(e,t,n,s,r){let a=new Float32Array(12),c=new Float32Array(8);[e,t].forEach((h,u)=>{let f=this.pointAt(h);a.set([f.x+f.rx*n,r,f.z+f.rz*n,f.x+f.rx*s,r,f.z+f.rz*s],u*6),c.set([0,u,1,u],u*4)});let l=new at;return l.setAttribute("position",new Ve(a,3)),l.setAttribute("uv",new Ve(c,2)),l.setIndex(s>n?[0,1,2,1,3,2]:[0,2,1,1,2,3]),l.computeVertexNormals(),l}buildChunk(e){let t=this.style,n=t.mats,s=e*ir,r=Math.min(this.samples.length-1,(e+1)*ir),o=new ut,a=[],c=this.samples[s].s,l=this.samples[r].s,h=new re(this.ribbon(s,r,-Nt/2,Nt/2,.05,1/7),n.road);h.receiveShadow=!0,o.add(h);for(let m of[-1,1]){let v=new re(this.ribbon(s,r,m*Nt/2,m*(Nt/2+3.2),.035,.14285714285714285),n.shoulder);v.receiveShadow=!0,o.add(v),o.add(new re(this.ribbon(s,r,m*(Nt/2-.45),m*(Nt/2-.27),.07,1),n.line))}let u=[];for(let m=Math.ceil(c/9)*9;m<l;m+=9)for(let v of[-2.15,2.15])u.push(this.shortRibbon(m,m+3.2,v-.08,v+.08,.07));if(u.length){let m=V1(u);o.add(new re(m,n.line))}if(t.guardrail){let m=(r-s+1)*2,v=new Qe(n.railGeo,n.rail,m),g=new Qe(n.postGeo,n.rail,m),p=0;for(let S=s;S<=r;S++)for(let M of[-1,1]){let y=this.samples[S],T=Math.cos(y.h),x=-Math.sin(y.h);bs(v,p,y.x+T*M*oo,.7,y.z+x*M*oo,y.h,1),bs(g,p,y.x+T*M*(oo+.05),.38,y.z+x*M*(oo+.05),y.h,1),p++}v.frustumCulled=!1,g.frustumCulled=!1,o.add(v,g)}if(t.poles){let m=Math.floor((l-c)/10)*2,v=new Qe(n.poleGeo,n.pole,m),g=0;for(let p=c;p<l-1&&g<m;p+=10)for(let S of[-1,1]){let M=this.pointAt(p);bs(v,g++,M.x+M.rx*S*(Nt/2+.9),.7,M.z+M.rz*S*(Nt/2+.9),M.h,1)}v.count=g,o.add(v)}for(let m of t.scatter){if(m.tree){let p=m.tree,S=m.perChunk,M=new Qe(p.trunk.geometry,p.trunk.material,S),y=new Qe(p.cards.geometry,p.cards.material,S*p.cards.n),T=0;for(let x=0;x<S;x++){let w=et(c,l),b=(Math.random()<.5?-1:1)*et(m.lat[0],m.lat[1]),_=this.pointAt(w),R=et(m.scale[0],m.scale[1]),P=_.x+_.rx*b,L=_.z+_.rz*b;Si.set(P,0,L),ei.set(0,et(0,6.28),0),wi.setFromEuler(ei),Ei.set(R,p.trunk.h*R,R),Qn.compose(Si,wi,Ei),M.setMatrixAt(x,Qn);let F=p.cards;for(let V=0;V<F.n;V++){let B=et(0,6.28),H=et(-1,1),O=Math.sqrt(1-H*H)*et(.35,1),Q=F.yc+H*F.ry,ee=F.rx;if(F.cone){let Y=(V+.5)/F.n;Q=F.yc-F.ry+Y*F.ry*2,ee=F.rx*(1.15-Y)}let ne=P+Math.cos(B)*O*ee*R,ce=L+Math.sin(B)*O*ee*R;Si.set(ne,Q*R,ce),F.flat?ei.set(Math.PI/2-et(.15,.45),et(0,6.28),0,"YXZ"):ei.set(et(-F.tilt,F.tilt),et(0,6.28),et(-.3,.3),"YXZ"),wi.setFromEuler(ei);let de=R*et(.8,1.15);Ei.set(de,de,de),Qn.compose(Si,wi,Ei),y.setMatrixAt(T++,Qn)}Math.abs(b)<45&&a.push({type:"circle",x:P,z:L,r:p.obstacle*R})}M.castShadow=!0,y.castShadow=!0,M.frustumCulled=!1,y.frustumCulled=!1,o.add(M,y);continue}if(m.grass){let p=m.perChunk,S=new Qe(m.grass.geometry,m.grass.material,p);for(let M=0;M<p;M++){let y=et(c,l),x=(Math.random()<.5?-1:1)*et(m.lat[0],m.lat[1]),w=this.pointAt(y),E=et(m.scale[0],m.scale[1]);bs(S,M,w.x+w.rx*x,0,w.z+w.rz*x,et(0,6.28),E)}S.frustumCulled=!1,o.add(S);continue}let v=m.perChunk,g=m.parts.map(p=>new Qe(p.geometry,p.material,v));for(let p=0;p<v;p++){let S=et(c,l),y=(Math.random()<.5?-1:1)*et(m.lat[0],m.lat[1]),T=this.pointAt(S),x=et(m.scale[0],m.scale[1]),w=m.billboard?(Math.random()<.5?0:.5)+T.h:et(0,6.28),E=T.x+T.rx*y,b=T.z+T.rz*y;g.forEach((_,R)=>{let P=m.parts[R];bs(_,p,E,(P.y||0)*x,b,w+(P.rotY||0),x*(P.scale||1))}),m.obstacle&&Math.abs(y)<45&&a.push({type:"circle",x:E,z:b,r:m.obstacle*x})}g.forEach((p,S)=>{p.frustumCulled=!1,p.castShadow=!!m.parts[S].shadow,o.add(p)})}if(e>0)for(let m=0;m<3;m++){let v=et(c+12,l-30),g=tn[Math.floor(et(0,3))];for(let p=0;p<5;p++){let S=this.pointAt(v+p*5);nr(S.x+S.rx*g,S.z+S.rz*g,"c"+e)}}let f=[];if(e>0&&e%2===0&&n.padGeo){let m=et(c+40,l-40),v=tn[Math.floor(et(0,3))],g=this.pointAt(m),p=new re(n.padGeo,n.pad);p.position.set(g.x+g.rx*v,.1,g.z+g.rz*v),p.rotation.y=g.h,p.userData.shared=!0,p.renderOrder=1,o.add(p),f.push({x:p.position.x,z:p.position.z,fx:g.fx,fz:g.fz})}let d=[];if(e>1&&e%4===3&&n.rampGeo){let m=et(c+50,l-50),v=tn[Math.floor(et(0,3))],g=this.pointAt(m),p=new re(n.rampGeo,n.ramp);p.position.set(g.x+g.rx*v,.02,g.z+g.rz*v),p.rotation.y=g.h,p.castShadow=!0,p.userData.shared=!0,o.add(p),d.push({x:p.position.x,z:p.position.z,fx:g.fx,fz:g.fz})}if([[c+20,c+90],[c+100,c+170],[c+180,l-20]].forEach((v,g)=>{let p=et(v[0],v[1]),S=(e+g)%2===0?-1:1,M=this.pointAt(p),y=new ut,T=n.billboards[(e*3+g)%n.billboards.length],x=new re(n.bbPanelGeo,[n.rail,n.rail,n.rail,n.rail,T,n.rail]);x.position.set(0,7.5,0),x.userData.shared=!0,y.add(x);for(let _ of[-3.5,3.5]){let R=new re(n.bbPostGeo,n.rail);R.position.set(_,2.25,0),R.userData.shared=!0,y.add(R)}let w=t.buildings?Nt/2+2.2:19;y.position.set(M.x+M.rx*S*w,0,M.z+M.rz*S*w),y.rotation.y=M.h-S*(t.buildings?.08:.55),o.add(y);let E=Math.cos(y.rotation.y),b=Math.sin(y.rotation.y);for(let _ of[-3.5,3.5])a.push({type:"circle",x:y.position.x+_*E,z:y.position.z-_*b,r:.3})}),e%2===1){let v=(c+l)/2,g=this.pointAt(v),p=new ut;for(let y of[-1,1]){let T=new re(n.gantryPostGeo,n.rail);T.position.set(y*(Nt/2+1.2),3.75,0),T.userData.shared=!0,p.add(T),a.push({type:"circle",x:g.x+g.rx*y*(Nt/2+1.2),z:g.z+g.rz*y*(Nt/2+1.2),r:.4})}let S=new re(n.gantryBeamGeo,n.rail);S.position.set(0,7.5,0),S.userData.shared=!0,p.add(S);let M=new re(n.gantrySignGeo,[n.rail,n.rail,n.rail,n.rail,n.sign,n.rail]);M.position.set(0,6,.2),M.userData.shared=!0,p.add(M),p.position.set(g.x,0,g.z),p.rotation.y=g.h,o.add(p)}if(t.buildings){let m=c+et(0,10),v=0;for(;m<l-8;){for(let x of[-1,1]){let w=(Math.floor(m/37)+x)%6===0,E=t.makeBuilding(w),b=this.pointAt(m+E.d/2),_=x*(Nt/2+4.5+E.w/2+E.gap);if(E.group.position.set(b.x+b.rx*_,0,b.z+b.rz*_),E.group.rotation.y=b.h+(w?x===-1?-Math.PI/2:Math.PI/2:0),!w&&v%3===0){let L=new re(n.bbPanelGeo,[n.rail,n.rail,n.rail,n.rail,n.billboards[v%n.billboards.length],n.billboards[(v+1)%n.billboards.length]]),F=Math.min(1,E.d/13);L.scale.set(F,.7,1),L.position.set(x===-1?E.w/2-.3:-E.w/2+.3,E.h+2.3,0),L.rotation.y=x===-1?Math.PI/2:-Math.PI/2,L.userData.shared=!0,E.group.add(L);for(let V of[-3,3]){let B=new re(n.bbPostGeo,n.rail);B.scale.set(.6,.5,.6),B.position.set(L.position.x,E.h+1.1,V*F),B.userData.shared=!0,E.group.add(B)}}o.add(E.group);let R=w?E.d/2:E.w/2,P=w?E.w/2:E.d/2;a.push({type:"box",x:E.group.position.x,z:E.group.position.z,hw:R,hl:P,h:E.group.rotation.y}),v++}m+=et(14,24)}let g=Math.floor((l-c)/26)*2,p=new Qe(n.lampGeo,n.lamp,g),S=new Qe(n.lampGlowGeo,n.lampGlow,g),M=new Qe(n.poolGeo,n.pool,g),y=0;for(let x=c+5;x<l-5&&y<g;x+=26)for(let w of[-1,1]){let E=this.pointAt(x),b=E.x+E.rx*w*(Nt/2+1),_=E.z+E.rz*w*(Nt/2+1);bs(p,y,b,0,_,E.h+(w===1?Math.PI:0),1),bs(S,y,b,0,_,E.h+(w===1?Math.PI:0),1),bs(M,y,b,0,_,E.h+(w===1?Math.PI:0),1),y++,a.push({type:"circle",x:b,z:_,r:.2})}let T=new Qe(n.bannerGeo,n.banner,g);for(let x=0;x<y;x++)p.getMatrixAt(x,Qn),T.setMatrixAt(x,Qn);T.count=y,T.frustumCulled=!1,p.count=y,S.count=y,M.count=y,M.renderOrder=2,o.add(p,S,M,T)}return this.group.add(o),{ci:e,i0:s,i1:r,group:o,obstacles:a,pads:f,ramps:d}}rampAt(e,t){for(let n of this.chunks.values())for(let s of n.ramps||[]){let r=e-s.x,o=t-s.z;if(r*r+o*o>64)continue;let a=r*s.fx+o*s.fz,c=r*s.fz-o*s.fx;if(a>-.5&&a<6.5&&Math.abs(c)<1.7)return{ramp:s,t:Math.max(0,Math.min(1,a/6))}}return null}padAt(e,t){for(let n of this.chunks.values())for(let s of n.pads||[]){let r=e-s.x,o=t-s.z;if(r*r+o*o>16)continue;let a=r*s.fx+o*s.fz,c=r*s.fz-o*s.fx;if(Math.abs(a)<2.4&&Math.abs(c)<1.9)return s}return null}dispose(){for(let e of this.chunks.values())this.disposeChunk(e);this.chunks.clear(),this.scene.remove(this.group)}};function V1(i){let e=0,t=0;for(let h of i)e+=h.attributes.position.count,t+=h.index.count;let n=new Float32Array(e*3),s=new Float32Array(e*2),r=new Float32Array(e*3),o=new Uint32Array(t),a=0,c=0;for(let h of i){n.set(h.attributes.position.array,a*3),s.set(h.attributes.uv.array,a*2),r.set(h.attributes.normal.array,a*3);let u=h.index.array;for(let f=0;f<u.length;f++)o[c+f]=u[f]+a;a+=h.attributes.position.count,c+=u.length,h.dispose()}let l=new at;return l.setAttribute("position",new Ve(n,3)),l.setAttribute("uv",new Ve(s,2)),l.setAttribute("normal",new Ve(r,3)),l.setIndex(new Ve(o,1)),l}var $m=new io;$m.setDecoderPath("draco/");var Jm=new no;Jm.setDRACOLoader($m);var ao={masjid:{w:1,h:.827,d:.944},mall:{w:1,h:.31,d:.602},house:{w:1,h:.618,d:.739},showroom:{w:1,h:.457,d:.98},school:{w:1,h:.27,d:.518},engen:{w:1,h:.552,d:1.017},bigmall:{w:1,h:.236,d:.834}},Gc={},Hc=null,ti=i=>!!Gc[i];function jm(i){if(Hc)return Hc;let e=Object.keys(ao);return Hc=Promise.all(e.map(t=>new Promise(n=>{Nc(Jm,`models/lm_${t}.glb`,s=>{let r=null,o=null;if(s.scene.traverse(a=>{a.isMesh&&!r&&(r=a.geometry,o=a.material)}),!r)return n();r.computeBoundingSphere(),o.roughness=.9,o.metalness=0,Gc[t]={geo:r,mat:o,...ao[t]},n()},void 0,()=>n())}))).then(()=>{i&&i()}),Hc}var Xm=new N,qm=new en,Ym=new ln,Km=new N,Zm=new Xe;function Qm(i,e){let t=Gc[i];if(!t||!e.length)return null;/test=1/.test(location.search)&&console.log("LM "+i+" "+JSON.stringify(e.map(s=>[s.x|0,s.z|0,+s.yaw.toFixed(2),+s.sx.toFixed(1),+s.sz.toFixed(1),+s.sy.toFixed(1)])));let n=new Qe(t.geo,t.mat,e.length);return e.forEach((s,r)=>{Xm.set(s.x,0,s.z),Ym.set(0,s.yaw,0),qm.setFromEuler(Ym),Km.set(s.sx,s.sy,s.sz),Zm.compose(Xm,qm,Km),n.setMatrixAt(r,Zm)}),n.castShadow=!0,n.receiveShadow=!0,n.userData.shared=!0,n.computeBoundingSphere(),n}function sa(i,e,t,n,s){let r=ao[i];if(!Gc[i])return null;let o=t-e.x,a=n-e.z,c=null;for(let g=0;g<4;g++){let p=e.h+g*Math.PI/2,S=Math.sin(p)*o+Math.cos(p)*a;(!c||S>c.dot)&&(c={yaw:p,k:g,dot:S})}let l=c.k%2===0?e.hw:e.hl,h=c.k%2===0?e.hl:e.hw,u=2*l/r.w,f=2*h/r.d,d=Math.min(u,f);if(d<(s.min||0))return null;let m=s.stretch||1;u=Math.min(u,d*m),f=Math.min(f,d*m);let v=Math.min(d,(s.maxH||1e9)/r.h);return{id:i,x:e.x,z:e.z,yaw:c.yaw,sx:u,sy:v,sz:f,h:r.h*v}}var Ze=400,Vc=["arch","white","blue","brick","modern","white","arch"],Wc=["brick","grey","peach","brick","peach"],e0=(i,e)=>i+Math.random()*(e-i),W1=(i,e,t)=>Math.max(e,Math.min(t,i)),Mt=new en,yt=new N,bt=new N(1,1,1),pt=new Xe,At=new ln;function st(i,e,t=0){let n=i*374761393+e*668265263+t*2147483647|0;return n=(n^n>>>13)*1274126177,n=n^n>>>16,(n>>>0)%1e5/1e5}var t0={motorway:.09,trunk:.09,primary:.085,secondary:.08,tertiary:.075,residential:.07,unclassified:.07,living_street:.065,service:.06,track:.055},n0={motorway:30,trunk:26,primary:20,secondary:17,tertiary:15,residential:11,unclassified:12,living_street:7,service:7,track:6},Yc=class{constructor(e,t,n){if(this.scene=e,this.style=t,this.data=n,this.M=t.mats,this.group=new ut,e.add(this.group),this.nodes=n.nodes,this.roads=n.roads,!n.widened){for(let s of this.roads)s.w=s.t==="track"?s.w*1.15:s.t==="service"?s.w*1.3:s.w*1.45;n.widened=!0}this.suburbs=n.suburbs||[],this.signs=n.signs||[],this.tlHeads=[],this.hasRails=!1,this.isMap=!0,this.tiles=new Map,this.roadMeshes=new Map,this.areaMeshes=new Map,this.signCache=new Map,this.signMats=[],this.buildIndex(),this.makeMaterials(),this.lm=[],jm(()=>{for(let[s,r]of this.tiles)this.disposeTile(r),this.tiles.delete(s)})}buildIndex(){let e=this.nodes;this.cell=60,this.hash=new Map,this.nodeRoads=new Map,this.roadTiles=new Map,this.tileRoads=new Map,this.tileBuildings=new Map,this.tileAreas=new Map,this.tileTrees=new Map,this.tilePois=new Map;let t=(s,r)=>s*100003+r;this.roads.forEach((s,r)=>{s.len=0,s.seg=[];for(let u=0;u<s.n.length-1;u++){let f=e[s.n[u]],d=e[s.n[u+1]],m=Math.hypot(d[0]-f[0],d[1]-f[1]);s.seg.push(m),s.len+=m;let v=Math.min(f[0],d[0]),g=Math.max(f[0],d[0]),p=Math.min(f[1],d[1]),S=Math.max(f[1],d[1]);for(let M=Math.floor(v/this.cell);M<=Math.floor(g/this.cell);M++)for(let y=Math.floor(p/this.cell);y<=Math.floor(S/this.cell);y++){let T=t(M,y),x=this.hash.get(T);x||(x=[],this.hash.set(T,x)),x.push(r*4096+u)}}s.n.forEach((u,f)=>{let d=this.nodeRoads.get(u);d||(d=[],this.nodeRoads.set(u,d)),d.push([r,f])});let o=1/0,a=-1/0,c=1/0,l=-1/0;for(let u of s.n){let f=e[u];o=Math.min(o,f[0]),a=Math.max(a,f[0]),c=Math.min(c,f[1]),l=Math.max(l,f[1])}let h=[];for(let u=Math.floor(o/Ze);u<=Math.floor(a/Ze);u++)for(let f=Math.floor(c/Ze);f<=Math.floor(l/Ze);f++){let d=t(u,f);h.push(d);let m=this.tileRoads.get(d);m||(m=[],this.tileRoads.set(d,m)),m.push(r)}this.roadTiles.set(r,h)});let n=(s,r,o,a)=>{let c=t(Math.floor(r/Ze),Math.floor(o/Ze)),l=s.get(c);l||(l=[],s.set(c,l)),l.push(a)};this.data.buildings.forEach((s,r)=>{let o=qc(s.p);s.c=o,n(this.tileBuildings,o[0],o[1],r)}),this.data.areas.forEach((s,r)=>{let o=1/0,a=-1/0,c=1/0,l=-1/0;for(let h of s.p)o=Math.min(o,h[0]),a=Math.max(a,h[0]),c=Math.min(c,h[1]),l=Math.max(l,h[1]);if(!((a-o)*(l-c)>4e6))for(let h=Math.floor(o/Ze);h<=Math.floor(a/Ze);h++)for(let u=Math.floor(c/Ze);u<=Math.floor(l/Ze);u++){let f=t(h,u),d=this.tileAreas.get(f);d||(d=[],this.tileAreas.set(f,d)),d.push(r)}}),this.data.trees.forEach(s=>n(this.tileTrees,s[0],s[1],s));for(let s of this.data.treeRows)for(let r=0;r<s.length-1;r++){let o=s[r],a=s[r+1],c=Math.hypot(a[0]-o[0],a[1]-o[1]);for(let l=0;l<c;l+=9){let h=l/c;n(this.tileTrees,o[0]+(a[0]-o[0])*h,o[1]+(a[1]-o[1])*h,[o[0]+(a[0]-o[0])*h,o[1]+(a[1]-o[1])*h])}}this.data.pois.forEach(s=>n(this.tilePois,s.c[0],s.c[1],s)),this.tileSigns=new Map,this.signs.forEach(s=>n(this.tileSigns,s[0],s[1],s)),this.tileGB=new Map,this.gb=this.data.gb&&this.data.gb.b||[],this.gb.forEach((s,r)=>{s.c=qc(s.p),n(this.tileGB,s.c[0],s.c[1],r)}),this.key=t}nearest(e,t,n){let s=this.nodes,r=null,o=1/0,a=n&&n.skipMinor,c=n&&n.exclude,l=Math.floor(e/this.cell),h=Math.floor(t/this.cell);for(let f=-1;f<=1;f++)for(let d=-1;d<=1;d++){let m=this.hash.get(this.key(l+f,h+d));if(m)for(let v of m){let g=Math.floor(v/4096),p=v%4096,S=this.roads[g];if(a&&(S.t==="service"||S.t==="track")||c===g)continue;let M=s[S.n[p]],y=s[S.n[p+1]],T=y[0]-M[0],x=y[1]-M[1],w=T*T+x*x||1,E=((e-M[0])*T+(t-M[1])*x)/w;E=W1(E,0,1);let b=M[0]+T*E,_=M[1]+x*E,R=Math.hypot(e-b,t-_),P=R-S.w/2;P<o&&(o=P,r={d:R,w:S.w,r:g,i:p,t:E,ex:T,ez:x,px:b,pz:_})}}if(!r)return{d:1e9,w:0,onRoad:!1,h:0,name:"",type:""};let u=this.roads[r.r];return r.h=Math.atan2(-r.ex,-r.ez),r.onRoad=r.d<=u.w/2+.9,r.name=u.name,r.type=u.t,r}route(e,t,n,s){let r=this.nearest(e,t),o=this.nearest(n,s);if(r.d>1e8||o.d>1e8)return null;let a=this.nodes,c=this.roads[r.r],l=this.roads[o.r];if(r.r===o.r&&r.i===o.i)return[[r.px,r.pz],[o.px,o.pz]];let h=new Map;h.set(l.n[o.i+1],Math.hypot(a[l.n[o.i+1]][0]-o.px,a[l.n[o.i+1]][1]-o.pz)),l.one||h.set(l.n[o.i],Math.hypot(a[l.n[o.i]][0]-o.px,a[l.n[o.i]][1]-o.pz));let u=b=>Math.hypot(a[b][0]-o.px,a[b][1]-o.pz),f=new Map,d=new Map,m=[],v=(b,_)=>{let R=m.length;for(m.push([_+u(b),b,_]);R>0;){let P=R-1>>1;if(m[P][0]<=m[R][0])break;[m[P],m[R]]=[m[R],m[P]],R=P}},g=()=>{let b=m[0],_=m.pop();if(m.length){m[0]=_;let R=0;for(;;){let P=2*R+1,L=P+1,F=R;if(P<m.length&&m[P][0]<m[F][0]&&(F=P),L<m.length&&m[L][0]<m[F][0]&&(F=L),F===R)break;[m[F],m[R]]=[m[R],m[F]],R=F}}return b},p=(b,_,R)=>{let P=f.get(b)+R;P<(f.has(_)?f.get(_):1/0)&&(f.set(_,P),d.set(_,b),v(_,P))},S=(b,_)=>_*(b.t==="service"?1.8:b.t==="living_street"?1.2:1),M=c.n[r.i+1],y=c.n[r.i];f.set(M,Math.hypot(a[M][0]-r.px,a[M][1]-r.pz)),v(M,f.get(M)),c.one||(f.set(y,Math.hypot(a[y][0]-r.px,a[y][1]-r.pz)),v(y,f.get(y)));let T=new Set,x=null,w=0;for(;m.length&&w++<6e4;){let[,b,_]=g();if(!T.has(b)){if(T.add(b),h.has(b)){x=b;break}for(let[R,P]of this.nodeRoads.get(b)||[]){let L=this.roads[R];L.t!=="track"&&(P<L.n.length-1&&p(b,L.n[P+1],S(L,L.seg[P])),P>0&&!L.one&&p(b,L.n[P-1],S(L,L.seg[P-1])))}}}if(x==null)return null;let E=[[o.px,o.pz]];for(let b=x;b!=null;b=d.get(b))E.push([a[b][0],a[b][1]]);return E.push([r.px,r.pz]),E.reverse(),E}stopMaterial(){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.fillStyle="#c8102e",t.beginPath();for(let s=0;s<8;s++){let r=Math.PI/8+s*Math.PI/4;t.lineTo(64+Math.cos(r)*62,64+Math.sin(r)*62)}t.closePath(),t.fill(),t.strokeStyle="#fff",t.lineWidth=5,t.stroke(),t.fillStyle="#fff",t.font="900 40px Arial",t.textAlign="center",t.textBaseline="middle",t.fillText("STOP",64,66);let n=new Tn(e);return n.colorSpace=_t,new ct({map:n,transparent:!0,alphaTest:.5,side:Lt,roughness:.5})}streetSignMaterial(e){let t="st:"+e;if(this.signCache.has(t))return this.signCache.get(t);let n=document.createElement("canvas");n.width=512,n.height=96;let s=n.getContext("2d");s.fillStyle="#1f6b3a",s.fillRect(0,0,512,96),s.strokeStyle="#fff",s.lineWidth=4,s.strokeRect(6,6,500,84),s.fillStyle="#fff",s.textAlign="center",s.textBaseline="middle";let r=44;for(s.font=`800 ${r}px Arial`;s.measureText(e.toUpperCase()).width>470&&r>20;)r-=3,s.font=`800 ${r}px Arial`;s.fillText(e.toUpperCase(),256,50);let o=new Tn(n);o.colorSpace=_t;let a=new ct({map:o,roughness:.5,side:Lt});return this.signCache.set(t,a),a}suburbAt(e,t){for(let n of this.suburbs)if(oa(e,t,n.p))return n.name;return""}buildFurniture(e,t,n,s,r){var M;let o=this.nodes,a=e*Ze,c=t*Ze,l=[],h=[],u=[],f=[],d=[],m=[],v=[];for(let y of this.tileSigns.get(n)||[]){let[T,x,w]=y,E=this.nearest(T,x);if(E.d>1e8)continue;let b=E.h,_=-Math.sin(b),R=-Math.cos(b),P=Math.cos(b),L=-Math.sin(b),F=E.w;if(w==="tl"){let V=[];for(let H=-1;H<=1;H++)for(let O=-1;O<=1;O++){let Q=this.hash.get(this.key(Math.floor(T/this.cell)+H,Math.floor(x/this.cell)+O));if(Q)for(let ee of Q){let ne=Math.floor(ee/4096),ce=ee%4096,de=this.roads[ne];if(!(de.t==="service"||de.t==="track"))for(let[Y,oe]of[[de.n[ce],de.n[ce+1]],[de.n[ce+1],de.n[ce]]]){let ye=o[Y],fe=o[oe];if(Math.hypot(ye[0]-T,ye[1]-x)>1.5)continue;let Le=fe[0]-ye[0],He=fe[1]-ye[1],Fe=Math.hypot(Le,He)||1;V.push({ux:Le/Fe,uz:He/Fe,w:de.w})}}}let B=[];for(let H of V){if(B.some(ce=>ce.ux*H.ux+ce.uz*H.uz>.9))continue;B.push(H);let O=T+H.ux*(H.w/2+3)-H.uz*(H.w/2+1.2),Q=x+H.uz*(H.w/2+3)+H.ux*(H.w/2+1.2),ee=Math.atan2(-H.ux,-H.uz),ne=Math.abs(Math.atan2(H.uz,H.ux))%Math.PI<Math.PI/4||Math.abs(Math.atan2(H.uz,H.ux))%Math.PI>3*Math.PI/4?0:1;l.push({x:O,z:Q,h:4.2}),h.push({x:O,z:Q,yaw:ee,axis:ne,node:T*7+x*13,nx:T,nz:x,ux:H.ux,uz:H.uz}),r.push({type:"circle",x:O,z:Q,r:.15})}}else if(w==="stop"){let V=T-P*(F/2+.9),B=x-L*(F/2+.9);l.push({x:V,z:B,h:2.4}),f.push({x:V,z:B,yaw:b}),r.push({type:"circle",x:V,z:B,r:.12})}else if(w==="hump")d.push({x:E.px,z:E.pz,yaw:b,w:F});else if(w==="xing")for(let V=-2;V<=2;V++){let B=V*(F/6);m.push({x:E.px+P*B,z:E.pz+L*B,yaw:b,len:F/6*.55})}}let g=new Set,p=0;for(let y of this.tileRoads.get(n)||[]){let T=this.roads[y];if(!(!T.name||p>28))for(let x of T.n){if(g.has(x))continue;let w=o[x];if(w[0]<a||w[0]>=a+Ze||w[1]<c||w[1]>=c+Ze)continue;let E=(this.nodeRoads.get(x)||[]).map(([de])=>this.roads[de]).filter(de=>de.name&&de.name!==T.name&&!/service|track/.test(de.t));if(!E.length)continue;g.add(x);let b=E[0],_=o[T.n[Math.max(0,T.n.indexOf(x)-1)]],R=o[T.n[Math.min(T.n.length-1,T.n.indexOf(x)+1)]],P=R[0]-_[0],L=R[1]-_[1],F=Math.hypot(P,L)||1;P/=F,L/=F;let V=b.n.indexOf(x),B=o[b.n[Math.max(0,V-1)]],H=o[b.n[Math.min(b.n.length-1,V+1)]],O=H[0]-B[0],Q=H[1]-B[1],ee=Math.hypot(O,Q)||1;O/=ee,Q/=ee;let ne=w[0]+-L*(b.w/2+1.6)+-Q*(T.w/2+1.6),ce=w[1]+P*(b.w/2+1.6)+O*(T.w/2+1.6);this.nearest(ne,ce).d<3.5||(l.push({x:ne,z:ce,h:2.6}),v.push({x:ne,z:ce,yaw:Math.atan2(-L,P),name:T.name,y:2.45}),v.push({x:ne,z:ce,yaw:Math.atan2(-Q,O),name:b.name,y:2.15}),r.push({type:"circle",x:ne,z:ce,r:.1}),p++)}}if(l.length){let y=new Qe(this.poleGeo,this.mat.pole,l.length);l.forEach((T,x)=>{yt.set(T.x,0,T.z),At.set(0,0,0),Mt.setFromEuler(At),bt.set(1,T.h,1),pt.compose(yt,Mt,bt),y.setMatrixAt(x,pt)}),y.castShadow=!0,y.userData.shared=!0,s.add(y)}if(h.length){let y=new Qe(this.tlHeadGeo,this.mat.tlHead,h.length),T=new Qe(this.tlBulbGeo,this.mat.bulb,h.length*3);h.forEach((x,w)=>{yt.set(x.x,3.6,x.z),At.set(0,x.yaw,0),Mt.setFromEuler(At),bt.set(1,1,1),pt.compose(yt,Mt,bt),y.setMatrixAt(w,pt);let E=-Math.sin(x.yaw),b=-Math.cos(x.yaw);[.36,0,-.36].forEach((_,R)=>{yt.set(x.x+E*.16,3.6+_,x.z+b*.16),pt.compose(yt,Mt,bt),T.setMatrixAt(w*3+R,pt),T.setColorAt(w*3+R,new Ae(2236962))})}),y.userData.shared=!0,T.userData.shared=!0,s.add(y,T),this.tlHeads.push({tile:n,mesh:T,heads:h})}if(f.length){let y=new Dt(.75,.75),T=new Qe(y,this.mat.stop,f.length);f.forEach((x,w)=>{yt.set(x.x,2.1,x.z),At.set(0,x.yaw,0),Mt.setFromEuler(At),bt.set(1,1,1),pt.compose(yt,Mt,bt),T.setMatrixAt(w,pt)}),s.add(T)}if(d.length){let y=new Qe(this.humpGeo,this.mat.hump,d.length);d.forEach((T,x)=>{yt.set(T.x,.02,T.z),At.set(0,T.yaw,0),Mt.setFromEuler(At),bt.set(T.w-.6,.24,.9),pt.compose(yt,Mt,bt),y.setMatrixAt(x,pt)}),y.userData.shared=!0,s.add(y),this.humpList=this.humpList||[]}if(m.length){let y=new Dt(1,1);y.rotateX(-Math.PI/2);let T=new Qe(y,this.mat.stripe,m.length);m.forEach((x,w)=>{yt.set(x.x,.1,x.z),At.set(0,x.yaw,0),Mt.setFromEuler(At),bt.set(x.len,1,2.2),pt.compose(yt,Mt,bt),T.setMatrixAt(w,pt)}),T.userData.shared=!0,s.add(T)}for(let y of v){let T=new re(new Dt(1.3,.25),this.streetSignMaterial(y.name));T.position.set(y.x,y.y,y.z),T.rotation.y=y.yaw,s.add(T)}let S=[];for(let y of this.tileRoads.get(n)||[]){let T=this.roads[y];if(!/^(primary|secondary|tertiary|trunk)$/.test(T.t)||T.len<120)continue;let x=T.n.map(E=>this.nodes[E]),w=90+st(y,3,17)*200|0;for(let E=0;E<x.length-1;E++){let b=x[E],_=x[E+1],R=T.seg[E],P=(_[0]-b[0])/R,L=(_[1]-b[1])/R;for(;w<R;){let F=b[0]+P*w,V=b[1]+L*w;if(F>=e*Ze&&F<(e+1)*Ze&&V>=t*Ze&&V<(t+1)*Ze&&!((M=this.tileSigns.get(n))!=null&&M.some(B=>Math.hypot(B[0]-F,B[1]-V)<30)))for(let B of T.one?[1]:[1,-1]){let H=P*B,O=L*B,Q=O,ee=-H,ne=T.w/4;S.push({x:F+Q*ne,z:V+ee*ne,yaw:Math.atan2(-H,-O),fx:H,fz:O})}w+=320}w-=R}}if(S.length){let y=this.M,T=new Qe(y.padGeo,y.pad,S.length);S.forEach((x,w)=>{yt.set(x.x,.1,x.z),At.set(0,x.yaw,0),Mt.setFromEuler(At),bt.set(1,1,1),pt.compose(yt,Mt,bt),T.setMatrixAt(w,pt)}),T.userData.shared=!0,T.renderOrder=1,s.add(T)}return{humps:d,pads:S}}lightAhead(e,t,n,s){let r=performance.now()/1e3,o=null;for(let a of this.tlHeads)if(a.mesh.parent)for(let c of a.heads){let l=c.nx-e,h=c.nz-t,u=l*n+h*s;if(u<-3||u>40||Math.abs(l*s-h*n)>9||-(c.ux*n+c.uz*s)<.75)continue;let f=u-6;(!o||f<o.dist)&&(o={state:this.headState(c,r),dist:f,key:c.node+":"+c.axis})}return o}headState(e,t){let s=(t%24+e.node%7)%24,r=e.axis===0?s:(s+12)%24;return r<8?"g":r<10?"a":"r"}nearFuel(e,t,n){this.fuelPois||(this.fuelPois=this.data.pois.filter(s=>s.k==="fuel"));for(let s of this.fuelPois)if(Math.hypot(s.c[0]-e,s.c[1]-t)<n)return!0;return!1}inSchool(e,t){this.schoolAreas||(this.schoolAreas=this.data.areas.filter(n=>n.k==="school").map(n=>({p:n.p,bb:Df(n.p)})));for(let n of this.schoolAreas)if(!(e<n.bb[0]||e>n.bb[2]||t<n.bb[1]||t>n.bb[3])&&oa(e,t,n.p))return!0;return!1}masjidNear(e,t,n){this.masjids||(this.masjids=this.data.buildings.filter(o=>o.rel==="muslim"||/masjid|mosque/i.test(o.name||"")).map(o=>({c:o.c,name:o.name&&!/place_of_worship/.test(o.name)?o.name:"Masjid"})));let s=null,r=n;for(let o of this.masjids){let a=Math.hypot(o.c[0]-e,o.c[1]-t);a<r&&(r=a,s=o)}return s}padAt(e,t){let n=this.tiles.get(this.key(Math.floor(e/Ze),Math.floor(t/Ze)));if(!n||!n.pads)return null;for(let s of n.pads){let r=e-s.x,o=t-s.z;if(r*r+o*o>16)continue;let a=r*s.fx+o*s.fz,c=r*s.fz-o*s.fx;if(Math.abs(a)<2.4&&Math.abs(c)<1.9)return s}return null}tickLights(e,t,n){let s=new Ae;for(let r of this.tlHeads){if(!r.mesh.parent)continue;let o=r.heads[0];Math.abs(o.x-t)>300||Math.abs(o.z-n)>300||(r.heads.forEach((a,c)=>{let l=this.headState(a,e);r.mesh.setColorAt(c*3,s.setHex(l==="r"?16719904:3344392)),r.mesh.setColorAt(c*3+1,s.setHex(l==="a"?16756768:3350536)),r.mesh.setColorAt(c*3+2,s.setHex(l==="g"?2162528:537368))}),r.mesh.instanceColor.needsUpdate=!0)}}makeMaterials(){let e=this.style,t=this.M,n=a=>new ct(a);this.mat={road:t.road,roadDirt:n({map:e.tex("sand"),color:10127978,roughness:1}),line:t.line,rail:t.rail,house:e.fMatsHouse,wall:e.wallMat,roof:e.roofTileMat,roofFlat:n({color:5922406,roughness:1}),park:n({map:e.tex("grass"),color:9420650,roughness:1}),pitch:n({map:e.tex("grass"),color:7320666,roughness:1}),water:n({color:4161456,roughness:.1,metalness:.3,envMapIntensity:1.5}),farm:n({map:e.tex("sand"),color:12099696,roughness:1}),lot:n({map:e.tex("pavement"),color:11184810,roughness:1}),scrub:n({map:e.tex("grass"),color:10525802,roughness:1}),railbed:n({color:5591114,roughness:1}),railsteel:n({color:9080208,roughness:.4,metalness:.8}),pavement:n({map:e.tex("pavement"),color:12170925,roughness:1}),kerb:n({color:10131600,roughness:.9,side:Lt}),lineYellow:n({color:15254586,roughness:.7}),white:n({color:15921126,roughness:.8}),dome:n({color:4169082,roughness:.35,metalness:.2}),gold:n({color:13677676,roughness:.3,metalness:.7}),navy:n({color:1517628,roughness:.6})};for(let a of[this.mat.park,this.mat.pitch,this.mat.farm,this.mat.lot,this.mat.scrub])a.map=a.map.clone(),a.map.repeat.set(1/8,1/8),a.map.needsUpdate=!0;this.mat.pavement.map=this.mat.pavement.map.clone(),this.mat.pavement.map.repeat.set(1,1),this.mat.pavement.map.needsUpdate=!0,this.houseGeo=new $e(1,1,1),this.houseGeo.translate(0,.5,0);let s=this.houseGeo.attributes.uv;for(let a=0;a<s.count;a++)s.setXY(a,s.getX(a)*2.6,s.getY(a)*1);this.roofGeo=new Kr(1,1,4),this.roofGeo.rotateY(Math.PI/4),this.roofGeo.translate(0,.5,0),this.wallGeo=new $e(1,1,1),this.wallGeo.translate(0,.5,0);let r=this.wallGeo.attributes.uv;for(let a=0;a<r.count;a++)r.setXY(a,r.getX(a)*3,r.getY(a)*.5);let o=this.houseGeo.attributes.uv;for(let a=0;a<o.count;a++)o.setXY(a,o.getX(a),o.getY(a));this.fenceGeo=new Dt(1,1),this.fenceGeo.rotateY(Math.PI/2),this.fenceGeo.translate(0,.5,0);{let a=this.fenceGeo.attributes.uv;for(let c=0;c<a.count;c++)a.setXY(c,a.getX(c)*2,a.getY(c))}this.humpGeo=new Gt(.5,.5,1,10),this.humpGeo.rotateZ(Math.PI/2),this.poleGeo=new Gt(.07,.09,1,7),this.poleGeo.translate(0,.5,0),this.tlHeadGeo=new $e(.42,1.15,.3),this.tlBulbGeo=new In(.13,8,6),this.mat.tlHead=new ct({color:1711394,roughness:.6}),this.mat.pole=new ct({color:9080208,roughness:.5,metalness:.7}),this.mat.bulb=new ct({color:16777215,emissive:16777215,emissiveIntensity:1,roughness:.4}),this.mat.stop=this.stopMaterial(),this.mat.hump=new ct({color:6974058,roughness:1}),this.mat.stripe=new ct({color:16053492,roughness:.7})}ensure(e,t,n){let s=Math.floor(e/Ze),r=Math.floor(t/Ze),o=2;for(let[f,d]of this.tiles)(Math.abs(d.tx-s)>o+1||Math.abs(d.tz-r)>o+1)&&(this.disposeTile(d),this.tiles.delete(f));let a=0;for(let f=-o;f<=o;f++)for(let d=-o;d<=o;d++){if(a>=1&&(Math.abs(f)>1||Math.abs(d)>1)&&!n)continue;let m=this.key(s+f,r+d);this.tiles.has(m)||(this.tiles.set(m,this.buildTile(s+f,r+d,m)),a++)}let c=[];for(let f of this.tiles.values())f.steps.length&&c.push(f);if(!c.length)return;c.sort((f,d)=>Math.abs(f.tx-s)+Math.abs(f.tz-r)-(Math.abs(d.tx-s)+Math.abs(d.tz-r)));let l=n?1e9:6,h=performance.now(),u=0;for(let f of c){for(;f.steps.length&&(u===0||performance.now()-h<l);){let d=f.steps.shift();this.lm=f.lm;let m=performance.now();d();let v=performance.now()-m;this.stepMax=Math.max(this.stepMax||0,v),this.stepBy=this.stepBy||{},this.stepBy[d.label||"?"]=Math.max(this.stepBy[d.label||"?"]||0,v),this.stepN=(this.stepN||0)+1,this.stepSum=(this.stepSum||0)+v,u++}if(u&&performance.now()-h>=l)break}}finishTiles(e,t){this.ensure(e,t,!0)}obstaclesNear(e,t){let n=[],s=Math.floor(e/Ze),r=Math.floor(t/Ze);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){let c=this.tiles.get(this.key(s+o,r+a));if(c)for(let l of c.obstacles)Math.abs(l.x-e)<60&&Math.abs(l.z-t)<60&&n.push(l)}return n}disposeTile(e){this.group.remove(e.group),Ms("t"+e.tx+"_"+e.tz),this.tlHeads=this.tlHeads.filter(t=>t.tile!==this.key(e.tx,e.tz));for(let t of e.parked||[])er(t);e.group.traverse(t=>{if(t.isInstancedMesh){t.dispose();return}t.geometry&&!t.userData.shared&&t.geometry.dispose()});for(let t of e.roads){let n=this.roadMeshes.get(t);n&&--n.refs<=0&&(this.group.remove(n.mesh),n.mesh.traverse(s=>{s.geometry&&s.geometry.dispose()}),this.roadMeshes.delete(t))}for(let t of e.areas){let n=this.areaMeshes.get(t);n&&--n.refs<=0&&(this.group.remove(n.mesh),n.mesh.geometry.dispose(),this.areaMeshes.delete(t))}}buildTile(e,t,n){let s=new ut,r=[],o=this.nodes;this.lm=[];let a=e*Ze,c=t*Ze,l={tx:e,tz:t,group:s,obstacles:r,roads:null,areas:this.tileAreas.get(n)||[],humps:[],pads:[],parked:[],steps:[],lm:this.lm},h=this.tileRoads.get(n)||[];l.roads=h;for(let M of h){let y=this.roadMeshes.get(M);y||(y={refs:0,mesh:this.buildRoad(M)},this.roadMeshes.set(M,y),this.group.add(y.mesh)),y.refs++}let u=[];for(let M of h){let y=this.roads[M];for(let T of y.n){let x=o[T];if(x[0]<a||x[0]>=a+Ze||x[1]<c||x[1]>=c+Ze)continue;let w=this.nodeRoads.get(T);if(!w||w.length<2)continue;let E=0,b=0;for(let[_]of w)E=Math.max(E,this.roads[_].w),b=Math.max(b,t0[this.roads[_].t]||.06);u.find(_=>_[0]===T)||u.push([T,x,E,b])}}if(u.length){let M=u.map(([,T,x,w])=>{let E=new Zs(x/2,14);E.rotateX(-Math.PI/2),E.translate(T[0],w+.002,T[1]);let b=E.attributes.uv;for(let _=0;_<b.count;_++)b.setXY(_,b.getX(_)*x/7,b.getY(_)*x/7);return E}),y=new re(Xc(M),this.mat.road);y.receiveShadow=!0,s.add(y)}for(let M of this.tileAreas.get(n)||[]){let y=this.areaMeshes.get(M);if(!y){let T=this.buildArea(M);if(!T)continue;y={refs:0,mesh:T},this.areaMeshes.set(M,y),this.group.add(T)}y.refs++}let f=l.parked;for(let M of this.tileAreas.get(n)||[])l.steps.push(Object.assign(()=>{let y=this.data.areas[M];if(y.k!=="park_lot")return;let T=qc(y.p);if(T[0]<a||T[0]>=a+Ze||T[1]<c||T[1]>=c+Ze)return;let x=co(y.p);if(x.hw<8||x.hl<6)return;let w=x.hw>=x.hl,E=Math.cos(x.h)*(w?1:0)+-Math.sin(x.h)*(w?0:1),b=-Math.sin(x.h)*(w?1:0)+-Math.cos(x.h)*(w?0:1),_=-b,R=E,P=w?x.hw:x.hl,L=w?x.hl:x.hw,F=Math.max(1,Math.min(4,Math.floor(L*2/16))),V=[],B=0;for(let H=0;H<F;H++){let O=-L+8+H*16-(F>1?0:L-8);for(let Q=-P+3;Q<P-3;Q+=2.6){let ee=x.x+E*Q+_*O,ne=x.z+b*Q+R*O;if(!(!oa(ee,ne,y.p)||this.nearest(ee,ne).d<4)){for(let ce of[-1,1]){let de=new Dt(.12,5);de.rotateX(-Math.PI/2),de.rotateY(Math.atan2(_,R)),de.translate(ee+_*ce*2.6,.03,ne+R*ce*2.6),V.push(de)}if(B<6&&st(ee|0,ne|0,8)<.22){let ce=st(ee|0,ne|0,9)<.5?-1:1,de=Vt[Math.floor(st(ee|0,ne|0,10)*Vt.length)];if(js(de.id,!0)){let Y=Qs(de.id,!0,[13832735,1525449,15921906,1381914,10133670,7153881][Math.floor(st(ee|0,ne|0,11)*6)]);Y.position.set(ee+_*ce*2.6,0,ne+R*ce*2.6),Y.rotation.y=Math.atan2(-_*ce,-R*ce),Y.traverse(oe=>{oe.userData.shared=!0}),s.add(Y),f.push(Y),B++,r.push({type:"box",x:Y.position.x,z:Y.position.z,hw:de.w/2,hl:de.len/2,h:Y.rotation.y})}}}}}if(V.length){let H=new re(Xc(V),this.mat.stripe);s.add(H)}},{label:"parks"}));l.steps.push(Object.assign(()=>{for(let M of this.tilePois.get(n)||[])M.k==="fuel"&&(ti("engen")||!this.nearBuilding(M.c[0],M.c[1],6))&&this.buildFuel(M,s,r)},{label:"fuel"}));{let M=this.tileBuildings.get(n)||[];for(let y=0;y<M.length;y+=8){let T=M.slice(y,y+8);l.steps.push(Object.assign(()=>{for(let x of T){let w=this.data.buildings[x],E=this.buildBuilding(w);if(!E)continue;s.add(E);let b=co(w.p);r.push({type:"box",...b})}},{label:"osm"}))}}let d=[],m=[],v=[],g=[],p=this.tileGB.get(n)||[],S=p.length>0;for(let M=0;M<p.length;M+=60){let y=p.slice(M,M+60);l.steps.push(Object.assign(()=>this.buildGB(y,s,r,d),{label:"gb"}))}for(let M of h)l.steps.push(Object.assign(()=>{{let y=this.roads[M];if(!/residential|unclassified|living_street/.test(y.t))return;let T=21,x=10,w=0;for(let E=0;E<y.n.length-1;E++){let b=o[y.n[E]],_=o[y.n[E+1]],R=y.seg[E],P=(_[0]-b[0])/R,L=(_[1]-b[1])/R,F=-L,V=P;for(;x<R;x+=T){w++;let B=b[0]+P*x,H=b[1]+L*x;if(!(B<a||B>=a+Ze||H<c||H>=c+Ze))for(let O of[-1,1]){if(st(M,w,O+2)<.18)continue;if(S){let le=B+F*O*(y.w/2+10),we=H+V*O*(y.w/2+10);if(!this.gbNear(le,we,14))continue;let ue=y.w/2+2.2,Ue=B+F*O*ue,Se=H+V*O*ue,C=(st(M,w,23)-.5)*8,A=st(M,w,47)<.45;for(let k of[C-5.5,C+5.5]){let q=Ue+P*k,K=Se+L*k,Z=!0;for(let ve of[-3.75,-1.9,0,1.9,3.75]){let ge=this.nearest(q+P*ve,K+L*ve);if(ge.d<ge.w/2+1.6){Z=!1;break}}Z&&(d.push({wall:!0,palisade:A,x:q,z:K,yaw:Math.atan2(-P,-L)+(O===1?Math.PI:0),len:7.5}),r.push({type:"box",x:q,z:K,hw:.15,hl:3.75,h:Math.atan2(-P,-L)+(O===1?Math.PI:0)}))}if(st(M,w,29)<.35){let k=B+F*O*(y.w/2+1.1)+P*6,q=H+V*O*(y.w/2+1.1)+L*6;this.nearest(k,q,{exclude:M}).d>3&&((st(M,w,53)<.5?v:m).push({x:k,z:q,scale:.6+st(M,w,31)*.5,rot:st(M,w,37)*6.28}),r.push({type:"circle",x:k,z:q,r:.4}))}continue}let ee=y.w/2+8.5+st(M,w,O+7)*3,ne=B+F*O*ee,ce=H+V*O*ee,de=this.nearest(ne,ce,{exclude:M});if(de.d<de.w/2+7||this.nearest(ne+P*6,ce+L*6,{exclude:M}).d<6||this.nearest(ne-P*6,ce-L*6,{exclude:M}).d<6||this.nearBuilding(ne,ce,14))continue;let Y=Math.atan2(-P,-L)+(O===1?Math.PI:0),oe=st(M,w,41),ye=st(M,w,43)<.5,fe=ye?Wc[Math.floor(oe*Wc.length)]:Vc[Math.floor(oe*Vc.length)],Le=5.5+st(M,w,11)*1.8,He=4.5+st(M,w,13)*1.4,Fe=(ye?6.3:3.3)+st(M,w,17)*.4;d.push({x:ne,z:ce,yaw:Y,hw:Le,hd:He,hh:Fe,style:fe,flat:fe==="modern"||fe==="grey"||fe==="peach"}),r.push({type:"box",x:ne,z:ce,hw:He,hl:Le,h:Y});let Ke=y.w/2+2.2,se=B+F*O*Ke,xe=H+V*O*Ke,D=(st(M,w,23)-.5)*8,Ne=st(M,w,47)<.45;for(let le of[D-5.5,D+5.5]){let we=se+P*le,ue=xe+L*le,Ue=!0;for(let Se of[-3.75,-1.9,0,1.9,3.75]){let C=this.nearest(we+P*Se,ue+L*Se);if(C.d<C.w/2+1.6){Ue=!1;break}}Ue&&(d.push({wall:!0,palisade:Ne,x:we,z:ue,yaw:Y,len:7.5}),r.push({type:"box",x:we,z:ue,hw:.15,hl:3.75,h:Y}))}if(st(M,w,29)<.35){let le=B+F*O*(y.w/2+1.1)+P*6,we=H+V*O*(y.w/2+1.1)+L*6;(st(M,w,53)<.5?v:m).push({x:le,z:we,scale:.6+st(M,w,31)*.5,rot:st(M,w,37)*6.28}),r.push({type:"circle",x:le,z:we,r:.4})}}}x-=R}}},{label:"houses"}));return l.steps.push(Object.assign(()=>{let M=d.filter(y=>y.wall);for(let y of["arch","brick","modern","white","blue","grey","peach"]){let T=d.filter(R=>!R.wall&&R.style===y);if(!T.length)continue;let x=new Qe(this.houseGeo,this.style.lenMats[y],T.length),w=T.filter(R=>!R.flat),E=T.filter(R=>R.flat),b=w.length?new Qe(this.roofGeo,this.mat.roof,w.length):null,_=E.length?new Qe(this.wallGeo,this.mat.roofFlat,E.length):null;T.forEach((R,P)=>{yt.set(R.x,0,R.z),At.set(0,R.yaw,0),Mt.setFromEuler(At),bt.set(R.hd*2,R.hh,R.hw*2),pt.compose(yt,Mt,bt),x.setMatrixAt(P,pt)}),w.forEach((R,P)=>{yt.set(R.x,R.hh,R.z),At.set(0,R.yaw,0),Mt.setFromEuler(At),bt.set((R.hd+.6)*2*Math.SQRT1_2,2+R.hd*.12,(R.hw+.6)*2*Math.SQRT1_2),pt.compose(yt,Mt,bt),b.setMatrixAt(P,pt)}),E.forEach((R,P)=>{yt.set(R.x,R.hh,R.z),At.set(0,R.yaw,0),Mt.setFromEuler(At),bt.set(R.hd*2+.3,.35,R.hw*2+.3),pt.compose(yt,Mt,bt),_.setMatrixAt(P,pt)}),x.castShadow=!0,x.receiveShadow=!0,x.userData.shared=!0,s.add(x),b&&(b.castShadow=!0,b.userData.shared=!0,s.add(b)),_&&(_.userData.shared=!0,s.add(_))}for(let y of[!1,!0]){let T=M.filter(w=>!!w.palisade===y);if(!T.length)continue;let x=new Qe(y?this.fenceGeo:this.wallGeo,y?this.style.palisadeMat:this.mat.wall,T.length);T.forEach((w,E)=>{yt.set(w.x,0,w.z),At.set(0,w.yaw,0),Mt.setFromEuler(At),bt.set(y?1:.25,1.8,w.len),pt.compose(yt,Mt,bt),x.setMatrixAt(E,pt)}),x.castShadow=!y,x.userData.shared=!0,s.add(x)}},{label:"housemesh"})),l.steps.push(Object.assign(()=>{let M=0,y=[];for(let T of h){let x=this.roads[T];if(!/primary|secondary|tertiary|trunk/.test(x.t)||/link/.test(x.t))continue;let w=12+st(T,3)*20,E=0;for(let b=0;b<x.n.length-1;b++){let _=o[x.n[b]],R=o[x.n[b+1]],P=x.seg[b],L=(R[0]-_[0])/P,F=(R[1]-_[1])/P,V=-F,B=L;for(;w<P-4;w+=34){E++;let H=_[0]+L*w,O=_[1]+F*w;if(H<a||H>=a+Ze||O<c||O>=c+Ze)continue;let Q=E%2?-1:1,ee=Q*(x.w/2+1),ne=H+V*ee,ce=O+B*ee;if(!(this.nearest(ne,ce,{exclude:T}).d<4)){if(y.push({x:ne,z:ce,h:Math.atan2(-L,-F)+(Q===1?Math.PI/2:-Math.PI/2)}),M++,r.push({type:"circle",x:ne,z:ce,r:.2}),E%5===2){let de=H+V*Q*(x.w/2+6.5),Y=O+B*Q*(x.w/2+6.5);if(this.nearest(de,Y,{exclude:T}).d>7&&!this.nearBuilding(de,Y,12)&&!this.gbNear(de,Y,9)){let oe=this.M,ye=new ut,fe=oe.billboards[(T+E)%oe.billboards.length],Le=new re(oe.bbPanelGeo,[oe.rail,oe.rail,oe.rail,oe.rail,fe,fe]);Le.position.set(0,7.5,0),Le.userData.shared=!0,ye.add(Le);for(let Ke of[-3.5,3.5]){let se=new re(oe.bbPostGeo,oe.rail);se.position.set(Ke,2.25,0),se.userData.shared=!0,ye.add(se)}ye.position.set(de,0,Y),ye.rotation.y=Math.atan2(-L,-F)-Q*.5,s.add(ye);let He=Math.cos(ye.rotation.y),Fe=Math.sin(ye.rotation.y);for(let Ke of[-3.5,3.5])r.push({type:"circle",x:de+Ke*He,z:Y-Ke*Fe,r:.3})}}if(E%3===0){let de=H+V*-Q*(x.w/2+1.4),Y=O+B*-Q*(x.w/2+1.4);this.nearest(de,Y,{exclude:T}).d>4&&!this.nearBuilding(de,Y,9)&&((st(T,E,61)<.5?g:v).push({x:de,z:Y,scale:.9+st(T,E,63)*.4,rot:st(T,E,67)*6.28}),r.push({type:"circle",x:de,z:Y,r:.45}))}}}w-=P}}if(M){let T=this.M,x=new Qe(T.lampGeo,T.lamp,M),w=new Qe(T.lampGlowGeo,T.lampGlow,M),E=new Qe(T.poolGeo,T.pool,M);y.forEach((_,R)=>{yt.set(_.x,0,_.z),At.set(0,_.h,0),Mt.setFromEuler(At),bt.set(1,1,1),pt.compose(yt,Mt,bt),x.setMatrixAt(R,pt),w.setMatrixAt(R,pt),E.setMatrixAt(R,pt)});let b=new Qe(T.bannerGeo,T.banner,M);for(let _=0;_<M;_++)x.getMatrixAt(_,pt),b.setMatrixAt(_,pt);x.castShadow=!0,E.renderOrder=2;for(let _ of[x,w,E,b])_.userData.shared=!0,_.frustumCulled=!1,s.add(_)}},{label:"lamps"})),l.steps.push(Object.assign(()=>{let M=this.buildFurniture(e,t,n,s,r);l.humps=M.humps,l.pads=M.pads;for(let y of this.tileTrees.get(n)||[])m.push({x:y[0],z:y[1],scale:.8+st(y[0]|0,y[1]|0)*.5,rot:0}),r.push({type:"circle",x:y[0],z:y[1],r:.5});for(let y of this.tileAreas.get(n)||[]){let T=this.data.areas[y];if(T.k!=="park"&&T.k!=="grass")continue;let x=qc(T.p);if(x[0]<a||x[0]>=a+Ze||x[1]<c||x[1]>=c+Ze)continue;let w=Df(T.p),E=Math.min(14,Math.floor((w[2]-w[0])*(w[3]-w[1])/2500));for(let b=0;b<E;b++){let _=w[0]+st(y,b,1)*(w[2]-w[0]),R=w[1]+st(y,b,2)*(w[3]-w[1]);oa(_,R,T.p)&&(this.nearest(_,R).d<8||(m.push({x:_,z:R,scale:.9+st(y,b,3)*.5,rot:0}),r.push({type:"circle",x:_,z:R,r:.5})))}}if(m.length){let[y,T]=Wm(this.style.treeStyles.oakTree,m);y.userData.shared=!0,T.userData.shared=!0,s.add(y,T)}for(let[y,T]of[[v,this.style.jacaranda],[g,this.style.palm]])if(!(!y.length||!T))for(let x of T){let w=new Qe(x.geometry,x.material,y.length);y.forEach((E,b)=>{yt.set(E.x,0,E.z),At.set(0,E.rot,0),Mt.setFromEuler(At),bt.set(E.scale,E.scale,E.scale),pt.compose(yt,Mt,bt),w.setMatrixAt(b,pt)}),w.castShadow=!0,w.userData.shared=!0,w.frustumCulled=!1,s.add(w)}{let y=0;for(let T of h){let x=this.roads[T];if(x.t==="service"||x.t==="track"||x.len<60)continue;let w=30+st(T,1)*40,E=0;for(let b=0;b<x.n.length-1&&y<30;b++){let _=o[x.n[b]],R=o[x.n[b+1]],P=x.seg[b],L=(R[0]-_[0])/P,F=(R[1]-_[1])/P,V=-F,B=L;for(;w+12<P&&y<30;w+=90){E++;let H=_[0]+L*w,O=_[1]+F*w;if(H<a||H>=a+Ze||O<c||O>=c+Ze)continue;let ee=(st(T,E,5)<.5?-1:1)*x.w/4;for(let ne=0;ne<3;ne++)nr(H+L*ne*5+V*ee,O+F*ne*5+B*ee,"t"+e+"_"+t);y+=3}w-=P}}}if(this.style.showroomAt&&Math.floor(this.style.showroomAt[0]/Ze)===e&&Math.floor(this.style.showroomAt[1]/Ze)===t){let[y,T,x]=this.style.showroomAt;if(ti("showroom")){let E=ao.showroom;this.lm.push({id:"showroom",x:y,z:T,yaw:x,sx:18,sy:18,sz:18});let b=new re(new Dt(6.4,1.6),this.M.sign);b.position.set(y+Math.sin(x)*(E.d*18/2+.06),E.h*18*.64,T+Math.cos(x)*(E.d*18/2+.06)),b.rotation.y=x,b.userData.shared=!0,s.add(b),r.push({type:"box",x:y,z:T,hw:18/2,hl:E.d*18/2,h:x})}else{let w=this.style.makeBuilding(!0);w.group.position.set(y,0,T),w.group.rotation.y=x,s.add(w.group),r.push({type:"box",x:y,z:T,hw:w.w/2,hl:w.d/2,h:x})}}{let y={};for(let T of this.lm)(y[T.id]=y[T.id]||[]).push(T);for(let T in y){let x=Qm(T,y[T]);x&&s.add(x)}this.lm=[]}},{label:"furniture"})),this.group.add(s),l}gbNear(e,t,n){let s=Math.floor(e/Ze),r=Math.floor(t/Ze);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++)for(let c of this.tileGB.get(this.key(s+o,r+a))||[]){let l=this.gb[c].c;if(Math.hypot(l[0]-e,l[1]-t)<n)return!0}return!1}buildGB(e,t,n,s){let r=this.style.lenMats,o={arch:[],brick:[],modern:[],white:[],blue:[],grey:[],peach:[],flats:[]},a=[],c=[];for(let l of e){let h=this.gb[l],u=h.c;if(this.nearBuilding(u[0],u[1],9)||this.style.showroomAt&&Math.hypot(u[0]-this.style.showroomAt[0],u[1]-this.style.showroomAt[1])<26||ti("engen")&&this.nearFuel(u[0],u[1],24))continue;let f=this.nearest(u[0],u[1]);if(f.d<f.w/2+2.5)continue;let d=co(h.p),m=h.a,v=st(u[0]|0,u[1]|0,3),g,p,S=!1;if(m>450)g="flats",p=m>1200?8:6.6,S=!0;else if(m<70)g=v<.5?"arch":v<.8?"white":"modern",p=3.2,S=g==="modern";else{let M=m>150?st(u[0]|0,u[1]|0,4)<.6:st(u[0]|0,u[1]|0,4)<.25;g=M?Wc[Math.floor(v*Wc.length)]:Vc[Math.floor(v*Vc.length)],p=M?6.3:3.4,S=g==="modern"||g==="grey"||g==="peach"}if(m>=220&&ti("school")&&m/(4*d.hw*d.hl)>.7&&Math.max(d.hw,d.hl)/Math.min(d.hw,d.hl)>1.6&&this.inSchool(u[0],u[1])){let M=sa("school",d,f.px!=null?f.px:u[0]+1,f.px!=null?f.pz:u[1],{min:12,maxH:7.5,stretch:1.8});if(M){this.lm.push(M),n.push({type:"box",...d});continue}}if(m>=190&&m<=450&&ti("house")&&m/(4*d.hw*d.hl)>.78&&st(u[0]|0,u[1]|0,6)<.45){let M=sa("house",d,f.px!=null?f.px:u[0]+1,f.px!=null?f.pz:u[1],{min:9,maxH:7.4,stretch:1.3});if(M){this.lm.push(M),n.push({type:"box",...d});continue}}if(m>450&&h.p.length>4){let M=new ui(h.p.map(w=>new ae(w[0],-w[1]))),y=new fs(M,{depth:p,bevelEnabled:!1});y.rotateX(-Math.PI/2);let T=y.attributes.uv;for(let w=0;w<T.count;w++)T.setXY(w,T.getX(w)/9,T.getY(w)/(p>7?p/2:p));let x=new re(y,[this.mat.roofFlat,r.flats]);x.castShadow=!0,x.receiveShadow=!0,t.add(x),n.push({type:"box",...d});continue}o[g].push({x:d.x,z:d.z,yaw:d.h,hw:d.hw,hl:d.hl,h:p}),S?c.push({x:d.x,z:d.z,yaw:d.h,hw:d.hw,hl:d.hl,h:p}):a.push({x:d.x,z:d.z,yaw:d.h,hw:d.hw,hl:d.hl,h:p}),n.push({type:"box",...d})}for(let l in o){let h=o[l];if(!h.length)continue;let u=new Qe(this.houseGeo,r[l],h.length);h.forEach((f,d)=>{yt.set(f.x,0,f.z),At.set(0,f.yaw,0),Mt.setFromEuler(At),bt.set(f.hw*2,f.h,f.hl*2),pt.compose(yt,Mt,bt),u.setMatrixAt(d,pt)}),u.castShadow=!0,u.receiveShadow=!0,u.userData.shared=!0,t.add(u)}if(a.length){let l=new Qe(this.roofGeo,this.mat.roof,a.length);a.forEach((h,u)=>{yt.set(h.x,h.h,h.z),At.set(0,h.yaw,0),Mt.setFromEuler(At),bt.set((h.hw+.5)*2*Math.SQRT1_2,1.6+Math.min(h.hw,h.hl)*.2,(h.hl+.5)*2*Math.SQRT1_2),pt.compose(yt,Mt,bt),l.setMatrixAt(u,pt)}),l.castShadow=!0,l.userData.shared=!0,t.add(l)}if(c.length){let l=new Qe(this.wallGeo,this.mat.roofFlat,c.length);c.forEach((h,u)=>{yt.set(h.x,h.h,h.z),At.set(0,h.yaw,0),Mt.setFromEuler(At),bt.set(h.hw*2+.3,.35,h.hl*2+.3),pt.compose(yt,Mt,bt),l.setMatrixAt(u,pt)}),l.userData.shared=!0,t.add(l)}}humpAt(e,t){let n=this.tiles.get(this.key(Math.floor(e/Ze),Math.floor(t/Ze)));if(!n||!n.humps)return null;for(let s of n.humps){let r=e-s.x,o=t-s.z;if(r*r+o*o>s.w*s.w)continue;let a=-Math.sin(s.yaw),c=-Math.cos(s.yaw),l=r*a+o*c;if(Math.abs(l)<.6)return s}return null}nearBuilding(e,t,n){let s=Math.floor(e/Ze),r=Math.floor(t/Ze);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++)for(let c of this.tileBuildings.get(this.key(s+o,r+a))||[]){let l=this.data.buildings[c].c;if(Math.hypot(l[0]-e,l[1]-t)<n)return!0}return!1}buildRoad(e){let t=this.roads[e],n=this.nodes,s=t.n.map(u=>n[u]),r=t.w,o=t0[t.t]||.06,a=new ut,c=t.t==="track"?this.mat.roadDirt:this.mat.road,l=new re(ra(s,-r/2,r/2,o,1/7),c);l.receiveShadow=!0,a.add(l);let h=[s[0],s[s.length-1]].map(u=>{let f=new Zs(r/2,12);return f.rotateX(-Math.PI/2),f.translate(u[0],o,u[1]),f});if(a.add(new re(Xc(h),c)),/residential|tertiary|secondary|primary|unclassified|living_street/.test(t.t)&&!/link/.test(t.t))for(let u of[-1,1]){let f=new re(ra(s,u*(r/2-.05),u*(r/2+1.9),o+.12,.25),this.mat.pavement);f.receiveShadow=!0,a.add(f),a.add(new re(ra(s,u*(r/2-.08),u*(r/2-.05),o,1,o+.12),this.mat.kerb))}if(r>=8.4){for(let g of[-1,1])a.add(new re(ra(s,g*(r/2-.45),g*(r/2-.3),o+.01,1),this.mat.lineYellow));let u=t.one?Math.max(2,t.lanes||Math.round(r/3.6)):2,f=[],d=[];if(t.one)for(let g=1;g<u;g++)d.push(-r/2+r/u*g);else d.push(0);let m=0,v=t.len;for(let g=0;g<s.length-1;g++){let p=s[g],S=s[g+1],M=t.seg[g],y=(S[0]-p[0])/M,T=(S[1]-p[1])/M,x=-T,w=y;for(let E=(9-m%9)%9;E+3<M;E+=9)for(let b of d){let _=[p[0]+y*E+x*b,p[1]+T*E+w*b],R=[p[0]+y*(E+3)+x*b,p[1]+T*(E+3)+w*b];f.push(ra([_,R],-.08,.08,o+.01,1))}m+=M}f.length&&a.add(new re(Xc(f),this.mat.line))}return a}buildArea(e){let t=this.data.areas[e];if(t.p.length<3)return null;let n={park:this.mat.park,grass:this.mat.park,pitch:this.mat.pitch,water:this.mat.water,wet:this.mat.water,farm:this.mat.farm,ind:this.mat.lot,com:this.mat.lot,park_lot:this.mat.lot,scrub:this.mat.scrub,school:this.mat.park,quarry:this.mat.farm}[t.k];if(!n)return null;let s=new ui(t.p.map(c=>new ae(c[0],-c[1]))),r=new Mc(s);r.rotateX(-Math.PI/2);let o={water:.03,wet:.025,park:.02,grass:.02,pitch:.022,farm:.015,scrub:.015,ind:.018,com:.018,park_lot:.019,school:.02,quarry:.015}[t.k]||.02;r.translate(0,o,0);let a=new re(r,n);return a.receiveShadow=!0,a}buildBuilding(e){if(e.p.length<3)return null;let n=this.style.lenMats,s=e.k+" "+(e.am||"")+" "+(e.shop||"")+" "+(e.name||""),r=e.rel==="muslim"||/masjid|mosque|islam|jumma|sufi|musallah/i.test(s)||e.k==="mosque",o=/mall|supermarket|plaza|shopping|centre|center|hyper|spar|pick n pay|checkers|shoprite/i.test(s)&&!/school|clinic|community|civic|sports|recreation|health/i.test(s),a=!o&&/retail|commercial|shop|kfc|mcdonald|hardware|station|store|pharmacy|chemist|butcher|cafe|restaurant|takeaway/i.test(s),c=/school|college|madressa|madrasah|academy/i.test(s),l=/hospital|clinic|police|library|court|civic|municipal|community|hall|post office|bank/i.test(s),h=/apartments|flats|residential;?apartments/i.test(e.k),u=Df(e.p),f=Math.min(u[2]-u[0],u[3]-u[1]),d=X1(e.p),m=e.c,v=e.lv?e.lv*3.3:e.h;e.lv||(r?v=Math.max(v,7.5):o?v=Math.max(v,d>2500?9:7):c||l?v=Math.max(v,6.6):h?v=Math.max(v,9.6):a?v=Math.max(v,5.5):(e.k==="house"||e.k==="residential"||e.k==="yes")&&(v=Math.max(v,st(e.c[0]|0,e.c[1]|0,5)<.45&&d>110?6.3:3.5)));let g=null,p=null;if(r&&ti("masjid")){let b=co(e.p),_=this.nearest(m[0],m[1]);g=sa("masjid",b,_.px!=null?_.px:m[0]+1,_.px!=null?_.pz:m[1],{min:13,maxH:34,stretch:1.25}),g&&(this.lm.push(g),v=d/(4*b.hw*b.hl)>.72?0:2.4)}else if(o&&ti("mall")&&d>1500){let b=this.entranceEdge(e);if(b){let _=d>6e3&&ti("bigmall"),R=_?"bigmall":"mall",P=ao[R],L=_?Math.max(40,Math.min(64,b.L*.9)):Math.max(24,Math.min(36,b.L*.9)),F=Math.min(L,11/P.h);p={id:R,x:b.mx+b.nx*(.6-P.d*L/2),z:b.mz+b.nz*(.6-P.d*L/2),yaw:Math.atan2(b.nx,b.nz),sx:L,sy:F,sz:L},this.lm.push(p)}}else if(c&&ti("school")&&d>350){let b=co(e.p),_=this.nearest(m[0],m[1]);g=sa("school",b,_.px!=null?_.px:m[0]+1,_.px!=null?_.pz:m[1],{min:16,maxH:8,stretch:1.6}),g&&(this.lm.push(g),v=d/(4*b.hw*b.hl)>.72?0:3.4)}let S=new ui(e.p.map(b=>new ae(b[0],-b[1]))),M=v>0?new fs(S,{depth:v,bevelEnabled:!1}):null;if(M&&M.rotateX(-Math.PI/2),M){let b=M.attributes.uv;for(let _=0;_<b.count;_++)b.setXY(_,b.getX(_)/9,b.getY(_)/(v>7?v/2:v))}let y=st(e.c[0]|0,e.c[1]|0,9),T=y<.4?n.arch:y<.75?n.brick:n.modern,x=r?n.mosque:o?n.mall:a?n.shops:c||l||h||v>7.5?n.flats:T,w=new ut;if(M){let b=new re(M,[this.mat.roofFlat,x]);b.castShadow=!0,b.receiveShadow=!0,w.add(b)}let E=e.c;if(!r&&!o&&!a&&!c&&!l&&!h&&v<=7&&e.p.length<=6&&f>5){let b=co(e.p),_=new re(this.roofGeo,this.mat.roof);_.position.set(b.x,v,b.z),_.rotation.y=b.h,_.scale.set((b.hw+.5)*2*Math.SQRT1_2,1.8+b.hw*.15,(b.hl+.5)*2*Math.SQRT1_2),_.castShadow=!0,_.userData.shared=!0,w.add(_)}if(r&&!g){let b=Math.min(7,Math.max(2.5,f*.26)),_=new re(new In(b,24,14,0,Math.PI*2,0,Math.PI/2),this.mat.dome);_.position.set(E[0],v,E[1]),_.castShadow=!0,w.add(_);let R=new re(new Gt(b,b,1.2,24),this.mat.white);R.position.set(E[0],v+.6,E[1]),w.add(R),_.position.y=v+1.2;let P=new re(new ds(.55,.09,6,18,Math.PI*1.5),this.mat.gold);P.position.set(E[0],v+1.2+b+.8,E[1]),P.rotation.z=Math.PI*.25,w.add(P);let L=new re(new Gt(.06,.06,1,6),this.mat.gold);L.position.set(E[0],v+1.2+b+.4,E[1]),w.add(L);let F=[[u[0]+2.2,u[1]+2.2],[u[2]-2.2,u[1]+2.2],[u[0]+2.2,u[3]-2.2],[u[2]-2.2,u[3]-2.2]].filter(([Q,ee])=>oa(Q,ee,e.p));for(let[Q,ee]of F){let ne=new re(new In(1.2,14,8,0,Math.PI*2,0,Math.PI/2),this.mat.dome);ne.position.set(Q,v,ee),w.add(ne)}let V=v+8+Math.min(10,f*.45),B=f>18?[[u[0]+1.6,u[1]+1.6],[u[2]-1.6,u[1]+1.6]]:[[u[0]+1.6,u[1]+1.6]];for(let[Q,ee]of B){let ne=new re(new Gt(.85,1.05,V,12),this.mat.white);ne.position.set(Q,V/2,ee),ne.castShadow=!0,w.add(ne);for(let Y of[.55,.8]){let oe=new re(new Gt(1.35,1.1,.5,12),this.mat.dome);oe.position.set(Q,V*Y,ee),w.add(oe)}let ce=new re(new In(1.2,12,8,0,Math.PI*2,0,Math.PI/2),this.mat.dome);ce.position.set(Q,V,ee),w.add(ce);let de=new re(new Gt(.05,.05,1.2,6),this.mat.gold);de.position.set(Q,V+1.6,ee),w.add(de)}let H=this.nearest(E[0],E[1]),O=this.roadEdge(e,H);if(O){let Q=Math.min(10,O.L*.6),ee=new re(new $e(Q,Math.min(v,5.5),2.4),[n.mosque,n.mosque,this.mat.roofFlat,this.mat.roofFlat,n.mosque,n.mosque]);ee.position.set(O.mx+O.nx*1.3,Math.min(v,5.5)/2,O.mz+O.nz*1.3),ee.rotation.y=Math.atan2(O.nx,O.nz),ee.castShadow=!0,w.add(ee)}}else if(o){let b=this.nearest(E[0],E[1]),_=this.roadEdge(e,b);if(_&&!p){let P=new re(new $e(Math.min(16,_.L*.5),.5,5),this.mat.navy);P.position.set(_.mx+_.nx*2.5,4.2,_.mz+_.nz*2.5),P.rotation.y=Math.atan2(_.nx,_.nz),P.castShadow=!0,w.add(P);for(let L of[-1,1]){let F=new re(new Gt(.15,.15,4,8),this.mat.pole),V=_.mx+_.nx*4.6+-_.nz*L*Math.min(7,_.L*.22),B=_.mz+_.nz*4.6+_.nx*L*Math.min(7,_.L*.22);F.position.set(V,2,B),w.add(F)}}let R=new re(new $e(Math.max(4,f*.25),2,Math.max(4,f*.25)),this.mat.roofFlat);R.position.set(E[0],v+1,E[1]),w.add(R)}if((o||a||h||l)&&!g&&!r&&d>500&&st(E[0]|0,E[1]|0,21)<.6){let b=this.nearest(E[0],E[1]),_=this.roadEdge(e,b);if(_){let R=this.M,P=Math.min(1,_.L/14),L=new re(R.bbPanelGeo,[R.rail,R.rail,R.rail,R.rail,R.billboards[(e.c[0]|0)%6<0?0:Math.abs(e.c[0]|0)%6],R.rail]);L.scale.set(P,.75,1),L.position.set(_.mx-_.nx*2.5,v+2.4,_.mz-_.nz*2.5),L.rotation.y=Math.atan2(_.nx,_.nz),L.userData.shared=!0,w.add(L);for(let F of[-3,3]){let V=new re(R.bbPostGeo,R.rail);V.scale.set(.6,.55,.6),V.position.set(_.mx-_.nx*2.5+-_.nz*F*P,v+1.2,_.mz-_.nz*2.5+_.nx*F*P),V.userData.shared=!0,w.add(V)}}}if(e.name&&!/^(yes|house|residential)$/i.test(e.name)){let b=this.nearest(E[0],E[1]),_=this.roadEdge(e,b);if(_){let R=Math.min(o?22:16,Math.max(6,_.L*.8)),P=R*(o?.14:.16),L=this.nameTexture(e.name,r?"\u{1F54C}":c?"\u{1F3EB}":o?"\u{1F6CD}\uFE0F":l?"\u{1F3DB}\uFE0F":""),F=new re(new $e(R,P,.25),[this.mat.navy,this.mat.navy,this.mat.navy,this.mat.navy,L,L]),V=g?Math.min(v+P/2+.4,1.2):v+P/2+.4,B=g?1.2:.3;F.position.set(_.mx+_.nx*B,V,_.mz+_.nz*B),F.rotation.y=Math.atan2(_.nx,_.nz),w.add(F)}}return w}entranceEdge(e){let t=e.c,n=null,s=-1/0;for(let r=0;r<e.p.length;r++){let o=e.p[r],a=e.p[(r+1)%e.p.length],c=Math.hypot(a[0]-o[0],a[1]-o[1]);if(c<18)continue;let l=(o[0]+a[0])/2,h=(o[1]+a[1])/2,u=-(a[1]-o[1])/c,f=(a[0]-o[0])/c;(l-t[0])*u+(h-t[1])*f<0&&(u=-u,f=-f);let d=this.nearest(l+u*14,h+f*14,{skipMinor:!0}),m=d.px!=null?Math.hypot(l+u*14-d.px,h+f*14-d.pz):999,v=Math.min(c,60)-m*.8;v>s&&(s=v,n={a:o,q:a,mx:l,mz:h,L:c,nx:u,nz:f,d:m})}return n&&n.d<70?n:null}roadEdge(e,t){let n=e.c,s=null,r=1/0;for(let u=0;u<e.p.length;u++){let f=e.p[u],d=e.p[(u+1)%e.p.length],m=(f[0]+d[0])/2,v=(f[1]+d[1])/2,g=Math.hypot(d[0]-f[0],d[1]-f[1]);if(g<4)continue;let p=t.px!=null?Math.hypot(m-t.px,v-t.pz):0;p<r&&(r=p,s={a:f,q:d,mx:m,mz:v,L:g})}if(!s)return null;let o=s.q[0]-s.a[0],c=-(s.q[1]-s.a[1]),l=o,h=Math.hypot(c,l)||1;return c/=h,l/=h,(s.mx-n[0])*c+(s.mz-n[1])*l<0&&(c=-c,l=-l),s.nx=c,s.nz=l,s}nameTexture(e,t){let n=t+e;if(this.signCache.has(n))return this.signCache.get(n);let s=document.createElement("canvas");s.width=1024,s.height=160;let r=s.getContext("2d");r.fillStyle="#17283C",r.fillRect(0,0,1024,160),r.fillStyle="#D0B46C",r.fillRect(0,146,1024,14),r.fillStyle="#ffffff",r.textAlign="center",r.textBaseline="middle";let o=84;r.font=`900 ${o}px Poppins, "Segoe UI", Arial, sans-serif`;let a=(t?t+"  ":"")+e.toUpperCase();for(;r.measureText(a).width>960&&o>34;)o-=4,r.font=`900 ${o}px Poppins, "Segoe UI", Arial, sans-serif`;r.fillText(a,512,78);let c=new Tn(s);c.colorSpace=_t,c.anisotropy=4;let l=new ct({map:c,emissiveMap:c,emissive:16777215,emissiveIntensity:this.style.nightNow?.8:0,roughness:.6});return this.signCache.set(n,l),this.signMats.push(l),l}buildFuel(e,t,n){let s=this.nearest(e.c[0],e.c[1]);if(s.d>1e8)return;let r=s.h,o=new ut;o.position.set(e.c[0],0,e.c[1]),o.rotation.y=r;let a=(l,h)=>[e.c[0]+l*Math.cos(r)+h*Math.sin(r),e.c[1]-l*Math.sin(r)+h*Math.cos(r)];if(ti("engen")){let h=e.c[0],u=e.c[1],f=r;if(s.px!=null){let v=s.px-h,g=s.pz-u,p=Math.hypot(v,g)||1;f=Math.atan2(v,g);let S=Math.max(0,p-s.w/2-8.5);S>0&&this.nearBuilding(h,u,6)&&(h+=v/p*S,u+=g/p*S)}this.lm.push({id:"engen",x:h,z:u,yaw:f,sx:13,sy:13,sz:13}),o.position.set(h,0,u);let d=Math.cos(f),m=Math.sin(f);for(let[v,g]of[[-4.5,-4.5],[4.5,-4.5],[-4.5,4.5],[4.5,4.5],[-2.2,0],[2.2,0]])n.push({type:"circle",x:h+v*d+g*m,z:u-v*m+g*d,r:g===0?.6:.3})}else{let l=new re(new $e(14,.6,9),this.mat.white);l.position.y=4.8,l.castShadow=!0,o.add(l);let h=new re(new $e(14.2,.9,9.2),this.mat.navy);h.position.y=4.1,o.add(h);for(let[u,f]of[[-5,-3],[5,-3],[-5,3],[5,3]]){let d=new re(new Gt(.2,.2,4,8),this.mat.white);d.position.set(u,2,f),o.add(d);let[m,v]=a(u,f);n.push({type:"circle",x:m,z:v,r:.25})}for(let u of[-2.5,2.5]){let f=new re(new $e(.9,1.7,.5),this.mat.gold);f.position.set(u,.85,0),o.add(f);let[d,m]=a(u,0);n.push({type:"box",x:d,z:m,hw:.5,hl:.3,h:r})}}let c=new re(new $e(3,1,.2),[this.mat.navy,this.mat.navy,this.mat.navy,this.mat.navy,this.nameTexture(e.name||"Petrol","\u26FD"),this.mat.navy]);c.position.set(0,ti("engen")?8.2:5.9,0),o.add(c),t.add(o)}spawnAgent(e,t,n){for(let s=0;s<30;s++){let r=Math.floor(Math.random()*this.roads.length),o=this.roads[r];if(o.t==="service"||o.t==="track"||o.len<40)continue;let a=Math.floor(Math.random()*(o.n.length-1)),c=this.nodes[o.n[a]],l=Math.hypot(c[0]-t,c[1]-n);if(!(l<60||l>350))return e.r=r,e.i=a,e.t=Math.random(),e.dir=o.one||Math.random()<.5?1:-1,e.speed=(n0[o.t]||10)*e0(.8,1),!0}return!1}agentRed(e){let t=this.roads[e.r],n=t.seg[e.i],s=e.dir>0?(1-e.t)*n:e.t*n;if(s>9||s<.5)return!1;let r=this.nodes[t.n[e.dir>0?e.i+1:e.i]],o=performance.now()/1e3,a=this.nodes[t.n[e.i]],c=this.nodes[t.n[e.i+1]],l=(c[0]-a[0])/n*e.dir,h=(c[1]-a[1])/n*e.dir;for(let u of this.tlHeads)if(u.mesh.parent){for(let f of u.heads)if(!(Math.abs(f.nx-r[0])>2||Math.abs(f.nz-r[1])>2)&&!(-(f.ux*l+f.uz*h)<.75))return this.headState(f,o)!=="g"}return!1}advanceAgent(e,t){let n=this.roads[e.r],s=this.nodes,r=e.speed*t;for(;r>0;){let g=n.seg[e.i],p=e.t*g,S=e.dir>0?g-p:p;if(r<S){e.t+=e.dir*r/g,r=0;break}r-=S;let M=e.dir>0?e.i+1:e.i,y=n.n[M],T=[];for(let[R,P]of this.nodeRoads.get(y)||[]){let L=this.roads[R];L.t==="service"||L.t==="track"||(P<L.n.length-1&&!(R===e.r&&L.one===0&&P===e.i&&e.dir<0)&&T.push([R,P,1]),P>0&&!L.one&&!(R===e.r&&P-1===e.i&&e.dir>0)&&T.push([R,P-1,-1]))}let x=T.filter(([R])=>R===e.r),w=Math.random()<.7&&x.length?x:T;if(!w.length){e.dir=-e.dir;break}let[E,b,_]=w[Math.floor(Math.random()*w.length)];return e.r=E,e.i=b,e.dir=_,e.t=_>0?0:1,e.speed=(n0[E===e.r?n.t:this.roads[E].t]||10)*e0(.8,1),this.advanceAgent(e,r/e.speed)}let o=this.roads[e.r],a=s[o.n[e.i]],c=s[o.n[e.i+1]],l=(c[0]-a[0])/o.seg[e.i],h=(c[1]-a[1])/o.seg[e.i],u=l*e.dir,f=h*e.dir,d=f,m=-u,v=o.one?o.w/4*(Math.random()<.5?1:-1)*0+o.w/4:o.w/4;e.x=a[0]+l*e.t*o.seg[e.i]+d*v,e.z=a[1]+h*e.t*o.seg[e.i]+m*v,e.h=Math.atan2(-u,-f)}startPose(){let[e,t]=this.style.start,n=null;for(let o=0;o<400&&!(n&&n.d<1e8);o+=40)for(let a=0;a<6.3&&!(n&&n.d<1e8);a+=.8){let c=this.nearest(e+Math.cos(a)*o,t+Math.sin(a)*o,{skipMinor:!0});c.d<1e8&&(n=c)}n||(n=this.nearest(e,t));let s=-Math.cos(n.h)*0+Math.cos(n.h),r=-Math.sin(n.h);return{x:n.px-s*n.w/4,z:n.pz-r*n.w/4,h:n.h}}dispose(){for(let e of this.tiles.values())this.disposeTile(e);this.tiles.clear(),this.scene.remove(this.group)}};function ra(i,e,t,n,s,r=n){let o=i.length,a=new Float32Array(o*6),c=new Float32Array(o*4),l=[],h=0;for(let d=0;d<o;d++){let m=i[d],v=i[Math.max(0,d-1)],g=i[Math.min(o-1,d+1)],p=m[0]-v[0],S=m[1]-v[1],M=g[0]-m[0],y=g[1]-m[1],T=Math.hypot(p,S)||1,x=Math.hypot(M,y)||1;p/=T,S/=T,M/=x,y/=x,d===0&&(p=M,S=y),d===o-1&&(M=p,y=S);let w=-(S+y),E=p+M,b=Math.hypot(w,E)||1;w/=b,E/=b;let R=1/Math.max(.5,w*-y+E*M);if(a.set([m[0]+w*e*R,n,m[1]+E*e*R,m[0]+w*t*R,r,m[1]+E*t*R],d*6),d>0&&(h+=Math.hypot(m[0]-v[0],m[1]-v[1])),c.set([0,h*s,1,h*s],d*4),d<o-1){let P=d*2;l.push(P,P+1,P+2,P+1,P+3,P+2)}}let u=new at;if(u.setAttribute("position",new Ve(a,3)),u.setAttribute("uv",new Ve(c,2)),u.setIndex(l),u.computeVertexNormals(),u.attributes.normal.getY(0)<0){let d=u.index.array;for(let m=0;m<d.length;m+=3){let v=d[m+1];d[m+1]=d[m+2],d[m+2]=v}u.computeVertexNormals()}return u}function Xc(i){let e=0,t=0;for(let h of i)e+=h.attributes.position.count,t+=h.index.count;let n=new Float32Array(e*3),s=new Float32Array(e*2),r=new Float32Array(e*3),o=new Uint32Array(t),a=0,c=0;for(let h of i){n.set(h.attributes.position.array,a*3),h.attributes.uv&&s.set(h.attributes.uv.array,a*2),r.set(h.attributes.normal.array,a*3);let u=h.index.array;for(let f=0;f<u.length;f++)o[c+f]=u[f]+a;a+=h.attributes.position.count,c+=u.length,h.dispose()}let l=new at;return l.setAttribute("position",new Ve(n,3)),l.setAttribute("uv",new Ve(s,2)),l.setAttribute("normal",new Ve(r,3)),l.setIndex(new Ve(o,1)),l}function X1(i){let e=0;for(let t=0,n=i.length-1;t<i.length;n=t++)e+=(i[n][0]+i[t][0])*(i[n][1]-i[t][1]);return Math.abs(e/2)}function qc(i){let e=0,t=0;for(let n of i)e+=n[0],t+=n[1];return[e/i.length,t/i.length]}function Df(i){let e=1/0,t=-1/0,n=1/0,s=-1/0;for(let r of i)e=Math.min(e,r[0]),t=Math.max(t,r[0]),n=Math.min(n,r[1]),s=Math.max(s,r[1]);return[e,n,t,s]}function oa(i,e,t){let n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++){let o=t[s],a=t[r];o[1]>e!=a[1]>e&&i<(a[0]-o[0])*(e-o[1])/(a[1]-o[1])+o[0]&&(n=!n)}return n}function co(i){let e=0,t=-1;for(let d=0;d<i.length;d++){let m=i[d],v=i[(d+1)%i.length],g=Math.hypot(v[0]-m[0],v[1]-m[1]);g>t&&(t=g,e=Math.atan2(v[1]-m[1],v[0]-m[0]))}let n=Math.cos(-e),s=Math.sin(-e),r=1/0,o=-1/0,a=1/0,c=-1/0;for(let d of i){let m=d[0]*n-d[1]*s,v=d[0]*s+d[1]*n;r=Math.min(r,m),o=Math.max(o,m),a=Math.min(a,v),c=Math.max(c,v)}let l=(r+o)/2,h=(a+c)/2,u=l*Math.cos(e)-h*Math.sin(e),f=l*Math.sin(e)+h*Math.cos(e);return{x:u,z:f,hw:(o-r)/2,hl:(c-a)/2,h:-e}}var aa=class i extends re{constructor(){super(i.Geometry,new Tt({opacity:0,transparent:!0})),this.isLensflare=!0,this.type="Lensflare",this.frustumCulled=!1,this.renderOrder=1/0;let e=new N,t=new N,n=new Wo(16,16),s=new Wo(16,16),r=Zn,o=i.Geometry,a=new ps({uniforms:{scale:{value:null},screenPosition:{value:null}},vertexShader:`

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

				}`,depthTest:!0,depthWrite:!1,transparent:!1}),c=new ps({uniforms:{map:{value:n},scale:{value:null},screenPosition:{value:null}},vertexShader:`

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

				}`,depthTest:!1,depthWrite:!1,transparent:!1}),l=new re(o,a),h=[],u=Ti.Shader,f=new ps({name:u.name,uniforms:{map:{value:null},occlusionMap:{value:s},color:{value:new Ae(16777215)},scale:{value:new ae},screenPosition:{value:new N}},vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Mn,transparent:!0,depthWrite:!1}),d=new re(o,f);this.addElement=function(S){h.push(S)};let m=new ae,v=new ae,g=new Ac,p=new gt;this.onBeforeRender=function(S,M,y){S.getCurrentViewport(p);let T=S.getRenderTarget(),x=T!==null?T.texture.type:Zn;r!==x&&(n.dispose(),s.dispose(),n.type=s.type=x,r=x);let w=p.w/p.z,E=p.z/2,b=p.w/2,_=16/p.w;if(m.set(_*w,_),g.min.set(p.x,p.y),g.max.set(p.x+(p.z-16),p.y+(p.w-16)),t.setFromMatrixPosition(this.matrixWorld),t.applyMatrix4(y.matrixWorldInverse),!(t.z>0)&&(e.copy(t).applyMatrix4(y.projectionMatrix),v.x=p.x+e.x*E+E-8,v.y=p.y+e.y*b+b-8,g.containsPoint(v))){S.copyFramebufferToTexture(n,v);let R=a.uniforms;R.scale.value=m,R.screenPosition.value=e,S.renderBufferDirect(y,null,o,a,l,null),S.copyFramebufferToTexture(s,v),R=c.uniforms,R.scale.value=m,R.screenPosition.value=e,S.renderBufferDirect(y,null,o,c,l,null);let P=-e.x*2,L=-e.y*2;for(let F=0,V=h.length;F<V;F++){let B=h[F],H=f.uniforms;H.color.value.copy(B.color),H.map.value=B.texture,H.screenPosition.value.x=e.x+P*B.distance,H.screenPosition.value.y=e.y+L*B.distance,_=B.size/p.w;let O=p.w/p.z;H.scale.value.set(_*O,_),f.uniformsNeedUpdate=!0,S.renderBufferDirect(y,null,o,f,d,null)}}},this.dispose=function(){a.dispose(),c.dispose(),f.dispose(),n.dispose(),s.dispose();for(let S=0,M=h.length;S<M;S++)h[S].texture.dispose()}}},Ti=class{constructor(e,t=1,n=0,s=new Ae(16777215)){this.texture=e,this.size=t,this.distance=n,this.color=s}};Ti.Shader={name:"LensflareElementShader",uniforms:{map:{value:null},occlusionMap:{value:null},color:{value:null},scale:{value:null},screenPosition:{value:null}},vertexShader:`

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

		}`};aa.Geometry=function(){let i=new at,e=new Float32Array([-1,-1,0,0,0,1,-1,0,1,0,1,1,0,1,1,-1,1,0,0,1]),t=new qs(e,5);return i.setIndex([0,1,2,0,2,3]),i.setAttribute("position",new us(t,3,0,!1)),i.setAttribute("uv",new us(t,2,3,!1)),i}();var Kc=(i,e)=>i+Math.random()*(e-i),q1=new Zr,Nf={};function Yt(i,{mirror:e=!0,srgb:t=!0}={}){if(Nf[i])return Nf[i];let n=q1.load(`tex/${i}.webp`);return n.wrapS=n.wrapT=e?Ws:Hi,t&&(n.colorSpace=_t),n.anisotropy=8,Nf[i]=n,n}var Wt=i=>new ct(i);function lo(i,e,t,n={}){let s=Yt(i,{mirror:!1}),r=e*t,o=new Dt(r,e);o.translate(0,e/2-(n.sink||0),0);let a=Wt({map:s,alphaTest:.45,side:Lt,roughness:1,metalness:0}),c=new Dt(r,e);return c.translate(0,e/2-(n.sink||0),0),c.rotateY(Math.PI/2),[{geometry:o,material:a},{geometry:c,material:a}]}function Uf(i,e,t,n){let s=i.attributes.uv,r=[[n,t],[n,t],[e,n],[e,n],[e,t],[e,t]];for(let o=0;o<6;o++)for(let a=0;a<4;a++){let c=o*4+a;s.setXY(c,s.getX(c)*r[o][0],s.getY(c)*r[o][1])}s.needsUpdate=!0}function i0(i,e){let t={scene:i,worlds:{},current:null,road:null},n=new na;n.scale.setScalar(2e4),i.add(n);let s=new jr(16777215,2.2);s.castShadow=!0,s.shadow.mapSize.set(2048,2048),s.shadow.camera.left=-22,s.shadow.camera.right=22,s.shadow.camera.top=30,s.shadow.camera.bottom=-30,s.shadow.camera.near=1,s.shadow.camera.far=160,s.shadow.bias=-8e-4,s.shadow.normalBias=.02,i.add(s),i.add(s.target);let r=new Sc(12574719,4876842,.5);i.add(r);let o=new Vr(e);t.sky=n,t.sun=s,t.hemi=r;let a=new Ut({side:an,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new Ae},uHor:{value:new Ae},uSun:{value:new N(0,1,0)},uSunCol:{value:new Ae},uGain:{value:2},uStars:{value:0}},vertexShader:"varying vec3 vDir; void main(){ vec4 wp = modelMatrix * vec4(position, 1.0); vDir = wp.xyz - cameraPosition; gl_Position = projectionMatrix * viewMatrix * wp; gl_Position.z = gl_Position.w * 0.99999; }",fragmentShader:`uniform vec3 uTop; uniform vec3 uHor; uniform vec3 uSun; uniform vec3 uSunCol; uniform float uGain; uniform float uStars; varying vec3 vDir;
      float hash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      void main(){ vec3 d = normalize(vDir); float h = d.y;
        vec3 c = mix(uHor, uTop, pow(smoothstep(-0.02, 0.55, h), 0.65));
        float s = max(dot(d, normalize(uSun)), 0.0);
        c += uSunCol * (pow(s, 6.0) * 0.22 + pow(s, 60.0) * 0.5 + smoothstep(0.9993, 0.9997, s) * 6.0);
        if (uStars > 0.0 && h > 0.04) { vec3 q = floor(d * 380.0); float st = step(0.9965, hash(q)); c += vec3(st) * uStars * smoothstep(0.04, 0.3, h); }
        gl_FragColor = vec4(c * uGain, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),c=new re(new In(1300,32,16),a);c.renderOrder=-10,c.frustumCulled=!1,i.add(c),c.onBeforeRender=(C,A,k)=>{c.position.copy(k.position)},t.dome=c;let l=Wt({roughness:1,metalness:0}),h=new re(new Dt(1600,1600),l);h.rotation.x=-Math.PI/2,h.receiveShadow=!0,i.add(h);let u=new Tt({transparent:!0,alphaTest:.2,side:an,fog:!1,depthWrite:!1}),f=new re(new Gt(560,560,150,48,1,!0),u);f.renderOrder=-1,i.add(f);let d=Yt("asphalt");d.repeat.set(2,1);let m=Yt("asphalt_n",{srgb:!1});m.repeat.set(2,1);let v=Yt("asphalt_r",{srgb:!1});v.repeat.set(2,1);let g=[1,2,3,4,5,6].map(C=>Yt("billboard"+C,{mirror:!1})),p=Yt("banner",{mirror:!1}),S=Yt("shopsign",{mirror:!1}),M={road:Wt({map:d,normalMap:m,normalScale:new ae(.45,.45),roughnessMap:v,roughness:1,metalness:0,envMapIntensity:.6}),shoulder:Wt({roughness:1}),line:Wt({color:16053492,roughness:.7}),rail:Wt({color:12106946,roughness:.45,metalness:.8}),railGeo:new $e(.08,.32,4.1),postGeo:new $e(.1,.75,.1),pole:Wt({color:16734774,roughness:.7}),poleGeo:new $e(.12,1.4,.12),billboards:g.map(C=>Wt({map:C,emissiveMap:C,emissive:16777215,emissiveIntensity:0,roughness:.6})),bbPanelGeo:new $e(12,6,.25),bbPostGeo:new Gt(.18,.22,4.5,8),sign:Wt({map:S,emissiveMap:S,emissive:16777215,emissiveIntensity:0,roughness:.5}),gantryPostGeo:new $e(.5,7.5,.5),gantryBeamGeo:new $e(Nt+3,.5,.5),gantrySignGeo:new $e(12,3,.2),lamp:Wt({color:10133670,roughness:.4,metalness:.8}),lampGlow:Wt({color:16773824,emissive:16769184,emissiveIntensity:0}),banner:Wt({map:p,emissiveMap:p,emissive:16777215,emissiveIntensity:0,side:Lt,roughness:.8}),bannerGeo:(()=>{let C=new Dt(.7,2.1);return C.translate(.65,4.4,0),C})(),pool:new Tt({color:16766346,transparent:!0,opacity:0,blending:Mn,depthWrite:!1,fog:!1})};M.poolGeo=new Zs(5.5,20),M.poolGeo.rotateX(-Math.PI/2),M.poolGeo.translate(2,.06,0);{let C=document.createElement("canvas");C.width=128,C.height=192;let A=C.getContext("2d");A.clearRect(0,0,128,192);for(let q=0;q<3;q++){let K=150-q*52;A.fillStyle=q===2?"#fff6c8":"#ffd64a",A.beginPath(),A.moveTo(12,K),A.lineTo(64,K-42),A.lineTo(116,K),A.lineTo(116,K-22),A.lineTo(64,K-64),A.lineTo(12,K-22),A.closePath(),A.fill()}let k=new Tn(C);k.colorSpace=_t,M.pad=new Tt({map:k,transparent:!0,depthWrite:!1,fog:!1,opacity:.95}),M.padGeo=new Dt(3.2,4.8),M.padGeo.rotateX(-Math.PI/2)}{let q=[[-1.7,0,0],[1.7,0,0],[1.7,1.1,-6],[-1.7,1.1,-6],[-1.7,0,-6],[1.7,0,-6]],K=[],Z=(ge,Ee,qe)=>{for(let me of[ge,Ee,qe])K.push(...q[me])};Z(0,2,1),Z(0,3,2),Z(0,4,3),Z(1,2,5),Z(3,4,5),Z(3,5,2);let ve=new at;ve.setAttribute("position",new ft(K,3)),ve.computeVertexNormals(),M.rampGeo=ve,M.ramp=new ct({color:16106776,roughness:.5,metalness:.2,side:Lt})}{let C=document.createElement("canvas");C.width=C.height=128;let A=C.getContext("2d"),k=A.createRadialGradient(64,64,0,64,64,64);k.addColorStop(0,"rgba(255,255,255,1)"),k.addColorStop(1,"rgba(255,255,255,0)"),A.fillStyle=k,A.fillRect(0,0,128,128),M.pool.map=new Tn(C),M.pool.alphaMap=M.pool.map}{let C=new Gt(.08,.12,7,6);C.translate(0,3.5,0);let A=new $e(2,.1,.1);A.translate(1,6.95,0),M.lampGeo=Y1([C,A]),M.lampGlowGeo=new $e(.6,.15,.3),M.lampGlowGeo.translate(1.8,6.9,0)}t.M=M;let T=["facade_glass","facade_brick","facade_shops"].map(C=>Yt(C,{mirror:!1})).map(C=>Wt({map:C,emissiveMap:C,emissive:16777215,emissiveIntensity:0,roughness:.5,metalness:.1})),x=Wt({color:4869717,roughness:1});function w(C){let A=C?18:Kc(10,18),k=C?9:Kc(9,42),q=C?12:Kc(10,16),K=new ut;if(C){let Z=new re(new $e(A,5,q),[T[2],T[2],x,x,T[2],T[2]]);Uf(Z.geometry,A/9,5/9,q/9),Z.position.y=2.5,K.add(Z);let ve=new re(new $e(A,1.3,q+.2),[x,x,x,x,M.sign,x]);ve.position.y=5.65,K.add(ve);let ge=new re(new $e(A,2.7,q),[T[1],T[1],x,x,T[1],T[1]]);Uf(ge.geometry,A/12,2.7/12,q/12),ge.position.y=7.65,K.add(ge)}else{let Z=T[Math.random()<.5?0:1],ve=Z===T[0]?10:12,ge=new re(new $e(A,k,q),[Z,Z,x,x,Z,Z]);if(Uf(ge.geometry,A/ve,k/ve,q/ve),ge.position.y=k/2,K.add(ge),k>20){let Ee=new re(new $e(A*.5,2,q*.5),x);Ee.position.y=k+1,K.add(Ee)}}return{group:K,w:A,h:k,d:q,gap:Kc(0,4)}}let E=Yt("clouds",{mirror:!0});E.repeat.set(3,3);let b=new Tt({map:E,transparent:!0,depthWrite:!1,fog:!1,opacity:.95,side:Lt}),_=new re(new Dt(3600,3600),b);_.rotation.x=-Math.PI/2,_.position.y=330,_.renderOrder=-2,i.add(_),t.clouds=_;let R=new aa,P=Yt("lensflare0",{mirror:!1}),L=Yt("lensflare3",{mirror:!1});R.addElement(new Ti(P,420,0,new Ae(16773840))),R.addElement(new Ti(L,60,.6)),R.addElement(new Ti(L,70,.7)),R.addElement(new Ti(L,120,.9)),R.addElement(new Ti(L,70,1));let F=new Ht;F.add(R),i.add(F),t.flare=F;let V=Wt({color:5915440,roughness:1}),B=C=>Wt({map:Yt(C,{mirror:!1}),alphaTest:.5,side:Lt,roughness:.9,metalness:0}),H=(C,A)=>new Dt(C,A),O=new Gt(.22,.42,1,7);O.translate(0,.5,0);let Q={trunk:{geometry:O,material:V,h:3.4},cards:{geometry:H(5.6,3.65),material:B("leaf_oak"),n:9,rx:3.6,ry:2.4,yc:5.6,tilt:.55,flat:!1},obstacle:.5},ee={trunk:{geometry:O,material:V,h:6},cards:{geometry:H(4.2,2.8),material:B("leaf_pine"),n:11,rx:2.6,ry:4.6,yc:7.6,tilt:.35,flat:!0,cone:!0},obstacle:.45},ne=H(1.1,.75);ne.translate(0,.33,0);let ce=Wt({map:Yt("grass_tuft",{mirror:!1}),alphaTest:.5,side:Lt,roughness:1,metalness:0}),de=Wt({map:Yt("grass_tuft",{mirror:!1}),alphaTest:.5,side:Lt,roughness:1,metalness:0,color:13217914});t.treeStyles={oakTree:Q,pineTree:ee};let Y=lo("tree_oak",11,768/670,{sink:.2}),oe=lo("tree_pine",14,476/1045),ye=lo("cactus",6,362/1059),fe=lo("tree_snowpine",12,599/1084),Le={geometry:new _c(1.2,0),material:Wt({color:11043420,roughness:1}),y:.5,shadow:!0},He={geometry:new In(1.5,8,6),material:Wt({color:15791615,roughness:1}),y:.2};t.worlds={country:{ground:"grass",tile:7,shoulder:"sand",shoulderTint:9075290,backdrop:"hills_green",backdropH:70,guardrail:!0,scatter:[{tree:Q,perChunk:12,lat:[12,60],scale:[.8,1.35]},{tree:ee,perChunk:10,lat:[13,75],scale:[.8,1.3]},{parts:Y,perChunk:10,lat:[60,140],scale:[.9,1.4],billboard:!0},{parts:oe,perChunk:10,lat:[60,160],scale:[.9,1.4],billboard:!0},{grass:{geometry:ne,material:ce},perChunk:220,lat:[10.2,26],scale:[.6,1.2]}],fog:{day:11127016,sunset:15316106,night:659230},fogFar:430,offroadGrip:.78},desert:{ground:"sand",tile:8,shoulder:"sand",shoulderTint:16777215,backdrop:"mesas_desert",backdropH:46,guardrail:!0,scatter:[{parts:ye,perChunk:12,lat:[11,70],scale:[.8,1.6],billboard:!0,obstacle:.4},{parts:[Le],perChunk:16,lat:[9,90],scale:[.5,2.4],obstacle:1},{grass:{geometry:ne,material:de},perChunk:90,lat:[10.2,30],scale:[.5,1]}],fog:{day:14273974,sunset:15771242,night:1183522},fogFar:470,offroadGrip:.7},snow:{ground:"snow",tile:6,shoulder:"snow",shoulderTint:16777215,backdrop:"mountains_snow",backdropH:110,poles:!0,scatter:[{parts:fe,perChunk:18,lat:[11,80],scale:[.7,1.5],billboard:!0,obstacle:.5},{parts:[He],perChunk:12,lat:[8,30],scale:[.6,1.8]},{tree:ee,perChunk:6,lat:[12,50],scale:[.8,1.2]}],fog:{day:13031660,sunset:15776144,night:857128},fogFar:340,offroadGrip:.55},city:{ground:"pavement",tile:4,shoulder:"pavement",shoulderTint:16777215,backdrop:"skyline_city",backdropH:90,buildings:!0,makeBuilding:w,scatter:[],fog:{day:11717090,sunset:15247480,night:724506},fogFar:400,offroadGrip:.9,fMats:T}};let Fe=Yt("house_front",{mirror:!0}),Ke=Yt("precast_wall",{mirror:!0}),se=Yt("roof_tiles",{mirror:!0}),xe=Wt({map:Fe,roughness:.9,metalness:0}),D=(C,A=.85)=>{let k=Yt(C,{mirror:!0});return Wt({map:k,emissiveMap:k,emissive:16777215,emissiveIntensity:0,roughness:A,metalness:0})},Ne={brick:D("house_brick"),arch:D("house_arch"),modern:D("house_modern",.6),white:D("house_white"),blue:D("house_blue"),grey:D("house_grey",.6),peach:D("house_peach"),flats:D("flats_block"),shops:D("shops_row"),mall:D("mall_facade",.6),mosque:D("mosque_wall")},le=Wt({map:Yt("palisade",{mirror:!0}),alphaTest:.5,side:Lt,roughness:.6,metalness:.6}),we=lo("tree_jacaranda",9,768/544,{sink:.1}),ue=lo("tree_palm",11,364/991),Ue=Wt({map:Ke,roughness:1,metalness:0}),Se=Wt({map:se,roughness:.9,metalness:0});se.repeat.set(2,2),t.worlds.lenasia={ground:"grass",tile:7,groundTint:12037496,shoulder:"sand",shoulderTint:16777215,backdrop:"hills_green",backdropH:38,map:"lenasia.json",fog:{day:11848934,sunset:15316106,night:659230},fogFar:520,offroadGrip:.78,scatter:[],tex:Yt,fMats:T,fMatsHouse:xe,wallMat:Ue,roofTileMat:Se,makeBuilding:w,treeStyles:null,start:[-3567,-4324],showroomReal:[3852,-967],showroomAt:null,lenMats:Ne,palisadeMat:le,jacaranda:we,palm:ue};for(let C in t.worlds)t.worlds[C].mats=M;return t.worlds.lenasia.treeStyles={oakTree:Q,pineTree:ee},t.mapData={},t.setWorld=C=>{let A=t.worlds[C];t.current=A,t.currentName=C;let k=Yt(A.ground);k.repeat.set(1600/A.tile,1600/A.tile),l.map=k,l.needsUpdate=!0;let q=Yt(A.shoulder);M.shoulder.map=q,M.shoulder.color.setHex(A.shoulderTint),M.shoulder.needsUpdate=!0;let K=Yt(A.backdrop,{mirror:!0});if(K.repeat.set(4,1),u.map=K,u.needsUpdate=!0,f.scale.y=A.backdropH/150,f.position.y=A.backdropH/2-2,l.color.setHex(A.groundTint||16777215),t.road&&t.road.dispose(),t.road=null,A.map){t.loading=!0;let Z=ve=>{let ge=new Yc(i,A,ve),Ee=ge.startPose(),qe=ge.nearest(Ee.x,Ee.z,{skipMinor:!0}),me=-Math.sin(qe.h),Me=-Math.cos(qe.h),We=Me,Ye=-me;if(A.showroomReal){let[De,lt]=A.showroomReal,Je=ge.nearest(De,lt),Pt=Je.px!=null?Math.atan2(Je.px-De,Je.pz-lt):0;A.showroomAt=[De,lt,Pt]}else A.showroomAt=[qe.px+me*70+We*(qe.w/2+12),qe.pz+Me*70+Ye*(qe.w/2+12),qe.h+Math.PI/2];t.road=ge,t.loading=!1};t.mapData[A.map]?Z(t.mapData[A.map]):Promise.all([fetch(A.map).then(ve=>ve.json()),fetch(A.map.replace(".json","-bld.json")).then(ve=>ve.ok?ve.json():null).catch(()=>null)]).then(([ve,ge])=>{ge&&(ve.gb=ge),t.mapData[A.map]=ve,t.current===A&&Z(ve)})}else t.road=new Bc(i,A)},t.setTime=C=>{let A=t.current,k=C==="night",q=C==="rain",K=n.material.uniforms,Z,ve;C==="day"?(Z=34,ve=150,K.turbidity.value=1.8,K.rayleigh.value=1.35,K.mieCoefficient.value=.003,K.mieDirectionalG.value=.8):q?(Z=35,ve=160,K.turbidity.value=20,K.rayleigh.value=.2,K.mieCoefficient.value=.1,K.mieDirectionalG.value=.999):C==="sunset"?(Z=4,ve=235,K.turbidity.value=10,K.rayleigh.value=3,K.mieCoefficient.value=.006,K.mieDirectionalG.value=.85):(Z=-4,ve=180,K.turbidity.value=2,K.rayleigh.value=.3,K.mieCoefficient.value=.002,K.mieDirectionalG.value=.7);let ge=Qo.degToRad(90-Z),Ee=Qo.degToRad(ve),qe=new N().setFromSphericalCoords(1,ge,Ee);K.sunPosition.value.copy(qe),t.envRT&&t.envRT.dispose();let me=new Wr;me.add(n),t.envRT=o.fromScene(me,0,.1,200),i.environment=t.envRT.texture,i.background=null;{let Me=a.uniforms,We=q?9345190:A.fog[C],Ye={day:2909892,sunset:3882878,night:198159}[C]||5660781;Me.uTop.value.setHex(q?5660781:Ye),Me.uHor.value.setHex(We),Me.uSun.value.copy(qe),Me.uSunCol.value.setHex(k||q?0:C==="sunset"?16751184:16773590),Me.uStars.value=k?1.2:0,Me.uGain.value=k?1.6:2}C==="day"?(s.color.setHex(16772300),s.intensity=4.5,r.color.setHex(11849983),r.groundColor.setHex(5922376),r.intensity=.75,i.environmentIntensity=1):q?(s.color.setHex(13620960),s.intensity=1.1,r.color.setHex(10135224),r.groundColor.setHex(3817284),r.intensity=1.6,i.environmentIntensity=.9):C==="sunset"?(s.color.setHex(16754784),s.intensity=3.2,r.color.setHex(15906186),r.groundColor.setHex(4865846),r.intensity=.8,i.environmentIntensity=1):(s.color.setHex(9412824),s.intensity=1.3,r.color.setHex(3952256),r.groundColor.setHex(1315864),r.intensity=1.5,i.environmentIntensity=.7),t.sunDir=qe.clone().normalize(),k&&t.sunDir.set(.3,.8,-.2).normalize(),i.fog=new cc(q?9345190:A.fog[C],q?20:C==="day"?90:50,A.fogFar*(k?.7:q?.55:C==="day"?1.3:1)),u.color.setHex(k?2765648:C==="sunset"?16765096:q?8226708:16777215),M.road.roughness=q?.3:1,M.road.envMapIntensity=q?1.6:.6,M.road.color.setHex(q?9079434:16777215),M.pool.opacity=k?.5:0,t.rain=q;for(let Me of M.billboards)Me.emissiveIntensity=k?.9:0;if(M.banner.emissiveIntensity=k?.6:0,M.sign.emissiveIntensity=k?.9:0,T.forEach(Me=>{Me.emissiveIntensity=k?.55:0,Me.emissive.setHex(k?16769968:16777215)}),M.lampGlow.emissiveIntensity=k?5:0,A.nightNow=k,t.road&&t.road.signMats)for(let Me of t.road.signMats)Me.emissiveIntensity=k?.8:0;for(let Me in Ne)Ne[Me].emissiveIntensity=k?.45:0;b.color.setHex(k?3818080:C==="sunset"?16763296:q?7305092:16777215),b.opacity=k?.6:q?1:.95,F.visible=!k&&!q,t.night=k},t.follow=(C,A,k,q)=>{let K=t.current;h.position.set(C,0,A),l.map&&l.map.offset.set(C/K.tile%2,-A/K.tile%2),f.position.x=C,f.position.z=A,_.position.x=C,_.position.z=A,E.offset.set(C/1200%2+performance.now()*4e-6,-A/1200%2),F.position.set(C+t.sunDir.x*900,t.sunDir.y*900,A+t.sunDir.z*900),s.target.position.set(C+k*8,0,A+q*8),s.position.copy(t.sunDir).multiplyScalar(80).add(s.target.position)},t}function Y1(i){let e=0,t=0;for(let h of i)e+=h.attributes.position.count,t+=h.index.count;let n=new Float32Array(e*3),s=new Float32Array(e*3),r=new Float32Array(e*2),o=new Uint32Array(t),a=0,c=0;for(let h of i){n.set(h.attributes.position.array,a*3),s.set(h.attributes.normal.array,a*3),r.set(h.attributes.uv.array,a*2);let u=h.index.array;for(let f=0;f<u.length;f++)o[c+f]=u[f]+a;a+=h.attributes.position.count,c+=u.length}let l=new at;return l.setAttribute("position",new Ve(n,3)),l.setAttribute("normal",new Ve(s,3)),l.setAttribute("uv",new Ve(r,2)),l.setIndex(new Ve(o,1)),l}var sr=(i,e,t)=>Math.max(e,Math.min(t,i)),ws=class{constructor(e){this.spec=e,this.x=0,this.z=0,this.h=0,this.vx=0,this.vz=0,this.yawRate=0,this.throttle=0,this.brake=0,this.steer=0,this.offRoad=!1,this.surfaceGrip=1,this.steerAngle=0,this.vf=0,this.vl=0,this.halfW=e.w/2,this.halfL=e.len/2,this.mass=e.len>5?2.2:1.6}fwd(){return[-Math.sin(this.h),-Math.cos(this.h)]}right(){return[Math.cos(this.h),-Math.sin(this.h)]}speed(){return Math.hypot(this.vx,this.vz)}circles(){let[e,t]=this.fwd(),n=this.halfL*.55,s=this.halfW+.08;return[[this.x+e*n,this.z+t*n,s],[this.x-e*n,this.z-t*n,s]]}update(e,t,n,s,r){let[o,a]=this.fwd(),[c,l]=this.right(),h=this.vx*o+this.vz*a,u=this.vx*c+this.vz*l,f=t*(r?1.3:1)*(this.offRoad?.55:1);this.throttle>0&&(h+=this.throttle*n*(r?2:1)*Math.max(.12,1-.7*sr(h/f,0,1))*e),this.brake>0&&(h>.5?h-=this.brake*16*e:h=Math.max(h-this.brake*4*e,-4)),h-=h*(this.offRoad?.3:.12)*e,h-=.0018*h*Math.abs(h)*e,h>f&&(h+=(f-h)*Math.min(1,2*e)),Math.abs(h)<.05&&this.throttle===0&&this.brake===0&&(h=0);let d=Math.abs(h),m=s*.09,v=-this.steer*m*sr(d/6,0,1)*(1/(1+d/28))*Math.sign(h||1);this.yawRate+=(v-this.yawRate)*Math.min(1,8*e),this.h+=this.yawRate*e,this.steerAngle+=(this.steer*.42-this.steerAngle)*Math.min(1,10*e);let g=(this.offRoad?4.5:7.5)*this.surfaceGrip;u-=u*Math.min(1,g*e);let p=this.yawRate*d*.08*(this.offRoad?2.5:1);u+=p*e,u=sr(u,-12,12);let[S,M]=this.fwd(),[y,T]=this.right();this.vx=S*h+y*u,this.vz=M*h+T*u,this.x+=this.vx*e,this.z+=this.vz*e,this.vf=h,this.vl=u}};function rr(i,e,t=.35){let n=0,s=i.circles(),r=e.circles();for(let[o,a,c]of s)for(let[l,h,u]of r){let f=l-o,d=h-a,m=Math.hypot(f,d),v=c+u;if(m>=v||m<1e-4)continue;let g=f/m,p=d/m,S=v-m,M=i.mass,y=e.mass,T=M+y;i.x-=g*S*(y/T),i.z-=p*S*(y/T),e.x+=g*S*(M/T),e.z+=p*S*(M/T);let x=e.vx-i.vx,w=e.vz-i.vz,E=x*g+w*p;if(E<0){let b=-(1+t)*E/(1/M+1/y);i.vx-=b*g/M,i.vz-=b*p/M,e.vx+=b*g/y,e.vz+=b*p/y;let[_,R]=i.right(),P=g*_+p*R;i.yawRate+=P*Math.min(2,-E*.08),e.yawRate-=P*Math.min(2,-E*.08),n=Math.max(n,-E)}}return n}function r0(i,e,t,n,s=.25){let r=0;for(let[o,a,c]of i.circles()){let l=o-e,h=a-t,u=Math.hypot(l,h),f=c+n;if(u>=f||u<1e-4)continue;let d=l/u,m=h/u,v=f-u;i.x+=d*v,i.z+=m*v;let g=i.vx*d+i.vz*m;g<0&&(i.vx-=(1+s)*g*d,i.vz-=(1+s)*g*m,r=Math.max(r,-g),i.yawRate+=(Math.random()-.5)*Math.min(3,-g*.15))}return r}function o0(i,e,t,n,s,r,o=.2){let a=0,c=Math.cos(r),l=Math.sin(r);for(let[h,u,f]of i.circles()){let d=h-e,m=u-t,v=d*c-m*l,g=-d*l-m*c,p=sr(v,-n,n),S=sr(g,-s,s),M=v-p,y=g-S,T=Math.hypot(M,y),x,w,E;if(T>1e-4){if(T>=f)continue;x=M/T,w=y/T,E=f-T}else{let P=n-Math.abs(v),L=s-Math.abs(g);P<L?(x=Math.sign(v)||1,w=0,E=P+f):(x=0,w=Math.sign(g)||1,E=L+f)}let b=x*c-w*l,_=-x*l-w*c;i.x+=b*E,i.z+=_*E;let R=i.vx*b+i.vz*_;R<0&&(i.vx-=(1+o)*R*b,i.vz-=(1+o)*R*_,a=Math.max(a,-R))}return a}var ho=9.81;function s0(i,e){let t=i/e,n=Math.abs(t),s=n<1?Math.sin(n*Math.PI/2):Math.max(.82,1-(n-1)*.06);return Math.sign(t)*s}var ca=class extends ws{constructor(e){super(e),this.L=e.len*.6,this.a=this.L*.48,this.b=this.L*.52,this.cgH=.48,this.gear=1,this.rpm=.15,this.shiftT=0,this.thr=0,this.brk=0,this.ax=0,this.slipR=0,this.slipF=0,this.drift=0,this.assist=1,this.powerSlide=.45,this.brakeSlide=.2,this.wheelSpin=0}update(e,t,n,s,r){let o=Math.max(1,Math.ceil(e/.008)),a=e/o;for(let f=0;f<o;f++)this.step(a,t,n,s,r);this.vx=0,this.vz=0;let[c,l]=this.fwd(),[h,u]=this.right();this.vx=c*this.vf+h*this.vl,this.vz=l*this.vf+u*this.vl}step(e,t,n,s,r){let[o,a]=this.fwd(),[c,l]=this.right(),h=this.vx*o+this.vz*a,u=this.vx*c+this.vz*l,f=this.yawRate,d=Math.abs(h),m=t*(r?1.3:1)*(this.offRoad?.55:1);this.thr+=(this.throttle-this.thr)*Math.min(1,(this.throttle>this.thr?5:10)*e),this.brk+=(this.brake-this.brk)*Math.min(1,(this.brake>this.brk?7:12)*e);let v=(.9+s*.022)*this.surfaceGrip,g=H=>m*1.04*Math.pow(H/6,.85);this.shiftT>0?this.shiftT-=e:this.gear<6&&d>g(this.gear)&&this.thr>.1?(this.gear++,this.shiftT=.16,this.shifted=1):this.gear>1&&d<g(this.gear-1)*.72&&(this.gear--,this.shiftT=.08,this.shifted=-1);let p=this.gear===1?0:g(this.gear-1)*.72,S=g(this.gear),M=Math.max(0,Math.min(1.05,(d-p)/Math.max(1,S-p))),y=d<1&&this.thr>.1?.55:.18+M*.82;this.rpm+=(y-this.rpm)*Math.min(1,9*e);let T=0,x=h<1.2&&this.brk>.3&&this.thr<.1&&!this.reverseGear;if(this.reverseGear&&this.thr>0)T+=h>.5?-this.thr*Math.min(11,v*ho):h>-7?-this.thr*7:0;else if(this.thr>0&&h>-.5){let H=.75+.45*Math.sin(Math.min(1,this.rpm)*Math.PI*.9),O=Math.max(.08,1-Math.pow(Math.max(0,h)/m,3));T+=this.thr*n*.72*(r?2.2:1)*H*O*(this.shiftT>0&&this.shifted>0?.25:1)*(this.gear===1?1.15:1)}this.brk>0&&(h>.5?T-=this.brk*Math.min(11.5,v*ho*1.05):this.reverseGear&&h<-.3?T+=this.brk*10:x&&(T-=h>-7?7:0)),this.thr>0&&h<-.3&&!this.reverseGear&&(T+=12),T-=h*(this.offRoad?.22:.015)+n*.72*.18*h*Math.abs(h)/(m*m),h>m&&(T-=(h-m)*2),this.ax+=(T-this.ax)*Math.min(1,8*e);let w=Math.max(.2,this.b/this.L-this.ax*this.cgH/(this.L*ho)),E=Math.max(.2,1-w),b=.62/(1+d/11)+.03,_=this.steer*b,R=0,P=0;if(d>2.5){let H=u-this.a*f,O=u+this.b*f,Q=Math.max(d,1),ee=Math.atan2(u,Q);Math.abs(ee)>.06&&(_+=ee*this.assist*Math.min(1,(Math.abs(ee)-.06)*6)*Math.sign(h||1));let ne=Math.atan2(H,Q)-_*Math.sign(h||1),ce=Math.atan2(O,Q);this.slipF=ne,this.slipR=ce;let de=Math.min(.9,Math.abs(T>0?T*this.powerSlide:T*this.brakeSlide)/(v*ho*E)),Y=v*ho*E*1.06*Math.sqrt(1-de*de);R=-(v*ho*w*1.02)*s0(ne,.13),P=-Y*s0(ce,.14);let ye=this.a*this.b*1.05,fe=(-this.a*R*Math.cos(_)+this.b*P)/ye;Math.abs(ee)>.55&&(fe+=-Math.sign(ee)*(Math.abs(ee)-.55)*60*Math.sign(h||1)),f+=fe*e,u+=(R*Math.cos(_)+P+h*f)*e,h+=(T-R*Math.sin(_)-u*f)*e,f*=1-Math.min(.5,.35*e)}else{h+=T*e;let H=-this.steer*(h/this.L)*Math.tan(b);f+=(H-f)*Math.min(1,12*e),u-=u*Math.min(1,12*e),this.slipF=this.slipR=0}Math.abs(h)<.05&&this.thr<.05&&this.brk<.05&&(h=0),u=sr(u,-18,18),f=sr(f,-3.2,3.2),this.h+=f*e,this.yawRate=f,this.steerAngle+=(_-this.steerAngle)*Math.min(1,14*e);let[L,F]=this.fwd(),[V,B]=this.right();this.vx=L*h+V*u,this.vz=F*h+B*u,this.x+=this.vx*e,this.z+=this.vz*e,this.vf=h,this.vl=u,this.drift=d>6?Math.abs(Math.atan2(u,d)):0,this.wheelSpin=this.gear===1&&this.thr>.9&&n>=13&&d<7&&d>.3?(1-d/7)*.8:0}};var la=(i,e,t)=>Math.max(e,Math.min(t,i)),ze={ctx:null,on:!0,engine:null,wind:null,gear:0,shiftT:0,rpm:.2,rain:!1,init(){if(this.ctx)return;let i=window.AudioContext||window.webkitAudioContext;if(!i)return;let e=this.ctx=new i,t=this.master=e.createGain();t.gain.value=0,t.connect(e.destination);let n=e.createGain();n.gain.value=0;let s=e.createBiquadFilter();s.type="lowpass",s.frequency.value=500,s.Q.value=2.5;let r=e.createOscillator();r.type="sawtooth",r.frequency.value=60;let o=e.createOscillator();o.type="sawtooth",o.frequency.value=61;let a=e.createGain();a.gain.value=.5;let c=e.createOscillator();c.type="square",c.frequency.value=30;let l=e.createGain();l.gain.value=.3;let h=e.createBiquadFilter();h.type="bandpass",h.frequency.value=180,h.Q.value=1.2;let u=e.createGain();u.gain.value=.5,r.connect(s),o.connect(a),a.connect(s),c.connect(l),l.connect(s),s.connect(n),r.connect(h),h.connect(u),u.connect(n),n.connect(t),r.start(),c.start(),o.start(),this.engine={o1:r,o2:c,o3:o,lp:s,eg:n,ex:h};let f=e.createBuffer(1,e.sampleRate*2,e.sampleRate),d=f.getChannelData(0);for(let v=0;v<d.length;v++)d[v]=Math.random()*2-1;let m=(v,g,p)=>{let S=e.createBufferSource();S.buffer=f,S.loop=!0;let M=e.createBiquadFilter();M.type=v,M.frequency.value=g,p&&(M.Q.value=p);let y=e.createGain();return y.gain.value=0,S.connect(M),M.connect(y),y.connect(t),S.start(),{g:y,f:M}};this.wind={...m("lowpass",600),buf:f},this.squeal=m("bandpass",1900,6),this.gravel=m("lowpass",900),this.rainN=m("highpass",2600),this.setOn(this.on)},setOn(i){this.on=i,this.master&&(this.master.gain.value=i?.8:0)},resume(){this.ctx&&this.ctx.state==="suspended"&&!this.paused&&this.ctx.resume()},pause(){this.paused=!0,this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()},unpause(){this.paused=!1,this.resume()},quiet(){this.engine&&(this.engine.eg.gain.value=0,this.wind.g.gain.value=0,this.squeal.g.gain.value=0,this.gravel.g.gain.value=0,this.rpm=0)},update(i,e,t,n,s=0,r=!1,o=.016){if(!this.engine)return;let a,c;if(this.ext)a=this.ext.gear-1,this.rpm+=(this.ext.rpm-this.rpm)*Math.min(1,20*o),c=this.ext.shift&&this.ext.up;else{let v=e/6;a=Math.min(5,Math.floor(i/v)),a!==this.gear&&(this.shiftT=.14,this.gear=a),this.shiftT=Math.max(0,this.shiftT-o);let g=la((i-a*v)/v,0,1),p=i<.5?t?.45:.15:.25+g*.7+(t?.05:0);this.rpm+=(p-this.rpm)*Math.min(1,(t?6:3)*o),c=this.shiftT>0}let l=c?this.rpm*.75:this.rpm,h=42+l*125+a*8+(n?35:0),u=(m,v,g)=>{m.value+=(v-m.value)*g};u(this.engine.o1.frequency,h,.3),u(this.engine.o3.frequency,h*1.012,.3),u(this.engine.o2.frequency,h/2,.3),u(this.engine.ex.frequency,120+l*500,.2),u(this.engine.lp.frequency,260+l*1500+(t?350:0),.15),u(this.engine.eg.gain,(t?.17:.07+l*.04)*(c?.55:1),.15);let f=Math.pow(la(i/60,0,1),2);u(this.wind.g.gain,f*.12,.08);let d=r?0:la((Math.abs(s)-2.2)/5,0,1)*la(i/12,0,1);u(this.squeal.g.gain,d*.16,.2),u(this.squeal.f.frequency,1700+d*500,.1),u(this.gravel.g.gain,r?la(i/15,0,1)*.2:0,.15),u(this.rainN.g.gain,this.rain?.045:0,.05)},horn(i=1){if(!this.ctx||!this.on)return;let e=this.ctx.currentTime;for(let t of[420*i,525*i]){let n=this.ctx.createOscillator();n.type="square",n.frequency.value=t;let s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=1200;let r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(.18,e+.03),r.gain.setValueAtTime(.18,e+.45),r.gain.exponentialRampToValueAtTime(1e-4,e+.6),n.connect(s),s.connect(r),r.connect(this.master),n.start(e),n.stop(e+.65)}},bump(i){if(!this.ctx||!this.on)return;let e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.wind.buf;let n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.value=250+i*400;let s=this.ctx.createGain();if(s.gain.setValueAtTime(.55*i,e),s.gain.exponentialRampToValueAtTime(1e-4,e+.22+i*.2),t.connect(n),n.connect(s),s.connect(this.master),t.start(e),t.stop(e+.5),i>.4){let r=this.ctx.createOscillator();r.type="triangle",r.frequency.setValueAtTime(900,e),r.frequency.exponentialRampToValueAtTime(220,e+.15);let o=this.ctx.createGain();o.gain.setValueAtTime(.25*i,e),o.gain.exponentialRampToValueAtTime(1e-4,e+.2),r.connect(o),o.connect(this.master),r.start(e),r.stop(e+.22)}},boop(i){if(!this.ctx||!this.on)return;let e=this.ctx.currentTime,t=.4+i*.6,n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(420,e),n.frequency.exponentialRampToValueAtTime(150,e+.18),n.frequency.exponentialRampToValueAtTime(260,e+.32);let s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.28*t,e+.015),s.gain.exponentialRampToValueAtTime(1e-4,e+.38),n.connect(s),s.connect(this.master),n.start(e),n.stop(e+.4)},heart(){if(!this.ctx||!this.on)return;let i=this.ctx.currentTime;[784,1175].forEach((e,t)=>{let n=this.ctx.createOscillator();n.type="sine",n.frequency.value=e;let s=this.ctx.createGain(),r=i+t*.12;s.gain.setValueAtTime(1e-4,r),s.gain.exponentialRampToValueAtTime(.22,r+.02),s.gain.exponentialRampToValueAtTime(1e-4,r+.5),n.connect(s),s.connect(this.master),n.start(r),n.stop(r+.55)})},ping(i=0){if(!this.ctx||!this.on)return;let e=this.ctx.currentTime,t=880*Math.pow(2,Math.min(12,i)/12),n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(t,e),n.frequency.exponentialRampToValueAtTime(t*1.5,e+.08);let s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.22,e+.01),s.gain.exponentialRampToValueAtTime(1e-4,e+.22),n.connect(s),s.connect(this.master),n.start(e),n.stop(e+.25)},fanfare(i=!1){if(!this.ctx||!this.on)return;let e=this.ctx.currentTime,t=i?[523,659,784,1047]:[659,784,1047];t.forEach((n,s)=>{let r=this.ctx.createOscillator();r.type="triangle",r.frequency.value=n;let o=this.ctx.createGain(),a=e+s*.11;o.gain.setValueAtTime(1e-4,a),o.gain.exponentialRampToValueAtTime(.25,a+.02),o.gain.exponentialRampToValueAtTime(1e-4,a+(s===t.length-1?.6:.25)),r.connect(o),o.connect(this.master),r.start(a),r.stop(a+.7)})},click(){if(!this.ctx||!this.on)return;let i=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.wind.buf;let t=this.ctx.createBiquadFilter();t.type="highpass",t.frequency.value=2500;let n=this.ctx.createGain();n.gain.setValueAtTime(.3,i),n.gain.exponentialRampToValueAtTime(1e-4,i+.05),e.connect(t),t.connect(n),n.connect(this.master),e.start(i),e.stop(i+.06)},pop(){if(!this.ctx||!this.on)return;let i=this.ctx.currentTime;for(let e=0;e<3;e++){let t=i+.02+e*(.035+Math.random()*.03),n=this.ctx.createBufferSource();n.buffer=this.wind.buf,n.playbackRate.value=.6+Math.random()*.5;let s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.value=260+Math.random()*300,s.Q.value=1.4;let r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.exponentialRampToValueAtTime(.32,t+.005),r.gain.exponentialRampToValueAtTime(1e-4,t+.07),n.connect(s),s.connect(r),r.connect(this.master),n.start(t,Math.random()),n.stop(t+.1)}},swish(i=1){if(!this.ctx||!this.on)return;let e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.wind.buf;let n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(1800,e),n.frequency.exponentialRampToValueAtTime(500,e+.35),n.Q.value=2;let s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.28*i,e+.06),s.gain.exponentialRampToValueAtTime(1e-4,e+.4),t.connect(n),n.connect(s),s.connect(this.master),t.start(e),t.stop(e+.45)},beep(i){if(!this.ctx||!this.on)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator();t.type="square",t.frequency.value=i?1320:660;let n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.value=2400;let s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.2,e+.01),s.gain.setValueAtTime(.2,e+(i?.45:.18)),s.gain.exponentialRampToValueAtTime(1e-4,e+(i?.6:.25)),t.connect(n),n.connect(s),s.connect(this.master),t.start(e),t.stop(e+.65)},whoosh(){if(!this.ctx||!this.on)return;let i=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.wind.buf;let t=this.ctx.createBiquadFilter();t.type="bandpass",t.frequency.setValueAtTime(400,i),t.frequency.exponentialRampToValueAtTime(3e3,i+.6),t.Q.value=1.5;let n=this.ctx.createGain();n.gain.setValueAtTime(1e-4,i),n.gain.exponentialRampToValueAtTime(.3,i+.15),n.gain.exponentialRampToValueAtTime(1e-4,i+.9),e.connect(t),t.connect(n),n.connect(this.master),e.start(i),e.stop(i+1)}};var ht={on:!0,lastT:0,lastText:"",can(i){try{if(window.Android&&window.Android.canSpeak)return window.Android.canSpeak(i||"en")}catch(e){}return!!window.speechSynthesis},say(i,e){let t=e||{};if(!this.on||!i)return!1;let n=performance.now();if(t.min&&n-this.lastT<t.min||t.once&&this.lastText===i)return!1;this.lastT=n,this.lastText=i;try{if(window.Android&&window.Android.speak)return window.Android.speak(i,t.lang||"en");if(window.speechSynthesis){let s=new SpeechSynthesisUtterance(i);return s.lang=t.lang==="ar"?"ar-SA":"en-GB",s.rate=.95,s.pitch=1.05,speechSynthesis.cancel(),speechSynthesis.speak(s),!0}}catch(s){}return!1},stop(){try{window.Android&&window.Android.stopSpeaking?window.Android.stopSpeaking():window.speechSynthesis&&speechSynthesis.cancel()}catch(i){}}},a0=["Red","Blue","Yellow","Green","White","Black","Orange","Purple","Turquoise"];function c0(i){if(!i)return null;if(i.kind==="goto"||i.kind==="deliver"){let s=(i.kind==="deliver"?"Recliner":i.text.replace(/^Drive to /,"")).replace(/^(the|al|a) /i,"").split(/\s+/)[0],r=s[0].toUpperCase();return/[A-Z]/.test(r)?{L:r,word:s}:null}let t={stars:"Stars",km:"Drive",speed:"Fast",clean:"Careful",boost:"Boost",horn:"Horn",pass:"Pass"}[i.kind];return t?{L:t[0],word:t}:null}var Zc=["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen","twenty"];var $c=class{constructor(e,t=1400){this.n=t,this.box={w:60,h:30,d:60};let n=new Float32Array(t*3*2);this.off=new Float32Array(t*3);for(let r=0;r<t;r++)this.off[r*3]=Math.random()*this.box.w-this.box.w/2,this.off[r*3+1]=Math.random()*this.box.h,this.off[r*3+2]=Math.random()*this.box.d-this.box.d/2;this.geo=new at,this.geo.setAttribute("position",new Ve(n,3));let s=new Ks({color:13623536,transparent:!0,opacity:.35,fog:!0});this.mesh=new qr(this.geo,s),this.mesh.frustumCulled=!1,this.mesh.visible=!1,e.add(this.mesh),this.t=0}set(e){this.mesh.visible=e}update(e,t,n,s,r){if(!this.mesh.visible)return;this.t+=e;let o=this.geo.attributes.position.array,{w:a,h:c,d:l}=this.box,h=28,u=-s*.05,f=-r*.05;for(let d=0;d<this.n;d++){let m=this.off[d*3],v=this.off[d*3+2],g=((this.off[d*3+1]-this.t*h)%c+c)%c,p=t+m,S=n+v;o[d*6]=p,o[d*6+1]=g,o[d*6+2]=S,o[d*6+3]=p+u,o[d*6+4]=g+1.1,o[d*6+5]=S+f}this.geo.attributes.position.needsUpdate=!0}},Jc=class{constructor(e,t=320){this.max=t,this.head=0;let n=new Float32Array(t*4*3),s=new Float32Array(t*4),r=new Uint16Array(t*6);for(let a=0;a<t;a++){let c=a*4;r.set([c,c+1,c+2,c,c+2,c+3],a*6)}this.geo=new at,this.geo.setAttribute("position",new Ve(n,3)),this.geo.setAttribute("aA",new Ve(s,1)),this.geo.setIndex(new Ve(r,1));let o=new Ut({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:{},vertexShader:"attribute float aA; varying float vA; void main(){ vA = aA; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main(){ gl_FragColor = vec4(0.05, 0.05, 0.05, vA * 0.55); }"});this.mesh=new re(this.geo,o),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,e.add(this.mesh),this.last=[null,null]}clear(){this.geo.attributes.aA.array.fill(0),this.geo.attributes.aA.needsUpdate=!0,this.last=[null,null]}update(e,t,n,s,r=.1){for(let o=0;o<2;o++){let a=t[o];if(e<=0){this.last[o]=null;continue}let c=this.last[o];if(!(c&&Math.hypot(a[0]-c[0],a[1]-c[1])<.35)){if(c){let l=this.head;this.head=(this.head+1)%this.max;let h=this.geo.attributes.position.array,u=this.geo.attributes.aA.array,f=.13;h.set([c[0]-n*f,r,c[1]-s*f,c[0]+n*f,r,c[1]+s*f,a[0]+n*f,r,a[1]+s*f,a[0]-n*f,r,a[1]-s*f],l*12),u.fill(e,l*4,l*4+4),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aA.needsUpdate=!0}this.last[o]=[a[0],a[1]]}}}};var or=(i,e,t)=>Math.max(e,Math.min(t,i)),jc=(i,e)=>{let t=i-e;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t};function Qc(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Tn(n);return s.colorSpace=_t,s.anisotropy=4,s}var el=class{constructor(e){this.onShow=e,this.reset()}reset(){this.chain=0,this.mult=1,this.n=0,this.t=0,this.label="",this.drifting=0,this.driftM=0,this.driftPts=0,this.endT=0,this.show()}add(e,t){this.n++,this.mult=Math.min(5,1+Math.floor(this.n/2)),this.chain+=Math.round(t*this.mult),this.t=3.2,this.label=e,this.show(!0)}drift(e,t,n,s){if(s&&t>.15&&n>9){let o=n*e;return this.driftM+=o,this.driftPts+=o*(2+t*6),this.drifting=1,this.endT=.35,this.label="DRIFT",this.t=Math.max(this.t,2.2),this.show(),o}if(this.drifting&&(this.endT-=e,this.endT<=0)){if(this.drifting=0,this.driftM>6){let o=this.driftPts;return this.driftM=0,this.driftPts=0,this.add(o>200?"BIG DRIFT!":"DRIFT!",o),0}this.driftM=0,this.driftPts=0}return 0}crash(){return this.chain>0||this.drifting?(this.chain=0,this.n=0,this.mult=1,this.t=0,this.drifting=0,this.driftM=0,this.driftPts=0,this.label="",this.show(!1,!0),!0):!1}update(e){if(this.t>0&&!this.drifting&&(this.t-=e,this.t<=0&&this.chain>0)){let t=this.chain;return this.chain=0,this.n=0,this.mult=1,this.label="",this.show(),{pts:t,stars:Math.max(1,Math.round(t/40))}}return this.t>0&&this.show(),null}live(){return Math.round(this.chain+(this.drifting?this.driftPts*this.mult:0))}show(e,t){this.onShow&&this.onShow({label:this.label,pts:this.live(),mult:this.mult,t:or(this.t/3.2,0,1),active:this.chain>0||this.drifting>0,pop:e,lost:t})}};function zf(i,e,t){let n=i.body;if(!n)return!1;let[s,r]=e.fwd(),o=n.x-e.x,a=n.z-e.z,c=o*s+a*r,l=Math.abs(o*r-a*s),h=i.nmAlong;if(i.nmAlong=c,h==null||!(h>0&&c<=0))return!1;let u=l-(e.halfW+(n.halfW||1)),f=Math.hypot(e.vx-n.vx,e.vz-n.vz);return u>.05&&u<1.5&&f>7&&t-(i.lastHitT||-9)>1&&t-(e.lastHitT||-9)>.6}var tl=class{constructor(e){this.scene=e,this.list=[],this.next=350;let t=Qc(512,128,(n,s,r)=>{n.fillStyle="#17283C",n.fillRect(0,0,s,r),n.strokeStyle="#D0B46C",n.lineWidth=8,n.strokeRect(6,6,s-12,r-12),n.fillStyle="#ffd54a",n.font="bold italic 64px sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("\u26A1 ZOOM GATE \u26A1",s/2,r/2+4)});this.mats={post:new ct({color:2831426,roughness:.4,metalness:.7}),sign:new ct({map:t,emissiveMap:t,emissive:16777215,emissiveIntensity:.35,roughness:.5}),line:new Tt({color:16766282,transparent:!0,opacity:.85,blending:Mn,depthWrite:!1}),lamp:new Tt({color:16726843})},this.geo={post:new $e(.45,7.2,.45),beam:new $e(Nt+3.4,.55,.55),sign:new $e(7,1.75,.3),line:new Dt(Nt,.6),lamp:new In(.28,10,8)}}reset(){for(let e of this.list)this.scene.remove(e.g);this.list.length=0,this.next=350}make(e,t){let n=e.pointAt(t),s=new ut;s.position.set(n.x,0,n.z),s.rotation.y=n.h;for(let l of[-1,1]){let h=new re(this.geo.post,this.mats.post);h.position.set(l*(Nt/2+1.5),3.6,0),h.castShadow=!0,s.add(h)}let r=new re(this.geo.beam,this.mats.post);r.position.y=7,r.castShadow=!0,s.add(r);let o=new re(this.geo.sign,this.mats.sign);o.position.set(0,7.2,.45),o.rotation.y=Math.PI,s.add(o);let a=o.clone();a.position.z=-.45,a.rotation.y=0,s.add(a);for(let l of[-2.6,2.6]){let h=new re(this.geo.lamp,this.mats.lamp);h.position.set(l,6.55,.35),s.add(h)}let c=new re(this.geo.line,this.mats.line);return c.rotation.x=-Math.PI/2,c.position.y=.07,s.add(c),this.scene.add(s),{s:t,g:s,done:!1}}update(e,t,n,s){for(;this.next<t+650;)this.next>t+120&&(e.extend(this.next+40),this.list.push(this.make(e,this.next))),this.next+=850+Math.random()*300;let r=null;for(let o=this.list.length-1;o>=0;o--){let a=this.list[o];if(!a.done&&t>=a.s){a.done=!0;let c=Math.min(s,300),l=n>=c*.75?3:n>=c*.6?2:n>=c*.42?1:0;r={kmh:Math.round(n),rating:l,need:[.42,.6,.75].map(h=>Math.round(c*h/5)*5)}}a.s<t-150&&(this.scene.remove(a.g),this.list.splice(o,1))}return r}ahead(e){let t=null;for(let n of this.list)!n.done&&n.s>e&&(!t||n.s<t.s)&&(t=n);return t?t.s-e:null}};function K1(i){let e=new ut,t=Qc(256,64,(c,l,h)=>{for(let d=0;d<16;d++)for(let m=0;m<4;m++)c.fillStyle=(d+m)%2?"#111":"#fff",c.fillRect(d*l/16,m*h/4,l/16,h/4)}),n=new ct({color:13677676,roughness:.35,metalness:.8}),s=new ct({map:t,roughness:.6,side:Lt});for(let c of[-1,1]){let l=new re(new Gt(.35,.4,7.5,12),n);l.position.set(c*(i/2+1),3.75,0),l.castShadow=!0,e.add(l)}let r=new re(new $e(i+2.6,1.6,.3),[n,n,n,n,s,s]);r.position.y=7,e.add(r);let o=Qc(256,32,(c,l,h)=>{for(let u=0;u<32;u++)for(let f=0;f<4;f++)c.fillStyle=(u+f)%2?"#111":"#f4f4f4",c.fillRect(u*l/32,f*h/4,l/32,h/4)}),a=new re(new Dt(i,1.4),new ct({map:o,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}));return a.rotation.x=-Math.PI/2,a.position.y=.06,e.add(a),e}var nl=class{constructor(e,t){this.scene=e,this.api=t,this.on=!1,this.arch=null,this.rival=null}clear(){this.rival&&(this.scene.remove(this.rival.mesh),this.api.disposeInstance(this.rival.mesh)),this.arch&&this.scene.remove(this.arch),this.rival=null,this.arch=null,this.on=!1,this.countdown=0}start(e){this.clear();let{api:t}=this,n=t.pickRival(e.spec),s=t.instantiate(n.id,!0,t.rivalColor);this.scene.add(s);let r=new ws(n);if(r.mass=2.4,this.rival={mesh:s,body:r,spec:n,lane:0,s:0,idx:0},this.isMap=e.isMap,this.road=e.road,this.playerMax=e.spec.maxKmh/3.6,this.result=null,this.t=0,this.left=null,this.pos=1,e.isMap){this.route=e.route,this.target=e.target,this.routeLen=0;for(let d=1;d<this.route.length;d++)this.routeLen+=Math.hypot(this.route[d][0]-this.route[d-1][0],this.route[d][1]-this.route[d-1][1]);let o=this.pointOnRoute(3),a=this.pointOnRoute(12),c=Math.atan2(-(a[0]-o[0]),-(a[1]-o[1])),l=Math.cos(c),h=-Math.sin(c),u=e.road.nearest(o[0],o[1]),f=or((u.w||7)/4,1.3,1.9);e.body.x=o[0]-l*f,e.body.z=o[1]-h*f,e.body.h=c,r.x=o[0]+l*f,r.z=o[1]+h*f,r.h=c,this.stuck={acc:0,t:0},this.base=17}else{let o=e.road.nearest(e.body.x,e.body.z,e.idx),a=tn.reduce((u,f,d)=>Math.abs(o.d-f)<Math.abs(o.d-tn[u])?d:u,0),c=a===0?1:a-1;this.rival.lane=c;let l=e.road.pointAt(o.s);r.x=l.x+l.rx*tn[c],r.z=l.z+l.rz*tn[c],r.h=l.h,this.rival.idx=o.i,e.body.x=l.x+l.rx*tn[a],e.body.z=l.z+l.rz*tn[a],e.body.h=l.h,this.finishS=o.s+1400,e.road.extend(this.finishS+60);let h=e.road.pointAt(this.finishS);this.arch=K1(Nt),this.arch.position.set(h.x,0,h.z),this.arch.rotation.y=h.h,this.scene.add(this.arch),this.base=Math.min(this.playerMax,300/3.6)*.84}r.vx=r.vz=0,e.body.vx=e.body.vz=0,e.body.yawRate=0,this.countdown=3.6,this.on=!0,this.lastBeep=4,this.started=!1,this.place()}place(){let e=this.rival;e.mesh.position.set(e.body.x,0,e.body.z),e.mesh.rotation.y=e.body.h}routeProgress(e,t){let n=this.route,s={d:1/0,acc:0},r=0;for(let o=0;o<n.length-1;o++){let a=n[o],c=n[o+1],l=c[0]-a[0],h=c[1]-a[1],u=Math.hypot(l,h)||1,f=((e-a[0])*l+(t-a[1])*h)/(u*u);f=or(f,0,1);let d=Math.hypot(e-a[0]-l*f,t-a[1]-h*f);d<s.d&&(s={d,acc:r+u*f,i:o}),r+=u}return s}pointOnRoute(e){let t=this.route,n=0;for(let s=0;s<t.length-1;s++){let r=t[s],o=t[s+1],a=Math.hypot(o[0]-r[0],o[1]-r[1]);if(n+a>=e){let c=(e-n)/(a||1);return[r[0]+(o[0]-r[0])*c,r[1]+(o[1]-r[1])*c]}n+=a}return t[t.length-1]}update(e,t,n,s,r){if(!this.on)return null;let o=this.rival,a=o.body,c=null;if(this.t+=e,this.countdown>0){this.countdown-=e;let d=Math.ceil(this.countdown-.6);if(d!==this.lastBeep&&d>=0&&(this.lastBeep=d,c=d>0?{type:"beep",n:d}:{type:"go"}),t.vx*=.5,t.vz*=.5,a.vx=a.vz=0,this.place(),this.countdown<=.6&&!this.started&&(this.started=!0),this.countdown>.6)return c}let l,h,u;if(this.isMap){let d=this.routeProgress(a.x,a.z),m=this.routeProgress(t.x,t.z),v=this.pointOnRoute(d.acc+7+a.vf*.45),g=jc(Math.atan2(-(v[0]-a.x),-(v[1]-a.z)),a.h);a.steer=or(-g*2.6,-1,1);let p=this.pointOnRoute(d.acc+6),S=this.pointOnRoute(d.acc+26),M=Math.abs(jc(Math.atan2(-(S[0]-p[0]),-(S[1]-p[1])),Math.atan2(-(p[0]-a.x),-(p[1]-a.z)))),y=or(24-M*22,6.5,24),T=d.acc-m.acc,x=T>60?.75:T>25?.9:T<-60?1.2:T<-25?1.08:1,w=Math.min(y,this.base*x);if(a.throttle=a.vf<w?1:0,a.brake=a.vf>w+2?.8:0,a.offRoad=!1,a.surfaceGrip=1,a.update(e,w+2,9,9.5,!1),d.d>6){let E=this.pointOnRoute(d.acc+2);a.x+=(E[0]-a.x)*Math.min(1,2*e),a.z+=(E[1]-a.z)*Math.min(1,2*e)}if(this.stuck.t+=e,this.stuck.t>3){if(d.acc-this.stuck.acc<4){let E=this.pointOnRoute(d.acc+8),b=this.pointOnRoute(d.acc+16);a.x=E[0],a.z=E[1],a.h=Math.atan2(-(b[0]-E[0]),-(b[1]-E[1])),a.vx=a.vz=0,a.yawRate=0}this.stuck={acc:d.acc,t:0}}l=d.acc,h=m.acc,u=this.routeLen,this.playerNear=Math.hypot(t.x-this.target[0],t.z-this.target[1]),this.rivalNear=Math.hypot(a.x-this.target[0],a.z-this.target[1])}else{let d=this.road.nearest(a.x,a.z,o.idx);o.idx=d.i,o.s=d.s;let m=!1;for(let E of s){if(!E.active||!E.body||E.lane!==o.lane)continue;let b=E.s-o.s;b>0&&b<45&&(m=!0)}if(m)for(let E of[o.lane-1,o.lane+1]){if(E<0||E>2)continue;let b=!0;for(let _ of s)_.active&&_.lane===E&&Math.abs(_.s-o.s)<25&&(b=!1);if(b){o.lane=E;break}}let v=this.road.pointAt(o.s+12+a.vf*.5),g=v.x+v.rx*tn[o.lane],p=v.z+v.rz*tn[o.lane],S=jc(Math.atan2(-(g-a.x),-(p-a.z)),a.h);a.steer=or(-S*2.4,-1,1);let M=Math.abs(this.road.nearest(v.x,v.z,o.idx+10).k||0)+1e-4,y=Math.sqrt(10/M),T=o.s-n,x=T>80?.78:T>30?.9:T<-80?1.12:T<-30?1.04:1,w=Math.min(y,Math.min(this.playerMax*1.02,this.base*x)*(this.t<3?.9:1));a.throttle=a.vf<w?1:0,a.brake=a.vf>w+3?.7:0,a.offRoad=Math.abs(d.d)>Nt/2+.6,a.surfaceGrip=1,a.update(e,Math.max(w,10)+2,11,9,!1),l=o.s,h=n,u=this.finishS}for(let d of o.mesh.userData.wheels)d.userData.spin.rotation.x-=a.vf*e/d.userData.radius,d.userData.front&&(d.rotation.y=-a.steerAngle);let f=rr(t,a,.3);f>0&&r&&r(f*.6);for(let d of s)d.active&&d.body&&rr(a,d.body,.3);if(this.place(),this.pos=h>=l?1:2,this.left=Math.max(0,u-h),!c&&!this.result){let d=this.isMap?this.playerNear<18:h>=u,m=this.isMap?this.rivalNear<14:l>=u;(d||m)&&(this.result=d&&(!m||h>=l)?"win":"lose",c={type:this.result})}return c}},il=class{constructor(e){let t=Qc(128,256,(r,o,a)=>{r.clearRect(0,0,o,a),r.fillStyle="rgba(255,213,74,0.32)",r.fillRect(0,0,o,a),r.strokeStyle="#ffe27a",r.lineWidth=14,r.setLineDash([22,12]),r.strokeRect(6,6,o-12,a-12),r.setLineDash([]),r.fillStyle="#ffffff",r.font="bold 90px sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText("P",o/2,a/2)});this.mat=new Tt({map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),this.W=3.4,this.L=6.6,this.mesh=new re(new Dt(this.W,this.L),this.mat),this.mesh.rotation.x=-Math.PI/2,this.mesh.renderOrder=2,this.g=new ut,this.g.add(this.mesh),this.mesh.position.y=.08;let n=new ct({color:16738835,roughness:.5}),s=new Kr(.22,.6,12);s.translate(0,.3,0);for(let[r,o]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let a=new re(s,n);a.position.set(r*(this.W/2+.25),0,o*(this.L/2+.2)),a.castShadow=!0,this.g.add(a)}this.g.visible=!1,e.add(this.g),this.held=0,this.near=0}place(e,t,n){this.x=e,this.z=t,this.h=n,this.g.position.set(e,0,t),this.g.rotation.y=n,this.g.visible=!0,this.held=0,this.near=0}hide(){this.g.visible=!1}update(e,t,n){if(!this.g.visible)return null;this.mat.opacity=.85+Math.sin(n*5)*.15;let s=-Math.sin(this.h),r=-Math.cos(this.h),o=Math.cos(this.h),a=-Math.sin(this.h),c=t.x-this.x,l=t.z-this.z,h=Math.abs(c*s+l*r),u=Math.abs(c*o+l*a),f=Math.abs(jc(t.h,this.h)),d=Math.min(f,Math.PI-f)<.55,m=Math.hypot(t.vx,t.vz)<.9;if(u<this.W/2&&h<this.L/2-.6&&d&&m){if(this.held+=e,this.held>.7){let g=or(1-(u/(this.W/2)+h/(this.L/2))/2,0,1);return{score:g,perfect:g>.6&&Math.min(f,Math.PI-f)<.25}}}else this.held=0;if(m&&Math.hypot(c,l)<11){if(this.near+=e,this.near>5)return{score:.2,perfect:!1}}else this.near=0;return null}};var sl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Gn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Z1=new hs(-1,1,1,-1,0,1),Ff=class extends at{constructor(){super(),this.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ft([0,2,0,0,2,0],2))}},$1=new Ff,Ss=class{constructor(e){this._mesh=new re($1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Z1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var uo=class extends Gn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Ut?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=_i.clone(e.uniforms),this.material=new Ut({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ss(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ha=class extends Gn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},rl=class extends Gn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ol=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ae);this._width=n.width,this._height=n.height,t=new xn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Hn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new uo(sl),this.copyPass.material.blending=vi,this.clock=new Qr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ha!==void 0&&(o instanceof ha?n=!0:o instanceof rl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var al=class extends Gn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ae}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var l0={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ae(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var fo=class i extends Gn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ae(e.x,e.y):new ae(256,256),this.clearColor=new Ae(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new xn(r,o,{type:Hn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new xn(r,o,{type:Hn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new xn(r,o,{type:Hn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=l0;this.highPassUniforms=_i.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ut({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ae(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=sl;this.copyUniforms=_i.clone(h.uniforms),this.blendMaterial=new Ut({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Mn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ae,this.oldClearAlpha=1,this.basic=new Tt,this.fsQuad=new Ss(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ae(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Ut({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ae(.5,.5)},direction:{value:new ae(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Ut({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};fo.BlurDirectionX=new ae(1,0);fo.BlurDirectionY=new ae(0,1);var h0={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var cl=class extends Gn{constructor(){super();let e=h0;this.uniforms=_i.clone(e.uniforms),this.material=new ps({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ss(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ot.getTransfer(this._outputColorSpace)===Et&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Nu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Uu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===zu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Jo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Fu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ou&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var J=i=>document.getElementById(i),ni=(i,e,t)=>Math.max(e,Math.min(t,i)),ll=(i,e,t)=>i+(e-i)*t,ii=(i,e)=>i+Math.random()*(e-i),J1=(i,e)=>Math.floor(ii(i,e+1)),Ps=i=>i[Math.floor(Math.random()*i.length)],y0="kidcars-v3",be={car:0,color:0,world:"country",time:"day",traffic:!0,sound:!0,tilt:!1,cam:0,controls:"wheel",eco:!0,voice:!0};try{Object.assign(be,JSON.parse(localStorage.getItem(y0)||"{}"))}catch(i){}Vt[be.car]||(be.car=0);be.gfx3||(be.gfx2=be.gfx3=1,be.eco=!0);function Nn(){try{localStorage.setItem(y0,JSON.stringify(be))}catch(i){}}var _0=J("c"),ar=/[?&]test/.test(location.search),wn=new ac({canvas:_0,antialias:!ar,powerPreference:"high-performance"});wn.setPixelRatio(ar?.35:Math.min(window.devicePixelRatio||1,be.eco?1:1.5));wn.shadowMap.enabled=!ar;wn.shadowMap.type=be.eco?$o:Rc;wn.toneMapping=Jo;wn.toneMappingExposure=.5;var rn=new Wr,Xt=new on(60,1,.3,1400);function wl(){let i=window.innerWidth,e=window.innerHeight;wn.setSize(i,e,!1),Xt.aspect=i/e,Xt.updateProjectionMatrix(),Ai&&(Ai.setPixelRatio(wn.getPixelRatio()),Ai.setSize(i,e))}window.addEventListener("resize",wl);var pe=i0(rn,wn);Om(rn);var po=Hm(rn);Vm(rn);var qf=new $c(rn),M0=new Jc(rn),Ts=new ut;{let i=new re(new Gt(4.6,4.9,.14,56),new ct({color:1778736,roughness:.25,metalness:.6,envMapIntensity:1.2}));i.position.y=.07,i.receiveShadow=!0,Ts.add(i);let e=new re(new ds(4.75,.07,8,64),new ct({color:13677676,roughness:.3,metalness:.8}));e.rotation.x=Math.PI/2,e.position.y=.14,Ts.add(e),Ts.visible=!1,rn.add(Ts)}var jt=new Oc,Dn=document.getElementById("skill"),go=0;function j1(i){if(i.lost){J("sklabel").textContent="OOPS! A BUMP",J("skpts").textContent="0",J("skmult").textContent="",Dn.classList.add("lost"),Dn.classList.remove("hidden"),go=1.6;return}i.active&&(Dn.classList.remove("lost","hidden"),go=0,J("sklabel").textContent=i.label,J("skpts").textContent=i.pts.toLocaleString(),J("skmult").textContent="\xD7"+i.mult,Dn.querySelector("#skbar i").style.transform=`scaleX(${i.t.toFixed(3)})`,i.pop&&(Dn.classList.remove("pop"),Dn.offsetWidth,Dn.classList.add("pop")))}var Ln=new el(j1),Sl=new tl(rn),Ls=new il(rn),$t=null,As=null,Q1={uniforms:{tDiffuse:{value:null},uVig:{value:.32},uSat:{value:1.1},uSpeed:{value:0},uWarm:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uVig; uniform float uSat; uniform float uSpeed; uniform float uWarm; varying vec2 vUv;
    void main(){
      vec2 d = vUv - vec2(0.5, 0.56); float r = length(d);
      float bl = uSpeed * smoothstep(0.18, 0.7, r) * 0.045;
      vec3 c = vec3(0.0);
      if (bl > 0.0005) { for (int i = 0; i < 6; i++) { float k = float(i) / 5.0; vec2 uv = vUv - d * bl * k; c.r += texture2D(tDiffuse, uv - d * bl * 0.25).r; c.g += texture2D(tDiffuse, uv).g; c.b += texture2D(tDiffuse, uv + d * bl * 0.25).b; } c /= 6.0; }
      else c = texture2D(tDiffuse, vUv).rgb;
      float l = dot(c, vec3(0.299,0.587,0.114)); c = mix(vec3(l), c, uSat);
      c = clamp(c, 0.0, 1.0); c = mix(c, c * c * (3.0 - 2.0 * c), 0.22);
      c += uWarm * (vec3(0.035, 0.012, -0.03) * smoothstep(0.45, 1.0, l) + vec3(-0.012, 0.0, 0.025) * (1.0 - smoothstep(0.0, 0.35, l)));
      float v = 1.0 - uVig * smoothstep(0.25, 0.85, dot(vUv - 0.5, vUv - 0.5) * 2.4); c *= v;
      gl_FragColor = vec4(c, 1.0); }`},Ai=null,u0=null,xo=null,Qf=!ar&&!be.eco;function eb(){let i=new xn(1,1,{type:Hn,samples:2});Ai=new ol(wn,i),Ai.addPass(new al(rn,Xt)),u0=new fo(new ae(256,128),.22,.45,1.25),Ai.addPass(u0),Ai.addPass(new cl),xo=new uo(Q1),Ai.addPass(xo)}eb();wl();var Yf=0;function b0(){let i=!!be.eco;ar||(wn.setPixelRatio(Math.min(window.devicePixelRatio||1,i?1:1.5)),Qf=!i&&fa>1),Yf=i&&!ar?1e3/30:0;let e=i?1024:2048;pe.sun.shadow.mapSize.x!==e&&(pe.sun.shadow.mapSize.set(e,e),pe.sun.shadow.map&&(pe.sun.shadow.map.dispose(),pe.sun.shadow.map=null)),wn.shadowMap.type=i?$o:Rc,wn.shadowMap.needsUpdate=!0,J("optEco").textContent=i?"\u{1F50B}":"\u2728",J("optEco").classList.toggle("off",!i),wl()}var El=[13832735,1525449,16106776,1414215,15921906,1381914,16738835,7153881,2078920];$t=new nl(rn,{instantiate:Qs,disposeInstance:er,rivalColor:1517628,pickRival:i=>{let e=Vt.filter(t=>t.id!==i.id).sort((t,n)=>Math.abs(t.maxKmh-i.maxKmh)-Math.abs(n.maxKmh-i.maxKmh));return e[Math.floor(Math.random()*Math.min(3,e.length))]}});var tb=J("loading"),nb=J("loadfill"),ed=J("loadtxt"),f0=0,w0=0;function d0(i){f0++,nb.style.width=Math.round(f0/w0*100)+"%",i&&(ed.textContent=i)}async function ib(){let i=Vt[be.car].id;w0=Vt.length+1,await ta(i,!1),d0("Polishing the "+Vt[be.car].name+"\u2026");for(let e of Vt)await ta(e.id,!0),d0("Loading traffic\u2026");ed.textContent="Ready!",setTimeout(()=>tb.classList.add("hidden"),350),(async()=>{for(let e of Vt)if(!js(e.id,!1)){try{await ta(e.id,!1)}catch(t){console.warn(t)}mt==="menu"&&Vt[be.car].id===e.id&&da()}})()}var lr=160,Zi=new at,dl=new Float32Array(lr*3),S0=new Float32Array(lr),E0=new Float32Array(lr),pl=new Float32Array(lr*3);Zi.setAttribute("position",new Ve(dl,3));Zi.setAttribute("aSize",new Ve(S0,1));Zi.setAttribute("aAlpha",new Ve(E0,1));Zi.setAttribute("aCol",new Ve(pl,3));var sb=new Ut({transparent:!0,depthWrite:!1,uniforms:{uColor:{value:new Ae(7829367)}},vertexShader:"attribute float aSize; attribute float aAlpha; attribute vec3 aCol; varying float vA; varying vec3 vC; void main(){ vA = aAlpha; vC = aCol; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = aSize * 300.0 / -mv.z; gl_Position = projectionMatrix * mv; }",fragmentShader:"varying float vA; varying vec3 vC; void main(){ vec2 c = gl_PointCoord - 0.5; float d = length(c); if (d > 0.5) discard; float a = smoothstep(0.5, 0.1, d) * vA; gl_FragColor = vec4(vC, a); }"}),T0=new Yr(Zi,sb);T0.frustumCulled=!1;rn.add(T0);var td=[];for(let i=0;i<lr;i++)td.push({x:0,y:-10,z:0,vx:0,vy:0,vz:0,life:0,max:1,size:1,r:.5,g:.5,b:.5});var Of=0;function hl(i,e,t,n,s){let r=td[Of];Of=(Of+1)%lr,s?(r.r=s[0],r.g=s[1],r.b=s[2]):r.r=r.g=r.b=.45,r.x=i+ii(-.3,.3),r.y=e,r.z=t+ii(-.3,.3),r.vx=ii(-.4,.4),r.vy=ii(.8,1.6)*n,r.vz=ii(-.4,.4),r.life=0,r.max=ii(.9,1.8),r.size=ii(.5,1)*n}function rb(i){for(let e=0;e<lr;e++){let t=td[e];t.life<t.max&&(t.life+=i,t.x+=t.vx*i,t.y+=t.vy*i,t.z+=t.vz*i,t.vy*=.98);let n=t.life/t.max,s=t.life<t.max;dl[e*3]=t.x,dl[e*3+1]=t.y,dl[e*3+2]=t.z,S0[e]=s?t.size*(.6+n*2.2):0,E0[e]=s?(1-n)*.55:0,pl[e*3]=t.r,pl[e*3+1]=t.g,pl[e*3+2]=t.b}Zi.attributes.position.needsUpdate=!0,Zi.attributes.aSize.needsUpdate=!0,Zi.attributes.aAlpha.needsUpdate=!0,Zi.attributes.aCol.needsUpdate=!0}var xt=null,bn=Vt[0],U=null,ml=null,z={s:0,idx:0,damage:0,totaled:!1,boostFuel:1,boosting:!1,shake:0,dist:0,menuAngle:.7,lastHitT:0,spin:0,combo:0,lastStarT:-9,saveT:0,missionT:0};function da(){xt&&(rn.remove(xt),er(xt)),bn=Vt[be.car],xt=Qs(bn.id,!js(bn.id,!1),El[be.color]),rn.add(xt),ml=new ut;for(let i of[-1,1]){let e=new Jr(16774358,0,90,.55,.5,1);e.position.set(i*.65,.7,-bn.len/2+.1),e.target.position.set(i*1.8,0,-45),ml.add(e,e.target)}xt.add(ml),U=new ca(bn);{let i=new mn().setFromObject(xt);xt.userData.h=i.max.y-i.min.y}ob(),nd()}var _l=null,kf=null;function ob(){if(!kf){let n=document.createElement("canvas");n.width=n.height=64;let s=n.getContext("2d"),r=s.createRadialGradient(32,32,2,32,32,32);r.addColorStop(0,"rgba(255,240,230,1)"),r.addColorStop(.25,"rgba(255,40,20,0.9)"),r.addColorStop(1,"rgba(255,0,0,0)"),s.fillStyle=r,s.fillRect(0,0,64,64),kf=new Tn(n)}let i=new mn().setFromObject(xt),e=i.max.y-i.min.y,t=new Tt({map:kf,transparent:!0,opacity:0,depthWrite:!1,blending:Mn});_l={mat:t,meshes:[]};for(let n of[-1,1]){let s=new re(new Dt(.9,.5),t);s.position.set(n*(bn.w/2-.42),i.min.y+e*.62,bn.len/2+.06),s.userData.own=!0,xt.add(s),_l.meshes.push(s)}}var An=[];for(let i=0;i<10;i++)An.push({mesh:null,spec:Vt[0],body:null,lane:0,s:0,target:20,active:!1,idx:0});function A0(i,e){let t=J1(0,2),n=e?z.s+ii(120,420):z.s-ii(60,90);for(let r=0;r<10;r++){let o=!0;for(let a of An)a!==i&&a.active&&a.lane===t&&Math.abs(a.s-n)<50&&(o=!1);if(o)break;n+=40}i.mesh&&(rn.remove(i.mesh),er(i.mesh)),i.spec=Ps(Vt),i.mesh=Qs(i.spec.id,!0,Ps(El)),rn.add(i.mesh),i.body=new ws(i.spec),i.lane=t,i.s=n,i.target=e?ii(14,27):ii(30,40);let s=pe.road.pointAt(n);i.body.x=s.x+s.rx*tn[t],i.body.z=s.z+s.rz*tn[t],i.body.h=s.h,i.body.vx=s.fx*i.target,i.body.vz=s.fz*i.target,i.idx=Math.floor(n/bi),i.active=!0,i.mesh.visible=!0,i.ahead=n>z.s}function p0(i){i.mesh.position.set(i.body.x,0,i.body.z),i.mesh.rotation.y=i.body.h}function nd(){pe.setTime(be.time),Em(pe.night||pe.rain),Tm(pe.night?.5:1),qf.set(!!pe.rain),ze.rain=!!pe.rain,xt&&(xt.userData.paint.forEach(i=>i.envMapIntensity=pe.night?.6:1.25),ml.children.forEach(i=>{i.isSpotLight&&(i.intensity=pe.night?400:0)}))}var It={left:!1,right:!1,gas:!1,brake:!1,boost:!1,tilt:0,wheel:0},gl=["btnLeft","btnRight","btnGas","btnBrake","btnBoost"],xl={btnLeft:"left",btnRight:"right",btnGas:"gas",btnBrake:"brake",btnBoost:"boost"},cr=J("wheel"),R0=J("wheelimg"),Ki=0,Zt=null,Kf=120,Vn=new Map,vo=new Map;function id(i,e){let t=cr.getBoundingClientRect();return Math.atan2(e-(t.top+t.height/2),i-(t.left+t.width/2))*180/Math.PI}function C0(i,e){let t=id(i,e),n=t-Zt.last;for(;n>180;)n-=360;for(;n<-180;)n+=360;Zt.last=t,!(Math.abs(n)>120)&&(Ki=ni(Ki+n,-Kf,Kf),R0.style.transform=`rotate(${Ki}deg)`)}function Rs(i,e,t){let n=i.getBoundingClientRect();return e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom}function yo(){let i={};for(let e of gl)i[xl[e]]=!1;for(let e of Vn.values())if(!e.wheel)for(let t of gl)Rs(J(t),e.x,e.y)&&(i[xl[t]]=!0);for(let e of gl){let t=xl[e],n=i[t]||vo.has(t);It[t]=n,J(e).classList.toggle("pressed",n)}}function ab(i){i.cancelable&&i.preventDefault(),i.type==="touchstart"&&(ze.init(),ze.resume());let e=new Set(Array.from(i.touches).map(t=>t.identifier));for(let t of Array.from(Vn.keys()))if(!e.has(t)&&!Array.from(i.changedTouches).some(n=>n.identifier===t)){let n=Vn.get(t);Vn.delete(t),n&&n.wheel&&Zt&&Zt.id===t&&(Zt=null),n&&n.lock&&_o("reconcile "+i.type)}for(let t of Array.from(i.changedTouches)){let n=t.identifier;if(i.type==="touchstart"){let s=be.controls==="wheel"&&mt==="drive"&&Rs(cr,t.clientX,t.clientY)&&!Zt;Vn.set(n,{x:t.clientX,y:t.clientY,wheel:s,lock:mt==="menu"&&Rs(J("btnLock"),t.clientX,t.clientY)}),Vn.get(n).lock&&F0("touch"),s&&(Zt={id:n,last:id(t.clientX,t.clientY)}),mt==="drive"&&Rs(J("btnRev"),t.clientX,t.clientY)&&sd(),mt==="drive"&&Rs(J("btnHorn"),t.clientX,t.clientY)&&(rd(),J("btnHorn").classList.add("pressed"),setTimeout(()=>J("btnHorn").classList.remove("pressed"),200))}else if(i.type==="touchmove"){let s=Vn.get(n);if(!s)continue;s.x=t.clientX,s.y=t.clientY,s.wheel&&Zt&&Zt.id===n&&C0(t.clientX,t.clientY)}else{let s=Vn.get(n);Vn.delete(n),s&&s.wheel&&Zt&&Zt.id===n&&(Zt=null),s&&s.lock&&_o("touchend "+i.type)}}yo()}for(let i of["touchstart","touchmove","touchend","touchcancel"])document.addEventListener(i,ab,{passive:!1});function cb(i,e){let t=J(i);t.addEventListener("pointerdown",s=>{s.pointerType!=="touch"&&(s.preventDefault(),vo.set(e,!0),yo(),ze.init(),ze.resume())});let n=s=>{s&&s.pointerType==="touch"||(vo.delete(e),yo())};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("pointerleave",n)}gl.forEach(i=>cb(i,xl[i]));window.addEventListener("blur",()=>{Vn.clear(),vo.clear(),Zt=null,_o("blur"),yo()});cr.addEventListener("pointerdown",i=>{i.pointerType!=="touch"&&(i.preventDefault(),cr.setPointerCapture(i.pointerId),Zt={id:"mouse",last:id(i.clientX,i.clientY)})});cr.addEventListener("pointermove",i=>{i.pointerType==="touch"||!Zt||Zt.id!=="mouse"||C0(i.clientX,i.clientY)});var I0=i=>{i.pointerType!=="touch"&&Zt&&Zt.id==="mouse"&&(Zt=null)};cr.addEventListener("pointerup",I0);cr.addEventListener("pointercancel",I0);function sd(){z.rev=!z.rev,J("btnRev").classList.toggle("on",z.rev),ze.click(),Wn(15),ht.say(z.rev?"Reverse! Press GO to go backwards. Look behind you!":"Drive! Press GO to go forwards.",{min:400})}J("btnRev").addEventListener("pointerdown",i=>{i.pointerType!=="touch"&&(i.preventDefault(),mt==="drive"&&sd())});function rd(){if(ze.horn(),ie.horns++,Pn("horn"),U){let[i,e]=U.fwd();for(let t of An){if(!t.active||!t.body)continue;let n=t.body.x-U.x,s=t.body.z-U.z,r=n*i+s*e;r>0&&r<40&&Math.abs(n*e-s*i)<7&&(t.beepT=.45+Math.random()*.3,t.hurry=3.5)}}}J("btnHorn").addEventListener("pointerdown",i=>{i.pointerType!=="touch"&&(i.preventDefault(),ze.init(),ze.resume(),rd())});J("btnCam").addEventListener("pointerdown",i=>{i.pointerType!=="touch"&&(be.cam=(be.cam+1)%3,Nn())});J("btnFix").addEventListener("pointerdown",i=>{i.pointerType!=="touch"&&dd()});document.addEventListener("touchend",i=>{if(mt==="drive")for(let e of Array.from(i.changedTouches))Rs(J("btnCam"),e.clientX,e.clientY)&&(be.cam=(be.cam+1)%3,Nn()),Rs(J("btnPhoto"),e.clientX,e.clientY)&&ld(),!J("totaled").classList.contains("hidden")&&Rs(J("btnFix"),e.clientX,e.clientY)&&dd()},{passive:!1});function lb(i){Zt||(Ki+=(0-Ki)*Math.min(1,9*i),Math.abs(Ki)<.3&&(Ki=0),R0.style.transform=`rotate(${Ki}deg)`),It.wheel=Ki/Kf}function P0(){let i=be.controls==="wheel";J("leftpad").classList.toggle("hidden",i),J("wheel").classList.toggle("hidden",!i),J("rightpad").classList.toggle("pedals",i),J("optCtl").textContent=i?"\u{1F3A1}":"\u{1F579}\uFE0F",J("leftextras").classList.toggle("btns",!i)}window.addEventListener("keydown",i=>{(i.code==="ArrowLeft"||i.code==="KeyA")&&(It.left=!0),(i.code==="ArrowRight"||i.code==="KeyD")&&(It.right=!0),(i.code==="ArrowUp"||i.code==="KeyW")&&(It.gas=!0),(i.code==="ArrowDown"||i.code==="KeyS")&&(It.brake=!0),(i.code==="ShiftLeft"||i.code==="Space")&&(It.boost=!0),i.code==="KeyH"&&rd(),i.code==="KeyR"&&mt==="drive"&&sd(),i.code==="KeyC"&&(be.cam=(be.cam+1)%3,Nn()),i.code==="KeyF"&&dd(),i.code==="KeyP"&&ld(),i.code==="Escape"&&(mt==="drive"?pa():mt==="pause"&&U0())});window.addEventListener("keyup",i=>{(i.code==="ArrowLeft"||i.code==="KeyA")&&(It.left=!1),(i.code==="ArrowRight"||i.code==="KeyD")&&(It.right=!1),(i.code==="ArrowUp"||i.code==="KeyW")&&(It.gas=!1),(i.code==="ArrowDown"||i.code==="KeyS")&&(It.brake=!1),(i.code==="ShiftLeft"||i.code==="Space")&&(It.boost=!1)});window.addEventListener("deviceorientation",i=>{if(i.beta==null)return;let e=i.beta/22,t=screen.orientation&&screen.orientation.angle||window.orientation||0;(t===270||t===-90)&&(e=-e),It.tilt=ni(e,-1,1)});var Tl=J("menu"),L0=J("hud"),mt="menu";function $i(){let i=Vt[be.car];J("carname").textContent=i.name+"  "+(i.maxKmh<160?"\u{1F422}":i.maxKmh<260?"\u{1F697}":i.maxKmh<360?"\u{1F680}":"\u26A1"),xt&&J("colorcard").classList.toggle("nopaint",!(xt.userData.paint||[]).length),J("stSpeed").style.width=Math.round(100*i.maxKmh/500)+"%",J("stPower").style.width=Math.round(100*i.accel/18)+"%",J("stGrip").style.width=Math.round(100*i.handling/10.5)+"%",document.querySelectorAll("#worldRow .opt").forEach(e=>e.classList.toggle("on",e.dataset.world===be.world)),document.querySelectorAll("#timeRow .opt").forEach(e=>e.classList.toggle("on",e.dataset.time===be.time)),J("optTraffic").classList.toggle("off",!be.traffic),J("optSound").classList.toggle("off",!be.sound),J("optSound").textContent=be.sound?"\u{1F50A}":"\u{1F507}",J("optTilt").classList.toggle("off",!be.tilt),J("optVoice").classList.toggle("off",!be.voice),ht.on=be.voice,document.querySelectorAll(".swatch").forEach((e,t)=>e.classList.toggle("on",t===be.color))}var hb=J("colors");El.forEach((i,e)=>{let t=document.createElement("button");t.className="swatch",t.style.background="#"+i.toString(16).padStart(6,"0"),t.addEventListener("pointerdown",()=>{be.color=e,Nn(),da(),$i(),ht.say(a0[e],{min:300})}),hb.appendChild(t)});function D0(i){be.car=(be.car+i+Vt.length)%Vt.length,Nn(),da(),$i(),z.menuAngle=.7,ht.say(Vt[be.car].name,{min:500}),js(Vt[be.car].id,!1)||ta(Vt[be.car].id,!1).then(()=>{mt==="menu"&&Vt[be.car].id===bn.id&&da()})}J("prevCar").addEventListener("pointerdown",i=>{i.preventDefault(),D0(-1)});J("nextCar").addEventListener("pointerdown",i=>{i.preventDefault(),D0(1)});document.querySelectorAll("#worldRow .opt").forEach(i=>i.addEventListener("pointerdown",()=>{be.world=i.dataset.world,Nn(),pe.setWorld(be.world),km(),nd(),$i()}));function od(){J("bookstars").textContent="\u2B50 "+ie.stars,J("starnum").textContent=ie.stars;let i=Object.keys(ie.stickers).length;J("bookstats").textContent=`${i} / ${kc.length} stickers \xB7 ${ie.km.toFixed(1)} km driven \xB7 ${ie.missions} missions \xB7 ${ie.deliveries} recliners delivered`;let e=J("bookgrid");e.innerHTML="";for(let t of kc){let n=document.createElement("div");n.className="sticker"+(ie.stickers[t.id]?"":" locked"),n.innerHTML=`<span class="e">${t.e}</span><span class="n">${t.n}</span>`,e.appendChild(n)}}J("btnBook").addEventListener("pointerdown",i=>{i.preventDefault(),od(),J("book").classList.remove("hidden")});J("btnBookClose").addEventListener("pointerdown",i=>{i.preventDefault(),J("book").classList.add("hidden")});var Zf=[],vl=!1;function sn(i,e,t){if(Zf.push({big:i,txt:e,confetti:t}),vl)return;let n=()=>{let s=Zf.shift();if(!s){vl=!1;return}vl=!0;let r=J("toast");if(r.classList.remove("hidden"),J("toastbig").textContent=s.big,J("toasttxt").textContent=s.txt,r.style.animation="none",r.offsetWidth,r.style.animation="",s.confetti){let o=J("confetti"),a=["#D0B46C","#ef4444","#3b82f6","#22c55e","#f59e0b","#ffffff"];for(let c=0;c<36;c++){let l=document.createElement("i");l.style.left=Math.random()*100+"%",l.style.background=Ps(a),l.style.animationDelay=Math.random()*.6+"s",l.style.animationDuration=1.8+Math.random()*1.2+"s",o.appendChild(l),setTimeout(()=>l.remove(),3200)}}setTimeout(()=>{r.classList.add("hidden"),setTimeout(n,150)},2300)};n()}function Pn(i,e){if(mt!=="drive")return;let t=jt.event(i,e);t==="pickup"?(mb(),Al(),z.route=null,db(),sn("GOT IT! \u{1F6CB}\uFE0F",jt.label().text),ze.fanfare(),Ml(),ht.say("Got the recliner! "+jt.label().text)):t==="done"&&pb()}var Es=null;function ub(){let i=pe.current.mats,e=new ut,t=new ct({color:1517628,roughness:.5,metalness:.2}),n=new ct({color:16053492,roughness:.5}),s=new ct({color:1381914,roughness:.9}),r=i&&i.billboards&&i.billboards[0]||t,o=new re(new $e(2.2,2.3,4.2),[r,r,t,t,t,t]);o.position.set(0,1.55,.5),o.castShadow=!0,e.add(o);let a=new re(new $e(2.2,1.7,1.7),n);a.position.set(0,1.25,-2.4),a.castShadow=!0,e.add(a);let c=new re(new $e(2,.7,.1),new ct({color:9417689,roughness:.2,metalness:.4}));c.position.set(0,1.5,-3.26),e.add(c);for(let[h,u]of[[-1,-2.2],[1,-2.2],[-1,1.6],[1,1.6]]){let f=new re(new Gt(.42,.42,.3,14),s);f.rotation.z=Math.PI/2,f.position.set(h,.42,u),e.add(f)}let l=new re(new Dt(1.9,.5),i&&i.sign?i.sign:n);return l.position.set(0,2.45,.5),l.rotation.y=Math.PI,e.add(l),e}function fb(i,e){Es||(Es=ub(),rn.add(Es));let t=pe.road.nearest(i,e),n=t.px!=null?t.h:0,s=Math.cos(n),r=-Math.sin(n);Es.position.set(i-s*(t.w/2+1.6),0,e-r*(t.w/2+1.6)),Es.rotation.y=n,Es.visible=!0}function Al(){Es&&(Es.visible=!1)}function db(){let i=jt.cur;if(!i||!i.target2||!pe.road.isMap)return;let e=pe.road.nearest(i.target2[0],i.target2[1],{skipMinor:!0});if(!e||e.px==null||e.d>40)return;let t=Math.cos(e.h),n=-Math.sin(e.h),s=Math.max(1.2,e.w/2-1.6),r=e.px-t*s,o=e.pz-n*s;Ls.place(r,o,e.h),i.target2=[r,o],i.bay=!0}function pb(){let i=jt.cur;Ls.hide(),i.kind==="race"&&(J("racebox").classList.add("hidden"),setTimeout(()=>{jt.cur===i&&$t.clear()},2500)),ie.stars+=i.reward,ie.missions++,i.kind==="deliver"&&(ie.deliveries++,cd()),i.timer!=null&&(ie.dashes=(ie.dashes||0)+1),Al(),Ms("mission"),z.route=null,i.kind==="race"&&!i.won?(sn("SO CLOSE! \u{1F948}",`Next time! \xB7 +${i.reward} \u2B50`),ze.fanfare(),ht.say("So close! You came second. Next time!")):(sn(i.kind==="race"?"YOU WIN! \u{1F3C6}":"GREAT JOB!",`Alhamdulillah \xB7 +${i.reward} \u2B50`,!0),ze.fanfare(!0),ht.say(i.kind==="race"?"You win! Alhamdulillah!":"Alhamdulillah! Great job!")),i.kind==="race"&&i.won&&(ie.raceWins=(ie.raceWins||0)+1),i.kind==="deliver"&&setTimeout(()=>mo("YOU HELPED! \u{1F91D}","A family got their new recliner","You helped a family. That is so kind!"),2500),J("starnum").textContent=ie.stars,Yi();for(let e of ro())sn("NEW STICKER!",`${e.e} ${e.n}`);z.missionT=3.5}function ad(i){Ms("mission"),Al(),z.route=null,$t.clear(),Ls.hide(),J("racebox").classList.add("hidden"),jt.next({force:i,isMap:!!pe.road.isMap,road:pe.road,x:U.x,z:U.z,maxKmh:bn.maxKmh,traffic:be.traffic,showroomAt:pe.current.showroomAt});let e=jt.cur;e.van&&fb(e.target[0],e.target[1]),e.kind==="race"&&(pe.road.isMap&&pe.road.ensure(U.x,U.z,!0),$t.start({road:pe.road,isMap:!!pe.road.isMap,body:U,idx:z.idx,spec:bn,route:e.route,target:e.target}),J("racebox").classList.remove("hidden"),J("racepos").textContent="GO!",J("racedist").textContent=pe.road.isMap?"":"1.4 km",Ln.reset(),Dn.classList.add("hidden"),Ot.init=!1,z.route=e.route||null),Ml(),sn(e.icon+" "+e.text,e.timer!=null?`Get there in ${e.timer} seconds!`:e.kind==="race"?"Beat the navy car! Get ready\u2026":e.hint||"New mission!");let t=c0(jt.cur);t?(sn(`${t.L} is for ${t.word}`,jt.cur.icon+" "+t.word),ht.say(`New mission! ${t.L} is for ${t.word}. ${jt.cur.text}`)):ht.say("New mission! "+jt.cur.text)}var m0="";function Ml(){let i=jt.label(),e=i.icon+i.text+i.prog;e!==m0&&(m0=e,J("micon").textContent=i.icon,J("mtext").textContent=i.text,jt.target()||(J("mprog").textContent=i.prog))}function mb(){As||(As=Gm());let i=new mn().setFromObject(xt);As.position.set(0,i.max.y-.05,-.1),xt.add(As)}function cd(){As&&As.parent&&As.parent.remove(As)}document.querySelectorAll("#timeRow .opt").forEach(i=>i.addEventListener("pointerdown",()=>{be.time=i.dataset.time,Nn(),nd(),$i()}));J("optTraffic").addEventListener("pointerdown",()=>{be.traffic=!be.traffic,Nn(),$i()});J("optVoice").addEventListener("pointerdown",()=>{be.voice=!be.voice,Nn(),$i(),be.voice?ht.say("Voice on!"):ht.stop()});J("optSound").addEventListener("pointerdown",()=>{be.sound=!be.sound,Nn(),ze.init(),ze.setOn(be.sound),$i()});J("optCtl").addEventListener("pointerdown",()=>{be.controls=be.controls==="wheel"?"buttons":"wheel",Nn(),P0()});J("optEco").addEventListener("pointerdown",()=>{be.eco=!be.eco,Nn(),b0()});J("optTilt").addEventListener("pointerdown",()=>{be.tilt=!be.tilt,Nn(),$i(),be.tilt&&typeof DeviceOrientationEvent!="undefined"&&DeviceOrientationEvent.requestPermission&&DeviceOrientationEvent.requestPermission().catch(()=>{})});J("btnPlay").addEventListener("pointerdown",i=>{i.preventDefault(),pe.road&&(ze.init(),ze.resume(),ze.setOn(be.sound),ar?O0():vb())});var gb="\u0628\u0650\u0633\u0652\u0645\u0650 \u0627\u0644\u0644\u064E\u0651\u0647\u0650. \u0633\u064F\u0628\u0652\u062D\u064E\u0627\u0646\u064E \u0627\u0644\u064E\u0651\u0630\u0650\u064A \u0633\u064E\u062E\u064E\u0651\u0631\u064E \u0644\u064E\u0646\u064E\u0627 \u0647\u064E\u0670\u0630\u064E\u0627 \u0648\u064E\u0645\u064E\u0627 \u0643\u064F\u0646\u064E\u0651\u0627 \u0644\u064E\u0647\u064F \u0645\u064F\u0642\u0652\u0631\u0650\u0646\u0650\u064A\u0646\u064E\u060C \u0648\u064E\u0625\u0650\u0646\u064E\u0651\u0627 \u0625\u0650\u0644\u064E\u0649\u0670 \u0631\u064E\u0628\u0650\u0651\u0646\u064E\u0627 \u0644\u064E\u0645\u064F\u0646\u0652\u0642\u064E\u0644\u0650\u0628\u064F\u0648\u0646\u064E",xb="Bismillah. Subhaanal-lazee sakh-khara lanaa haaza, wa maa kunnaa lahoo muqrineen. Wa innaa ilaa Rabbinaa lamun-qaliboon.";function vb(){mt="dua",Tl.classList.add("hidden"),J("dua").classList.remove("hidden"),z.duaT=Jt,ht.can("ar")&&ht.say(gb,{lang:"ar"})||ht.say(xb)}function N0(){J("dua").classList.add("hidden")}J("btnBismillah").addEventListener("pointerdown",i=>{i.preventDefault(),mt==="dua"&&(N0(),ie.duas=(ie.duas||0)+1,ht.say("Ameen! Let's drive safely."),O0())});J("btnPause").addEventListener("pointerdown",i=>{i.preventDefault(),pa()});J("btnResume").addEventListener("pointerdown",i=>{i.preventDefault(),U0()});J("btnGarage").addEventListener("pointerdown",i=>{i.preventDefault(),fd()});function pa(){if(mt==="drive"){mt="pause",J("pauseov").classList.remove("hidden");for(let i in It)i!=="tilt"&&(It[i]=!1);Vn.clear(),vo.clear(),Zt=null,yo(),ze.engine&&ze.update(0,1,!1,!1),ze.pause(),ht.stop()}}function U0(){mt==="pause"&&(mt="drive",J("pauseov").classList.add("hidden"),Rl.getDelta(),ze.unpause())}var bl=!1;function ld(){mt!=="drive"||bl||(bl=!0)}function yb(){bl=!1;try{let i=_0.toDataURL("image/jpeg",.9);J("polaimg").src=i,J("polaroid").classList.remove("hidden"),setTimeout(()=>J("polaroid").classList.add("hidden"),2600);let e=J("flash");e.classList.remove("go"),e.offsetWidth,e.classList.add("go"),ze.click(),Wn(20),ie.photos++,Yi(),window.Android&&window.Android.savePhoto&&window.Android.savePhoto(i.split(",")[1]);for(let t of ro())sn("NEW STICKER!",`${t.e} ${t.n}`)}catch(i){console.warn("photo failed",i)}}J("btnPhoto").addEventListener("pointerdown",i=>{i.pointerType!=="touch"&&ld()});var Is=!1,hd=0;function z0(){be.lock=!1,J("options").classList.toggle("locked",!!be.lock),J("btnLock").querySelector("span").textContent=be.lock?"\u{1F512}":"\u{1F513}"}var $f=0,yl=[],ud=i=>{yl.push(Math.round(performance.now())+" "+i),yl.length>40&&yl.shift()};function F0(i){ud("start "+i+(Is?" (ignored: held)":performance.now()<$f?" (ignored: cool)":"")),!(Is||performance.now()<$f)&&(Is=!0,hd=performance.now(),J("btnLock").classList.add("holding"))}function _o(i){Is&&ud("end "+i),Is=!1,J("btnLock").classList.remove("holding")}function _b(){Is&&performance.now()-hd>=2e3&&(_o("tick"),ud("toggle -> "+!be.lock),$f=performance.now()+1500,be.lock=!be.lock,Nn(),z0(),Wn(40),ze.ping(4))}J("btnLock").addEventListener("pointerdown",i=>{i.preventDefault();try{J("btnLock").setPointerCapture(i.pointerId)}catch(e){}F0("pointer "+i.pointerType)});for(let i of["pointerup","pointercancel","lostpointercapture"])J("btnLock").addEventListener(i,()=>_o("pointer "+i));document.addEventListener("contextmenu",i=>i.preventDefault());J("options").addEventListener("pointerdown",()=>{be.lock&&(J("lockhint").classList.remove("hidden"),setTimeout(()=>J("lockhint").classList.add("hidden"),1800))});function O0(){mt="drive",Tl.classList.add("hidden"),L0.classList.remove("hidden"),Ts.visible=!1,z.driveT0=Jt,J("mapbox").classList.toggle("hidden",!pe.road.isMap),jf.textContent="",z.s=40,z.idx=10,z.dist=0,z.boostFuel=1,z.damage=0,z.totaled=!1,z.spin=0;let i=pe.road.isMap?pe.road.startPose():pe.road.pointAt(z.s);U=new ca(bn),U.x=i.x,U.z=i.z,U.h=i.h,Ot.init=!1,Ot.off=null,J("totaled").classList.add("hidden"),An.forEach((e,t)=>{be.traffic&&(pe.road.isMap||t<6)?pe.road.isMap?k0(e):A0(e,!0):(e.active=!1,e.mesh&&(e.mesh.visible=!1))}),ie.cars[bn.id]=1,J("starnum").textContent=ie.stars,z.combo=0,z.missionT=0,z.starsRun=0,z.saidStreet="",z.lastMasjid=null,z.redStop=z.greenSaid=z.redRun=null,z.lastPad=null,z.padT=0,cd(),M0.clear();for(let e of["roll","pitch","heave"])nn[e].x=0,nn[e].v=0;nn.prevVf=0,nn.wasOff=!1,pe.road.isMap?pe.road.ensure(U.x,U.z,!0):pe.road.ensure(z.idx),z.rev=!1,J("btnRev").classList.remove("on"),Cs=0,Jf(),z.cleanM=0,z.stopDone=z.xingSeen=null;{let e=new Date().toDateString();ie.lastDay!==e&&(ie.lastDay=e,ie.days=(ie.days||0)+1,ie.stars+=10,setTimeout(()=>{sn("DAILY GIFT \u{1F381}","Welcome back! +10 \u2B50"),ze.fanfare()},2500))}Ln.reset(),Dn.classList.add("hidden"),Sl.reset(),$t.clear(),Ls.hide(),J("racebox").classList.add("hidden"),J("count").classList.add("hidden"),ad()}function k0(i){if(i.mesh&&(rn.remove(i.mesh),er(i.mesh)),i.spec=Ps(Vt),i.mesh=Qs(i.spec.id,!0,Ps(El)),rn.add(i.mesh),i.body=new ws(i.spec),i.body.mass=60,i.agent={},!pe.road.spawnAgent(i.agent,U.x,U.z)){i.active=!1,i.mesh.visible=!1;return}pe.road.advanceAgent(i.agent,0),i.body.x=i.agent.x,i.body.z=i.agent.z,i.body.h=i.agent.h,i.active=!0,i.mesh.visible=!0,i.spd=null}function fd(){mt="menu",ze.unpause(),L0.classList.add("hidden"),Tl.classList.remove("hidden"),J("totaled").classList.add("hidden"),J("pauseov").classList.add("hidden"),J("polaroid").classList.add("hidden");for(let i in It)i!=="tilt"&&(It[i]=!1);Vn.clear(),vo.clear(),Zt=null,_o("menu"),yo(),An.forEach(i=>{i.active=!1,i.mesh&&(i.mesh.visible=!1)}),xt.position.set(0,0,0),xt.rotation.set(0,0,0),z.menuAngle=.7,z.damage=0,z.totaled=!1,ze.engine&&(ze.update(0,1,!1,!1),ze.quiet()),cd(),po.visible=!1,Al(),Ms("mission"),$t.clear(),Ls.hide(),Sl.reset(),Dn.classList.add("hidden"),J("racebox").classList.add("hidden"),J("count").classList.add("hidden"),z.route=null,ia(null),J("toast").classList.add("hidden"),Zf.length=0,vl=!1,Yi(),od()}function dd(){if(mt!=="drive")return;z.damage=0,z.totaled=!1,z.spin=0;let i=pe.road.nearest(U.x,U.z,z.idx);if(pe.road.isMap)U.x=i.px,U.z=i.pz,U.h=i.h;else{let e=pe.road.pointAt(i.s+2);U.x=e.x+e.rx*tn[1],U.z=e.z+e.rz*tn[1],U.h=e.h}U.vx=U.vz=0,U.yawRate=0,Ot.init=!1,ze.whoosh()}var Cs=0;function Jf(i){document.querySelectorAll("#hearts i").forEach((t,n)=>{t.classList.toggle("on",n<Cs),i&&n===Cs-1&&(t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop"))}),J("kindbar").classList.toggle("full",Cs>=5)}function mo(i,e,t){Cs>=5||(Cs++,ie.hearts=(ie.hearts||0)+1,Jf(!0),ze.heart(),Wn(20),sn(i,e+" \xB7 \u{1F49B}"),t&&ht.say(t,{min:1200}),Cs>=5&&setTimeout(()=>{if(mt==="drive"){Cs=0,ie.kindStars=(ie.kindStars||0)+1,ie.stars+=20,J("starnum").textContent=ie.stars,Jf(),sn("KIND DRIVER! \u{1F496}","Five hearts \xB7 +20 \u2B50",!0),ze.fanfare(!0),ht.say("MashaAllah! You are a kind and careful driver!");for(let n of ro())sn("NEW STICKER!",`${n.e} ${n.n}`);Yi()}},2600))}function g0(){Ln.add("CLOSE ONE!",120),ze.swish(),Wn(15),ie.nears=(ie.nears||0)+1,Pn("near")}function ua(i){i<1.5||(U.lastHitT=Jt,z.cleanM=0,i>3.5&&Ln.crash(),z.shake=Math.max(z.shake,Math.min(.5,i*.04)),ze.boop(Math.min(1,i/12)),Wn(Math.min(60,15+i*3)),nn.heave.v-=Math.min(.8,i*.05),Pn("hit"),i>5&&Jt-(z.gentleT||-99)>14&&(z.gentleT=Jt,ht.say(Ps(["Oops! Let's drive gently.","Gently does it!","Careful, slow and gentle!"]),{min:3e3})))}var Rl=new Qr,Ot={yaw:0,init:!1,pull:0},Bf=(i,e)=>{let t=i-e;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t},x0=new N,ul=new N,Mb=J("speedval"),bb=J("gaugearc"),wb=J("dist"),Sb=J("boostfill"),Eb=J("btnBoost"),jf=J("street"),B0=J("minimap"),Tb=B0.getContext("2d"),Ab=0;function Rb(){if(++Ab%3)return;let i=B0.width/2,e=i/210,t=Tb,n=pe.road,s=n.nodes;t.clearRect(0,0,i*2,i*2),t.save(),t.beginPath(),t.arc(i,i,i-2,0,Math.PI*2),t.clip(),t.fillStyle="rgba(20,28,40,0.78)",t.fillRect(0,0,i*2,i*2),t.translate(i,i),t.rotate(U.h),t.scale(e,e),t.translate(-U.x,-U.z);let r=Math.floor(U.x/n.cell),o=Math.floor(U.z/n.cell),a=new Set;t.lineCap="round";for(let u=-4;u<=4;u++)for(let f=-4;f<=4;f++){let d=n.hash.get(n.key(r+u,o+f));if(d)for(let m of d){if(a.has(m))continue;a.add(m);let v=Math.floor(m/4096),g=m%4096,p=n.roads[v],S=s[p.n[g]],M=s[p.n[g+1]];t.strokeStyle=p.w>9?"#ffd58a":p.t==="service"||p.t==="track"?"#8a93a3":"#e8edf5",t.lineWidth=p.w*.9,t.beginPath(),t.moveTo(S[0],S[1]),t.lineTo(M[0],M[1]),t.stroke()}}let c=Math.floor(U.x/400),l=Math.floor(U.z/400);for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++)for(let d of n.tilePois.get(n.key(c+u,l+f))||[])t.fillStyle=/school/i.test(d.k)?"#60a5fa":/worship|mosque/i.test(d.k)?"#34d399":/fuel/i.test(d.k)?"#f97316":"#f472b6",t.beginPath(),t.arc(d.c[0],d.c[1],7,0,Math.PI*2),t.fill();if(pe.current.showroomAt&&(t.fillStyle="#D0B46C",t.beginPath(),t.arc(pe.current.showroomAt[0],pe.current.showroomAt[1],9,0,Math.PI*2),t.fill()),z.route&&z.route.length>1){t.strokeStyle="rgba(255,213,74,0.95)",t.lineWidth=4/e,t.lineJoin="round",t.beginPath(),t.moveTo(z.route[0][0],z.route[0][1]);for(let u=1;u<z.route.length;u++)t.lineTo(z.route[u][0],z.route[u][1]);t.stroke()}let h=jt.target();if(h){let u=(9+Math.sin(Jt*5)*3)/e;t.strokeStyle="#ffd54a",t.lineWidth=3/e,t.beginPath(),t.arc(h[0],h[1],u,0,Math.PI*2),t.stroke(),t.fillStyle="#ffd54a",t.beginPath(),t.arc(h[0],h[1],4/e,0,Math.PI*2),t.fill()}t.restore(),t.save(),t.translate(i,i),t.fillStyle="#ef4444",t.beginPath(),t.moveTo(0,-9),t.lineTo(6,7),t.lineTo(-6,7),t.closePath(),t.fill(),t.restore()}var Hf=0,Gf=0,Vf=0,nn={roll:{x:0,v:0},pitch:{x:0,v:0},heave:{x:0,v:0},prevVf:0,wasOff:!1};function Wf(i,e,t,n=90,s=11){i.v+=((e-i.x)*n-i.v*s)*t,i.x+=i.v*t}function Wn(i){if(!(be.haptics===!1||!navigator.vibrate))try{navigator.vibrate(i)}catch(e){}}function Cb(i){let e=bn,t=e.maxKmh/3.6;if(mt==="drive"){let n=It.boost&&z.boostFuel>.05&&!z.totaled;n&&!z.boosting&&(ze.whoosh(),ie.boosts++,Pn("boost")),z.boosting=n||(z.padT||0)>0,z.boostFuel=z.boosting?Math.max(0,z.boostFuel-i/3):Math.min(1,z.boostFuel+i/9),Sb.style.width=(z.boostFuel*100).toFixed(0)+"%",Eb.classList.toggle("cooling",z.boostFuel<.05);let s=(It.right?1:0)-(It.left?1:0);z.btnSteer=(z.btnSteer||0)+(s-(z.btnSteer||0))*Math.min(1,(s===0?10:5)*i),Math.abs(z.btnSteer)<.01&&(z.btnSteer=0);let r=s!==0||z.btnSteer!==0?z.btnSteer:0;be.controls==="wheel"&&(lb(i),r===0&&(r=Math.sign(It.wheel)*Math.pow(Math.abs(It.wheel),1.25))),be.tilt&&r===0&&(r=It.tilt),z.totaled?(U.throttle=0,U.brake=.4,U.steer=0,U.yawRate=z.spin,z.spin*=Math.pow(.4,i)):(U.throttle=It.gas?1:0,U.brake=It.brake?1:0,U.steer=z.air>0?0:r),U.reverseGear=!!z.rev,$t.on&&$t.countdown>.6&&(U.throttle=0,U.brake=0),z.air>0&&(U.surfaceGrip=.03,U.brake=0);let o=!!pe.road.isMap,a=pe.road.nearest(U.x,U.z,z.idx);o||(z.idx=a.i,z.s=a.s);let c=Math.abs(a.d);if(U.offRoad=o?!a.onRoad:c>Nt/2+.6,U.surfaceGrip=(U.offRoad?pe.current.offroadGrip:1)*(pe.rain?.7:1),o){(z.frameN=(z.frameN||0)+1)%20===0&&(z.suburb=pe.road.suburbAt(U.x,U.z));let x=a.onRoad&&a.name?a.name:"",w=x+(z.suburb?(x?" \xB7 ":"")+z.suburb:"");if(w!==jf.textContent&&(jf.textContent=w),x&&x!==z.saidStreet&&Math.abs(U.vf)>3&&(z.saidStreet=x,ht.say(x,{min:7e3})),z.frameN%15===0&&Jt-(z.driveT0||0)>20){let E=pe.road.masjidNear(U.x,U.z,75);E&&E!==z.lastMasjid&&(z.lastMasjid=E,ie.masjids=(ie.masjids||0)+1,sn("\u{1F54C} \uFDFA Sallallahu alaihi wasallam",E.name),ht.can("ar")&&ht.say("\u0635\u064E\u0644\u064E\u0651\u0649 \u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0639\u064E\u0644\u064E\u064A\u0652\u0647\u0650 \u0648\u064E\u0633\u064E\u0644\u064E\u0651\u0645\u064E",{lang:"ar"})||ht.say("Sallallahu alaihi wasallam"),ze.ping(0))}if(z.frameN%6===0){let E=Math.abs(U.vf);for(let b of pe.road.signs){let _=b[0]-U.x,R=b[1]-U.z;if(Math.abs(_)>30||Math.abs(R)>30)continue;let P=Math.hypot(_,R),L=b[0]+","+b[1];b[2]==="stop"&&P<14&&E<1&&z.stopDone!==L&&Jt-(z.driveT0||0)>5&&(z.stopDone=L,mo("STOP SIGN! \u270B","You stopped properly","Well done! You stopped at the stop sign.")),b[2]==="xing"&&P<8&&z.xingSeen!==L&&(z.xingSeen=L,E*3.6<32&&E>.5?mo("CROSSING \u{1F6B8}","Slow for people walking","Good! Slow down at the crossing."):E*3.6>45&&ht.say("Slow down at the crossing!",{min:8e3}))}}{let[E,b]=U.fwd(),_=pe.road.lightAhead(U.x,U.z,E,b),R=Math.abs(U.vf);_&&_.state==="r"&&_.dist>2&&_.dist<26&&R<.6&&z.redStop!==_.key&&(z.redStop=_.key,ie.goodStops=(ie.goodStops||0)+1,ie.stars+=5,J("starnum").textContent=ie.stars,mo("GOOD STOP! \u{1F6D1}","Red means STOP \xB7 +5 \u2B50","Good stop! Red means stop.")),_&&_.state==="g"&&z.redStop===_.key&&z.greenSaid!==_.key&&(z.greenSaid=_.key,sn("GREEN! \u{1F7E2}","Green means GO"),ht.say("Green means go!")),_&&_.state==="r"&&_.dist<1.5&&R>5&&z.redRun!==_.key&&(z.redRun=_.key,sn("OOPS! \u{1F6A6}","Red means STOP"),ht.say("Oops! Red means stop. Green means go."))}}{let x=pe.road.padAt?pe.road.padAt(U.x,U.z):null;if(x&&x!==z.lastPad){z.lastPad=x;let[w,E]=U.fwd();U.vx+=w*7,U.vz+=E*7,z.boostFuel=1,z.padT=1.4,ie.pads=(ie.pads||0)+1,Ln.add("ZOOM!",60),ze.whoosh(),Wn(40),ht.say("Zoom!",{min:4e3})}else x||(z.lastPad=null);z.padT=Math.max(0,(z.padT||0)-i)}{let x=!o&&pe.road.rampAt?pe.road.rampAt(U.x,U.z):null;if(x){if(z.rampY=x.t*1.1,x.t>.9&&!(z.air>0)&&Math.abs(U.vf)>7){let w=Math.abs(U.vf);z.air=1,z.airT=0,z.jumpV=Math.min(8,2.5+w*.17),z.jumpY=1.1,ie.jumps=(ie.jumps||0)+1,ze.whoosh(),Wn(30),ht.say("Wheee!",{min:3e3})}}else z.rampY=0;z.air>0&&(z.airT+=i,z.jumpY+=z.jumpV*i,z.jumpV-=16*i,z.jumpY<=0&&(z.jumpY=0,z.air=0,Ln.add(z.airT>.9?"BIG AIR!":"AIR TIME!",80+z.airT*220),nn.heave.v-=2.5,nn.pitch.v+=.6,ze.bump(.5),Wn(50),z.shake=Math.max(z.shake,.5)))}if(o){let x=pe.road.humpAt(U.x,U.z);if(x&&x!==z.lastHump){z.lastHump=x;let w=Math.abs(U.vf);w>4&&(nn.heave.v+=Math.min(1.6,w*.09),nn.pitch.v-=Math.min(.5,w*.02),ze.bump(Math.min(.6,w/30)),Wn(Math.min(60,w*2)),w>12&&(U.vx*=.93,U.vz*=.93))}else x||(z.lastHump=null)}let l=0;U.update(i,t*(1-l*.45),e.accel*(1-l*.5),e.handling,z.boosting),z.dist+=Math.max(0,U.vf)*i;{let x=Ln.drift(i,U.drift,Math.abs(U.vf),!(z.air>0)&&!z.totaled);x&&(ie.driftM=(ie.driftM||0)+x,Pn("driftm",x))}if(!o&&(pe.current.guardrail||pe.current.poles)){let x=(pe.current.guardrail?oo:Nt/2+.75)-.15,w=pe.road.nearest(U.x,U.z,z.idx);if(Math.abs(w.d)+U.halfW>x){let E=Math.sign(w.d),b=Math.abs(w.d)+U.halfW-x;U.x-=w.rx*E*b,U.z-=w.rz*E*b;let _=U.vx*w.rx*E+U.vz*w.rz*E;_>0&&(U.vx-=_*w.rx*E*1.3,U.vz-=_*w.rz*E*1.3,ua(_),U.yawRate*=.5),U.vx*=1-.6*i,U.vz*=1-.6*i}}for(let x of o?pe.road.obstaclesNear(U.x,U.z):pe.road.obstaclesNear(z.idx)){if(Math.abs(x.x-U.x)>40||Math.abs(x.z-U.z)>40)continue;let w=x.type==="circle"?r0(U,x.x,x.z,x.r):o0(U,x.x,x.z,x.hw,x.hl,x.h);w>0&&ua(w)}for(let x of An){if(!x.active)continue;if(x.beepT!=null&&(x.beepT-=i,x.beepT<=0&&(x.beepT=null,ze.horn(1.3))),x.hurry>0&&(x.hurry-=i),o){let ce=x.agent,de=x.body,Y=U.x-de.x,oe=U.z-de.z,[ye,fe]=de.fwd(),Le=Y*ye+oe*fe,He=Math.abs(Y*fe-oe*ye),Fe=Le>0&&Le<16&&He<3,Ke=!1;for(let ue of An){if(ue===x||!ue.active||!ue.body)continue;let Ue=ue.body.x-de.x,Se=ue.body.z-de.z,C=Ue*ye+Se*fe;if(C>0&&C<12&&Math.abs(Ue*fe-Se*ye)<2.6){Ke=!0;break}}{let ue=-Le,Ue=Math.cos(Bf(de.h,U.h)),Se=Math.abs(U.vf);ue>3&&ue<18&&He<2.6&&Ue>.8&&Se>.8&&Se<(x.spd||0)+1.5?(x.patT=(x.patT||0)+i,x.patT>4.5&&!x.patDone&&(x.patDone=!0,mo("PATIENT DRIVER \u{1F642}","You waited nicely behind the car","Patient driving! Well done."))):x.patT=0}let se=pe.road.agentRed(ce),xe=Fe?Math.max(0,Math.abs(U.vf)-1):Ke||se?0:ce.speed*(x.hurry>0?1.35:1);x.spd=(x.spd==null?ce.speed:x.spd)+(xe-(x.spd==null?ce.speed:x.spd))*Math.min(1,(xe<(x.spd||0)?5:1.6)*i);let D=x.spd,Ne=ce.speed;ce.speed=D,pe.road.advanceAgent(ce,i),ce.speed=Ne,de.x+=(ce.x-de.x)*Math.min(1,10*i),de.z+=(ce.z-de.z)*Math.min(1,10*i);let le=ce.h-de.h;for(;le>Math.PI;)le-=Math.PI*2;for(;le<-Math.PI;)le+=Math.PI*2;if(de.h+=le*Math.min(1,10*i),de.vx=ye*D,de.vz=fe*D,de.vf=D,Math.hypot(Y,oe)>420){k0(x);continue}p0(x);for(let ue of x.mesh.userData.wheels)ue.userData.spin.rotation.x-=D*i/ue.userData.radius;x.mesh.traverse(ue=>{ue.isMesh&&(ue.castShadow=Math.hypot(Y,oe)<70)});let we=rr(U,de);we>0&&(x.lastHitT=Jt,ua(we)),zf(x,U,Jt)&&g0();continue}let w=x.body,E=pe.road.nearest(w.x,w.z,x.idx);if(x.idx=E.i,x.s=E.s,x.s<z.s-120||x.s>z.s+520){A0(x,x.s<z.s);continue}let b=x.s>z.s;x.ahead&&!b&&U.vf>2&&(Pn("pass"),Jt-(x.lastHitT||-9)>2&&Ln.add("OVERTAKE",40)),x.ahead=b;let _=pe.road.pointAt(x.s+14+w.vf*.6),R=_.x+_.rx*tn[x.lane],P=_.z+_.rz*tn[x.lane],L=R-w.x,F=P-w.z,B=Math.atan2(-L,-F)-w.h;for(;B>Math.PI;)B-=Math.PI*2;for(;B<-Math.PI;)B+=Math.PI*2;w.steer=ni(-B*2.2,-1,1);let H=1e9,O=Math.abs(a.d-tn[x.lane])<2.4?z.s-x.s:1e9;O>0&&O<H&&(H=O);for(let ce of An)if(ce!==x&&ce.active&&ce.lane===x.lane){let de=ce.s-x.s;de>0&&de<H&&(H=de)}let Q=x.target*(x.hurry>0?1.4:1),ee=H<12?0:H<30?Math.min(Q,H*.6):Q;w.throttle=w.vf<ee?.7:0,w.brake=w.vf>ee+2?.6:0,w.offRoad=Math.abs(E.d)>Nt/2+.6,w.surfaceGrip=w.offRoad?.6:1,w.update(i,45,7,6,!1),p0(x);for(let ce of x.mesh.userData.wheels)ce.userData.spin.rotation.x-=w.vf*i/ce.userData.radius,ce.userData.front&&(ce.rotation.y=-w.steerAngle);x.mesh.traverse(ce=>{ce.isMesh&&(ce.castShadow=Math.abs(x.s-z.s)<70)});let ne=rr(U,w);ne>0&&(x.lastHitT=Jt,ua(ne)),zf(x,U,Jt)&&g0()}if(!o)for(let x=0;x<An.length;x++)for(let w=x+1;w<An.length;w++)An[x].active&&An[w].active&&rr(An[x].body,An[w].body);let h=(U.vf-nn.prevVf)/Math.max(i,.001);nn.prevVf=U.vf;let u=U.yawRate*U.vf;if(Wf(nn.roll,ni(-u*.011,-.11,.11)-U.vl*.006,i),Wf(nn.pitch,ni(h*.0055,-.05,.05),i),Wf(nn.heave,0,i),U.offRoad!==nn.wasOff&&(nn.wasOff=U.offRoad,Math.abs(U.vf)>3&&(nn.heave.v+=.5,z.shake=Math.max(z.shake,.2),ze.bump(.25),Wn(25))),xt.position.set(U.x,Math.max(-.02,nn.heave.x)+(z.rampY||0)+(z.jumpY||0),U.z),xt.rotation.y=U.h,xt.rotation.z=nn.roll.x,xt.rotation.x=nn.pitch.x,U.offRoad){xt.position.y+=Math.abs(U.vf)>2?Math.sin(Rl.elapsedTime*31)*.03:0,z.shake=Math.max(z.shake,ni(Math.abs(U.vf)/40,0,.18)),Gf+=i*ni(Math.abs(U.vf)/3,0,10);let x=pe.currentName==="snow"?[.95,.97,1]:pe.currentName==="desert"?[.78,.66,.45]:[.55,.47,.32];for(;Gf>=1;){Gf-=1;let[w,E]=U.fwd();hl(U.x-w*(e.len/2-.5),.3,U.z-E*(e.len/2-.5),.9,x)}}for(let x of xt.userData.wheels)x.userData.spin.rotation.x-=U.vf*i/x.userData.radius,x.userData.front&&(x.rotation.y=-U.steerAngle);xt.userData.glow.material.opacity=z.boosting?.8:0,Hf=0;let[f,d]=U.fwd();for(;Hf>=1;)Hf-=1,hl(U.x+f*(e.len/2-.6),.9,U.z+d*(e.len/2-.6),z.totaled?1.4:.8);{let x=Math.abs(U.vf),w=U.offRoad||z.air>0?0:Math.max(ni((U.drift-.1)/.3,0,1),U.brk>.8&&x>16&&!pe.rain?.35:0,(U.wheelSpin||0)*.9,z.totaled&&x>3?.6:0),[E,b]=U.right(),_=U.halfL*.62,R=U.halfW-.28,P=[U.x-f*_-E*R,U.z-d*_-b*R],L=[U.x-f*_+E*R,U.z-d*_+b*R];for(M0.update(w,[P,L],E,b),Vf+=i*(w>.3&&!pe.rain?w*(8+x*.6):0);Vf>=1;){Vf-=1;let F=Math.random()<.5?P:L;hl(F[0],.35,F[1],.9+w*.8,[.86,.86,.88])}}qf.update(i,Xt.position.x,Xt.position.z,U.vx,U.vz);let m=Bm(i,[[U.x,U.z],[U.x+f*1.7,U.z+d*1.7]],(x,w)=>{for(let E=0;E<5;E++)hl(x,1,w,.5,[1,.85,.3])});if(m){z.combo=Jt-z.lastStarT<1.6?z.combo+m:0,z.lastStarT=Jt,ie.stars+=m,ze.ping(z.combo),Wn(12),J("starnum").textContent=ie.stars;let x=J("starcount");x.classList.remove("pop"),x.offsetWidth,x.classList.add("pop");for(let w=0;w<m;w++)Pn("star");z.starsRun=(z.starsRun||0)+m,(z.starsRun%5===0||z.starsRun<5&&m===1)&&ht.say(`${Zc[z.starsRun]||z.starsRun} ${z.starsRun===1?"star":"stars"}!`,{min:1500});for(let w of ro())sn("NEW STICKER!",`${w.e} ${w.n}`),ze.fanfare()}let v=Math.max(0,U.vf)*i,g=Math.abs(U.vf)*3.6;ie.km+=v/1e3,ie.worlds[pe.currentName]=(ie.worlds[pe.currentName]||0)+v/1e3,pe.night&&(ie.nightKm+=v/1e3),g>ie.bestKmh&&(ie.bestKmh=g),z.cleanM=(z.cleanM||0)+v,z.cleanM>900&&(z.cleanM=0,ie.gentleKm=(ie.gentleKm||0)+1,mo("GENTLE DRIVER \u{1F422}","900 m with no bumps",Ps(["Lovely gentle driving!","Careful driver, well done!"]))),Pn("dist",v),Pn("speed",g),Pn("pos",[U.x,U.z]);{let x=Ln.update(i);x&&(ie.stars+=x.stars,ie.bestChain=Math.max(ie.bestChain||0,x.pts),J("starnum").textContent=ie.stars,J("sklabel").textContent=`+${x.stars} \u2B50 BANKED`,J("skpts").textContent=x.pts.toLocaleString(),go=1.4,ze.ping(6),Pn("bank",x.pts),x.pts>=600&&ht.say(Ps(["Awesome combo!","Amazing!","Super driving!"]),{min:4e3}))}if(go>0?(go-=i,go<=0&&Dn.classList.add("hidden")):!Ln.live()&&!Ln.drifting&&!Dn.classList.contains("hidden")&&Ln.t<=0&&Dn.classList.add("hidden"),!o){let x=Sl.update(pe.road,z.s,g,e.maxKmh);if(x){let w="\u2B50".repeat(x.rating)||"\u2014",E=[0,3,6,12][x.rating];ie.stars+=E,J("starnum").textContent=ie.stars,x.rating&&(Ln.add("ZOOM GATE",x.rating*70),x.rating===3&&(ie.trap3=(ie.trap3||0)+1)),sn(`\u26A1 ${x.kmh} km/h  ${w}`,x.rating?`Zoom gate! +${E} \u2B50`:`Go faster! \u2B50 at ${x.need[0]} km/h`),ze.ping(x.rating*3),ht.say(x.rating===3?"Three stars! Super fast!":x.rating?`${Zc[x.rating]} ${x.rating===1?"star":"stars"}!`:"Go faster!",{min:2e3}),Pn("trap",x.rating)}}if($t.on){let x=$t.update(i,U,z.s,An,ua),w=J("count");if(x&&x.type==="beep"&&(w.textContent=x.n,w.classList.remove("hidden","go","tick"),w.offsetWidth,w.classList.add("tick"),ze.beep(!1),ht.say(Zc[x.n]||String(x.n),{min:300})),x&&x.type==="go"&&(w.textContent="GO!",w.classList.remove("hidden","tick"),w.classList.add("go"),w.offsetWidth,w.classList.add("tick"),ze.beep(!0),Wn(60),setTimeout(()=>w.classList.add("hidden"),900)),x&&(x.type==="win"||x.type==="lose")&&Pn("race",x.type==="win"),$t.countdown>.6&&Dn.classList.add("hidden"),!$t.result&&$t.left!=null&&isFinite($t.left)){let E=J("racepos");E.textContent=$t.pos===1?"1st":"2nd",E.classList.toggle("second",$t.pos!==1),J("racedist").textContent=$t.isMap?"":($t.left>=1e3?($t.left/1e3).toFixed(1)+" km":Math.round($t.left/10)*10+" m")+" to go"}}{let x=Ls.update(i,U,Jt);if(x){Ls.hide();let w=x.perfect,E=w?15:x.score>.3?8:0;ie.stars+=E,w&&(ie.perfectParks=(ie.perfectParks||0)+1),sn(w?"PERFECT PARKING! \u{1F17F}\uFE0F":x.score>.3?"NICE PARKING! \u{1F17F}\uFE0F":"DELIVERED! \u{1F6CB}\uFE0F",E?`+${E} \u2B50 bonus`:"Recliner delivered"),ht.say(w?"Perfect parking!":"Nice parking!",{min:1500}),Pn("parked")}}if(z.missionT>0&&(z.missionT-=i,z.missionT<=0&&ad()),jt.cur&&!jt.cur.done){Ml();let x=jt.target();if(jt.tick(i)==="timeout"&&(sn("TIME'S UP \u23F1\uFE0F","No worries \u2014 just drive there"),ht.say("Time's up! No worries, just drive there."),Ml()),x){po.visible=!0,po.position.set(x[0],0,x[1]),po.userData.tick(i,Jt);let E=x[0]-U.x,b=x[1]-U.z,_=Math.hypot(E,b),R=x[0],P=x[1];if(o){z.routeT=(z.routeT||0)-i;let B=x[0]+","+x[1],H=z.route?Lf(z.route,U.x,U.z,28):null;(z.routeKey!==B||!z.route||z.routeT<=0||H&&H.d>30)&&(z.route=_>25?pe.road.route(U.x,U.z,x[0],x[1]):null,z.routeKey=B,z.routeT=2.5);let O=z.route?Lf(z.route,U.x,U.z,28):null;O&&_>30&&(R=O.x,P=O.z),ia(_>25?z.route:null,U.x,U.z,Jt)}let L=Math.atan2(-(R-U.x),-(P-U.z))-U.h;for(;L>Math.PI;)L-=Math.PI*2;for(;L<-Math.PI;)L+=Math.PI*2;let F=_<1e3?Math.round(_/10)*10+" m":(_/1e3).toFixed(1)+" km",V=jt.cur;J("marrow").classList.remove("off"),J("marrow").style.transform=`rotate(${-90-L*180/Math.PI}deg)`,J("mprog").textContent=V.timer!=null?`${Math.floor(V.timer/60)}:${String(Math.ceil(V.timer%60)).padStart(2,"0")} \xB7 ${F}`:F}else po.visible=!1,J("marrow").classList.add("off"),ia(null)}else po.visible=!1,J("marrow").classList.add("off"),ia(null);if(z.saveT+=i,z.saveT>10){z.saveT=0,Yi();for(let x of ro())sn("NEW STICKER!",`${x.e} ${x.n}`),ze.fanfare()}o?(pe.road.ensure(U.x,U.z),Rb(),pe.road.tickLights&&z.frameN%10===0&&pe.road.tickLights(Jt,U.x,U.z)):pe.road.ensure(z.idx),pe.follow(U.x,U.z,f,d);let p=Math.round(g);Mb.textContent=p,bb.style.strokeDashoffset=(258*(1-Math.min(1,p/(bn.maxKmh||300)))).toFixed(1),wb.textContent=(z.dist/1e3).toFixed(1)+" km";let S=ni(Math.abs(U.vf)/t,0,1),[M,y]=U.right();if(be.cam===0||be.cam===1){let w=Math.hypot(U.vx,U.vz)>4&&U.vf>0?Math.atan2(-U.vx,-U.vz):U.h,E=U.h+Bf(w,U.h)*.6;Ot.init||(Ot.yaw=E,Ot.init=!0),Ot.yaw+=Bf(E,Ot.yaw)*Math.min(1,4.5*i),Ot.pull+=(ni((U.ax||0)*.045,-.5,.7)-Ot.pull)*Math.min(1,3*i);let b=-Math.sin(Ot.yaw),_=-Math.cos(Ot.yaw),R=be.cam===0,P=Math.max(0,(xt.userData.h||1.3)-1.2),L=(R?6.4:4.8)+e.len*(R?.3:.2)+S*(R?1.6:.8)+Ot.pull,F=(R?2.55:2)+P*1.1+S*.35-Ot.pull*.15,V=-b*L,B=F+(z.jumpY||0)*.6+(z.rampY||0),H=-_*L;Ot.off||(Ot.off=new N(V,B,H));let O=Math.min(1,(R?8:10)*i);Ot.off.x+=(V-Ot.off.x)*O,Ot.off.y+=(B-Ot.off.y)*O,Ot.off.z+=(H-Ot.off.z)*O,Xt.position.set(U.x+Ot.off.x,Math.max(.5,Ot.off.y),U.z+Ot.off.z),ul.set(U.x+b*5,(R?.75:.7)+P*.5+(z.jumpY||0)*.5+(z.rampY||0),U.z+_*5)}else x0.set(U.x+f*(e.len/2-.9),1.15,U.z+d*(e.len/2-.9)),ul.set(U.x+f*40,.9,U.z+d*40),Xt.position.copy(x0);if(xo){let x=xo.uniforms;x.uSpeed.value=ll(x.uSpeed.value,be.cam===2?0:ni((Math.abs(U.vf)-22)/45,0,1)*.8+(z.boosting?.45:0),Math.min(1,4*i))}Xt.fov=ll(Xt.fov,56+S*16+(z.boosting?9:0),Math.min(1,3*i)),Xt.updateProjectionMatrix(),z.shake=Math.max(0,z.shake-i*1.8);let T=z.shake*.12+S*S*.01+(z.boosting?.02:0);Xt.position.x+=(Math.random()-.5)*T,Xt.position.y+=(Math.random()-.5)*T,z.lookAt&&(Xt.position.set(z.lookAt[2],z.lookAt[3],z.lookAt[4]),ul.set(z.lookAt[0],4,z.lookAt[1])),Xt.lookAt(ul),Xt.rotation.z+=-U.yawRate*.025*ni(Math.abs(U.vf)/20,0,1),ze.ext={rpm:U.rpm,gear:U.gear,shift:U.shiftT>0,up:U.shifted>0},U.shifted&&(U.shifted>0&&U.rpm>.8&&U.thr>.8&&(ze.pop(),z.popT=.12),U.shifted=0),ze.update(Math.abs(U.vf),t,!!U.throttle,z.boosting,U.vl,U.offRoad,i),_l&&(_l.mat.opacity=U.brk>.1&&U.vf>.5||U.brk>.1&&U.vf<0?1:pe.night?.4:0),J("gearval").textContent=U.vf<-.3||z.rev?"R":U.gear,J("gearval").classList.toggle("rev",U.vf<-.3||!!z.rev),U.vf<-.3?(z.revBeep=(z.revBeep||0)-i,z.revBeep<=0&&(z.revBeep=.9,ze.beep(!1)),z.revSaid||(z.revSaid=!0,ht.say("Reversing. Look behind you!",{min:3e3}))):U.vf>1&&(z.revSaid=!1)}else{if(z.menuAngle+=i*.3,xo&&(xo.uniforms.uSpeed.value=0),!pe.road)return;let n=pe.road.isMap?pe.road.startPose():pe.road.pointAt(40);pe.road.isMap&&(n.fx=-Math.sin(n.h),n.fz=-Math.cos(n.h)),xt.position.set(n.x,.14,n.z),xt.rotation.y=n.h+z.menuAngle,xt.rotation.x=xt.rotation.z=0,Ts.visible=!0,Ts.position.set(n.x,0,n.z),Ts.rotation.y=n.h+z.menuAngle;let s=4.2+bn.len*.5;Xt.position.set(n.x+Math.sin(.8)*s,1.7+bn.len*.08,n.z+Math.cos(.8)*s),Xt.lookAt(n.x,.7,n.z),Xt.fov=ll(Xt.fov,42,Math.min(1,4*i)),Xt.updateProjectionMatrix();for(let r of xt.userData.wheels)r.userData.front&&(r.rotation.y=ll(r.rotation.y,0,i*3));xt.userData.glow.material.opacity=0,pe.road.isMap?pe.road.ensure(n.x,n.z):pe.road.ensure(10),pe.follow(n.x,n.z,n.fx,n.fz),ze.ext=null,ze.engine&&ze.update(0,t,!1,!1),qf.update(i,Xt.position.x,Xt.position.z,0,0)}rb(i)}var fl=0,Xf=0,fa=3;function Ib(i){if(mt!=="drive"||(fl+=i,Xf++,fl<4))return;let e=Xf/fl;fl=0,Xf=0,e<26&&fa>0&&(fa--,fa===2?Qf=!1:fa===1?(wn.setPixelRatio(Math.min(window.devicePixelRatio||1,1)),pe.sun.shadow.mapSize.set(1024,1024),pe.sun.shadow.map&&(pe.sun.shadow.map.dispose(),pe.sun.shadow.map=null)):(wn.setPixelRatio(.8),wn.shadowMap.enabled=!1),wl())}var Jt=0,v0=0;function H0(i){if(requestAnimationFrame(H0),Yf&&i-v0<Yf-1)return;v0=i;let e=Math.min(.05,Rl.getDelta());mt!=="pause"&&(Jt+=e),_b(),xt&&(pe.road||mt==="menu")&&(mt!=="pause"&&(Cb(e),Ib(e)),Qf&&Ai?Ai.render():wn.render(rn,Xt),bl&&yb())}pe.setWorld(be.world);P0();b0();ib().then(()=>{da(),$i(),fd(),od()}).catch(i=>{ed.textContent="Something went wrong: "+i,console.error(i)});Xt.position.set(6,3,7);H0(0);document.addEventListener("visibilitychange",()=>{document.hidden?(It.gas=It.brake=It.boost=!1,pa(),ze.pause(),ht.stop(),Yi()):(mt!=="pause"&&ze.unpause(),Rl.getDelta())});z0();window.__kidcars={G:z,P:ie,settings:be,missions:jt,race:$t,skill:Ln,traps:Sl,bay:Ls,startMission:i=>ad(i),state:()=>mt,hasCar:js,body:()=>U,simTime:()=>Jt,roadReady:()=>!!pe.road,inputs:()=>({...It}),world:()=>pe,toast:sn,addStarAhead:i=>{let[e,t]=U.fwd();for(let n=0;n<i;n++)nr(U.x+e*(8+n*4),U.z+t*(8+n*4),"test")},teleport:(i,e)=>{U.x=i,U.z=e,U.vx=U.vz=0,Xt.position.set(i+Math.sin(U.h)*8,2.7,e+Math.cos(U.h)*8)},sleep:()=>{mt==="drive"&&pa(),ze.pause(),ht.stop(),Yi()},lookAt:(i,e,t,n,s)=>{z.lookAt=i==null?null:[i,e,t,n,s]},lockDbg:()=>({held:Is,heldFor:Is?Math.round(performance.now()-hd):0,state:mt,lock:be.lock,touches:Array.from(Vn.values()),log:yl.slice()}),back:()=>mt==="dua"?(N0(),mt="menu",Tl.classList.remove("hidden"),"handled"):mt==="drive"?(pa(),"handled"):mt==="pause"?(fd(),"handled"):J("book").classList.contains("hidden")?"exit":(J("book").classList.add("hidden"),"handled")};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
