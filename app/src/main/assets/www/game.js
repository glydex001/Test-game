(()=>{var Du="170";var W0=0,Md=1,X0=2;var Zo=1,Rc=2,zi=3,yi=0,an=1,Le=2,vi=0,Cr=1,Mn=2,bd=3,wd=4,q0=5,Bs=100,Y0=101,K0=102,Z0=103,$0=104,J0=200,j0=201,Q0=202,tg=203,uh=204,fh=205,eg=206,ng=207,ig=208,sg=209,rg=210,og=211,ag=212,cg=213,lg=214,dh=0,ph=1,mh=2,Dr=3,gh=4,xh=5,vh=6,yh=7,Xp=0,hg=1,ug=2,as=0,Nu=1,Uu=2,zu=3,$o=4,fg=5,Fu=6,Ou=7,Sd="attached",dg="detached",qp=300,Nr=301,Ur=302,_h=303,Mh=304,Cc=306,Hi=1e3,Oi=1001,Vs=1002,pn=1003,ku=1004;var Tr=1005;var Cn=1006,Lo=1007;var xi=1008;var Kn=1009,Yp=1010,Kp=1011,Oo=1012,Bu=1013,Ws=1014,hi=1015,Hn=1016,Hu=1017,Gu=1018,zr=1020,Zp=35902,$p=1021,Jp=1022,qn=1023,jp=1024,Qp=1025,Ir=1026,Fr=1027,Vu=1028,Wu=1029,tm=1030,Xu=1031;var qu=1033,Ya=33776,Ka=33777,Za=33778,$a=33779,bh=35840,wh=35841,Sh=35842,Eh=35843,Th=36196,Ah=37492,Rh=37496,Ch=37808,Ih=37809,Ph=37810,Lh=37811,Dh=37812,Nh=37813,Uh=37814,zh=37815,Fh=37816,Oh=37817,kh=37818,Bh=37819,Hh=37820,Gh=37821,Ja=36492,Vh=36494,Wh=36495,em=36283,Xh=36284,qh=36285,Yh=36286;var Or=2300,kr=2301,Il=2302,Ed=2400,Td=2401,Ad=2402,pg=2500;var nm=0,Ic=1,Jo=2,mg=3200,gg=3201;var im=0,xg=1,rs="",_e="srgb",gn="srgb-linear",Pc="linear",Ee="srgb";var ur=7680;var Rd=519,vg=512,yg=513,_g=514,sm=515,Mg=516,bg=517,wg=518,Sg=519,Kh=35044;var Cd="300 es",ki=2e3,ja=2001,ls=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Id=1234567,Do=Math.PI/180,Br=180/Math.PI;function Yn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function dn(i,t,e){return Math.max(t,Math.min(e,i))}function Yu(i,t){return(i%t+t)%t}function Eg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Tg(i,t,e){return i!==t?(e-i)/(t-i):0}function No(i,t,e){return(1-e)*i+e*t}function Ag(i,t,e,n){return No(i,t,1-Math.exp(-e*n))}function Rg(i,t=1){return t-Math.abs(Yu(i,t*2)-t)}function Cg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ig(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Pg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Lg(i,t){return i+Math.random()*(t-i)}function Dg(i){return i*(.5-Math.random())}function Ng(i){i!==void 0&&(Id=i);let t=Id+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ug(i){return i*Do}function zg(i){return i*Br}function Fg(i){return(i&i-1)===0&&i!==0}function Og(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function kg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Bg(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function li(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ce(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var jo={DEG2RAD:Do,RAD2DEG:Br,generateUUID:Yn,clamp:dn,euclideanModulo:Yu,mapLinear:Eg,inverseLerp:Tg,lerp:No,damp:Ag,pingpong:Rg,smoothstep:Cg,smootherstep:Ig,randInt:Pg,randFloat:Lg,randFloatSpread:Dg,seededRandom:Ng,degToRad:Ug,radToDeg:zg,isPowerOfTwo:Fg,ceilPowerOfTwo:Og,floorPowerOfTwo:kg,setQuaternionFromProperEuler:Bg,normalize:Ce,denormalize:li},at=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(dn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ie=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],v=s[0],g=s[3],p=s[6],S=s[1],M=s[4],y=s[7],T=s[2],x=s[5],w=s[8];return r[0]=o*v+a*S+c*T,r[3]=o*g+a*M+c*x,r[6]=o*p+a*y+c*w,r[1]=l*v+h*S+u*T,r[4]=l*g+h*M+u*x,r[7]=l*p+h*y+u*w,r[2]=f*v+d*S+m*T,r[5]=f*g+d*M+m*x,r[8]=f*p+d*y+m*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=u*v,t[1]=(s*l-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Pl.makeScale(t,e)),this}rotate(t){return this.premultiply(Pl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Pl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Pl=new ie;function rm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hg(){let i=ko("canvas");return i.style.display="block",i}var Pd={};function Io(i){i in Pd||(Pd[i]=!0,console.warn(i))}function Gg(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Vg(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Wg(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var oe={enabled:!0,workingColorSpace:gn,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ee&&(i.r=Bi(i.r),i.g=Bi(i.g),i.b=Bi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ee&&(i.r=Pr(i.r),i.g=Pr(i.g),i.b=Pr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===rs?Pc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ld=[.64,.33,.3,.6,.15,.06],Dd=[.2126,.7152,.0722],Nd=[.3127,.329],Ud=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zd=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);oe.define({[gn]:{primaries:Ld,whitePoint:Nd,transfer:Pc,toXYZ:Ud,fromXYZ:zd,luminanceCoefficients:Dd,workingColorSpaceConfig:{unpackColorSpace:_e},outputColorSpaceConfig:{drawingBufferColorSpace:_e}},[_e]:{primaries:Ld,whitePoint:Nd,transfer:Ee,toXYZ:Ud,fromXYZ:zd,luminanceCoefficients:Dd,outputColorSpaceConfig:{drawingBufferColorSpace:_e}}});var fr,Zh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{fr===void 0&&(fr=ko("canvas")),fr.width=t.width,fr.height=t.height;let n=fr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=fr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=ko("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bi(e[n]/255)*255):e[n]=Bi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xg=0,Qa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=Yn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ll(s[o].image)):r.push(Ll(s[o]))}else r=Ll(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ll(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Zh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qg=0,cn=class i extends ls{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Oi,s=Oi,r=Cn,o=xi,a=qn,c=Kn,l=i.DEFAULT_ANISOTROPY,h=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Yn(),this.name="",this.source=new Qa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hi:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case Vs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hi:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case Vs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=qp;cn.DEFAULT_ANISOTROPY=1;var me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,y=(d+1)/2,T=(p+1)/2,x=(h+f)/4,w=(u+v)/4,E=(m+g)/4;return M>y&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=x/n,r=w/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=x/s,r=E/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=w/r,s=E/r),this.set(n,s,r,e),this}let S=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(u-v)/S,this.z=(f-h)/S,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$h=class extends ls{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new cn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Qa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends $h{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},tc=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jh=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=v;return}if(u!==v||c!==f||l!==d||h!==m){let g=1-a,p=c*f+l*d+h*m+u*v,S=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let T=Math.sqrt(M),x=Math.atan2(T,p*S);g=Math.sin(g*x)/T,a=Math.sin(a*x)/T}let y=a*S;if(c=c*g+f*y,l=l*g+d*y,h=h*g+m*y,u=u*g+v*y,g===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*d-l*f,t[e+1]=c*m+h*f+l*u-a*d,t[e+2]=l*m+h*d+a*f-c*u,t[e+3]=h*m-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(dn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Dl.copy(this).projectOnVector(t),this.sub(Dl)}reflect(t){return this.sub(Dl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(dn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dl=new N,Fd=new tn,mn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,oi):oi.fromBufferAttribute(r,o),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)),xa.applyMatrix4(t.matrixWorld),this.union(xa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bo),va.subVectors(this.max,bo),dr.subVectors(t.a,bo),pr.subVectors(t.b,bo),mr.subVectors(t.c,bo),Qi.subVectors(pr,dr),ts.subVectors(mr,pr),Ds.subVectors(dr,mr);let e=[0,-Qi.z,Qi.y,0,-ts.z,ts.y,0,-Ds.z,Ds.y,Qi.z,0,-Qi.x,ts.z,0,-ts.x,Ds.z,0,-Ds.x,-Qi.y,Qi.x,0,-ts.y,ts.x,0,-Ds.y,Ds.x,0];return!Nl(e,dr,pr,mr,va)||(e=[1,0,0,0,1,0,0,0,1],!Nl(e,dr,pr,mr,va))?!1:(ya.crossVectors(Qi,ts),e=[ya.x,ya.y,ya.z],Nl(e,dr,pr,mr,va))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ii=[new N,new N,new N,new N,new N,new N,new N,new N],oi=new N,xa=new mn,dr=new N,pr=new N,mr=new N,Qi=new N,ts=new N,Ds=new N,bo=new N,va=new N,ya=new N,Ns=new N;function Nl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ns.fromArray(i,r);let a=s.x*Math.abs(Ns.x)+s.y*Math.abs(Ns.y)+s.z*Math.abs(Ns.z),c=t.dot(Ns),l=e.dot(Ns),h=n.dot(Ns);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Yg=new mn,wo=new N,Ul=new N,On=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wo.subVectors(t,this.center);let e=wo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(wo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ul.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wo.copy(t.center).add(Ul)),this.expandByPoint(wo.copy(t.center).sub(Ul))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pi=new N,zl=new N,_a=new N,es=new N,Fl=new N,Ma=new N,Ol=new N,Hr=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zl.copy(t).add(e).multiplyScalar(.5),_a.copy(e).sub(t).normalize(),es.copy(this.origin).sub(zl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(_a),a=es.dot(this.direction),c=-es.dot(_a),l=es.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zl).addScaledVector(_a,f),d}intersectSphere(t,e){Pi.subVectors(t.center,this.origin);let n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,n,s,r){Fl.subVectors(e,t),Ma.subVectors(n,t),Ol.crossVectors(Fl,Ma);let o=this.direction.dot(Ol),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;es.subVectors(this.origin,t);let c=a*this.direction.dot(Ma.crossVectors(es,Ma));if(c<0)return null;let l=a*this.direction.dot(Fl.cross(es));if(l<0||c+l>o)return null;let h=-a*es.dot(Ol);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xt=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,m,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,m,v,g)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,m,v,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/gr.setFromMatrixColumn(t,0).length(),r=1/gr.setFromMatrixColumn(t,1).length(),o=1/gr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=f-v*l,e[9]=-a*c,e[2]=v-f*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,m=l*h,v=l*u;e[0]=f+v*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=v+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,m=l*h,v=l*u;e[0]=f-v*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,v=a*u;e[0]=c*h,e[4]=m*l-d,e[8]=f*l+v,e[1]=c*u,e[5]=v*l+f,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,m=a*c,v=a*l;e[0]=c*h,e[4]=v-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+m,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*c,d=o*l,m=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kg,t,Zg)}lookAt(t,e,n){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),ns.crossVectors(n,zn),ns.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),ns.crossVectors(n,zn)),ns.normalize(),ba.crossVectors(zn,ns),s[0]=ns.x,s[4]=ba.x,s[8]=zn.x,s[1]=ns.y,s[5]=ba.y,s[9]=zn.y,s[2]=ns.z,s[6]=ba.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],S=n[3],M=n[7],y=n[11],T=n[15],x=s[0],w=s[4],E=s[8],b=s[12],_=s[1],R=s[5],P=s[9],L=s[13],z=s[2],V=s[6],B=s[10],H=s[14],O=s[3],Q=s[7],tt=s[11],nt=s[15];return r[0]=o*x+a*_+c*z+l*O,r[4]=o*w+a*R+c*V+l*Q,r[8]=o*E+a*P+c*B+l*tt,r[12]=o*b+a*L+c*H+l*nt,r[1]=h*x+u*_+f*z+d*O,r[5]=h*w+u*R+f*V+d*Q,r[9]=h*E+u*P+f*B+d*tt,r[13]=h*b+u*L+f*H+d*nt,r[2]=m*x+v*_+g*z+p*O,r[6]=m*w+v*R+g*V+p*Q,r[10]=m*E+v*P+g*B+p*tt,r[14]=m*b+v*L+g*H+p*nt,r[3]=S*x+M*_+y*z+T*O,r[7]=S*w+M*R+y*V+T*Q,r[11]=S*E+M*P+y*B+T*tt,r[15]=S*b+M*L+y*H+T*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+v*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+g*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],v=t[13],g=t[14],p=t[15],S=u*g*l-v*f*l+v*c*d-a*g*d-u*c*p+a*f*p,M=m*f*l-h*g*l-m*c*d+o*g*d+h*c*p-o*f*p,y=h*v*l-m*u*l+m*a*d-o*v*d-h*a*p+o*u*p,T=m*u*c-h*v*c-m*a*f+o*v*f+h*a*g-o*u*g,x=e*S+n*M+s*y+r*T;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/x;return t[0]=S*w,t[1]=(v*f*r-u*g*r-v*s*d+n*g*d+u*s*p-n*f*p)*w,t[2]=(a*g*r-v*c*r+v*s*l-n*g*l-a*s*p+n*c*p)*w,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*w,t[4]=M*w,t[5]=(h*g*r-m*f*r+m*s*d-e*g*d-h*s*p+e*f*p)*w,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*p-e*c*p)*w,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*w,t[8]=y*w,t[9]=(m*u*r-h*v*r-m*n*d+e*v*d+h*n*p-e*u*p)*w,t[10]=(o*v*r-m*a*r+m*n*l-e*v*l-o*n*p+e*a*p)*w,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*w,t[12]=T*w,t[13]=(h*v*s-m*u*s+m*n*f-e*v*f-h*n*g+e*u*g)*w,t[14]=(m*a*s-o*v*s-m*n*c+e*v*c+o*n*g-e*a*g)*w,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,v=o*h,g=o*u,p=a*u,S=c*l,M=c*h,y=c*u,T=n.x,x=n.y,w=n.z;return s[0]=(1-(v+p))*T,s[1]=(d+y)*T,s[2]=(m-M)*T,s[3]=0,s[4]=(d-y)*x,s[5]=(1-(f+p))*x,s[6]=(g+S)*x,s[7]=0,s[8]=(m+M)*w,s[9]=(g-S)*w,s[10]=(1-(f+v))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=gr.set(s[0],s[1],s[2]).length(),o=gr.set(s[4],s[5],s[6]).length(),a=gr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ai.copy(this);let l=1/r,h=1/o,u=1/a;return ai.elements[0]*=l,ai.elements[1]*=l,ai.elements[2]*=l,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,e.setFromRotationMatrix(ai),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ki){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,m;if(a===ki)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===ja)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ki){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*l,d=(n+s)*h,m,v;if(a===ki)m=(o+r)*u,v=-2*u;else if(a===ja)m=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},gr=new N,ai=new Xt,Kg=new N(0,0,0),Zg=new N(1,1,1),ns=new N,ba=new N,zn=new N,Od=new Xt,kd=new tn,ln=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-dn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(dn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Od.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Od,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kd.setFromEuler(this),this.setFromQuaternion(kd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var ec=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$g=0,Bd=new N,xr=new tn,Li=new Xt,wa=new N,So=new N,Jg=new N,jg=new tn,Hd=new N(1,0,0),Gd=new N(0,1,0),Vd=new N(0,0,1),Wd={type:"added"},Qg={type:"removed"},vr={type:"childadded",child:null},kl={type:"childremoved",child:null},He=class i extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new ln,n=new tn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xt},normalMatrix:{value:new ie}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ec,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.multiply(xr),this}rotateOnWorldAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.premultiply(xr),this}rotateX(t){return this.rotateOnAxis(Hd,t)}rotateY(t){return this.rotateOnAxis(Gd,t)}rotateZ(t){return this.rotateOnAxis(Vd,t)}translateOnAxis(t,e){return Bd.copy(t).applyQuaternion(this.quaternion),this.position.add(Bd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hd,t)}translateY(t){return this.translateOnAxis(Gd,t)}translateZ(t){return this.translateOnAxis(Vd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wa.copy(t):wa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),So.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(So,wa,this.up):Li.lookAt(wa,So,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(Li),this.quaternion.premultiply(xr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wd),vr.child=t,this.dispatchEvent(vr),vr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qg),kl.child=t,this.dispatchEvent(kl),kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wd),vr.child=t,this.dispatchEvent(vr),vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,t,Jg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,jg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};He.DEFAULT_UP=new N(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=new N,Di=new N,Bl=new N,Ni=new N,yr=new N,_r=new N,Xd=new N,Hl=new N,Gl=new N,Vl=new N,Wl=new me,Xl=new me,ql=new me,Hs=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ci.subVectors(t,e),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ci.subVectors(s,e),Di.subVectors(n,e),Bl.subVectors(t,e);let o=ci.dot(ci),a=ci.dot(Di),c=ci.dot(Bl),l=Di.dot(Di),h=Di.dot(Bl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ni.x),c.addScaledVector(o,Ni.y),c.addScaledVector(a,Ni.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Wl.setScalar(0),Xl.setScalar(0),ql.setScalar(0),Wl.fromBufferAttribute(t,e),Xl.fromBufferAttribute(t,n),ql.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Wl,r.x),o.addScaledVector(Xl,r.y),o.addScaledVector(ql,r.z),o}static isFrontFacing(t,e,n,s){return ci.subVectors(n,e),Di.subVectors(t,e),ci.cross(Di).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ci.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;yr.subVectors(s,n),_r.subVectors(r,n),Hl.subVectors(t,n);let c=yr.dot(Hl),l=_r.dot(Hl);if(c<=0&&l<=0)return e.copy(n);Gl.subVectors(t,s);let h=yr.dot(Gl),u=_r.dot(Gl);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(yr,o);Vl.subVectors(t,r);let d=yr.dot(Vl),m=_r.dot(Vl);if(m>=0&&d<=m)return e.copy(r);let v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(_r,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Xd.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(Xd,a);let p=1/(g+v+f);return o=v*p,a=f*p,e.copy(n).addScaledVector(yr,o).addScaledVector(_r,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},om={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function Yl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var At=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Yu(t,1),e=dn(e,0,1),n=dn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Yl(o,r,t+1/3),this.g=Yl(o,r,t),this.b=Yl(o,r,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=_e){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_e){let n=om[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_e){return oe.fromWorkingColorSpace(_n.copy(this),t),Math.round(dn(_n.r*255,0,255))*65536+Math.round(dn(_n.g*255,0,255))*256+Math.round(dn(_n.b*255,0,255))}getHexString(t=_e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(_n.copy(this),e);let n=_n.r,s=_n.g,r=_n.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=_e){oe.fromWorkingColorSpace(_n.copy(this),t);let e=_n.r,n=_n.g,s=_n.b;return t!==_e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(is),this.setHSL(is.h+t,is.s+e,is.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(is),t.getHSL(Sa);let n=No(is.h,Sa.h,e),s=No(is.s,Sa.s,e),r=No(is.l,Sa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new At;At.NAMES=om;var tx=0,kn=class extends ls{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=Yn(),this.name="",this.blending=Cr,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uh,this.blendDst=fh,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Cr&&(n.blending=this.blending),this.side!==yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==uh&&(n.blendSrc=this.blendSrc),this.blendDst!==fh&&(n.blendDst=this.blendDst),this.blendEquation!==Bs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Dr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ur&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ur&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ur&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Te=class extends kn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=Xp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Qe=new N,Ea=new at,Vt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kh,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ea.fromBufferAttribute(this,e),Ea.applyMatrix3(t),this.setXY(e,Ea.x,Ea.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=li(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=li(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=li(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=li(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=li(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),s=Ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),s=Ce(s,this.array),r=Ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Kh&&(t.usage=this.usage),t}};var nc=class extends Vt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ic=class extends Vt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends Vt{constructor(t,e,n){super(new Float32Array(t),e,n)}},ex=0,Xn=new Xt,Kl=new He,Mr=new N,Fn=new mn,Eo=new mn,fn=new N,ae=class i extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rm(t)?ic:nc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,n){return Xn.makeTranslation(t,e,n),this.applyMatrix4(Xn),this}scale(t,e,n){return Xn.makeScale(t,e,n),this.applyMatrix4(Xn),this}lookAt(t){return Kl.lookAt(t),Kl.updateMatrix(),this.applyMatrix4(Kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ue(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Eo.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(Fn.min,Eo.min),Fn.expandByPoint(fn),fn.addVectors(Fn.max,Eo.max),Fn.expandByPoint(fn)):(Fn.expandByPoint(Eo.min),Fn.expandByPoint(Eo.max))}Fn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)fn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(fn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)fn.fromBufferAttribute(a,l),c&&(Mr.fromBufferAttribute(t,l),fn.add(Mr)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new N,c[E]=new N;let l=new N,h=new N,u=new N,f=new at,d=new at,m=new at,v=new N,g=new N;function p(E,b,_){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,_),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,_),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let R=1/(d.x*m.y-m.x*d.y);isFinite(R)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(R),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(R),a[E].add(v),a[b].add(v),a[_].add(v),c[E].add(g),c[b].add(g),c[_].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let E=0,b=S.length;E<b;++E){let _=S[E],R=_.start,P=_.count;for(let L=R,z=R+P;L<z;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new N,y=new N,T=new N,x=new N;function w(E){T.fromBufferAttribute(s,E),x.copy(T);let b=a[E];M.copy(b),M.sub(T.multiplyScalar(T.dot(b))).normalize(),y.crossVectors(x,b);let R=y.dot(c[E])<0?-1:1;o.setXYZW(E,M.x,M.y,M.z,R)}for(let E=0,b=S.length;E<b;++E){let _=S[E],R=_.start,P=_.count;for(let L=R,z=R+P;L<z;L+=3)w(t.getX(L+0)),w(t.getX(L+1)),w(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Vt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,h=new N,u=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)fn.fromBufferAttribute(t,e),fn.normalize(),t.setXYZ(e,fn.x,fn.y,fn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new Vt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qd=new Xt,Us=new Hr,Ta=new On,Yd=new N,Aa=new N,Ra=new N,Ca=new N,Zl=new N,Ia=new N,Kd=new N,Pa=new N,rt=class extends He{constructor(t=new ae,e=new Te){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ia.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Zl.fromBufferAttribute(u,t),o?Ia.addScaledVector(Zl,h):Ia.addScaledVector(Zl.sub(e),h))}e.add(Ia)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(r),Us.copy(t.ray).recast(t.near),!(Ta.containsPoint(Us.origin)===!1&&(Us.intersectSphere(Ta,Yd)===null||Us.origin.distanceToSquared(Yd)>(t.far-t.near)**2))&&(qd.copy(r).invert(),Us.copy(t.ray).applyMatrix4(qd),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Us)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],S=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=S,T=M;y<T;y+=3){let x=a.getX(y),w=a.getX(y+1),E=a.getX(y+2);s=La(this,p,t,n,l,h,u,x,w,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let S=a.getX(g),M=a.getX(g+1),y=a.getX(g+2);s=La(this,o,t,n,l,h,u,S,M,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],S=Math.max(g.start,d.start),M=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=S,T=M;y<T;y+=3){let x=y,w=y+1,E=y+2;s=La(this,p,t,n,l,h,u,x,w,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let S=g,M=g+1,y=g+2;s=La(this,o,t,n,l,h,u,S,M,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function nx(i,t,e,n,s,r,o,a){let c;if(t.side===an?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===yi,a),c===null)return null;Pa.copy(a),Pa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Pa);return l<e.near||l>e.far?null:{distance:l,point:Pa.clone(),object:i}}function La(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Aa),i.getVertexPosition(c,Ra),i.getVertexPosition(l,Ca);let h=nx(i,t,e,n,Aa,Ra,Ca,Kd);if(h){let u=new N;Hs.getBarycoord(Kd,Aa,Ra,Ca,u),s&&(h.uv=Hs.getInterpolatedAttribute(s,a,c,l,u,new at)),r&&(h.uv1=Hs.getInterpolatedAttribute(r,a,c,l,u,new at)),o&&(h.normal=Hs.getInterpolatedAttribute(o,a,c,l,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new N,materialIndex:0};Hs.getNormal(Aa,Ra,Ca,f.normal),h.face=f,h.barycoord=u}return h}var $t=class i extends ae{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function m(v,g,p,S,M,y,T,x,w,E,b){let _=y/w,R=T/E,P=y/2,L=T/2,z=x/2,V=w+1,B=E+1,H=0,O=0,Q=new N;for(let tt=0;tt<B;tt++){let nt=tt*R-L;for(let ct=0;ct<V;ct++){let dt=ct*_-P;Q[v]=dt*S,Q[g]=nt*M,Q[p]=z,l.push(Q.x,Q.y,Q.z),Q[v]=0,Q[g]=0,Q[p]=x>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(ct/w),u.push(1-tt/E),H+=1}}for(let tt=0;tt<E;tt++)for(let nt=0;nt<w;nt++){let ct=f+nt+V*tt,dt=f+nt+V*(tt+1),Y=f+(nt+1)+V*(tt+1),ot=f+(nt+1)+V*tt;c.push(ct,dt,ot),c.push(dt,Y,ot),O+=6}a.addGroup(d,O,b),d+=O,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Gr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function En(i){let t={};for(let e=0;e<i.length;e++){let n=Gr(i[e]);for(let s in n)t[s]=n[s]}return t}function ix(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function am(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var _i={clone:Gr,merge:En},sx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ue=class extends kn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sx,this.fragmentShader=rx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gr(t.uniforms),this.uniformsGroups=ix(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},sc=class extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=ki}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ss=new N,Zd=new at,$d=new at,on=class extends sc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Br*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Do*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Br*2*Math.atan(Math.tan(Do*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ss.x,ss.y).multiplyScalar(-t/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-t/ss.z)}getViewSize(t,e){return this.getViewBounds(t,Zd,$d),e.subVectors($d,Zd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Do*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},br=-90,wr=1,jh=class extends He{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(br,wr,t,e);s.layers=this.layers,this.add(s);let r=new on(br,wr,t,e);r.layers=this.layers,this.add(r);let o=new on(br,wr,t,e);o.layers=this.layers,this.add(o);let a=new on(br,wr,t,e);a.layers=this.layers,this.add(a);let c=new on(br,wr,t,e);c.layers=this.layers,this.add(c);let l=new on(br,wr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ki)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ja)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},rc=class extends cn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Nr,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qh=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new rc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $t(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:Gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:vi});r.uniforms.tEquirect.value=e;let o=new rt(s,r),a=e.minFilter;return e.minFilter===xi&&(e.minFilter=Cn),new jh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},$l=new N,ox=new N,ax=new ie,Fi=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=$l.subVectors(n,e).cross(ox.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta($l),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ax.getNormalMatrix(t),s=this.coplanarPoint($l).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},zs=new On,Da=new N,Bo=class{constructor(t=new Fi,e=new Fi,n=new Fi,s=new Fi,r=new Fi,o=new Fi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ki){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],v=s[10],g=s[11],p=s[12],S=s[13],M=s[14],y=s[15];if(n[0].setComponents(c-r,f-l,g-d,y-p).normalize(),n[1].setComponents(c+r,f+l,g+d,y+p).normalize(),n[2].setComponents(c+o,f+h,g+m,y+S).normalize(),n[3].setComponents(c-o,f-h,g-m,y-S).normalize(),n[4].setComponents(c-a,f-u,g-v,y-M).normalize(),e===ki)n[5].setComponents(c+a,f+u,g+v,y+M).normalize();else if(e===ja)n[5].setComponents(a,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(t){return zs.center.set(0,0,0),zs.radius=.7071067811865476,zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Da.x=s.normal.x>0?t.max.x:t.min.x,Da.y=s.normal.y>0?t.max.y:t.min.y,Da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function cm(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function cx(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],v=u[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let v=u[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var De=class i extends ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let S=p*f-o;for(let M=0;M<l;M++){let y=M*u-r;m.push(y,-S,0),v.push(0,0,1),g.push(M/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){let M=S+l*p,y=S+l*(p+1),T=S+1+l*(p+1),x=S+1+l*p;d.push(M,y,x),d.push(y,T,x)}this.setIndex(d),this.setAttribute("position",new ue(m,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},lx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hx=`#ifdef USE_ALPHAHASH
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
#endif`,ux=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,px=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mx=`#ifdef USE_AOMAP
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
#endif`,gx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xx=`#ifdef USE_BATCHING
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
#endif`,vx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_x=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bx=`#ifdef USE_IRIDESCENCE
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
#endif`,wx=`#ifdef USE_BUMPMAP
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
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ix=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Px=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Lx=`#define PI 3.141592653589793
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
} // validated`,Dx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ux=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ox=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xx=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$x=`#ifdef USE_GRADIENTMAP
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
}`,Jx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qx=`varying vec3 vViewPosition;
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
#endif`,ev=`#ifdef USE_ENVMAP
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
#endif`,nv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ov=`PhysicalMaterial material;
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
#endif`,av=`struct PhysicalMaterial {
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
}`,cv=`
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
#endif`,lv=`#if defined( RE_IndirectDiffuse )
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
#endif`,hv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vv=`#if defined( USE_POINTS_UV )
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
#endif`,yv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_v=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sv=`#ifdef USE_MORPHTARGETS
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
#endif`,Ev=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Av=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pv=`#ifdef USE_NORMALMAP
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
#endif`,Lv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ov=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yv=`float getShadowMask() {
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
}`,Kv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zv=`#ifdef USE_SKINNING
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
#endif`,$v=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jv=`#ifdef USE_SKINNING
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
#endif`,jv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ty=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ey=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ny=`#ifdef USE_TRANSMISSION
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
#endif`,iy=`#ifdef USE_TRANSMISSION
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
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ay=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ly=`uniform sampler2D t2D;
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
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,py=`#include <common>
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
}`,my=`#if DEPTH_PACKING == 3200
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
}`,gy=`#define DISTANCE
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
}`,xy=`#define DISTANCE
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
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_y=`uniform float scale;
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
}`,My=`uniform vec3 diffuse;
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
}`,by=`#include <common>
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
}`,wy=`uniform vec3 diffuse;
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
}`,Sy=`#define LAMBERT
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
}`,Ey=`#define LAMBERT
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
}`,Ty=`#define MATCAP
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
}`,Ay=`#define MATCAP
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
}`,Ry=`#define NORMAL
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
}`,Cy=`#define NORMAL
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
}`,Iy=`#define PHONG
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
}`,Py=`#define PHONG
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
}`,Ly=`#define STANDARD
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
}`,Dy=`#define STANDARD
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
}`,Ny=`#define TOON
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
}`,Uy=`#define TOON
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
}`,zy=`uniform float size;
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
}`,Fy=`uniform vec3 diffuse;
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
}`,Oy=`#include <common>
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
}`,ky=`uniform vec3 color;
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
}`,By=`uniform float rotation;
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
}`,Hy=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:lx,alphahash_pars_fragment:hx,alphamap_fragment:ux,alphamap_pars_fragment:fx,alphatest_fragment:dx,alphatest_pars_fragment:px,aomap_fragment:mx,aomap_pars_fragment:gx,batching_pars_vertex:xx,batching_vertex:vx,begin_vertex:yx,beginnormal_vertex:_x,bsdfs:Mx,iridescence_fragment:bx,bumpmap_pars_fragment:wx,clipping_planes_fragment:Sx,clipping_planes_pars_fragment:Ex,clipping_planes_pars_vertex:Tx,clipping_planes_vertex:Ax,color_fragment:Rx,color_pars_fragment:Cx,color_pars_vertex:Ix,color_vertex:Px,common:Lx,cube_uv_reflection_fragment:Dx,defaultnormal_vertex:Nx,displacementmap_pars_vertex:Ux,displacementmap_vertex:zx,emissivemap_fragment:Fx,emissivemap_pars_fragment:Ox,colorspace_fragment:kx,colorspace_pars_fragment:Bx,envmap_fragment:Hx,envmap_common_pars_fragment:Gx,envmap_pars_fragment:Vx,envmap_pars_vertex:Wx,envmap_physical_pars_fragment:ev,envmap_vertex:Xx,fog_vertex:qx,fog_pars_vertex:Yx,fog_fragment:Kx,fog_pars_fragment:Zx,gradientmap_pars_fragment:$x,lightmap_pars_fragment:Jx,lights_lambert_fragment:jx,lights_lambert_pars_fragment:Qx,lights_pars_begin:tv,lights_toon_fragment:nv,lights_toon_pars_fragment:iv,lights_phong_fragment:sv,lights_phong_pars_fragment:rv,lights_physical_fragment:ov,lights_physical_pars_fragment:av,lights_fragment_begin:cv,lights_fragment_maps:lv,lights_fragment_end:hv,logdepthbuf_fragment:uv,logdepthbuf_pars_fragment:fv,logdepthbuf_pars_vertex:dv,logdepthbuf_vertex:pv,map_fragment:mv,map_pars_fragment:gv,map_particle_fragment:xv,map_particle_pars_fragment:vv,metalnessmap_fragment:yv,metalnessmap_pars_fragment:_v,morphinstance_vertex:Mv,morphcolor_vertex:bv,morphnormal_vertex:wv,morphtarget_pars_vertex:Sv,morphtarget_vertex:Ev,normal_fragment_begin:Tv,normal_fragment_maps:Av,normal_pars_fragment:Rv,normal_pars_vertex:Cv,normal_vertex:Iv,normalmap_pars_fragment:Pv,clearcoat_normal_fragment_begin:Lv,clearcoat_normal_fragment_maps:Dv,clearcoat_pars_fragment:Nv,iridescence_pars_fragment:Uv,opaque_fragment:zv,packing:Fv,premultiplied_alpha_fragment:Ov,project_vertex:kv,dithering_fragment:Bv,dithering_pars_fragment:Hv,roughnessmap_fragment:Gv,roughnessmap_pars_fragment:Vv,shadowmap_pars_fragment:Wv,shadowmap_pars_vertex:Xv,shadowmap_vertex:qv,shadowmask_pars_fragment:Yv,skinbase_vertex:Kv,skinning_pars_vertex:Zv,skinning_vertex:$v,skinnormal_vertex:Jv,specularmap_fragment:jv,specularmap_pars_fragment:Qv,tonemapping_fragment:ty,tonemapping_pars_fragment:ey,transmission_fragment:ny,transmission_pars_fragment:iy,uv_pars_fragment:sy,uv_pars_vertex:ry,uv_vertex:oy,worldpos_vertex:ay,background_vert:cy,background_frag:ly,backgroundCube_vert:hy,backgroundCube_frag:uy,cube_vert:fy,cube_frag:dy,depth_vert:py,depth_frag:my,distanceRGBA_vert:gy,distanceRGBA_frag:xy,equirect_vert:vy,equirect_frag:yy,linedashed_vert:_y,linedashed_frag:My,meshbasic_vert:by,meshbasic_frag:wy,meshlambert_vert:Sy,meshlambert_frag:Ey,meshmatcap_vert:Ty,meshmatcap_frag:Ay,meshnormal_vert:Ry,meshnormal_frag:Cy,meshphong_vert:Iy,meshphong_frag:Py,meshphysical_vert:Ly,meshphysical_frag:Dy,meshtoon_vert:Ny,meshtoon_frag:Uy,points_vert:zy,points_frag:Fy,shadow_vert:Oy,shadow_frag:ky,sprite_vert:By,sprite_frag:Hy},Tt={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},gi={basic:{uniforms:En([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:En([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new At(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:En([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:En([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:En([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new At(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:En([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:En([Tt.points,Tt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:En([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:En([Tt.common,Tt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:En([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:En([Tt.sprite,Tt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:En([Tt.common,Tt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:En([Tt.lights,Tt.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};gi.physical={uniforms:En([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Na={r:0,b:0,g:0},Fs=new ln,Gy=new Xt;function Vy(i,t,e,n,s,r,o){let a=new At(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?e:t).get(M)),M}function v(S){let M=!1,y=m(S);y===null?p(a,c):y&&y.isColor&&(p(y,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(S,M){let y=m(M);y&&(y.isCubeTexture||y.mapping===Cc)?(h===void 0&&(h=new rt(new $t(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:Gr(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,x,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fs.copy(M.backgroundRotation),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Gy.makeRotationFromEuler(Fs)),h.material.toneMapped=oe.getTransfer(y.colorSpace)!==Ee,(u!==y||f!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new rt(new De(2,2),new Ue({name:"BackgroundMaterial",uniforms:Gr(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=oe.getTransfer(y.colorSpace)!==Ee,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,M){S.getRGB(Na,am(i)),n.buffers.color.setClear(Na.r,Na.g,Na.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(a,c)},render:v,addToRenderList:g}}function Wy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(_,R,P,L,z){let V=!1,B=u(L,P,R);r!==B&&(r=B,l(r.object)),V=d(_,L,P,z),V&&m(_,L,P,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(_,R,P,L),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,R,P){let L=P.wireframe===!0,z=n[_.id];z===void 0&&(z={},n[_.id]=z);let V=z[R.id];V===void 0&&(V={},z[R.id]=V);let B=V[L];return B===void 0&&(B=f(c()),V[L]=B),B}function f(_){let R=[],P=[],L=[];for(let z=0;z<e;z++)R[z]=0,P[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:L,object:_,attributes:{},index:null}}function d(_,R,P,L){let z=r.attributes,V=R.attributes,B=0,H=P.getAttributes();for(let O in H)if(H[O].location>=0){let tt=z[O],nt=V[O];if(nt===void 0&&(O==="instanceMatrix"&&_.instanceMatrix&&(nt=_.instanceMatrix),O==="instanceColor"&&_.instanceColor&&(nt=_.instanceColor)),tt===void 0||tt.attribute!==nt||nt&&tt.data!==nt.data)return!0;B++}return r.attributesNum!==B||r.index!==L}function m(_,R,P,L){let z={},V=R.attributes,B=0,H=P.getAttributes();for(let O in H)if(H[O].location>=0){let tt=V[O];tt===void 0&&(O==="instanceMatrix"&&_.instanceMatrix&&(tt=_.instanceMatrix),O==="instanceColor"&&_.instanceColor&&(tt=_.instanceColor));let nt={};nt.attribute=tt,tt&&tt.data&&(nt.data=tt.data),z[O]=nt,B++}r.attributes=z,r.attributesNum=B,r.index=L}function v(){let _=r.newAttributes;for(let R=0,P=_.length;R<P;R++)_[R]=0}function g(_){p(_,0)}function p(_,R){let P=r.newAttributes,L=r.enabledAttributes,z=r.attributeDivisors;P[_]=1,L[_]===0&&(i.enableVertexAttribArray(_),L[_]=1),z[_]!==R&&(i.vertexAttribDivisor(_,R),z[_]=R)}function S(){let _=r.newAttributes,R=r.enabledAttributes;for(let P=0,L=R.length;P<L;P++)R[P]!==_[P]&&(i.disableVertexAttribArray(P),R[P]=0)}function M(_,R,P,L,z,V,B){B===!0?i.vertexAttribIPointer(_,R,P,z,V):i.vertexAttribPointer(_,R,P,L,z,V)}function y(_,R,P,L){v();let z=L.attributes,V=P.getAttributes(),B=R.defaultAttributeValues;for(let H in V){let O=V[H];if(O.location>=0){let Q=z[H];if(Q===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor)),Q!==void 0){let tt=Q.normalized,nt=Q.itemSize,ct=t.get(Q);if(ct===void 0)continue;let dt=ct.buffer,Y=ct.type,ot=ct.bytesPerElement,yt=Y===i.INT||Y===i.UNSIGNED_INT||Q.gpuType===Bu;if(Q.isInterleavedBufferAttribute){let ft=Q.data,Lt=ft.stride,Ht=Q.offset;if(ft.isInstancedInterleavedBuffer){for(let zt=0;zt<O.locationSize;zt++)p(O.location+zt,ft.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let zt=0;zt<O.locationSize;zt++)g(O.location+zt);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let zt=0;zt<O.locationSize;zt++)M(O.location+zt,nt/O.locationSize,Y,tt,Lt*ot,(Ht+nt/O.locationSize*zt)*ot,yt)}else{if(Q.isInstancedBufferAttribute){for(let ft=0;ft<O.locationSize;ft++)p(O.location+ft,Q.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ft=0;ft<O.locationSize;ft++)g(O.location+ft);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let ft=0;ft<O.locationSize;ft++)M(O.location+ft,nt/O.locationSize,Y,tt,nt*ot,nt/O.locationSize*ft*ot,yt)}}else if(B!==void 0){let tt=B[H];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(O.location,tt);break;case 3:i.vertexAttrib3fv(O.location,tt);break;case 4:i.vertexAttrib4fv(O.location,tt);break;default:i.vertexAttrib1fv(O.location,tt)}}}}S()}function T(){E();for(let _ in n){let R=n[_];for(let P in R){let L=R[P];for(let z in L)h(L[z].object),delete L[z];delete R[P]}delete n[_]}}function x(_){if(n[_.id]===void 0)return;let R=n[_.id];for(let P in R){let L=R[P];for(let z in L)h(L[z].object),delete L[z];delete R[P]}delete n[_.id]}function w(_){for(let R in n){let P=n[R];if(P[_.id]===void 0)continue;let L=P[_.id];for(let z in L)h(L[z].object),delete L[z];delete P[_.id]}}function E(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:x,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:g,disableUnusedAttributes:S}}function Xy(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*f[v];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function qy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==qn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let E=w===Hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Kn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==hi&&!E)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,x=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:T,maxSamples:x}}function Yy(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Fi,a=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let S=r?0:n,M=S*4,y=p.clippingState||null;c.value=y,y=h(m,f,M,d);for(let T=0;T!==M;++T)y[T]=e[T];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let p=d+v*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,y=d;M!==v;++M,y+=4)o.copy(u[M]).applyMatrix4(S,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Ky(i){let t=new WeakMap;function e(o,a){return a===_h?o.mapping=Nr:a===Mh&&(o.mapping=Ur),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===_h||a===Mh)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Qh(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var hs=class extends sc{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ar=4,Jd=[.125,.215,.35,.446,.526,.582],Gs=20,Jl=new hs,jd=new At,jl=null,Ql=0,th=0,eh=!1,ks=(1+Math.sqrt(5))/2,Sr=1/ks,Qd=[new N(-ks,Sr,0),new N(ks,Sr,0),new N(-Sr,0,ks),new N(Sr,0,ks),new N(0,ks,-Sr),new N(0,ks,Sr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Vr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){jl=this._renderer.getRenderTarget(),Ql=this._renderer.getActiveCubeFace(),th=this._renderer.getActiveMipmapLevel(),eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=np(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ep(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jl,Ql,th),this._renderer.xr.enabled=eh,t.scissorTest=!1,Ua(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Nr||t.mapping===Ur?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jl=this._renderer.getRenderTarget(),Ql=this._renderer.getActiveCubeFace(),th=this._renderer.getActiveMipmapLevel(),eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Hn,format:qn,colorSpace:gn,depthBuffer:!1},s=tp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tp(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zy(r)),this._blurMaterial=$y(r,t,e)}return s}_compileMaterial(t){let e=new rt(this._lodPlanes[0],t);this._renderer.compile(e,Jl)}_sceneToCubeUV(t,e,n,s){let a=new on(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(jd),h.toneMapping=as,h.autoClear=!1;let d=new Te({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),m=new rt(new $t,d),v=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,v=!0):(d.color.copy(jd),v=!0);for(let p=0;p<6;p++){let S=p%3;S===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):S===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let M=this._cubeSize;Ua(s,S*M,p>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Nr||t.mapping===Ur;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=np()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ep());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new rt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Ua(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Jl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Qd[(s-r-1)%Qd.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new rt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Gs-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):Gs;g>Gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Gs}`);let p=[],S=0;for(let w=0;w<Gs;++w){let E=w/v,b=Math.exp(-E*E/2);p.push(b),w===0?S+=b:w<g&&(S+=2*b)}for(let w=0;w<p.length;w++)p[w]=p[w]/S;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=m,f.mipInt.value=M-n;let y=this._sizeLods[s],T=3*y*(s>M-Ar?s-M+Ar:0),x=4*(this._cubeSize-y);Ua(e,T,x,3*y,2*y),c.setRenderTarget(e),c.render(u,Jl)}};function Zy(i){let t=[],e=[],n=[],s=i,r=i-Ar+1+Jd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Ar?c=Jd[o-i+Ar-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,v=3,g=2,p=1,S=new Float32Array(v*m*d),M=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let x=0;x<d;x++){let w=x%3*2/3-1,E=x>2?0:-1,b=[w,E,0,w+2/3,E,0,w+2/3,E+1,0,w,E,0,w+2/3,E+1,0,w,E+1,0];S.set(b,v*m*x),M.set(f,g*m*x);let _=[x,x,x,x,x,x];y.set(_,p*m*x)}let T=new ae;T.setAttribute("position",new Vt(S,v)),T.setAttribute("uv",new Vt(M,g)),T.setAttribute("faceIndex",new Vt(y,p)),t.push(T),s>Ar&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function tp(i,t,e){let n=new xn(i,t,e);return n.texture.mapping=Cc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ua(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function $y(i,t,e){let n=new Float32Array(Gs),s=new N(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ku(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function ep(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ku(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function np(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ku(),fragmentShader:`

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
	`}function Jy(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===_h||c===Mh,h=c===Nr||c===Ur;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Vr(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Vr(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function jy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Io("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Qy(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);for(let m in f.morphAttributes){let v=f.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let m in f)t.update(f[m],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let v=d[m];for(let g=0,p=v.length;g<p;g++)t.update(v[g],i.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,m=u.attributes.position,v=0;if(d!==null){let S=d.array;v=d.version;for(let M=0,y=S.length;M<y;M+=3){let T=S[M+0],x=S[M+1],w=S[M+2];f.push(T,x,x,w,w,T)}}else if(m!==void 0){let S=m.array;v=m.version;for(let M=0,y=S.length/3-1;M<y;M+=3){let T=M+0,x=M+1,w=M+2;f.push(T,x,x,w,w,T)}}else return;let g=new(rm(f)?ic:nc)(f,1);g.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function t_(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,v){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,m);let p=0;for(let S=0;S<m;S++)p+=d[S]*v[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function e_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function n_(i,t,e){let n=new WeakMap,s=new me;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let b=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],M=0;d===!0&&(M=1),m===!0&&(M=2),v===!0&&(M=3);let y=a.attributes.position.count*M,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let x=new Float32Array(y*T*4*u),w=new tc(x,y,T,u);w.type=hi,w.needsUpdate=!0;let E=M*4;for(let _=0;_<u;_++){let R=g[_],P=p[_],L=S[_],z=y*T*4*_;for(let V=0;V<R.count;V++){let B=V*E;d===!0&&(s.fromBufferAttribute(R,V),x[z+B+0]=s.x,x[z+B+1]=s.y,x[z+B+2]=s.z,x[z+B+3]=0),m===!0&&(s.fromBufferAttribute(P,V),x[z+B+4]=s.x,x[z+B+5]=s.y,x[z+B+6]=s.z,x[z+B+7]=0),v===!0&&(s.fromBufferAttribute(L,V),x[z+B+8]=s.x,x[z+B+9]=s.y,x[z+B+10]=s.z,x[z+B+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:w,size:new at(y,T)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function i_(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var oc=class extends cn{constructor(t,e,n,s,r,o,a,c,l,h=Ir){if(h!==Ir&&h!==Fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ir&&(n=Ws),n===void 0&&h===Fr&&(n=zr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:pn,this.minFilter=c!==void 0?c:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},lm=new cn,ip=new oc(1,1),hm=new tc,um=new Jh,fm=new rc,sp=[],rp=[],op=new Float32Array(16),ap=new Float32Array(9),cp=new Float32Array(4);function to(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=sp[s];if(r===void 0&&(r=new Float32Array(s),sp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function hn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function un(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Lc(i,t){let e=rp[t];e===void 0&&(e=new Int32Array(t),rp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function s_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2fv(this.addr,t),un(e,t)}}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(hn(e,t))return;i.uniform3fv(this.addr,t),un(e,t)}}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4fv(this.addr,t),un(e,t)}}function c_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;cp.set(n),i.uniformMatrix2fv(this.addr,!1,cp),un(e,n)}}function l_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;ap.set(n),i.uniformMatrix3fv(this.addr,!1,ap),un(e,n)}}function h_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;op.set(n),i.uniformMatrix4fv(this.addr,!1,op),un(e,n)}}function u_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2iv(this.addr,t),un(e,t)}}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;i.uniform3iv(this.addr,t),un(e,t)}}function p_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4iv(this.addr,t),un(e,t)}}function m_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2uiv(this.addr,t),un(e,t)}}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;i.uniform3uiv(this.addr,t),un(e,t)}}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4uiv(this.addr,t),un(e,t)}}function y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ip.compareFunction=sm,r=ip):r=lm,e.setTexture2D(t||r,s)}function __(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||um,s)}function M_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||fm,s)}function b_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hm,s)}function w_(i){switch(i){case 5126:return s_;case 35664:return r_;case 35665:return o_;case 35666:return a_;case 35674:return c_;case 35675:return l_;case 35676:return h_;case 5124:case 35670:return u_;case 35667:case 35671:return f_;case 35668:case 35672:return d_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return x_;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return b_}}function S_(i,t){i.uniform1fv(this.addr,t)}function E_(i,t){let e=to(t,this.size,2);i.uniform2fv(this.addr,e)}function T_(i,t){let e=to(t,this.size,3);i.uniform3fv(this.addr,e)}function A_(i,t){let e=to(t,this.size,4);i.uniform4fv(this.addr,e)}function R_(i,t){let e=to(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function C_(i,t){let e=to(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function I_(i,t){let e=to(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function P_(i,t){i.uniform1iv(this.addr,t)}function L_(i,t){i.uniform2iv(this.addr,t)}function D_(i,t){i.uniform3iv(this.addr,t)}function N_(i,t){i.uniform4iv(this.addr,t)}function U_(i,t){i.uniform1uiv(this.addr,t)}function z_(i,t){i.uniform2uiv(this.addr,t)}function F_(i,t){i.uniform3uiv(this.addr,t)}function O_(i,t){i.uniform4uiv(this.addr,t)}function k_(i,t,e){let n=this.cache,s=t.length,r=Lc(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||lm,r[o])}function B_(i,t,e){let n=this.cache,s=t.length,r=Lc(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||um,r[o])}function H_(i,t,e){let n=this.cache,s=t.length,r=Lc(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||fm,r[o])}function G_(i,t,e){let n=this.cache,s=t.length,r=Lc(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||hm,r[o])}function V_(i){switch(i){case 5126:return S_;case 35664:return E_;case 35665:return T_;case 35666:return A_;case 35674:return R_;case 35675:return C_;case 35676:return I_;case 5124:case 35670:return P_;case 35667:case 35671:return L_;case 35668:case 35672:return D_;case 35669:case 35673:return N_;case 5125:return U_;case 36294:return z_;case 36295:return F_;case 36296:return O_;case 35678:case 36198:case 36298:case 36306:case 35682:return k_;case 35679:case 36299:case 36307:return B_;case 35680:case 36300:case 36308:case 36293:return H_;case 36289:case 36303:case 36311:case 36292:return G_}}var tu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=w_(e.type)}},eu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=V_(e.type)}},nu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},nh=/(\w+)(\])?(\[|\.)?/g;function lp(i,t){i.seq.push(t),i.map[t.id]=t}function W_(i,t,e){let n=i.name,s=n.length;for(nh.lastIndex=0;;){let r=nh.exec(n),o=nh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){lp(e,l===void 0?new tu(a,i,t):new eu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new nu(a),lp(e,u)),e=u}}}var Lr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);W_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function hp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var X_=37297,q_=0;function Y_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var up=new ie;function K_(i){oe._getMatrix(up,oe.workingColorSpace,i);let t=`mat3( ${up.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case Pc:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function fp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Y_(i.getShaderSource(t),o)}else return s}function Z_(i,t){let e=K_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $_(i,t){let e;switch(t){case Nu:e="Linear";break;case Uu:e="Reinhard";break;case zu:e="Cineon";break;case $o:e="ACESFilmic";break;case Fu:e="AgX";break;case Ou:e="Neutral";break;case fg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var za=new N;function J_(){oe.getLuminanceCoefficients(za);let i=za.x.toFixed(4),t=za.y.toFixed(4),e=za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function Q_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function tM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Po(i){return i!==""}function dp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var eM=/^[ \t]*#include +<([\w\d./]+)>/gm;function iu(i){return i.replace(eM,iM)}var nM=new Map;function iM(i,t){let e=re[t];if(e===void 0){let n=nM.get(t);if(n!==void 0)e=re[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return iu(e)}var sM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mp(i){return i.replace(sM,rM)}function rM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function oM(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Zo?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Rc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zi&&(t="SHADOWMAP_TYPE_VSM"),t}function aM(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Nr:case Ur:t="ENVMAP_TYPE_CUBE";break;case Cc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function cM(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ur:t="ENVMAP_MODE_REFRACTION";break}return t}function lM(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Xp:t="ENVMAP_BLENDING_MULTIPLY";break;case hg:t="ENVMAP_BLENDING_MIX";break;case ug:t="ENVMAP_BLENDING_ADD";break}return t}function hM(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function uM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=oM(e),l=aM(e),h=cM(e),u=lM(e),f=hM(e),d=j_(e),m=Q_(r),v=s.createProgram(),g,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Po).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Po).join(`
`),p.length>0&&(p+=`
`)):(g=[gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),p=[gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==as?"#define TONE_MAPPING":"",e.toneMapping!==as?re.tonemapping_pars_fragment:"",e.toneMapping!==as?$_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,Z_("linearToOutputTexel",e.outputColorSpace),J_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Po).join(`
`)),o=iu(o),o=dp(o,e),o=pp(o,e),a=iu(a),a=dp(a,e),a=pp(a,e),o=mp(o),a=mp(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Cd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=S+g+o,y=S+p+a,T=hp(s,s.VERTEX_SHADER,M),x=hp(s,s.FRAGMENT_SHADER,y);s.attachShader(v,T),s.attachShader(v,x),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(R){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(v).trim(),L=s.getShaderInfoLog(T).trim(),z=s.getShaderInfoLog(x).trim(),V=!0,B=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,x);else{let H=fp(s,T,"vertex"),O=fp(s,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+H+`
`+O)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(L===""||z==="")&&(B=!1);B&&(R.diagnostics={runnable:V,programLog:P,vertexShader:{log:L,prefix:g},fragmentShader:{log:z,prefix:p}})}s.deleteShader(T),s.deleteShader(x),E=new Lr(s,v),b=tM(s,v)}let E;this.getUniforms=function(){return E===void 0&&w(this),E};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,X_)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=q_++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=x,this}var fM=0,su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ru(t),e.set(t,n)),n}},ru=class{constructor(t){this.id=fM++,this.code=t,this.usedTimes=0}};function dM(i,t,e,n,s,r,o){let a=new ec,c=new su,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,_,R,P,L){let z=P.fog,V=L.geometry,B=b.isMeshStandardMaterial?P.environment:null,H=(b.isMeshStandardMaterial?e:t).get(b.envMap||B),O=H&&H.mapping===Cc?H.image.height:null,Q=m[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let tt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,nt=tt!==void 0?tt.length:0,ct=0;V.morphAttributes.position!==void 0&&(ct=1),V.morphAttributes.normal!==void 0&&(ct=2),V.morphAttributes.color!==void 0&&(ct=3);let dt,Y,ot,yt;if(Q){let Re=gi[Q];dt=Re.vertexShader,Y=Re.fragmentShader}else dt=b.vertexShader,Y=b.fragmentShader,c.update(b),ot=c.getVertexShaderID(b),yt=c.getFragmentShaderID(b);let ft=i.getRenderTarget(),Lt=i.state.buffers.depth.getReversed(),Ht=L.isInstancedMesh===!0,zt=L.isBatchedMesh===!0,Kt=!!b.map,st=!!b.matcap,xt=!!H,D=!!b.aoMap,Nt=!!b.lightMap,lt=!!b.bumpMap,wt=!!b.normalMap,ut=!!b.displacementMap,Ut=!!b.emissiveMap,St=!!b.metalnessMap,C=!!b.roughnessMap,A=b.anisotropy>0,k=b.clearcoat>0,q=b.dispersion>0,K=b.iridescence>0,Z=b.sheen>0,vt=b.transmission>0,gt=A&&!!b.anisotropyMap,Et=k&&!!b.clearcoatMap,qt=k&&!!b.clearcoatNormalMap,mt=k&&!!b.clearcoatRoughnessMap,Mt=K&&!!b.iridescenceMap,Wt=K&&!!b.iridescenceThicknessMap,Yt=Z&&!!b.sheenColorMap,Dt=Z&&!!b.sheenRoughnessMap,le=!!b.specularMap,Jt=!!b.specularColorMap,Pe=!!b.specularIntensityMap,G=vt&&!!b.transmissionMap,Rt=vt&&!!b.thicknessMap,et=!!b.gradientMap,ht=!!b.alphaMap,Pt=b.alphaTest>0,Ct=!!b.alphaHash,ee=!!b.extensions,Ke=as;b.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(Ke=i.toneMapping);let vn={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:dt,fragmentShader:Y,defines:b.defines,customVertexShaderID:ot,customFragmentShaderID:yt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:zt,batchingColor:zt&&L._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&L.instanceColor!==null,instancingMorph:Ht&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ft===null?i.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:gn,alphaToCoverage:!!b.alphaToCoverage,map:Kt,matcap:st,envMap:xt,envMapMode:xt&&H.mapping,envMapCubeUVHeight:O,aoMap:D,lightMap:Nt,bumpMap:lt,normalMap:wt,displacementMap:f&&ut,emissiveMap:Ut,normalMapObjectSpace:wt&&b.normalMapType===xg,normalMapTangentSpace:wt&&b.normalMapType===im,metalnessMap:St,roughnessMap:C,anisotropy:A,anisotropyMap:gt,clearcoat:k,clearcoatMap:Et,clearcoatNormalMap:qt,clearcoatRoughnessMap:mt,dispersion:q,iridescence:K,iridescenceMap:Mt,iridescenceThicknessMap:Wt,sheen:Z,sheenColorMap:Yt,sheenRoughnessMap:Dt,specularMap:le,specularColorMap:Jt,specularIntensityMap:Pe,transmission:vt,transmissionMap:G,thicknessMap:Rt,gradientMap:et,opaque:b.transparent===!1&&b.blending===Cr&&b.alphaToCoverage===!1,alphaMap:ht,alphaTest:Pt,alphaHash:Ct,combine:b.combine,mapUv:Kt&&v(b.map.channel),aoMapUv:D&&v(b.aoMap.channel),lightMapUv:Nt&&v(b.lightMap.channel),bumpMapUv:lt&&v(b.bumpMap.channel),normalMapUv:wt&&v(b.normalMap.channel),displacementMapUv:ut&&v(b.displacementMap.channel),emissiveMapUv:Ut&&v(b.emissiveMap.channel),metalnessMapUv:St&&v(b.metalnessMap.channel),roughnessMapUv:C&&v(b.roughnessMap.channel),anisotropyMapUv:gt&&v(b.anisotropyMap.channel),clearcoatMapUv:Et&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:qt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Yt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&v(b.sheenRoughnessMap.channel),specularMapUv:le&&v(b.specularMap.channel),specularColorMapUv:Jt&&v(b.specularColorMap.channel),specularIntensityMapUv:Pe&&v(b.specularIntensityMap.channel),transmissionMapUv:G&&v(b.transmissionMap.channel),thicknessMapUv:Rt&&v(b.thicknessMap.channel),alphaMapUv:ht&&v(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(wt||A),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!V.attributes.uv&&(Kt||ht),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Lt,skinning:L.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:ct,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ke,decodeVideoTexture:Kt&&b.map.isVideoTexture===!0&&oe.getTransfer(b.map.colorSpace)===Ee,decodeVideoTextureEmissive:Ut&&b.emissiveMap.isVideoTexture===!0&&oe.getTransfer(b.emissiveMap.colorSpace)===Ee,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Le,flipSided:b.side===an,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ee&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&b.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return vn.vertexUv1s=l.has(1),vn.vertexUv2s=l.has(2),vn.vertexUv3s=l.has(3),l.clear(),vn}function p(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)_.push(R),_.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(S(_,b),M(_,b),_.push(i.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function S(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function M(b,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let _=m[b.type],R;if(_){let P=gi[_];R=_i.clone(P.uniforms)}else R=b.uniforms;return R}function T(b,_){let R;for(let P=0,L=h.length;P<L;P++){let z=h[P];if(z.cacheKey===_){R=z,++R.usedTimes;break}}return R===void 0&&(R=new uM(i,_,b,r),h.push(R)),R}function x(b){if(--b.usedTimes===0){let _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function w(b){c.remove(b)}function E(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:T,releaseProgram:x,releaseShaderCache:w,programs:h,dispose:E}}function pM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function mM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function xp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,m,v,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),t++,p}function a(u,f,d,m,v,g){let p=o(u,f,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,m,v,g){let p=o(u,f,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||mM),n.length>1&&n.sort(f||xp),s.length>1&&s.sort(f||xp)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function gM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new vp,i.set(n,[o])):s>=r.length?(o=new vp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function xM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new At};break;case"SpotLight":e={position:new N,direction:new N,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function vM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var yM=0;function _M(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function MM(i){let t=new xM,e=vM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let s=new N,r=new Xt,o=new Xt;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,S=0,M=0,y=0,T=0,x=0,w=0;l.sort(_M);for(let b=0,_=l.length;b<_;b++){let R=l[b],P=R.color,L=R.intensity,z=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=P.r*L,u+=P.g*L,f+=P.b*L;else if(R.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(R.sh.coefficients[B],L);w++}else if(R.isDirectionalLight){let B=t.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let H=R.shadow,O=e.get(R);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=R.shadow.matrix,S++}n.directional[d]=B,d++}else if(R.isSpotLight){let B=t.get(R);B.position.setFromMatrixPosition(R.matrixWorld),B.color.copy(P).multiplyScalar(L),B.distance=z,B.coneCos=Math.cos(R.angle),B.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),B.decay=R.decay,n.spot[v]=B;let H=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,H.updateMatrices(R),R.castShadow&&x++),n.spotLightMatrix[v]=H.matrix,R.castShadow){let O=e.get(R);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=V,y++}v++}else if(R.isRectAreaLight){let B=t.get(R);B.color.copy(P).multiplyScalar(L),B.halfWidth.set(R.width*.5,0,0),B.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=B,g++}else if(R.isPointLight){let B=t.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),B.distance=R.distance,B.decay=R.decay,R.castShadow){let H=R.shadow,O=e.get(R);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,O.shadowCameraNear=H.camera.near,O.shadowCameraFar=H.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=R.shadow.matrix,M++}n.point[m]=B,m++}else if(R.isHemisphereLight){let B=t.get(R);B.skyColor.copy(R.color).multiplyScalar(L),B.groundColor.copy(R.groundColor).multiplyScalar(L),n.hemi[p]=B,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let E=n.hash;(E.directionalLength!==d||E.pointLength!==m||E.spotLength!==v||E.rectAreaLength!==g||E.hemiLength!==p||E.numDirectionalShadows!==S||E.numPointShadows!==M||E.numSpotShadows!==y||E.numSpotMaps!==T||E.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+T-x,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=w,E.directionalLength=d,E.pointLength=m,E.spotLength=v,E.rectAreaLength=g,E.hemiLength=p,E.numDirectionalShadows=S,E.numPointShadows=M,E.numSpotShadows=y,E.numSpotMaps=T,E.numLightProbes=w,n.version=yM++)}function c(l,h){let u=0,f=0,d=0,m=0,v=0,g=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){let M=l[p];if(M.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(M.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function yp(i){let t=new MM(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function bM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new yp(i),t.set(s,[a])):r>=o.length?(a=new yp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ou=class extends kn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=mg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},au=class extends kn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},wM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,SM=`uniform sampler2D shadow_pass;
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
}`;function EM(i,t,e){let n=new Bo,s=new at,r=new at,o=new me,a=new ou({depthPacking:gg}),c=new au,l={},h=e.maxTextureSize,u={[yi]:an,[an]:yi,[Le]:Le},f=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:wM,fragmentShader:SM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new ae;m.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new rt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zo;let p=this.type;this.render=function(x,w,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||x.length===0)return;let b=i.getRenderTarget(),_=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),P=i.state;P.setBlending(vi),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=p!==zi&&this.type===zi,z=p===zi&&this.type!==zi;for(let V=0,B=x.length;V<B;V++){let H=x[V],O=H.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let Q=O.getFrameExtents();if(s.multiply(Q),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,O.mapSize.y=r.y)),O.map===null||L===!0||z===!0){let nt=this.type!==zi?{minFilter:pn,magFilter:pn}:{};O.map!==null&&O.map.dispose(),O.map=new xn(s.x,s.y,nt),O.map.texture.name=H.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let tt=O.getViewportCount();for(let nt=0;nt<tt;nt++){let ct=O.getViewport(nt);o.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),P.viewport(o),O.updateMatrices(H,nt),n=O.getFrustum(),y(w,E,O.camera,H,this.type)}O.isPointLightShadow!==!0&&this.type===zi&&S(O,E),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(b,_,R)};function S(x,w){let E=t.update(v);f.defines.VSM_SAMPLES!==x.blurSamples&&(f.defines.VSM_SAMPLES=x.blurSamples,d.defines.VSM_SAMPLES=x.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new xn(s.x,s.y)),f.uniforms.shadow_pass.value=x.map.texture,f.uniforms.resolution.value=x.mapSize,f.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(w,null,E,f,v,null),d.uniforms.shadow_pass.value=x.mapPass.texture,d.uniforms.resolution.value=x.mapSize,d.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(w,null,E,d,v,null)}function M(x,w,E,b){let _=null,R=E.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(R!==void 0)_=R;else if(_=E.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let P=_.uuid,L=w.uuid,z=l[P];z===void 0&&(z={},l[P]=z);let V=z[L];V===void 0&&(V=_.clone(),z[L]=V,w.addEventListener("dispose",T)),_=V}if(_.visible=w.visible,_.wireframe=w.wireframe,b===zi?_.side=w.shadowSide!==null?w.shadowSide:w.side:_.side=w.shadowSide!==null?w.shadowSide:u[w.side],_.alphaMap=w.alphaMap,_.alphaTest=w.alphaTest,_.map=w.map,_.clipShadows=w.clipShadows,_.clippingPlanes=w.clippingPlanes,_.clipIntersection=w.clipIntersection,_.displacementMap=w.displacementMap,_.displacementScale=w.displacementScale,_.displacementBias=w.displacementBias,_.wireframeLinewidth=w.wireframeLinewidth,_.linewidth=w.linewidth,E.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let P=i.properties.get(_);P.light=E}return _}function y(x,w,E,b,_){if(x.visible===!1)return;if(x.layers.test(w.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&_===zi)&&(!x.frustumCulled||n.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,x.matrixWorld);let L=t.update(x),z=x.material;if(Array.isArray(z)){let V=L.groups;for(let B=0,H=V.length;B<H;B++){let O=V[B],Q=z[O.materialIndex];if(Q&&Q.visible){let tt=M(x,Q,b,_);x.onBeforeShadow(i,x,w,E,L,tt,O),i.renderBufferDirect(E,null,L,tt,x,O),x.onAfterShadow(i,x,w,E,L,tt,O)}}}else if(z.visible){let V=M(x,z,b,_);x.onBeforeShadow(i,x,w,E,L,V,null),i.renderBufferDirect(E,null,L,V,x,null),x.onAfterShadow(i,x,w,E,L,V,null)}}let P=x.children;for(let L=0,z=P.length;L<z;L++)y(P[L],w,E,b,_)}function T(x){x.target.removeEventListener("dispose",T);for(let E in l){let b=l[E],_=x.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}var TM={[dh]:ph,[mh]:vh,[gh]:yh,[Dr]:xh,[ph]:dh,[vh]:mh,[yh]:gh,[xh]:Dr};function AM(i,t){function e(){let G=!1,Rt=new me,et=null,ht=new me(0,0,0,0);return{setMask:function(Pt){et!==Pt&&!G&&(i.colorMask(Pt,Pt,Pt,Pt),et=Pt)},setLocked:function(Pt){G=Pt},setClear:function(Pt,Ct,ee,Ke,vn){vn===!0&&(Pt*=Ke,Ct*=Ke,ee*=Ke),Rt.set(Pt,Ct,ee,Ke),ht.equals(Rt)===!1&&(i.clearColor(Pt,Ct,ee,Ke),ht.copy(Rt))},reset:function(){G=!1,et=null,ht.set(-1,0,0,0)}}}function n(){let G=!1,Rt=!1,et=null,ht=null,Pt=null;return{setReversed:function(Ct){if(Rt!==Ct){let ee=t.get("EXT_clip_control");Rt?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);let Ke=Pt;Pt=null,this.setClear(Ke)}Rt=Ct},getReversed:function(){return Rt},setTest:function(Ct){Ct?ft(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(Ct){et!==Ct&&!G&&(i.depthMask(Ct),et=Ct)},setFunc:function(Ct){if(Rt&&(Ct=TM[Ct]),ht!==Ct){switch(Ct){case dh:i.depthFunc(i.NEVER);break;case ph:i.depthFunc(i.ALWAYS);break;case mh:i.depthFunc(i.LESS);break;case Dr:i.depthFunc(i.LEQUAL);break;case gh:i.depthFunc(i.EQUAL);break;case xh:i.depthFunc(i.GEQUAL);break;case vh:i.depthFunc(i.GREATER);break;case yh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=Ct}},setLocked:function(Ct){G=Ct},setClear:function(Ct){Pt!==Ct&&(Rt&&(Ct=1-Ct),i.clearDepth(Ct),Pt=Ct)},reset:function(){G=!1,et=null,ht=null,Pt=null,Rt=!1}}}function s(){let G=!1,Rt=null,et=null,ht=null,Pt=null,Ct=null,ee=null,Ke=null,vn=null;return{setTest:function(Re){G||(Re?ft(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(Re){Rt!==Re&&!G&&(i.stencilMask(Re),Rt=Re)},setFunc:function(Re,si,Ri){(et!==Re||ht!==si||Pt!==Ri)&&(i.stencilFunc(Re,si,Ri),et=Re,ht=si,Pt=Ri)},setOp:function(Re,si,Ri){(Ct!==Re||ee!==si||Ke!==Ri)&&(i.stencilOp(Re,si,Ri),Ct=Re,ee=si,Ke=Ri)},setLocked:function(Re){G=Re},setClear:function(Re){vn!==Re&&(i.clearStencil(Re),vn=Re)},reset:function(){G=!1,Rt=null,et=null,ht=null,Pt=null,Ct=null,ee=null,Ke=null,vn=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,S=null,M=null,y=null,T=null,x=null,w=new At(0,0,0),E=0,b=!1,_=null,R=null,P=null,L=null,z=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,H=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(O)[1]),B=H>=1):O.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),B=H>=2);let Q=null,tt={},nt=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),dt=new me().fromArray(nt),Y=new me().fromArray(ct);function ot(G,Rt,et,ht){let Pt=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(G,Ct),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<et;ee++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Rt,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(Rt+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return Ct}let yt={};yt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),yt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),yt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ft(i.DEPTH_TEST),o.setFunc(Dr),lt(!1),wt(Md),ft(i.CULL_FACE),D(vi);function ft(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function Lt(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function Ht(G,Rt){return u[G]!==Rt?(i.bindFramebuffer(G,Rt),u[G]=Rt,G===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Rt),G===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Rt),!0):!1}function zt(G,Rt){let et=d,ht=!1;if(G){et=f.get(Rt),et===void 0&&(et=[],f.set(Rt,et));let Pt=G.textures;if(et.length!==Pt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,ee=Pt.length;Ct<ee;Ct++)et[Ct]=i.COLOR_ATTACHMENT0+Ct;et.length=Pt.length,ht=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,ht=!0);ht&&i.drawBuffers(et)}function Kt(G){return m!==G?(i.useProgram(G),m=G,!0):!1}let st={[Bs]:i.FUNC_ADD,[Y0]:i.FUNC_SUBTRACT,[K0]:i.FUNC_REVERSE_SUBTRACT};st[Z0]=i.MIN,st[$0]=i.MAX;let xt={[J0]:i.ZERO,[j0]:i.ONE,[Q0]:i.SRC_COLOR,[uh]:i.SRC_ALPHA,[rg]:i.SRC_ALPHA_SATURATE,[ig]:i.DST_COLOR,[eg]:i.DST_ALPHA,[tg]:i.ONE_MINUS_SRC_COLOR,[fh]:i.ONE_MINUS_SRC_ALPHA,[sg]:i.ONE_MINUS_DST_COLOR,[ng]:i.ONE_MINUS_DST_ALPHA,[og]:i.CONSTANT_COLOR,[ag]:i.ONE_MINUS_CONSTANT_COLOR,[cg]:i.CONSTANT_ALPHA,[lg]:i.ONE_MINUS_CONSTANT_ALPHA};function D(G,Rt,et,ht,Pt,Ct,ee,Ke,vn,Re){if(G===vi){v===!0&&(Lt(i.BLEND),v=!1);return}if(v===!1&&(ft(i.BLEND),v=!0),G!==q0){if(G!==g||Re!==b){if((p!==Bs||y!==Bs)&&(i.blendEquation(i.FUNC_ADD),p=Bs,y=Bs),Re)switch(G){case Cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mn:i.blendFunc(i.ONE,i.ONE);break;case bd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case bd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}S=null,M=null,T=null,x=null,w.set(0,0,0),E=0,g=G,b=Re}return}Pt=Pt||Rt,Ct=Ct||et,ee=ee||ht,(Rt!==p||Pt!==y)&&(i.blendEquationSeparate(st[Rt],st[Pt]),p=Rt,y=Pt),(et!==S||ht!==M||Ct!==T||ee!==x)&&(i.blendFuncSeparate(xt[et],xt[ht],xt[Ct],xt[ee]),S=et,M=ht,T=Ct,x=ee),(Ke.equals(w)===!1||vn!==E)&&(i.blendColor(Ke.r,Ke.g,Ke.b,vn),w.copy(Ke),E=vn),g=G,b=!1}function Nt(G,Rt){G.side===Le?Lt(i.CULL_FACE):ft(i.CULL_FACE);let et=G.side===an;Rt&&(et=!et),lt(et),G.blending===Cr&&G.transparent===!1?D(vi):D(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let ht=G.stencilWrite;a.setTest(ht),ht&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ut(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(G){_!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),_=G)}function wt(G){G!==W0?(ft(i.CULL_FACE),G!==R&&(G===Md?i.cullFace(i.BACK):G===X0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),R=G}function ut(G){G!==P&&(B&&i.lineWidth(G),P=G)}function Ut(G,Rt,et){G?(ft(i.POLYGON_OFFSET_FILL),(L!==Rt||z!==et)&&(i.polygonOffset(Rt,et),L=Rt,z=et)):Lt(i.POLYGON_OFFSET_FILL)}function St(G){G?ft(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function C(G){G===void 0&&(G=i.TEXTURE0+V-1),Q!==G&&(i.activeTexture(G),Q=G)}function A(G,Rt,et){et===void 0&&(Q===null?et=i.TEXTURE0+V-1:et=Q);let ht=tt[et];ht===void 0&&(ht={type:void 0,texture:void 0},tt[et]=ht),(ht.type!==G||ht.texture!==Rt)&&(Q!==et&&(i.activeTexture(et),Q=et),i.bindTexture(G,Rt||yt[G]),ht.type=G,ht.texture=Rt)}function k(){let G=tt[Q];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function vt(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function gt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Et(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function qt(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function mt(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Mt(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Wt(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Yt(G){dt.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),dt.copy(G))}function Dt(G){Y.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Y.copy(G))}function le(G,Rt){let et=l.get(Rt);et===void 0&&(et=new WeakMap,l.set(Rt,et));let ht=et.get(G);ht===void 0&&(ht=i.getUniformBlockIndex(Rt,G.name),et.set(G,ht))}function Jt(G,Rt){let ht=l.get(Rt).get(G);c.get(Rt)!==ht&&(i.uniformBlockBinding(Rt,ht,G.__bindingPointIndex),c.set(Rt,ht))}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,tt={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,S=null,M=null,y=null,T=null,x=null,w=new At(0,0,0),E=0,b=!1,_=null,R=null,P=null,L=null,z=null,dt.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ft,disable:Lt,bindFramebuffer:Ht,drawBuffers:zt,useProgram:Kt,setBlending:D,setMaterial:Nt,setFlipSided:lt,setCullFace:wt,setLineWidth:ut,setPolygonOffset:Ut,setScissorTest:St,activeTexture:C,bindTexture:A,unbindTexture:k,compressedTexImage2D:q,compressedTexImage3D:K,texImage2D:Mt,texImage3D:Wt,updateUBOMapping:le,uniformBlockBinding:Jt,texStorage2D:qt,texStorage3D:mt,texSubImage2D:Z,texSubImage3D:vt,compressedTexSubImage2D:gt,compressedTexSubImage3D:Et,scissor:Yt,viewport:Dt,reset:Pe}}function _p(i,t,e,n){let s=RM(n);switch(e){case $p:return i*t;case jp:return i*t;case Qp:return i*t*2;case Vu:return i*t/s.components*s.byteLength;case Wu:return i*t/s.components*s.byteLength;case tm:return i*t*2/s.components*s.byteLength;case Xu:return i*t*2/s.components*s.byteLength;case Jp:return i*t*3/s.components*s.byteLength;case qn:return i*t*4/s.components*s.byteLength;case qu:return i*t*4/s.components*s.byteLength;case Ya:case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Za:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wh:case Eh:return Math.max(i,16)*Math.max(t,8)/4;case bh:case Sh:return Math.max(i,8)*Math.max(t,8)/2;case Th:case Ah:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ch:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ih:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ph:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Lh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Uh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case zh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case kh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Hh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ja:case Vh:case Wh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case em:case Xh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case qh:case Yh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function RM(i){switch(i){case Kn:case Yp:return{byteLength:1,components:1};case Oo:case Kp:case Hn:return{byteLength:2,components:1};case Hu:case Gu:return{byteLength:2,components:4};case Ws:case Bu:case hi:return{byteLength:4,components:1};case Zp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function CM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function m(C,A){return d?new OffscreenCanvas(C,A):ko("canvas")}function v(C,A,k){let q=1,K=St(C);if((K.width>k||K.height>k)&&(q=k/Math.max(K.width,K.height)),q<1)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!="undefined"&&C instanceof VideoFrame){let Z=Math.floor(q*K.width),vt=Math.floor(q*K.height);u===void 0&&(u=m(Z,vt));let gt=A?m(Z,vt):u;return gt.width=Z,gt.height=vt,gt.getContext("2d").drawImage(C,0,0,Z,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+Z+"x"+vt+")."),gt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,A,k,q,K=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=A;if(A===i.RED&&(k===i.FLOAT&&(Z=i.R32F),k===i.HALF_FLOAT&&(Z=i.R16F),k===i.UNSIGNED_BYTE&&(Z=i.R8)),A===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.R8UI),k===i.UNSIGNED_SHORT&&(Z=i.R16UI),k===i.UNSIGNED_INT&&(Z=i.R32UI),k===i.BYTE&&(Z=i.R8I),k===i.SHORT&&(Z=i.R16I),k===i.INT&&(Z=i.R32I)),A===i.RG&&(k===i.FLOAT&&(Z=i.RG32F),k===i.HALF_FLOAT&&(Z=i.RG16F),k===i.UNSIGNED_BYTE&&(Z=i.RG8)),A===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RG8UI),k===i.UNSIGNED_SHORT&&(Z=i.RG16UI),k===i.UNSIGNED_INT&&(Z=i.RG32UI),k===i.BYTE&&(Z=i.RG8I),k===i.SHORT&&(Z=i.RG16I),k===i.INT&&(Z=i.RG32I)),A===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),k===i.UNSIGNED_INT&&(Z=i.RGB32UI),k===i.BYTE&&(Z=i.RGB8I),k===i.SHORT&&(Z=i.RGB16I),k===i.INT&&(Z=i.RGB32I)),A===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),k===i.UNSIGNED_INT&&(Z=i.RGBA32UI),k===i.BYTE&&(Z=i.RGBA8I),k===i.SHORT&&(Z=i.RGBA16I),k===i.INT&&(Z=i.RGBA32I)),A===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),A===i.RGBA){let vt=K?Pc:oe.getTransfer(q);k===i.FLOAT&&(Z=i.RGBA32F),k===i.HALF_FLOAT&&(Z=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Z=vt===Ee?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function y(C,A){let k;return C?A===null||A===Ws||A===zr?k=i.DEPTH24_STENCIL8:A===hi?k=i.DEPTH32F_STENCIL8:A===Oo&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ws||A===zr?k=i.DEPTH_COMPONENT24:A===hi?k=i.DEPTH_COMPONENT32F:A===Oo&&(k=i.DEPTH_COMPONENT16),k}function T(C,A){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==pn&&C.minFilter!==Cn?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function x(C){let A=C.target;A.removeEventListener("dispose",x),E(A),A.isVideoTexture&&h.delete(A)}function w(C){let A=C.target;A.removeEventListener("dispose",w),_(A)}function E(C){let A=n.get(C);if(A.__webglInit===void 0)return;let k=C.source,q=f.get(k);if(q){let K=q[A.__cacheKey];K.usedTimes--,K.usedTimes===0&&b(C),Object.keys(q).length===0&&f.delete(k)}n.remove(C)}function b(C){let A=n.get(C);i.deleteTexture(A.__webglTexture);let k=C.source,q=f.get(k);delete q[A.__cacheKey],o.memory.textures--}function _(C){let A=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(A.__webglFramebuffer[q]))for(let K=0;K<A.__webglFramebuffer[q].length;K++)i.deleteFramebuffer(A.__webglFramebuffer[q][K]);else i.deleteFramebuffer(A.__webglFramebuffer[q]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[q])}else{if(Array.isArray(A.__webglFramebuffer))for(let q=0;q<A.__webglFramebuffer.length;q++)i.deleteFramebuffer(A.__webglFramebuffer[q]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let q=0;q<A.__webglColorRenderbuffer.length;q++)A.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[q]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let k=C.textures;for(let q=0,K=k.length;q<K;q++){let Z=n.get(k[q]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(k[q])}n.remove(C)}let R=0;function P(){R=0}function L(){let C=R;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),R+=1,C}function z(C){let A=[];return A.push(C.wrapS),A.push(C.wrapT),A.push(C.wrapR||0),A.push(C.magFilter),A.push(C.minFilter),A.push(C.anisotropy),A.push(C.internalFormat),A.push(C.format),A.push(C.type),A.push(C.generateMipmaps),A.push(C.premultiplyAlpha),A.push(C.flipY),A.push(C.unpackAlignment),A.push(C.colorSpace),A.join()}function V(C,A){let k=n.get(C);if(C.isVideoTexture&&ut(C),C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){let q=C.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(k,C,A);return}}e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+A)}function B(C,A){let k=n.get(C);if(C.version>0&&k.__version!==C.version){Y(k,C,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+A)}function H(C,A){let k=n.get(C);if(C.version>0&&k.__version!==C.version){Y(k,C,A);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+A)}function O(C,A){let k=n.get(C);if(C.version>0&&k.__version!==C.version){ot(k,C,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+A)}let Q={[Hi]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[Vs]:i.MIRRORED_REPEAT},tt={[pn]:i.NEAREST,[ku]:i.NEAREST_MIPMAP_NEAREST,[Tr]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[Lo]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},nt={[vg]:i.NEVER,[Sg]:i.ALWAYS,[yg]:i.LESS,[sm]:i.LEQUAL,[_g]:i.EQUAL,[wg]:i.GEQUAL,[Mg]:i.GREATER,[bg]:i.NOTEQUAL};function ct(C,A){if(A.type===hi&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Cn||A.magFilter===Lo||A.magFilter===Tr||A.magFilter===xi||A.minFilter===Cn||A.minFilter===Lo||A.minFilter===Tr||A.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Q[A.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Q[A.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Q[A.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,tt[A.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,tt[A.minFilter]),A.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,nt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===pn||A.minFilter!==Tr&&A.minFilter!==xi||A.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function dt(C,A){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",x));let q=A.source,K=f.get(q);K===void 0&&(K={},f.set(q,K));let Z=z(A);if(Z!==C.__cacheKey){K[Z]===void 0&&(K[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),K[Z].usedTimes++;let vt=K[C.__cacheKey];vt!==void 0&&(K[C.__cacheKey].usedTimes--,vt.usedTimes===0&&b(A)),C.__cacheKey=Z,C.__webglTexture=K[Z].texture}return k}function Y(C,A,k){let q=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(q=i.TEXTURE_3D);let K=dt(C,A),Z=A.source;e.bindTexture(q,C.__webglTexture,i.TEXTURE0+k);let vt=n.get(Z);if(Z.version!==vt.__version||K===!0){e.activeTexture(i.TEXTURE0+k);let gt=oe.getPrimaries(oe.workingColorSpace),Et=A.colorSpace===rs?null:oe.getPrimaries(A.colorSpace),qt=A.colorSpace===rs||gt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let mt=v(A.image,!1,s.maxTextureSize);mt=Ut(A,mt);let Mt=r.convert(A.format,A.colorSpace),Wt=r.convert(A.type),Yt=M(A.internalFormat,Mt,Wt,A.colorSpace,A.isVideoTexture);ct(q,A);let Dt,le=A.mipmaps,Jt=A.isVideoTexture!==!0,Pe=vt.__version===void 0||K===!0,G=Z.dataReady,Rt=T(A,mt);if(A.isDepthTexture)Yt=y(A.format===Fr,A.type),Pe&&(Jt?e.texStorage2D(i.TEXTURE_2D,1,Yt,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,Yt,mt.width,mt.height,0,Mt,Wt,null));else if(A.isDataTexture)if(le.length>0){Jt&&Pe&&e.texStorage2D(i.TEXTURE_2D,Rt,Yt,le[0].width,le[0].height);for(let et=0,ht=le.length;et<ht;et++)Dt=le[et],Jt?G&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Dt.width,Dt.height,Mt,Wt,Dt.data):e.texImage2D(i.TEXTURE_2D,et,Yt,Dt.width,Dt.height,0,Mt,Wt,Dt.data);A.generateMipmaps=!1}else Jt?(Pe&&e.texStorage2D(i.TEXTURE_2D,Rt,Yt,mt.width,mt.height),G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt.width,mt.height,Mt,Wt,mt.data)):e.texImage2D(i.TEXTURE_2D,0,Yt,mt.width,mt.height,0,Mt,Wt,mt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Jt&&Pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Yt,le[0].width,le[0].height,mt.depth);for(let et=0,ht=le.length;et<ht;et++)if(Dt=le[et],A.format!==qn)if(Mt!==null)if(Jt){if(G)if(A.layerUpdates.size>0){let Pt=_p(Dt.width,Dt.height,A.format,A.type);for(let Ct of A.layerUpdates){let ee=Dt.data.subarray(Ct*Pt/Dt.data.BYTES_PER_ELEMENT,(Ct+1)*Pt/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,Ct,Dt.width,Dt.height,1,Mt,ee)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Dt.width,Dt.height,mt.depth,Mt,Dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,Yt,Dt.width,Dt.height,mt.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Jt?G&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Dt.width,Dt.height,mt.depth,Mt,Wt,Dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,Yt,Dt.width,Dt.height,mt.depth,0,Mt,Wt,Dt.data)}else{Jt&&Pe&&e.texStorage2D(i.TEXTURE_2D,Rt,Yt,le[0].width,le[0].height);for(let et=0,ht=le.length;et<ht;et++)Dt=le[et],A.format!==qn?Mt!==null?Jt?G&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,Dt.width,Dt.height,Mt,Dt.data):e.compressedTexImage2D(i.TEXTURE_2D,et,Yt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?G&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Dt.width,Dt.height,Mt,Wt,Dt.data):e.texImage2D(i.TEXTURE_2D,et,Yt,Dt.width,Dt.height,0,Mt,Wt,Dt.data)}else if(A.isDataArrayTexture)if(Jt){if(Pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Yt,mt.width,mt.height,mt.depth),G)if(A.layerUpdates.size>0){let et=_p(mt.width,mt.height,A.format,A.type);for(let ht of A.layerUpdates){let Pt=mt.data.subarray(ht*et/mt.data.BYTES_PER_ELEMENT,(ht+1)*et/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,mt.width,mt.height,1,Mt,Wt,Pt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Mt,Wt,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Yt,mt.width,mt.height,mt.depth,0,Mt,Wt,mt.data);else if(A.isData3DTexture)Jt?(Pe&&e.texStorage3D(i.TEXTURE_3D,Rt,Yt,mt.width,mt.height,mt.depth),G&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Mt,Wt,mt.data)):e.texImage3D(i.TEXTURE_3D,0,Yt,mt.width,mt.height,mt.depth,0,Mt,Wt,mt.data);else if(A.isFramebufferTexture){if(Pe)if(Jt)e.texStorage2D(i.TEXTURE_2D,Rt,Yt,mt.width,mt.height);else{let et=mt.width,ht=mt.height;for(let Pt=0;Pt<Rt;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,Yt,et,ht,0,Mt,Wt,null),et>>=1,ht>>=1}}else if(le.length>0){if(Jt&&Pe){let et=St(le[0]);e.texStorage2D(i.TEXTURE_2D,Rt,Yt,et.width,et.height)}for(let et=0,ht=le.length;et<ht;et++)Dt=le[et],Jt?G&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Mt,Wt,Dt):e.texImage2D(i.TEXTURE_2D,et,Yt,Mt,Wt,Dt);A.generateMipmaps=!1}else if(Jt){if(Pe){let et=St(mt);e.texStorage2D(i.TEXTURE_2D,Rt,Yt,et.width,et.height)}G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Wt,mt)}else e.texImage2D(i.TEXTURE_2D,0,Yt,Mt,Wt,mt);g(A)&&p(q),vt.__version=Z.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function ot(C,A,k){if(A.image.length!==6)return;let q=dt(C,A),K=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+k);let Z=n.get(K);if(K.version!==Z.__version||q===!0){e.activeTexture(i.TEXTURE0+k);let vt=oe.getPrimaries(oe.workingColorSpace),gt=A.colorSpace===rs?null:oe.getPrimaries(A.colorSpace),Et=A.colorSpace===rs||vt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let qt=A.isCompressedTexture||A.image[0].isCompressedTexture,mt=A.image[0]&&A.image[0].isDataTexture,Mt=[];for(let ht=0;ht<6;ht++)!qt&&!mt?Mt[ht]=v(A.image[ht],!0,s.maxCubemapSize):Mt[ht]=mt?A.image[ht].image:A.image[ht],Mt[ht]=Ut(A,Mt[ht]);let Wt=Mt[0],Yt=r.convert(A.format,A.colorSpace),Dt=r.convert(A.type),le=M(A.internalFormat,Yt,Dt,A.colorSpace),Jt=A.isVideoTexture!==!0,Pe=Z.__version===void 0||q===!0,G=K.dataReady,Rt=T(A,Wt);ct(i.TEXTURE_CUBE_MAP,A);let et;if(qt){Jt&&Pe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,le,Wt.width,Wt.height);for(let ht=0;ht<6;ht++){et=Mt[ht].mipmaps;for(let Pt=0;Pt<et.length;Pt++){let Ct=et[Pt];A.format!==qn?Yt!==null?Jt?G&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Pt,0,0,Ct.width,Ct.height,Yt,Ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Pt,le,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Pt,0,0,Ct.width,Ct.height,Yt,Dt,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Pt,le,Ct.width,Ct.height,0,Yt,Dt,Ct.data)}}}else{if(et=A.mipmaps,Jt&&Pe){et.length>0&&Rt++;let ht=St(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,le,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(mt){Jt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Mt[ht].width,Mt[ht].height,Yt,Dt,Mt[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,le,Mt[ht].width,Mt[ht].height,0,Yt,Dt,Mt[ht].data);for(let Pt=0;Pt<et.length;Pt++){let ee=et[Pt].image[ht].image;Jt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Pt+1,0,0,ee.width,ee.height,Yt,Dt,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Pt+1,le,ee.width,ee.height,0,Yt,Dt,ee.data)}}else{Jt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Yt,Dt,Mt[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,le,Yt,Dt,Mt[ht]);for(let Pt=0;Pt<et.length;Pt++){let Ct=et[Pt];Jt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Pt+1,0,0,Yt,Dt,Ct.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Pt+1,le,Yt,Dt,Ct.image[ht])}}}g(A)&&p(i.TEXTURE_CUBE_MAP),Z.__version=K.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function yt(C,A,k,q,K,Z){let vt=r.convert(k.format,k.colorSpace),gt=r.convert(k.type),Et=M(k.internalFormat,vt,gt,k.colorSpace),qt=n.get(A),mt=n.get(k);if(mt.__renderTarget=A,!qt.__hasExternalTextures){let Mt=Math.max(1,A.width>>Z),Wt=Math.max(1,A.height>>Z);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,Z,Et,Mt,Wt,A.depth,0,vt,gt,null):e.texImage2D(K,Z,Et,Mt,Wt,0,vt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),wt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,K,mt.__webglTexture,0,lt(A)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,K,mt.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(C,A,k){if(i.bindRenderbuffer(i.RENDERBUFFER,C),A.depthBuffer){let q=A.depthTexture,K=q&&q.isDepthTexture?q.type:null,Z=y(A.stencilBuffer,K),vt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=lt(A);wt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,Z,A.width,A.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,Z,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Z,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,C)}else{let q=A.textures;for(let K=0;K<q.length;K++){let Z=q[K],vt=r.convert(Z.format,Z.colorSpace),gt=r.convert(Z.type),Et=M(Z.internalFormat,vt,gt,Z.colorSpace),qt=lt(A);k&&wt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,Et,A.width,A.height):wt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,Et,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Et,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(C,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(A.depthTexture);q.__renderTarget=A,(!q.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),V(A.depthTexture,0);let K=q.__webglTexture,Z=lt(A);if(A.depthTexture.format===Ir)wt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(A.depthTexture.format===Fr)wt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Ht(C){let A=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==C.depthTexture){let q=C.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),q){let K=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,q.removeEventListener("dispose",K)};q.addEventListener("dispose",K),A.__depthDisposeCallback=K}A.__boundDepthTexture=q}if(C.depthTexture&&!A.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Lt(A.__webglFramebuffer,C)}else if(k){A.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[q]),A.__webglDepthbuffer[q]===void 0)A.__webglDepthbuffer[q]=i.createRenderbuffer(),ft(A.__webglDepthbuffer[q],C,!1);else{let K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=A.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ft(A.__webglDepthbuffer,C,!1);else{let q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,K)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(C,A,k){let q=n.get(C);A!==void 0&&yt(q.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Ht(C)}function Kt(C){let A=C.texture,k=n.get(C),q=n.get(A);C.addEventListener("dispose",w);let K=C.textures,Z=C.isWebGLCubeRenderTarget===!0,vt=K.length>1;if(vt||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=A.version,o.memory.textures++),Z){k.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(A.mipmaps&&A.mipmaps.length>0){k.__webglFramebuffer[gt]=[];for(let Et=0;Et<A.mipmaps.length;Et++)k.__webglFramebuffer[gt][Et]=i.createFramebuffer()}else k.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){k.__webglFramebuffer=[];for(let gt=0;gt<A.mipmaps.length;gt++)k.__webglFramebuffer[gt]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(vt)for(let gt=0,Et=K.length;gt<Et;gt++){let qt=n.get(K[gt]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&wt(C)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let gt=0;gt<K.length;gt++){let Et=K[gt];k.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[gt]);let qt=r.convert(Et.format,Et.colorSpace),mt=r.convert(Et.type),Mt=M(Et.internalFormat,qt,mt,Et.colorSpace,C.isXRRenderTarget===!0),Wt=lt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,Mt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,k.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),ft(k.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),ct(i.TEXTURE_CUBE_MAP,A);for(let gt=0;gt<6;gt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Et=0;Et<A.mipmaps.length;Et++)yt(k.__webglFramebuffer[gt][Et],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Et);else yt(k.__webglFramebuffer[gt],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);g(A)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let gt=0,Et=K.length;gt<Et;gt++){let qt=K[gt],mt=n.get(qt);e.bindTexture(i.TEXTURE_2D,mt.__webglTexture),ct(i.TEXTURE_2D,qt),yt(k.__webglFramebuffer,C,qt,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,0),g(qt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(gt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,q.__webglTexture),ct(gt,A),A.mipmaps&&A.mipmaps.length>0)for(let Et=0;Et<A.mipmaps.length;Et++)yt(k.__webglFramebuffer[Et],C,A,i.COLOR_ATTACHMENT0,gt,Et);else yt(k.__webglFramebuffer,C,A,i.COLOR_ATTACHMENT0,gt,0);g(A)&&p(gt),e.unbindTexture()}C.depthBuffer&&Ht(C)}function st(C){let A=C.textures;for(let k=0,q=A.length;k<q;k++){let K=A[k];if(g(K)){let Z=S(C),vt=n.get(K).__webglTexture;e.bindTexture(Z,vt),p(Z),e.unbindTexture()}}}let xt=[],D=[];function Nt(C){if(C.samples>0){if(wt(C)===!1){let A=C.textures,k=C.width,q=C.height,K=i.COLOR_BUFFER_BIT,Z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(C),gt=A.length>1;if(gt)for(let Et=0;Et<A.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Et=0;Et<A.length;Et++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Et]);let qt=n.get(A[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,k,q,0,0,k,q,K,i.NEAREST),c===!0&&(xt.length=0,D.length=0,xt.push(i.COLOR_ATTACHMENT0+Et),C.depthBuffer&&C.resolveDepthBuffer===!1&&(xt.push(Z),D.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let Et=0;Et<A.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Et]);let qt=n.get(A[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let A=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function lt(C){return Math.min(s.maxSamples,C.samples)}function wt(C){let A=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ut(C){let A=o.render.frame;h.get(C)!==A&&(h.set(C,A),C.update())}function Ut(C,A){let k=C.colorSpace,q=C.format,K=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==gn&&k!==rs&&(oe.getTransfer(k)===Ee?(q!==qn||K!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),A}function St(C){return typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame!="undefined"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=P,this.setTexture2D=V,this.setTexture2DArray=B,this.setTexture3D=H,this.setTextureCube=O,this.rebindTextures=zt,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=wt}function IM(i,t){function e(n,s=rs){let r,o=oe.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===Hu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yp)return i.BYTE;if(n===Kp)return i.SHORT;if(n===Oo)return i.UNSIGNED_SHORT;if(n===Bu)return i.INT;if(n===Ws)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===Hn)return i.HALF_FLOAT;if(n===$p)return i.ALPHA;if(n===Jp)return i.RGB;if(n===qn)return i.RGBA;if(n===jp)return i.LUMINANCE;if(n===Qp)return i.LUMINANCE_ALPHA;if(n===Ir)return i.DEPTH_COMPONENT;if(n===Fr)return i.DEPTH_STENCIL;if(n===Vu)return i.RED;if(n===Wu)return i.RED_INTEGER;if(n===tm)return i.RG;if(n===Xu)return i.RG_INTEGER;if(n===qu)return i.RGBA_INTEGER;if(n===Ya||n===Ka||n===Za||n===$a)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bh||n===wh||n===Sh||n===Eh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Eh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Th||n===Ah||n===Rh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Th||n===Ah)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ch||n===Ih||n===Ph||n===Lh||n===Dh||n===Nh||n===Uh||n===zh||n===Fh||n===Oh||n===kh||n===Bh||n===Hh||n===Gh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ch)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ih)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ph)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ja||n===Vh||n===Wh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ja)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===em||n===Xh||n===qh||n===Yh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ja)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var cu=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},he=class extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}},PM={type:"move"},Uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(PM)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new he;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},LM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,DM=`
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

}`,lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new cn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ue({vertexShader:LM,fragmentShader:DM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new rt(new De(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hu=class extends ls{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,v=new lu,g=e.getContextAttributes(),p=null,S=null,M=[],y=[],T=new at,x=null,w=new on;w.viewport=new me;let E=new on;E.viewport=new me;let b=[w,E],_=new cu,R=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ot=M[Y];return ot===void 0&&(ot=new Uo,M[Y]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Y){let ot=M[Y];return ot===void 0&&(ot=new Uo,M[Y]=ot),ot.getGripSpace()},this.getHand=function(Y){let ot=M[Y];return ot===void 0&&(ot=new Uo,M[Y]=ot),ot.getHandSpace()};function L(Y){let ot=y.indexOf(Y.inputSource);if(ot===-1)return;let yt=M[ot];yt!==void 0&&(yt.update(Y.inputSource,Y.frame,l||o),yt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",V);for(let Y=0;Y<M.length;Y++){let ot=y[Y];ot!==null&&(y[Y]=null,M[Y].disconnect(ot))}R=null,P=null,v.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,S=null,dt.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",z),s.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){let ot={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new xn(d.framebufferWidth,d.framebufferHeight,{format:qn,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ot=null,yt=null,ft=null;g.depth&&(ft=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=g.stencil?Fr:Ir,yt=g.stencil?zr:Ws);let Lt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Lt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new xn(f.textureWidth,f.textureHeight,{format:qn,type:Kn,depthTexture:new oc(f.textureWidth,f.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),dt.setContext(s),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(Y){for(let ot=0;ot<Y.removed.length;ot++){let yt=Y.removed[ot],ft=y.indexOf(yt);ft>=0&&(y[ft]=null,M[ft].disconnect(yt))}for(let ot=0;ot<Y.added.length;ot++){let yt=Y.added[ot],ft=y.indexOf(yt);if(ft===-1){for(let Ht=0;Ht<M.length;Ht++)if(Ht>=y.length){y.push(yt),ft=Ht;break}else if(y[Ht]===null){y[Ht]=yt,ft=Ht;break}if(ft===-1)break}let Lt=M[ft];Lt&&Lt.connect(yt)}}let B=new N,H=new N;function O(Y,ot,yt){B.setFromMatrixPosition(ot.matrixWorld),H.setFromMatrixPosition(yt.matrixWorld);let ft=B.distanceTo(H),Lt=ot.projectionMatrix.elements,Ht=yt.projectionMatrix.elements,zt=Lt[14]/(Lt[10]-1),Kt=Lt[14]/(Lt[10]+1),st=(Lt[9]+1)/Lt[5],xt=(Lt[9]-1)/Lt[5],D=(Lt[8]-1)/Lt[0],Nt=(Ht[8]+1)/Ht[0],lt=zt*D,wt=zt*Nt,ut=ft/(-D+Nt),Ut=ut*-D;if(ot.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ut),Y.translateZ(ut),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Lt[10]===-1)Y.projectionMatrix.copy(ot.projectionMatrix),Y.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let St=zt+ut,C=Kt+ut,A=lt-Ut,k=wt+(ft-Ut),q=st*Kt/C*St,K=xt*Kt/C*St;Y.projectionMatrix.makePerspective(A,k,q,K,St,C),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Q(Y,ot){ot===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ot.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ot=Y.near,yt=Y.far;v.texture!==null&&(v.depthNear>0&&(ot=v.depthNear),v.depthFar>0&&(yt=v.depthFar)),_.near=E.near=w.near=ot,_.far=E.far=w.far=yt,(R!==_.near||P!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),R=_.near,P=_.far),w.layers.mask=Y.layers.mask|2,E.layers.mask=Y.layers.mask|4,_.layers.mask=w.layers.mask|E.layers.mask;let ft=Y.parent,Lt=_.cameras;Q(_,ft);for(let Ht=0;Ht<Lt.length;Ht++)Q(Lt[Ht],ft);Lt.length===2?O(_,w,E):_.projectionMatrix.copy(w.projectionMatrix),tt(Y,_,ft)};function tt(Y,ot,yt){yt===null?Y.matrix.copy(ot.matrixWorld):(Y.matrix.copy(yt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ot.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ot.projectionMatrix),Y.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Br*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let nt=null;function ct(Y,ot){if(h=ot.getViewerPose(l||o),m=ot,h!==null){let yt=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let ft=!1;yt.length!==_.cameras.length&&(_.cameras.length=0,ft=!0);for(let Ht=0;Ht<yt.length;Ht++){let zt=yt[Ht],Kt=null;if(d!==null)Kt=d.getViewport(zt);else{let xt=u.getViewSubImage(f,zt);Kt=xt.viewport,Ht===0&&(t.setRenderTargetTextures(S,xt.colorTexture,f.ignoreDepthValues?void 0:xt.depthStencilTexture),t.setRenderTarget(S))}let st=b[Ht];st===void 0&&(st=new on,st.layers.enable(Ht),st.viewport=new me,b[Ht]=st),st.matrix.fromArray(zt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(zt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),Ht===0&&(_.matrix.copy(st.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ft===!0&&_.cameras.push(st)}let Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")){let Ht=u.getDepthInformation(yt[0]);Ht&&Ht.isValid&&Ht.texture&&v.init(t,Ht,s.renderState)}}for(let yt=0;yt<M.length;yt++){let ft=y[yt],Lt=M[yt];ft!==null&&Lt!==void 0&&Lt.update(ft,ot,l||o)}nt&&nt(Y,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),m=null}let dt=new cm;dt.setAnimationLoop(ct),this.setAnimationLoop=function(Y){nt=Y},this.dispose=function(){}}},Os=new ln,NM=new Xt;function UM(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,am(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,S,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,S,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===an&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===an&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let S=t.get(p),M=S.envMap,y=S.envMapRotation;M&&(g.envMap.value=M,Os.copy(y),Os.x*=-1,Os.y*=-1,Os.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),g.envMapRotation.value.setFromMatrix4(NM.makeRotationFromEuler(Os)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,S,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let S=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zM(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,M){let y=M.program;n.uniformBlockBinding(S,y)}function l(S,M){let y=s[S.id];y===void 0&&(m(S),y=h(S),s[S.id]=y,S.addEventListener("dispose",g));let T=M.program;n.updateUBOMapping(S,T);let x=t.render.frame;r[S.id]!==x&&(f(S),r[S.id]=x)}function h(S){let M=u();S.__bindingPointIndex=M;let y=i.createBuffer(),T=S.__size,x=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,T,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let M=s[S.id],y=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let x=0,w=y.length;x<w;x++){let E=Array.isArray(y[x])?y[x]:[y[x]];for(let b=0,_=E.length;b<_;b++){let R=E[b];if(d(R,x,b,T)===!0){let P=R.__offset,L=Array.isArray(R.value)?R.value:[R.value],z=0;for(let V=0;V<L.length;V++){let B=L[V],H=v(B);typeof B=="number"||typeof B=="boolean"?(R.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,P+z,R.__data)):B.isMatrix3?(R.__data[0]=B.elements[0],R.__data[1]=B.elements[1],R.__data[2]=B.elements[2],R.__data[3]=0,R.__data[4]=B.elements[3],R.__data[5]=B.elements[4],R.__data[6]=B.elements[5],R.__data[7]=0,R.__data[8]=B.elements[6],R.__data[9]=B.elements[7],R.__data[10]=B.elements[8],R.__data[11]=0):(B.toArray(R.__data,z),z+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,M,y,T){let x=S.value,w=M+"_"+y;if(T[w]===void 0)return typeof x=="number"||typeof x=="boolean"?T[w]=x:T[w]=x.clone(),!0;{let E=T[w];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return T[w]=x,!0}else if(E.equals(x)===!1)return E.copy(x),!0}return!1}function m(S){let M=S.uniforms,y=0,T=16;for(let w=0,E=M.length;w<E;w++){let b=Array.isArray(M[w])?M[w]:[M[w]];for(let _=0,R=b.length;_<R;_++){let P=b[_],L=Array.isArray(P.value)?P.value:[P.value];for(let z=0,V=L.length;z<V;z++){let B=L[z],H=v(B),O=y%T,Q=O%H.boundary,tt=O+Q;y+=Q,tt!==0&&T-tt<H.storage&&(y+=T-tt),P.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=H.storage}}}let x=y%T;return x>0&&(y+=T-x),S.__size=y,S.__cache={},this}function v(S){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function g(S){let M=S.target;M.removeEventListener("dispose",g);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ac=class{constructor(t={}){let{canvas:e=Hg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,S=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_e,this.toneMapping=as,this.toneMappingExposure=1;let y=this,T=!1,x=0,w=0,E=null,b=-1,_=null,R=new me,P=new me,L=null,z=new At(0),V=0,B=e.width,H=e.height,O=1,Q=null,tt=null,nt=new me(0,0,B,H),ct=new me(0,0,B,H),dt=!1,Y=new Bo,ot=!1,yt=!1,ft=new Xt,Lt=new Xt,Ht=new N,zt=new me,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function xt(){return E===null?O:1}let D=n;function Nt(I,W){return e.getContext(I,W)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Du}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),D===null){let W="webgl2";if(D=Nt(W,I),D===null)throw Nt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let lt,wt,ut,Ut,St,C,A,k,q,K,Z,vt,gt,Et,qt,mt,Mt,Wt,Yt,Dt,le,Jt,Pe,G;function Rt(){lt=new jy(D),lt.init(),Jt=new IM(D,lt),wt=new qy(D,lt,t,Jt),ut=new AM(D,lt),wt.reverseDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),Ut=new e_(D),St=new pM,C=new CM(D,lt,ut,St,wt,Jt,Ut),A=new Ky(y),k=new Jy(y),q=new cx(D),Pe=new Wy(D,q),K=new Qy(D,q,Ut,Pe),Z=new i_(D,K,q,Ut),Yt=new n_(D,wt,C),mt=new Yy(St),vt=new dM(y,A,k,lt,wt,Pe,mt),gt=new UM(y,St),Et=new gM,qt=new bM(lt),Wt=new Vy(y,A,k,ut,Z,d,c),Mt=new EM(y,Z,wt),G=new zM(D,Ut,wt,ut),Dt=new Xy(D,lt,Ut),le=new t_(D,lt,Ut),Ut.programs=vt.programs,y.capabilities=wt,y.extensions=lt,y.properties=St,y.renderLists=Et,y.shadowMap=Mt,y.state=ut,y.info=Ut}Rt();let et=new hu(y,D);this.xr=et,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let I=lt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=lt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(I){I!==void 0&&(O=I,this.setSize(B,H,!1))},this.getSize=function(I){return I.set(B,H)},this.setSize=function(I,W,$=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=I,H=W,e.width=Math.floor(I*O),e.height=Math.floor(W*O),$===!0&&(e.style.width=I+"px",e.style.height=W+"px"),this.setViewport(0,0,I,W)},this.getDrawingBufferSize=function(I){return I.set(B*O,H*O).floor()},this.setDrawingBufferSize=function(I,W,$){B=I,H=W,O=$,e.width=Math.floor(I*$),e.height=Math.floor(W*$),this.setViewport(0,0,I,W)},this.getCurrentViewport=function(I){return I.copy(R)},this.getViewport=function(I){return I.copy(nt)},this.setViewport=function(I,W,$,J){I.isVector4?nt.set(I.x,I.y,I.z,I.w):nt.set(I,W,$,J),ut.viewport(R.copy(nt).multiplyScalar(O).round())},this.getScissor=function(I){return I.copy(ct)},this.setScissor=function(I,W,$,J){I.isVector4?ct.set(I.x,I.y,I.z,I.w):ct.set(I,W,$,J),ut.scissor(P.copy(ct).multiplyScalar(O).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(I){ut.setScissorTest(dt=I)},this.setOpaqueSort=function(I){Q=I},this.setTransparentSort=function(I){tt=I},this.getClearColor=function(I){return I.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(I=!0,W=!0,$=!0){let J=0;if(I){let X=!1;if(E!==null){let _t=E.texture.format;X=_t===qu||_t===Xu||_t===Wu}if(X){let _t=E.texture.type,It=_t===Kn||_t===Ws||_t===Oo||_t===zr||_t===Hu||_t===Gu,Ft=Wt.getClearColor(),Ot=Wt.getClearAlpha(),jt=Ft.r,ne=Ft.g,kt=Ft.b;It?(m[0]=jt,m[1]=ne,m[2]=kt,m[3]=Ot,D.clearBufferuiv(D.COLOR,0,m)):(v[0]=jt,v[1]=ne,v[2]=kt,v[3]=Ot,D.clearBufferiv(D.COLOR,0,v))}else J|=D.COLOR_BUFFER_BIT}W&&(J|=D.DEPTH_BUFFER_BIT),$&&(J|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Et.dispose(),qt.dispose(),St.dispose(),A.dispose(),k.dispose(),Z.dispose(),Pe.dispose(),G.dispose(),vt.dispose(),et.dispose(),et.removeEventListener("sessionstart",dd),et.removeEventListener("sessionend",pd),Ls.stop()};function ht(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let I=Ut.autoReset,W=Mt.enabled,$=Mt.autoUpdate,J=Mt.needsUpdate,X=Mt.type;Rt(),Ut.autoReset=I,Mt.enabled=W,Mt.autoUpdate=$,Mt.needsUpdate=J,Mt.type=X}function Ct(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ee(I){let W=I.target;W.removeEventListener("dispose",ee),Ke(W)}function Ke(I){vn(I),St.remove(I)}function vn(I){let W=St.get(I).programs;W!==void 0&&(W.forEach(function($){vt.releaseProgram($)}),I.isShaderMaterial&&vt.releaseShaderCache(I))}this.renderBufferDirect=function(I,W,$,J,X,_t){W===null&&(W=Kt);let It=X.isMesh&&X.matrixWorld.determinant()<0,Ft=H0(I,W,$,J,X);ut.setMaterial(J,It);let Ot=$.index,jt=1;if(J.wireframe===!0){if(Ot=K.getWireframeAttribute($),Ot===void 0)return;jt=2}let ne=$.drawRange,kt=$.attributes.position,ve=ne.start*jt,ze=(ne.start+ne.count)*jt;_t!==null&&(ve=Math.max(ve,_t.start*jt),ze=Math.min(ze,(_t.start+_t.count)*jt)),Ot!==null?(ve=Math.max(ve,0),ze=Math.min(ze,Ot.count)):kt!=null&&(ve=Math.max(ve,0),ze=Math.min(ze,kt.count));let ke=ze-ve;if(ke<0||ke===1/0)return;Pe.setup(X,J,Ft,$,Ot);let Rn,we=Dt;if(Ot!==null&&(Rn=q.get(Ot),we=le,we.setIndex(Rn)),X.isMesh)J.wireframe===!0?(ut.setLineWidth(J.wireframeLinewidth*xt()),we.setMode(D.LINES)):we.setMode(D.TRIANGLES);else if(X.isLine){let Gt=J.linewidth;Gt===void 0&&(Gt=1),ut.setLineWidth(Gt*xt()),X.isLineSegments?we.setMode(D.LINES):X.isLineLoop?we.setMode(D.LINE_LOOP):we.setMode(D.LINE_STRIP)}else X.isPoints?we.setMode(D.POINTS):X.isSprite&&we.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)we.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))we.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Gt=X._multiDrawStarts,Ci=X._multiDrawCounts,Se=X._multiDrawCount,ri=Ot?q.get(Ot).bytesPerElement:1,hr=St.get(J).currentProgram.getUniforms();for(let Un=0;Un<Se;Un++)hr.setValue(D,"_gl_DrawID",Un),we.render(Gt[Un]/ri,Ci[Un])}else if(X.isInstancedMesh)we.renderInstances(ve,ke,X.count);else if($.isInstancedBufferGeometry){let Gt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ci=Math.min($.instanceCount,Gt);we.renderInstances(ve,ke,Ci)}else we.render(ve,ke)};function Re(I,W,$){I.transparent===!0&&I.side===Le&&I.forceSinglePass===!1?(I.side=an,I.needsUpdate=!0,ga(I,W,$),I.side=yi,I.needsUpdate=!0,ga(I,W,$),I.side=Le):ga(I,W,$)}this.compile=function(I,W,$=null){$===null&&($=I),p=qt.get($),p.init(W),M.push(p),$.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),I!==$&&I.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let J=new Set;return I.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let _t=X.material;if(_t)if(Array.isArray(_t))for(let It=0;It<_t.length;It++){let Ft=_t[It];Re(Ft,$,X),J.add(Ft)}else Re(_t,$,X),J.add(_t)}),M.pop(),p=null,J},this.compileAsync=function(I,W,$=null){let J=this.compile(I,W,$);return new Promise(X=>{function _t(){if(J.forEach(function(It){St.get(It).currentProgram.isReady()&&J.delete(It)}),J.size===0){X(I);return}setTimeout(_t,10)}lt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let si=null;function Ri(I){si&&si(I)}function dd(){Ls.stop()}function pd(){Ls.start()}let Ls=new cm;Ls.setAnimationLoop(Ri),typeof self!="undefined"&&Ls.setContext(self),this.setAnimationLoop=function(I){si=I,et.setAnimationLoop(I),I===null?Ls.stop():Ls.start()},et.addEventListener("sessionstart",dd),et.addEventListener("sessionend",pd),this.render=function(I,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(W),W=et.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,W,E),p=qt.get(I,M.length),p.init(W),M.push(p),Lt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Y.setFromProjectionMatrix(Lt),yt=this.localClippingEnabled,ot=mt.init(this.clippingPlanes,yt),g=Et.get(I,S.length),g.init(),S.push(g),et.enabled===!0&&et.isPresenting===!0){let _t=y.xr.getDepthSensingMesh();_t!==null&&Cl(_t,W,-1/0,y.sortObjects)}Cl(I,W,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(Q,tt),st=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,st&&Wt.addToRenderList(g,I),this.info.render.frame++,ot===!0&&mt.beginShadows();let $=p.state.shadowsArray;Mt.render($,I,W),ot===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=g.opaque,X=g.transmissive;if(p.setupLights(),W.isArrayCamera){let _t=W.cameras;if(X.length>0)for(let It=0,Ft=_t.length;It<Ft;It++){let Ot=_t[It];gd(J,X,I,Ot)}st&&Wt.render(I);for(let It=0,Ft=_t.length;It<Ft;It++){let Ot=_t[It];md(g,I,Ot,Ot.viewport)}}else X.length>0&&gd(J,X,I,W),st&&Wt.render(I),md(g,I,W);E!==null&&(C.updateMultisampleRenderTarget(E),C.updateRenderTargetMipmap(E)),I.isScene===!0&&I.onAfterRender(y,I,W),Pe.resetDefaultState(),b=-1,_=null,M.pop(),M.length>0?(p=M[M.length-1],ot===!0&&mt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function Cl(I,W,$,J){if(I.visible===!1)return;if(I.layers.test(W.layers)){if(I.isGroup)$=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(W);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Y.intersectsSprite(I)){J&&zt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Lt);let It=Z.update(I),Ft=I.material;Ft.visible&&g.push(I,It,Ft,$,zt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Y.intersectsObject(I))){let It=Z.update(I),Ft=I.material;if(J&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),zt.copy(I.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),zt.copy(It.boundingSphere.center)),zt.applyMatrix4(I.matrixWorld).applyMatrix4(Lt)),Array.isArray(Ft)){let Ot=It.groups;for(let jt=0,ne=Ot.length;jt<ne;jt++){let kt=Ot[jt],ve=Ft[kt.materialIndex];ve&&ve.visible&&g.push(I,It,ve,$,zt.z,kt)}}else Ft.visible&&g.push(I,It,Ft,$,zt.z,null)}}let _t=I.children;for(let It=0,Ft=_t.length;It<Ft;It++)Cl(_t[It],W,$,J)}function md(I,W,$,J){let X=I.opaque,_t=I.transmissive,It=I.transparent;p.setupLightsView($),ot===!0&&mt.setGlobalState(y.clippingPlanes,$),J&&ut.viewport(R.copy(J)),X.length>0&&ma(X,W,$),_t.length>0&&ma(_t,W,$),It.length>0&&ma(It,W,$),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function gd(I,W,$,J){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new xn(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?Hn:Kn,minFilter:xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));let _t=p.state.transmissionRenderTarget[J.id],It=J.viewport||R;_t.setSize(It.z,It.w);let Ft=y.getRenderTarget();y.setRenderTarget(_t),y.getClearColor(z),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),st&&Wt.render($);let Ot=y.toneMapping;y.toneMapping=as;let jt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),ot===!0&&mt.setGlobalState(y.clippingPlanes,J),ma(I,$,J),C.updateMultisampleRenderTarget(_t),C.updateRenderTargetMipmap(_t),lt.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let kt=0,ve=W.length;kt<ve;kt++){let ze=W[kt],ke=ze.object,Rn=ze.geometry,we=ze.material,Gt=ze.group;if(we.side===Le&&ke.layers.test(J.layers)){let Ci=we.side;we.side=an,we.needsUpdate=!0,xd(ke,$,J,Rn,we,Gt),we.side=Ci,we.needsUpdate=!0,ne=!0}}ne===!0&&(C.updateMultisampleRenderTarget(_t),C.updateRenderTargetMipmap(_t))}y.setRenderTarget(Ft),y.setClearColor(z,V),jt!==void 0&&(J.viewport=jt),y.toneMapping=Ot}function ma(I,W,$){let J=W.isScene===!0?W.overrideMaterial:null;for(let X=0,_t=I.length;X<_t;X++){let It=I[X],Ft=It.object,Ot=It.geometry,jt=J===null?It.material:J,ne=It.group;Ft.layers.test($.layers)&&xd(Ft,W,$,Ot,jt,ne)}}function xd(I,W,$,J,X,_t){I.onBeforeRender(y,W,$,J,X,_t),I.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),X.onBeforeRender(y,W,$,J,I,_t),X.transparent===!0&&X.side===Le&&X.forceSinglePass===!1?(X.side=an,X.needsUpdate=!0,y.renderBufferDirect($,W,J,X,I,_t),X.side=yi,X.needsUpdate=!0,y.renderBufferDirect($,W,J,X,I,_t),X.side=Le):y.renderBufferDirect($,W,J,X,I,_t),I.onAfterRender(y,W,$,J,X,_t)}function ga(I,W,$){W.isScene!==!0&&(W=Kt);let J=St.get(I),X=p.state.lights,_t=p.state.shadowsArray,It=X.state.version,Ft=vt.getParameters(I,X.state,_t,W,$),Ot=vt.getProgramCacheKey(Ft),jt=J.programs;J.environment=I.isMeshStandardMaterial?W.environment:null,J.fog=W.fog,J.envMap=(I.isMeshStandardMaterial?k:A).get(I.envMap||J.environment),J.envMapRotation=J.environment!==null&&I.envMap===null?W.environmentRotation:I.envMapRotation,jt===void 0&&(I.addEventListener("dispose",ee),jt=new Map,J.programs=jt);let ne=jt.get(Ot);if(ne!==void 0){if(J.currentProgram===ne&&J.lightsStateVersion===It)return yd(I,Ft),ne}else Ft.uniforms=vt.getUniforms(I),I.onBeforeCompile(Ft,y),ne=vt.acquireProgram(Ft,Ot),jt.set(Ot,ne),J.uniforms=Ft.uniforms;let kt=J.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(kt.clippingPlanes=mt.uniform),yd(I,Ft),J.needsLights=V0(I),J.lightsStateVersion=It,J.needsLights&&(kt.ambientLightColor.value=X.state.ambient,kt.lightProbe.value=X.state.probe,kt.directionalLights.value=X.state.directional,kt.directionalLightShadows.value=X.state.directionalShadow,kt.spotLights.value=X.state.spot,kt.spotLightShadows.value=X.state.spotShadow,kt.rectAreaLights.value=X.state.rectArea,kt.ltc_1.value=X.state.rectAreaLTC1,kt.ltc_2.value=X.state.rectAreaLTC2,kt.pointLights.value=X.state.point,kt.pointLightShadows.value=X.state.pointShadow,kt.hemisphereLights.value=X.state.hemi,kt.directionalShadowMap.value=X.state.directionalShadowMap,kt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,kt.spotShadowMap.value=X.state.spotShadowMap,kt.spotLightMatrix.value=X.state.spotLightMatrix,kt.spotLightMap.value=X.state.spotLightMap,kt.pointShadowMap.value=X.state.pointShadowMap,kt.pointShadowMatrix.value=X.state.pointShadowMatrix),J.currentProgram=ne,J.uniformsList=null,ne}function vd(I){if(I.uniformsList===null){let W=I.currentProgram.getUniforms();I.uniformsList=Lr.seqWithValue(W.seq,I.uniforms)}return I.uniformsList}function yd(I,W){let $=St.get(I);$.outputColorSpace=W.outputColorSpace,$.batching=W.batching,$.batchingColor=W.batchingColor,$.instancing=W.instancing,$.instancingColor=W.instancingColor,$.instancingMorph=W.instancingMorph,$.skinning=W.skinning,$.morphTargets=W.morphTargets,$.morphNormals=W.morphNormals,$.morphColors=W.morphColors,$.morphTargetsCount=W.morphTargetsCount,$.numClippingPlanes=W.numClippingPlanes,$.numIntersection=W.numClipIntersection,$.vertexAlphas=W.vertexAlphas,$.vertexTangents=W.vertexTangents,$.toneMapping=W.toneMapping}function H0(I,W,$,J,X){W.isScene!==!0&&(W=Kt),C.resetTextureUnits();let _t=W.fog,It=J.isMeshStandardMaterial?W.environment:null,Ft=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:gn,Ot=(J.isMeshStandardMaterial?k:A).get(J.envMap||It),jt=J.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ne=!!$.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),kt=!!$.morphAttributes.position,ve=!!$.morphAttributes.normal,ze=!!$.morphAttributes.color,ke=as;J.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ke=y.toneMapping);let Rn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,we=Rn!==void 0?Rn.length:0,Gt=St.get(J),Ci=p.state.lights;if(ot===!0&&(yt===!0||I!==_)){let Wn=I===_&&J.id===b;mt.setState(J,I,Wn)}let Se=!1;J.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Ci.state.version||Gt.outputColorSpace!==Ft||X.isBatchedMesh&&Gt.batching===!1||!X.isBatchedMesh&&Gt.batching===!0||X.isBatchedMesh&&Gt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Gt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Gt.instancing===!1||!X.isInstancedMesh&&Gt.instancing===!0||X.isSkinnedMesh&&Gt.skinning===!1||!X.isSkinnedMesh&&Gt.skinning===!0||X.isInstancedMesh&&Gt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Gt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Gt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Gt.instancingMorph===!1&&X.morphTexture!==null||Gt.envMap!==Ot||J.fog===!0&&Gt.fog!==_t||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==mt.numPlanes||Gt.numIntersection!==mt.numIntersection)||Gt.vertexAlphas!==jt||Gt.vertexTangents!==ne||Gt.morphTargets!==kt||Gt.morphNormals!==ve||Gt.morphColors!==ze||Gt.toneMapping!==ke||Gt.morphTargetsCount!==we)&&(Se=!0):(Se=!0,Gt.__version=J.version);let ri=Gt.currentProgram;Se===!0&&(ri=ga(J,W,X));let hr=!1,Un=!1,_o=!1,Be=ri.getUniforms(),mi=Gt.uniforms;if(ut.useProgram(ri.program)&&(hr=!0,Un=!0,_o=!0),J.id!==b&&(b=J.id,Un=!0),hr||_!==I){ut.buffers.depth.getReversed()?(ft.copy(I.projectionMatrix),Vg(ft),Wg(ft),Be.setValue(D,"projectionMatrix",ft)):Be.setValue(D,"projectionMatrix",I.projectionMatrix),Be.setValue(D,"viewMatrix",I.matrixWorldInverse);let Ji=Be.map.cameraPosition;Ji!==void 0&&Ji.setValue(D,Ht.setFromMatrixPosition(I.matrixWorld)),wt.logarithmicDepthBuffer&&Be.setValue(D,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Be.setValue(D,"isOrthographic",I.isOrthographicCamera===!0),_!==I&&(_=I,Un=!0,_o=!0)}if(X.isSkinnedMesh){Be.setOptional(D,X,"bindMatrix"),Be.setOptional(D,X,"bindMatrixInverse");let Wn=X.skeleton;Wn&&(Wn.boneTexture===null&&Wn.computeBoneTexture(),Be.setValue(D,"boneTexture",Wn.boneTexture,C))}X.isBatchedMesh&&(Be.setOptional(D,X,"batchingTexture"),Be.setValue(D,"batchingTexture",X._matricesTexture,C),Be.setOptional(D,X,"batchingIdTexture"),Be.setValue(D,"batchingIdTexture",X._indirectTexture,C),Be.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&Be.setValue(D,"batchingColorTexture",X._colorsTexture,C));let Mo=$.morphAttributes;if((Mo.position!==void 0||Mo.normal!==void 0||Mo.color!==void 0)&&Yt.update(X,$,ri),(Un||Gt.receiveShadow!==X.receiveShadow)&&(Gt.receiveShadow=X.receiveShadow,Be.setValue(D,"receiveShadow",X.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(mi.envMap.value=Ot,mi.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&W.environment!==null&&(mi.envMapIntensity.value=W.environmentIntensity),Un&&(Be.setValue(D,"toneMappingExposure",y.toneMappingExposure),Gt.needsLights&&G0(mi,_o),_t&&J.fog===!0&&gt.refreshFogUniforms(mi,_t),gt.refreshMaterialUniforms(mi,J,O,H,p.state.transmissionRenderTarget[I.id]),Lr.upload(D,vd(Gt),mi,C)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Lr.upload(D,vd(Gt),mi,C),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Be.setValue(D,"center",X.center),Be.setValue(D,"modelViewMatrix",X.modelViewMatrix),Be.setValue(D,"normalMatrix",X.normalMatrix),Be.setValue(D,"modelMatrix",X.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Wn=J.uniformsGroups;for(let Ji=0,ji=Wn.length;Ji<ji;Ji++){let _d=Wn[Ji];G.update(_d,ri),G.bind(_d,ri)}}return ri}function G0(I,W){I.ambientLightColor.needsUpdate=W,I.lightProbe.needsUpdate=W,I.directionalLights.needsUpdate=W,I.directionalLightShadows.needsUpdate=W,I.pointLights.needsUpdate=W,I.pointLightShadows.needsUpdate=W,I.spotLights.needsUpdate=W,I.spotLightShadows.needsUpdate=W,I.rectAreaLights.needsUpdate=W,I.hemisphereLights.needsUpdate=W}function V0(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(I,W,$){St.get(I.texture).__webglTexture=W,St.get(I.depthTexture).__webglTexture=$;let J=St.get(I);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=$===void 0,J.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,W){let $=St.get(I);$.__webglFramebuffer=W,$.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(I,W=0,$=0){E=I,x=W,w=$;let J=!0,X=null,_t=!1,It=!1;if(I){let Ot=St.get(I);if(Ot.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(D.FRAMEBUFFER,null),J=!1;else if(Ot.__webglFramebuffer===void 0)C.setupRenderTarget(I);else if(Ot.__hasExternalTextures)C.rebindTextures(I,St.get(I.texture).__webglTexture,St.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let kt=I.depthTexture;if(Ot.__boundDepthTexture!==kt){if(kt!==null&&St.has(kt)&&(I.width!==kt.image.width||I.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(I)}}let jt=I.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(It=!0);let ne=St.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ne[W])?X=ne[W][$]:X=ne[W],_t=!0):I.samples>0&&C.useMultisampledRTT(I)===!1?X=St.get(I).__webglMultisampledFramebuffer:Array.isArray(ne)?X=ne[$]:X=ne,R.copy(I.viewport),P.copy(I.scissor),L=I.scissorTest}else R.copy(nt).multiplyScalar(O).floor(),P.copy(ct).multiplyScalar(O).floor(),L=dt;if(ut.bindFramebuffer(D.FRAMEBUFFER,X)&&J&&ut.drawBuffers(I,X),ut.viewport(R),ut.scissor(P),ut.setScissorTest(L),_t){let Ot=St.get(I.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ot.__webglTexture,$)}else if(It){let Ot=St.get(I.texture),jt=W||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ot.__webglTexture,$||0,jt)}b=-1},this.readRenderTargetPixels=function(I,W,$,J,X,_t,It){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=St.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&It!==void 0&&(Ft=Ft[It]),Ft){ut.bindFramebuffer(D.FRAMEBUFFER,Ft);try{let Ot=I.texture,jt=Ot.format,ne=Ot.type;if(!wt.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!wt.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=I.width-J&&$>=0&&$<=I.height-X&&D.readPixels(W,$,J,X,Jt.convert(jt),Jt.convert(ne),_t)}finally{let Ot=E!==null?St.get(E).__webglFramebuffer:null;ut.bindFramebuffer(D.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(I,W,$,J,X,_t,It){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=St.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&It!==void 0&&(Ft=Ft[It]),Ft){let Ot=I.texture,jt=Ot.format,ne=Ot.type;if(!wt.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!wt.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=I.width-J&&$>=0&&$<=I.height-X){ut.bindFramebuffer(D.FRAMEBUFFER,Ft);let kt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,kt),D.bufferData(D.PIXEL_PACK_BUFFER,_t.byteLength,D.STREAM_READ),D.readPixels(W,$,J,X,Jt.convert(jt),Jt.convert(ne),0);let ve=E!==null?St.get(E).__webglFramebuffer:null;ut.bindFramebuffer(D.FRAMEBUFFER,ve);let ze=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Gg(D,ze,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,kt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,_t),D.deleteBuffer(kt),D.deleteSync(ze),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,W=null,$=0){I.isTexture!==!0&&(Io("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,I=arguments[1]);let J=Math.pow(2,-$),X=Math.floor(I.image.width*J),_t=Math.floor(I.image.height*J),It=W!==null?W.x:0,Ft=W!==null?W.y:0;C.setTexture2D(I,0),D.copyTexSubImage2D(D.TEXTURE_2D,$,0,0,It,Ft,X,_t),ut.unbindTexture()},this.copyTextureToTexture=function(I,W,$=null,J=null,X=0){I.isTexture!==!0&&(Io("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,I=arguments[1],W=arguments[2],X=arguments[3]||0,$=null);let _t,It,Ft,Ot,jt,ne,kt,ve,ze,ke=I.isCompressedTexture?I.mipmaps[X]:I.image;$!==null?(_t=$.max.x-$.min.x,It=$.max.y-$.min.y,Ft=$.isBox3?$.max.z-$.min.z:1,Ot=$.min.x,jt=$.min.y,ne=$.isBox3?$.min.z:0):(_t=ke.width,It=ke.height,Ft=ke.depth||1,Ot=0,jt=0,ne=0),J!==null?(kt=J.x,ve=J.y,ze=J.z):(kt=0,ve=0,ze=0);let Rn=Jt.convert(W.format),we=Jt.convert(W.type),Gt;W.isData3DTexture?(C.setTexture3D(W,0),Gt=D.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(C.setTexture2DArray(W,0),Gt=D.TEXTURE_2D_ARRAY):(C.setTexture2D(W,0),Gt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,W.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,W.unpackAlignment);let Ci=D.getParameter(D.UNPACK_ROW_LENGTH),Se=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ri=D.getParameter(D.UNPACK_SKIP_PIXELS),hr=D.getParameter(D.UNPACK_SKIP_ROWS),Un=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ke.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ke.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ot),D.pixelStorei(D.UNPACK_SKIP_ROWS,jt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ne);let _o=I.isDataArrayTexture||I.isData3DTexture,Be=W.isDataArrayTexture||W.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let mi=St.get(I),Mo=St.get(W),Wn=St.get(mi.__renderTarget),Ji=St.get(Mo.__renderTarget);ut.bindFramebuffer(D.READ_FRAMEBUFFER,Wn.__webglFramebuffer),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ji.__webglFramebuffer);for(let ji=0;ji<Ft;ji++)_o&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,St.get(I).__webglTexture,X,ne+ji),I.isDepthTexture?(Be&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,St.get(W).__webglTexture,X,ze+ji),D.blitFramebuffer(Ot,jt,_t,It,kt,ve,_t,It,D.DEPTH_BUFFER_BIT,D.NEAREST)):Be?D.copyTexSubImage3D(Gt,X,kt,ve,ze+ji,Ot,jt,_t,It):D.copyTexSubImage2D(Gt,X,kt,ve,ze+ji,Ot,jt,_t,It);ut.bindFramebuffer(D.READ_FRAMEBUFFER,null),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Be?I.isDataTexture||I.isData3DTexture?D.texSubImage3D(Gt,X,kt,ve,ze,_t,It,Ft,Rn,we,ke.data):W.isCompressedArrayTexture?D.compressedTexSubImage3D(Gt,X,kt,ve,ze,_t,It,Ft,Rn,ke.data):D.texSubImage3D(Gt,X,kt,ve,ze,_t,It,Ft,Rn,we,ke):I.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,X,kt,ve,_t,It,Rn,we,ke.data):I.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,X,kt,ve,ke.width,ke.height,Rn,ke.data):D.texSubImage2D(D.TEXTURE_2D,X,kt,ve,_t,It,Rn,we,ke);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ci),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Se),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ri),D.pixelStorei(D.UNPACK_SKIP_ROWS,hr),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Un),X===0&&W.generateMipmaps&&D.generateMipmap(Gt),ut.unbindTexture()},this.copyTextureToTexture3D=function(I,W,$=null,J=null,X=0){return I.isTexture!==!0&&(Io("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,J=arguments[1]||null,I=arguments[2],W=arguments[3],X=arguments[4]||0),Io('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,W,$,J,X)},this.initRenderTarget=function(I){St.get(I).__webglFramebuffer===void 0&&C.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?C.setTextureCube(I,0):I.isData3DTexture?C.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?C.setTexture2DArray(I,0):C.setTexture2D(I,0),ut.unbindTexture()},this.resetState=function(){x=0,w=0,E=null,ut.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var cc=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new At(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Wr=class extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Kh,this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Sn=new N,us=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=li(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ce(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=li(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=li(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=li(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=li(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),s=Ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),s=Ce(s,this.array),r=Ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Vt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Mp=new N,bp=new me,wp=new me,FM=new N,Sp=new Xt,Fa=new N,ih=new On,Ep=new Xt,sh=new Hr,lc=class extends rt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Sd,this.bindMatrix=new Xt,this.bindMatrixInverse=new Xt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new mn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Fa),this.boundingBox.expandByPoint(Fa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new On),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Fa),this.boundingSphere.expandByPoint(Fa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ih.copy(this.boundingSphere),ih.applyMatrix4(s),t.ray.intersectsSphere(ih)!==!1&&(Ep.copy(s).invert(),sh.copy(t.ray).applyMatrix4(Ep),!(this.boundingBox!==null&&sh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,sh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new me,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Sd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===dg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;bp.fromBufferAttribute(s.attributes.skinIndex,t),wp.fromBufferAttribute(s.attributes.skinWeight,t),Mp.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=wp.getComponent(r);if(o!==0){let a=bp.getComponent(r);Sp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(FM.copy(Mp).applyMatrix4(Sp),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Ho=class extends He{constructor(){super(),this.isBone=!0,this.type="Bone"}},hc=class extends cn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=pn,h=pn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tp=new Xt,OM=new Xt,uc=class i{constructor(t=[],e=[]){this.uuid=Yn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Xt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Xt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:OM;Tp.multiplyMatrices(a,e[r]),Tp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new hc(e,t,t,qn,hi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ho),this.bones.push(o),this.boneInverses.push(new Xt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},qs=class extends Vt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Er=new Xt,Ap=new Xt,Oa=[],Rp=new mn,kM=new Xt,To=new rt,Ao=new On,Qt=class extends rt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,kM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Er),Rp.copy(t.boundingBox).applyMatrix4(Er),this.boundingBox.union(Rp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Er),Ao.copy(t.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(Ao)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(To.geometry=this.geometry,To.material=this.material,To.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ao.copy(this.boundingSphere),Ao.applyMatrix4(n),t.ray.intersectsSphere(Ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Er),Ap.multiplyMatrices(n,Er),To.matrixWorld=Ap,To.raycast(t,Oa);for(let o=0,a=Oa.length;o<a;o++){let c=Oa[o];c.instanceId=r,c.object=this,e.push(c)}Oa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new qs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hc(new Float32Array(s*this.count),s,this.count,Vu,hi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ys=class extends kn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new At(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},fc=new N,dc=new N,Cp=new Xt,Ro=new Hr,ka=new On,rh=new N,Ip=new N,Xr=class extends He{constructor(t=new ae,e=new Ys){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)fc.fromBufferAttribute(e,s-1),dc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=fc.distanceTo(dc);t.setAttribute("lineDistance",new ue(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(s),ka.radius+=r,t.ray.intersectsSphere(ka)===!1)return;Cp.copy(s).invert(),Ro.copy(t.ray).applyMatrix4(Cp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){let p=h.getX(v),S=h.getX(v+1),M=Ba(this,t,Ro,c,p,S);M&&e.push(M)}if(this.isLineLoop){let v=h.getX(m-1),g=h.getX(d),p=Ba(this,t,Ro,c,v,g);p&&e.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){let p=Ba(this,t,Ro,c,v,v+1);p&&e.push(p)}if(this.isLineLoop){let v=Ba(this,t,Ro,c,m-1,d);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ba(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(fc.fromBufferAttribute(o,s),dc.fromBufferAttribute(o,r),e.distanceSqToSegment(fc,dc,rh,Ip)>n)return;rh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(rh);if(!(c<t.near||c>t.far))return{distance:c,point:Ip.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Pp=new N,Lp=new N,qr=class extends Xr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Pp.fromBufferAttribute(e,s),Lp.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Pp.distanceTo(Lp);t.setAttribute("lineDistance",new ue(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},pc=class extends Xr{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Go=class extends kn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new At(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Dp=new Xt,uu=new Hr,Ha=new On,Ga=new N,Yr=class extends He{constructor(t=new ae,e=new Go){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),Ha.radius+=r,t.ray.intersectsSphere(Ha)===!1)return;Dp.copy(s).invert(),uu.copy(t.ray).applyMatrix4(Dp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,v=d;m<v;m++){let g=l.getX(m);Ga.fromBufferAttribute(u,g),Np(Ga,g,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,v=d;m<v;m++)Ga.fromBufferAttribute(u,m),Np(Ga,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Np(i,t,e,n,s,r,o){let a=uu.distanceSqToPoint(i);if(a<e){let c=new N;uu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Vo=class extends cn{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=pn,this.minFilter=pn,this.generateMipmaps=!1,this.needsUpdate=!0}};var Tn=class extends cn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new at:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new N,s=[],r=[],o=[],a=new N,c=new Xt;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(dn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(dn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Wo=class extends Zn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new at){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},fu=class extends Wo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Zu(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Va=new N,oh=new Zu,ah=new Zu,ch=new Zu,du=class extends Zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Va.subVectors(s[0],s[1]).add(s[0]),l=Va);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Va.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Va),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),oh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,v,g),ah.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,v,g),ch.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(oh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),ah.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ch.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(oh.calc(c),ah.calc(c),ch.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Up(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function BM(i,t){let e=1-i;return e*e*t}function HM(i,t){return 2*(1-i)*i*t}function GM(i,t){return i*i*t}function zo(i,t,e,n){return BM(i,t)+HM(i,e)+GM(i,n)}function VM(i,t){let e=1-i;return e*e*e*t}function WM(i,t){let e=1-i;return 3*e*e*i*t}function XM(i,t){return 3*(1-i)*i*i*t}function qM(i,t){return i*i*i*t}function Fo(i,t,e,n,s){return VM(i,t)+WM(i,e)+XM(i,n)+qM(i,s)}var mc=class extends Zn{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fo(t,s.x,r.x,o.x,a.x),Fo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pu=class extends Zn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fo(t,s.x,r.x,o.x,a.x),Fo(t,s.y,r.y,o.y,a.y),Fo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},gc=class extends Zn{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mu=class extends Zn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xc=class extends Zn{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(zo(t,s.x,r.x,o.x),zo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gu=class extends Zn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(zo(t,s.x,r.x,o.x),zo(t,s.y,r.y,o.y),zo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vc=class extends Zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Up(a,c.x,l.x,h.x,u.x),Up(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this}},xu=Object.freeze({__proto__:null,ArcCurve:fu,CatmullRomCurve3:du,CubicBezierCurve:mc,CubicBezierCurve3:pu,EllipseCurve:Wo,LineCurve:gc,LineCurve3:mu,QuadraticBezierCurve:xc,QuadraticBezierCurve3:gu,SplineCurve:vc}),vu=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new xu[s.type]().fromJSON(s))}return this}},yc=class extends vu{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new gc(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new xc(this.currentPoint.clone(),new at(t,e),new at(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new mc(this.currentPoint.clone(),new at(t,e),new at(n,s),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new vc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Wo(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Ks=class i extends ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new N,h=new at;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(a,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ge=class i extends ae{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,v=[],g=n/2,p=0;S(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(f,3)),this.setAttribute("uv",new ue(d,2));function S(){let y=new N,T=new N,x=0,w=(e-t)/n;for(let E=0;E<=r;E++){let b=[],_=E/r,R=_*(e-t)+t;for(let P=0;P<=s;P++){let L=P/s,z=L*c+a,V=Math.sin(z),B=Math.cos(z);T.x=R*V,T.y=-_*n+g,T.z=R*B,u.push(T.x,T.y,T.z),y.set(V,w,B).normalize(),f.push(y.x,y.y,y.z),d.push(L,1-_),b.push(m++)}v.push(b)}for(let E=0;E<s;E++)for(let b=0;b<r;b++){let _=v[b][E],R=v[b+1][E],P=v[b+1][E+1],L=v[b][E+1];(t>0||b!==0)&&(h.push(_,R,L),x+=3),(e>0||b!==r-1)&&(h.push(R,P,L),x+=3)}l.addGroup(p,x,0),p+=x}function M(y){let T=m,x=new at,w=new N,E=0,b=y===!0?t:e,_=y===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,g*_,0),f.push(0,_,0),d.push(.5,.5),m++;let R=m;for(let P=0;P<=s;P++){let z=P/s*c+a,V=Math.cos(z),B=Math.sin(z);w.x=b*B,w.y=g*_,w.z=b*V,u.push(w.x,w.y,w.z),f.push(0,_,0),x.x=V*.5+.5,x.y=B*.5*_+.5,d.push(x.x,x.y),m++}for(let P=0;P<s;P++){let L=T+P,z=R+P;y===!0?h.push(z,z+1,L):h.push(z+1,z,L),E+=3}l.addGroup(p,E,y===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Kr=class i extends Ge{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yu=class i extends ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let M=new N,y=new N,T=new N;for(let x=0;x<e.length;x+=3)d(e[x+0],M),d(e[x+1],y),d(e[x+2],T),c(M,y,T,S)}function c(S,M,y,T){let x=T+1,w=[];for(let E=0;E<=x;E++){w[E]=[];let b=S.clone().lerp(y,E/x),_=M.clone().lerp(y,E/x),R=x-E;for(let P=0;P<=R;P++)P===0&&E===x?w[E][P]=b:w[E][P]=b.clone().lerp(_,P/R)}for(let E=0;E<x;E++)for(let b=0;b<2*(x-E)-1;b++){let _=Math.floor(b/2);b%2===0?(f(w[E][_+1]),f(w[E+1][_]),f(w[E][_])):(f(w[E][_+1]),f(w[E+1][_+1]),f(w[E+1][_]))}}function l(S){let M=new N;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(S),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let S=new N;for(let M=0;M<r.length;M+=3){S.x=r[M+0],S.y=r[M+1],S.z=r[M+2];let y=g(S)/2/Math.PI+.5,T=p(S)/Math.PI+.5;o.push(y,1-T)}m(),u()}function u(){for(let S=0;S<o.length;S+=6){let M=o[S+0],y=o[S+2],T=o[S+4],x=Math.max(M,y,T),w=Math.min(M,y,T);x>.9&&w<.1&&(M<.2&&(o[S+0]+=1),y<.2&&(o[S+2]+=1),T<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,M){let y=S*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function m(){let S=new N,M=new N,y=new N,T=new N,x=new at,w=new at,E=new at;for(let b=0,_=0;b<r.length;b+=9,_+=6){S.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),x.set(o[_+0],o[_+1]),w.set(o[_+2],o[_+3]),E.set(o[_+4],o[_+5]),T.copy(S).add(M).add(y).divideScalar(3);let R=g(T);v(x,_+0,S,R),v(w,_+2,M,R),v(E,_+4,y,R)}}function v(S,M,y,T){T<0&&S.x===1&&(o[M]=S.x-1),y.x===0&&y.z===0&&(o[M]=T/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},_c=class i extends yu{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ui=class extends yc{constructor(t){super(t),this.uuid=Yn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new yc().fromJSON(s))}return this}},YM={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=dm(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(n&&(r=jM(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let m=e;m<s;m+=e)u=i[m],f=i[m+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return Xo(r,o,e,a,c,d,0),o}};function dm(i,t,e,n,s){let r,o;if(s===l1(i,t,e,n)>0)for(r=t;r<e;r+=n)o=zp(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=zp(r,i[r],i[r+1],o);return o&&Dc(o,o.next)&&(Yo(o),o=o.next),o}function Zs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Dc(e,e.next)||qe(e.prev,e,e.next)===0)){if(Yo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&i1(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?ZM(i,n,s,r):KM(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Yo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=$M(Zs(i),t,e),Xo(i,t,e,n,s,r,2)):o===2&&JM(i,t,e,n,s,r):Xo(Zs(i),t,e,n,s,r,1);break}}}function KM(i){let t=i.prev,e=i,n=i.next;if(qe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Rr(s,a,r,c,o,l,m.x,m.y)&&qe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ZM(i,t,e,n){let s=i.prev,r=i,o=i.next;if(qe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,m=h<u?h<f?h:f:u<f?u:f,v=a>c?a>l?a:l:c>l?c:l,g=h>u?h>f?h:f:u>f?u:f,p=_u(d,m,t,e,n),S=_u(v,g,t,e,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=p&&y&&y.z<=S;){if(M.x>=d&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Rr(a,h,c,u,l,f,M.x,M.y)&&qe(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Rr(a,h,c,u,l,f,y.x,y.y)&&qe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Rr(a,h,c,u,l,f,M.x,M.y)&&qe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=S;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Rr(a,h,c,u,l,f,y.x,y.y)&&qe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function $M(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Dc(s,r)&&pm(s,n,n.next,r)&&qo(s,r)&&qo(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Yo(n),Yo(n.next),n=i=r),n=n.next}while(n!==i);return Zs(n)}function JM(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&o1(o,a)){let c=mm(o,a);o=Zs(o,o.next),c=Zs(c,c.next),Xo(o,t,e,n,s,r,0),Xo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function jM(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=dm(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(r1(l));for(s.sort(QM),r=0;r<s.length;r++)e=t1(s[r],e);return e}function QM(i,t){return i.x-t.x}function t1(i,t){let e=e1(i,t);if(!e)return t;let n=mm(e,i);return Zs(n,n.next),Zs(e,e.next)}function e1(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Rr(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),qo(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&n1(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function n1(i,t){return qe(i.prev,i,t.prev)<0&&qe(t.next,i,i.next)<0}function i1(i,t,e,n){let s=i;do s.z===0&&(s.z=_u(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,s1(s)}function s1(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function _u(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function r1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Rr(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function o1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!a1(i,t)&&(qo(i,t)&&qo(t,i)&&c1(i,t)&&(qe(i.prev,i,t.prev)||qe(i,t.prev,t))||Dc(i,t)&&qe(i.prev,i,i.next)>0&&qe(t.prev,t,t.next)>0)}function qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Dc(i,t){return i.x===t.x&&i.y===t.y}function pm(i,t,e,n){let s=Xa(qe(i,t,e)),r=Xa(qe(i,t,n)),o=Xa(qe(e,n,i)),a=Xa(qe(e,n,t));return!!(s!==r&&o!==a||s===0&&Wa(i,e,t)||r===0&&Wa(i,n,t)||o===0&&Wa(e,i,n)||a===0&&Wa(e,t,n))}function Wa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Xa(i){return i>0?1:i<0?-1:0}function a1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&pm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function qo(i,t){return qe(i.prev,i,i.next)<0?qe(i,t,i.next)>=0&&qe(i,i.prev,t)>=0:qe(i,t,i.prev)<0||qe(i,i.next,t)<0}function c1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function mm(i,t){let e=new Mu(i.i,i.x,i.y),n=new Mu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function zp(i,t,e,n){let s=new Mu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Yo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mu(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function l1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var cs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Fp(t),Op(n,t);let o=t.length;e.forEach(Fp);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Op(n,e[c]);let a=YM.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Fp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Op(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var fs=class i extends ae{constructor(t=new ui([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new ue(s,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:h1,M,y=!1,T,x,w,E;p&&(M=p.getSpacedPoints(h),y=!0,f=!1,T=p.computeFrenetFrames(h,!1),x=new N,w=new N,E=new N),f||(g=0,d=0,m=0,v=0);let b=a.extractPoints(l),_=b.shape,R=b.holes;if(!cs.isClockWise(_)){_=_.reverse();for(let st=0,xt=R.length;st<xt;st++){let D=R[st];cs.isClockWise(D)&&(R[st]=D.reverse())}}let L=cs.triangulateShape(_,R),z=_;for(let st=0,xt=R.length;st<xt;st++){let D=R[st];_=_.concat(D)}function V(st,xt,D){return xt||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(xt,D)}let B=_.length,H=L.length;function O(st,xt,D){let Nt,lt,wt,ut=st.x-xt.x,Ut=st.y-xt.y,St=D.x-st.x,C=D.y-st.y,A=ut*ut+Ut*Ut,k=ut*C-Ut*St;if(Math.abs(k)>Number.EPSILON){let q=Math.sqrt(A),K=Math.sqrt(St*St+C*C),Z=xt.x-Ut/q,vt=xt.y+ut/q,gt=D.x-C/K,Et=D.y+St/K,qt=((gt-Z)*C-(Et-vt)*St)/(ut*C-Ut*St);Nt=Z+ut*qt-st.x,lt=vt+Ut*qt-st.y;let mt=Nt*Nt+lt*lt;if(mt<=2)return new at(Nt,lt);wt=Math.sqrt(mt/2)}else{let q=!1;ut>Number.EPSILON?St>Number.EPSILON&&(q=!0):ut<-Number.EPSILON?St<-Number.EPSILON&&(q=!0):Math.sign(Ut)===Math.sign(C)&&(q=!0),q?(Nt=-Ut,lt=ut,wt=Math.sqrt(A)):(Nt=ut,lt=Ut,wt=Math.sqrt(A/2))}return new at(Nt/wt,lt/wt)}let Q=[];for(let st=0,xt=z.length,D=xt-1,Nt=st+1;st<xt;st++,D++,Nt++)D===xt&&(D=0),Nt===xt&&(Nt=0),Q[st]=O(z[st],z[D],z[Nt]);let tt=[],nt,ct=Q.concat();for(let st=0,xt=R.length;st<xt;st++){let D=R[st];nt=[];for(let Nt=0,lt=D.length,wt=lt-1,ut=Nt+1;Nt<lt;Nt++,wt++,ut++)wt===lt&&(wt=0),ut===lt&&(ut=0),nt[Nt]=O(D[Nt],D[wt],D[ut]);tt.push(nt),ct=ct.concat(nt)}for(let st=0;st<g;st++){let xt=st/g,D=d*Math.cos(xt*Math.PI/2),Nt=m*Math.sin(xt*Math.PI/2)+v;for(let lt=0,wt=z.length;lt<wt;lt++){let ut=V(z[lt],Q[lt],Nt);ft(ut.x,ut.y,-D)}for(let lt=0,wt=R.length;lt<wt;lt++){let ut=R[lt];nt=tt[lt];for(let Ut=0,St=ut.length;Ut<St;Ut++){let C=V(ut[Ut],nt[Ut],Nt);ft(C.x,C.y,-D)}}}let dt=m+v;for(let st=0;st<B;st++){let xt=f?V(_[st],ct[st],dt):_[st];y?(w.copy(T.normals[0]).multiplyScalar(xt.x),x.copy(T.binormals[0]).multiplyScalar(xt.y),E.copy(M[0]).add(w).add(x),ft(E.x,E.y,E.z)):ft(xt.x,xt.y,0)}for(let st=1;st<=h;st++)for(let xt=0;xt<B;xt++){let D=f?V(_[xt],ct[xt],dt):_[xt];y?(w.copy(T.normals[st]).multiplyScalar(D.x),x.copy(T.binormals[st]).multiplyScalar(D.y),E.copy(M[st]).add(w).add(x),ft(E.x,E.y,E.z)):ft(D.x,D.y,u/h*st)}for(let st=g-1;st>=0;st--){let xt=st/g,D=d*Math.cos(xt*Math.PI/2),Nt=m*Math.sin(xt*Math.PI/2)+v;for(let lt=0,wt=z.length;lt<wt;lt++){let ut=V(z[lt],Q[lt],Nt);ft(ut.x,ut.y,u+D)}for(let lt=0,wt=R.length;lt<wt;lt++){let ut=R[lt];nt=tt[lt];for(let Ut=0,St=ut.length;Ut<St;Ut++){let C=V(ut[Ut],nt[Ut],Nt);y?ft(C.x,C.y+M[h-1].y,M[h-1].x+D):ft(C.x,C.y,u+D)}}}Y(),ot();function Y(){let st=s.length/3;if(f){let xt=0,D=B*xt;for(let Nt=0;Nt<H;Nt++){let lt=L[Nt];Lt(lt[2]+D,lt[1]+D,lt[0]+D)}xt=h+g*2,D=B*xt;for(let Nt=0;Nt<H;Nt++){let lt=L[Nt];Lt(lt[0]+D,lt[1]+D,lt[2]+D)}}else{for(let xt=0;xt<H;xt++){let D=L[xt];Lt(D[2],D[1],D[0])}for(let xt=0;xt<H;xt++){let D=L[xt];Lt(D[0]+B*h,D[1]+B*h,D[2]+B*h)}}n.addGroup(st,s.length/3-st,0)}function ot(){let st=s.length/3,xt=0;yt(z,xt),xt+=z.length;for(let D=0,Nt=R.length;D<Nt;D++){let lt=R[D];yt(lt,xt),xt+=lt.length}n.addGroup(st,s.length/3-st,1)}function yt(st,xt){let D=st.length;for(;--D>=0;){let Nt=D,lt=D-1;lt<0&&(lt=st.length-1);for(let wt=0,ut=h+g*2;wt<ut;wt++){let Ut=B*wt,St=B*(wt+1),C=xt+Nt+Ut,A=xt+lt+Ut,k=xt+lt+St,q=xt+Nt+St;Ht(C,A,k,q)}}}function ft(st,xt,D){c.push(st),c.push(xt),c.push(D)}function Lt(st,xt,D){zt(st),zt(xt),zt(D);let Nt=s.length/3,lt=S.generateTopUV(n,s,Nt-3,Nt-2,Nt-1);Kt(lt[0]),Kt(lt[1]),Kt(lt[2])}function Ht(st,xt,D,Nt){zt(st),zt(xt),zt(Nt),zt(xt),zt(D),zt(Nt);let lt=s.length/3,wt=S.generateSideWallUV(n,s,lt-6,lt-3,lt-2,lt-1);Kt(wt[0]),Kt(wt[1]),Kt(wt[3]),Kt(wt[1]),Kt(wt[2]),Kt(wt[3])}function zt(st){s.push(c[st*3+0]),s.push(c[st*3+1]),s.push(c[st*3+2])}function Kt(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return u1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new xu[s.type]().fromJSON(s)),new i(n,t.options)}},h1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new at(r,o),new at(a,c),new at(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],v=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new at(o,1-c),new at(l,1-u),new at(f,1-m),new at(v,1-p)]:[new at(a,1-c),new at(h,1-u),new at(d,1-m),new at(g,1-p)]}};function u1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Mc=class i extends ae{constructor(t=new ui([new at(0,.5),new at(-.5,-.5),new at(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ue(s,3)),this.setAttribute("normal",new ue(r,3)),this.setAttribute("uv",new ue(o,2));function l(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,m=f.holes;cs.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let S=m[g];cs.isClockWise(S)===!0&&(m[g]=S.reverse())}let v=cs.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let S=m[g];d=d.concat(S)}for(let g=0,p=d.length;g<p;g++){let S=d[g];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let g=0,p=v.length;g<p;g++){let S=v[g],M=S[0]+u,y=S[1]+u,T=S[2]+u;n.push(M,y,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return f1(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function f1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var In=class i extends ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new N,f=new N,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let S=[],M=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){let x=T/e;u.x=-t*Math.cos(s+x*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(s+x*r)*Math.sin(o+M*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(x+y,1-M),S.push(l++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){let M=h[p][S+1],y=h[p][S],T=h[p+1][S],x=h[p+1][S+1];(p!==0||o>0)&&d.push(M,y,x),(p!==n-1||c<Math.PI)&&d.push(y,T,x)}this.setIndex(d),this.setAttribute("position",new ue(m,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ds=class i extends ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new N,u=new N,f=new N;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let v=m/s*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let v=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,S=(s+1)*d+m;o.push(v,g,S),o.push(g,p,S)}this.setIndex(o),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(c,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ps=class extends Ue{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},ce=class extends kn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=im,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Bn=class extends ce{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new At(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new At(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new At(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function qa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function d1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function p1(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function kp(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let c=0;c!==t;++c)s[o++]=i[a+c]}return s}function gm(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}var ms=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bu=class extends ms{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ed,endingEnd:Ed}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Td:r=t,a=2*e-n;break;case Ad:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Td:o=t,c=2*n-e;break;case Ad:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),v=m*m,g=v*m,p=-f*g+2*f*v-f*m,S=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,M=(-1-d)*g+(1.5+d)*v+.5*m,y=d*g-d*v;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+S*o[l+T]+M*o[c+T]+y*o[u+T];return r}},wu=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Su=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qa(e,this.TimeBufferType),this.values=qa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qa(t.times,Array),values:qa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Su(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Or:e=this.InterpolantFactoryMethodDiscrete;break;case kr:e=this.InterpolantFactoryMethodLinear;break;case Il:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return kr;case this.InterpolantFactoryMethodSmooth:return Il}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&d1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Il,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let v=e[u+m];if(v!==e[f+m]||v!==e[d+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=kr;var gs=class extends $n{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Or;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends $n{};bc.prototype.ValueTypeName="color";var Gi=class extends $n{};Gi.prototype.ValueTypeName="number";var Eu=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)tn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Vi=class extends $n{InterpolantFactoryMethodLinear(t){return new Eu(this.times,this.values,this.getValueSize(),t)}};Vi.prototype.ValueTypeName="quaternion";Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends $n{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Or;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends $n{};Wi.prototype.ValueTypeName="vector";var wc=class{constructor(t="",e=-1,n=[],s=pg){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Yn(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(g1(n[o]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push($n.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=p1(c);c=kp(c,1,h),l=kp(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Gi(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){let l=t[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,v){if(d.length!==0){let g=[],p=[];gm(d,g,p,m),g.length!==0&&v.push(new u(f,g,p))}},s=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,c=t.length||-1,l=t.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let v=0;v<f[m].morphTargets.length;v++)d[f[m].morphTargets[v]]=-1;for(let v in d){let g=[],p=[];for(let S=0;S!==f[m].morphTargets.length;++S){let M=f[m];g.push(M.time),p.push(M.morphTarget===v?1:0)}s.push(new Gi(".morphTargetInfluence["+v+"]",g,p))}c=d.length*o}else{let d=".bones["+e[u].name+"]";n(Wi,d+".position",f,"pos",s),n(Vi,d+".quaternion",f,"rot",s),n(Wi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function m1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gi;case"vector":case"vector2":case"vector3":case"vector4":return Wi;case"color":return bc;case"quaternion":return Vi;case"bool":case"boolean":return gs;case"string":return xs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function g1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=m1(i.type);if(i.times===void 0){let e=[],n=[];gm(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}var os={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Tu=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},x1=new Tu,fi=class{constructor(t){this.manager=t!==void 0?t:x1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};fi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ui={},Au=class extends Error{constructor(t,e){super(t),this.response=e}},vs=class extends fi{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=os.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Ui[t]!==void 0){Ui[t].push({onLoad:e,onProgress:n,onError:s});return}Ui[t]=[],Ui[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ui[t],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,v=0,g=new ReadableStream({start(p){S();function S(){u.read().then(({done:M,value:y})=>{if(M)p.close();else{v+=y.byteLength;let T=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:d});for(let x=0,w=h.length;x<w;x++){let E=h[x];E.onProgress&&E.onProgress(T)}p.enqueue(y),S()}},M=>{p.error(M)})}}});return new Response(g)}else throw new Au(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{os.add(t,l);let h=Ui[t];delete Ui[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Ui[t];if(h===void 0)throw this.manager.itemError(t),l;delete Ui[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var Ru=class extends fi{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=os.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=ko("img");function c(){h(),os.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Zr=class extends fi{constructor(t){super(t)}load(t,e,n,s){let r=new cn,o=new Ru(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},$r=class extends He{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Sc=class extends $r{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},lh=new Xt,Bp=new N,Hp=new N,Ko=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bo,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Bp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bp),Hp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hp),e.updateMatrixWorld(),lh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(lh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Cu=class extends Ko{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Br*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Jr=class extends $r{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Cu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Gp=new Xt,Co=new N,hh=new N,Iu=class extends Ko{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Co.setFromMatrixPosition(t.matrixWorld),n.position.copy(Co),hh.copy(n.position),hh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(hh),n.updateMatrixWorld(),s.makeTranslation(-Co.x,-Co.y,-Co.z),Gp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gp)}},Ec=class extends $r{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Iu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Pu=class extends Ko{constructor(){super(new hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jr=class extends $r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new Pu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ys=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder!="undefined")return new TextDecoder().decode(t);let e="";for(let n=0,s=t.length;n<s;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch(n){return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var Tc=class extends fi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=os.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(l=>{e&&e(l),r.manager.itemEnd(t)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return os.add(t,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){s&&s(l),os.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});os.add(t,c),r.manager.itemStart(t)}};var Qr=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Vp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Vp();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Vp(){return performance.now()}var $u="\\[\\]\\.:\\/",v1=new RegExp("["+$u+"]","g"),Ju="[^"+$u+"]",y1="[^"+$u.replace("\\.","")+"]",_1=/((?:WC+[\/:])*)/.source.replace("WC",Ju),M1=/(WCOD+)?/.source.replace("WCOD",y1),b1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ju),w1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ju),S1=new RegExp("^"+_1+M1+b1+w1+"$"),E1=["material","materials","bones","map"],Lu=class{constructor(t,e,n){let s=n||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(v1,"")}static parseTrackName(t){let e=S1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);E1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=Lu;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ib=new Float32Array(1);var Wp=new at,Ac=class{constructor(t=new at(1/0,1/0),e=new at(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wp.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wp).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Du}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Du);function Nc(i,t,e,n,s){if(!window.GLB_JSON)return i.load(t,e,n,s);let r=t.match(/([^/]+)\.glb$/),o=window.GLB_ALIAS&&window.GLB_ALIAS[r[1]]||r[1];fetch(t.replace(/[^/]+\.glb$/,o+".json")).then(a=>{if(!a.ok)throw new Error(a.status+" "+t);return a.json()}).then(a=>{let c=atob(a.b64),l=new Uint8Array(c.length);for(let h=0;h<c.length;h++)l[h]=c.charCodeAt(h);i.parse(l.buffer,"",e,s)}).catch(a=>s&&s(a))}function ju(i,t){if(t===nm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===Jo||t===Ic){let e=i.getIndex();if(e===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=e.count-2,s=[];if(t===Jo)for(let o=1;o<=n;o++)s.push(e.getX(0)),s.push(e.getX(o)),s.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(e.getX(o)),s.push(e.getX(o+1)),s.push(e.getX(o+2))):(s.push(e.getX(o+2)),s.push(e.getX(o+1)),s.push(e.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}var no=class extends fi{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new of(e)}),this.register(function(e){return new af(e)}),this.register(function(e){return new gf(e)}),this.register(function(e){return new xf(e)}),this.register(function(e){return new vf(e)}),this.register(function(e){return new lf(e)}),this.register(function(e){return new hf(e)}),this.register(function(e){return new uf(e)}),this.register(function(e){return new ff(e)}),this.register(function(e){return new rf(e)}),this.register(function(e){return new df(e)}),this.register(function(e){return new cf(e)}),this.register(function(e){return new mf(e)}),this.register(function(e){return new pf(e)}),this.register(function(e){return new nf(e)}),this.register(function(e){return new yf(e)}),this.register(function(e){return new _f(e)})}load(t,e,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=ys.extractUrlBase(t);o=ys.resolveURL(l,this.path)}else o=ys.extractUrlBase(t);this.manager.itemStart(t);let a=function(l){s?s(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},c=new vs(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{r.parse(l,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r,o={},a={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===Mm){try{o[fe.KHR_BINARY_GLTF]=new Mf(t)}catch(u){s&&s(u);return}r=JSON.parse(o[fe.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Rf(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case fe.KHR_MATERIALS_UNLIT:o[u]=new sf;break;case fe.KHR_DRACO_MESH_COMPRESSION:o[u]=new bf(r,this.dracoLoader);break;case fe.KHR_TEXTURE_TRANSFORM:o[u]=new wf;break;case fe.KHR_MESH_QUANTIZATION:o[u]=new Sf;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(t,e){let n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}};function T1(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}var fe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},nf=class{constructor(t){this.parser=t,this.name=fe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,s=e.cache.get(n);if(s)return s;let r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],l,h=new At(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],gn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new jr(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ec(h),l.distance=u;break;case"spot":l=new Jr(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,qi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),s=Promise.resolve(l),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}},sf=class{constructor(){this.name=fe.KHR_MATERIALS_UNLIT}getMaterialType(){return Te}extendParams(t,e,n){let s=[];t.color=new At(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],gn),t.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,_e))}return Promise.all(s)}},rf=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}},of=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new at(a,a)}return Promise.all(r)}},af=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},cf=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},lf=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];e.sheenColor=new At(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],gn)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,_e)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},hf=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},uf=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new At().setRGB(a[0],a[1],a[2],gn),Promise.all(r)}},ff=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},df=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new At().setRGB(a[0],a[1],a[2],gn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,_e)),Promise.all(r)}},pf=class{constructor(t){this.parser=t,this.name=fe.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}},mf=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},gf=class{constructor(t){this.parser=t,this.name=fe.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},xf=class{constructor(t){this.parser=t,this.name=fe.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},vf=class{constructor(t){this.parser=t,this.name=fe.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},yf=class{constructor(t){this.name=fe.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},_f=class{constructor(t){this.name=fe.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=e.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Jn.TRIANGLES&&l.mode!==Jn.TRIANGLE_STRIP&&l.mode!==Jn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let m of u){let v=new Xt,g=new N,p=new tn,S=new N(1,1,1),M=new Qt(m.geometry,m.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&S.fromBufferAttribute(c.SCALE,y),M.setMatrixAt(y,v.compose(g,p,S));for(let y in c)if(y==="_COLOR_0"){let T=c[y];M.instanceColor=new qs(T.array,T.itemSize,T.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&m.geometry.setAttribute(y,c[y]);He.prototype.copy.call(M,m),this.parser.assignFinalMaterial(M),d.push(M)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Mm="glTF",Qo=12,xm={JSON:1313821514,BIN:5130562},Mf=class{constructor(t){this.name=fe.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,Qo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Mm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Qo,r=new DataView(t,Qo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===xm.JSON){let l=new Uint8Array(t,Qo+o,a);this.content=n.decode(l)}else if(c===xm.BIN){let l=Qo+o;this.body=t.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},bf=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=fe.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Tf[h]||h.toLowerCase();a[u]=o[h]}for(let h in t.attributes){let u=Tf[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[t.attributes[h]],d=eo[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let v=d.attributes[m],g=c[m];g!==void 0&&(v.normalized=g)}u(d)},a,l,gn,f)})})}},wf=class{constructor(){this.name=fe.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},Sf=class{constructor(){this.name=fe.KHR_MESH_QUANTIZATION}},Uc=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let o=0;o!==s;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-e,u=(n-e)/h,f=u*u,d=f*u,m=t*l,v=m-l,g=-2*d+3*f,p=d-f,S=1-g,M=p-f+u;for(let y=0;y!==a;y++){let T=o[v+y+a],x=o[v+y+c]*h,w=o[m+y+a],E=o[m+y]*h;r[y]=S*T+M*x+g*w+p*E}return r}},A1=new tn,Ef=class extends Uc{interpolate_(t,e,n,s){let r=super.interpolate_(t,e,n,s);return A1.fromArray(r).normalize().toArray(r),r}},Jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},eo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},vm={9728:pn,9729:Cn,9984:ku,9985:Lo,9986:Tr,9987:xi},ym={33071:Oi,33648:Vs,10497:Hi},Qu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Tf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},_s={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},R1={CUBICSPLINE:void 0,LINEAR:kr,STEP:Or},tf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function C1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ce({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:yi})),i.DefaultMaterial}function $s(i,t,e){for(let n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function qi(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function I1(i,t,e){let n=!1,s=!1,r=!1;for(let l=0,h=t.length;l<h;l++){let u=t[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=t.length;l<h;l++){let u=t[l];if(n){let f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function P1(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function L1(i){let t,e=i.extensions&&i.extensions[fe.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+ef(e.attributes):t=i.indices+":"+ef(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+ef(i.targets[n]);return t}function ef(i){let t="",e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function Af(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function D1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var N1=new Xt,Rf=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new T1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator!="undefined"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||n&&s<17||r&&o<98?this.textureLoader=new Zr(this.options.manager):this.textureLoader=new Tc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new vs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return $s(r,a,s),qi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){let o=e[s].joints;for(let a=0,c=o.length;a<c;a++)t[o[a]].isBone=!0}for(let s=0,r=t.length;s<r;s++){let o=t[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let s=t(e[n]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let s=0;s<e.length;s++){let r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[fe.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ys.resolveURL(e.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){let e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let o=Qu[s.type],a=eo[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Vt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Qu[s.type],l=eo[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,v,g;if(d&&d!==u){let p=Math.floor(f/d),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,M=e.cache.get(S);M||(v=new l(a,p*d,s.count*d/h),M=new Xs(v,d/h),e.cache.add(S,M)),g=new us(M,c,f%d/h,m)}else a===null?v=new l(s.count*c):v=new l(a,f,s.count*c),g=new Vt(v,c,m);if(s.sparse!==void 0){let p=Qu.SCALAR,S=eo[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,T=new S(o[1],M,s.sparse.count*p),x=new l(o[2],y,s.sparse.count*c);a!==null&&(g=new Vt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let w=0,E=T.length;w<E;w++){let b=T[w];if(g.setX(b,x[w*c]),c>=2&&g.setY(b,x[w*c+1]),c>=3&&g.setZ(b,x[w*c+2]),c>=4&&g.setW(b,x[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let s=this,r=this.json,o=r.textures[t],a=r.images[e],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=vm[f.magFilter]||Cn,h.minFilter=vm[f.minFilter]||xi,h.wrapS=ym[f.wrapS]||Hi,h.wrapT=ym[f.wrapT]||Hi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==pn&&h.minFilter!==Cn,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){let n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=s.images[t],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let m=f;e.isImageBitmapLoader===!0&&(m=function(v){let g=new cn(v);g.needsUpdate=!0,f(g)}),e.load(ys.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),qi(u,o),u.userData.mimeType=o.mimeType||D1(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[fe.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[fe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[fe.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Go,kn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ys,kn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return ce}loadMaterial(t){let e=this,n=this.json,s=this.extensions,r=n.materials[t],o,a={},c=r.extensions||{},l=[];if(c[fe.KHR_MATERIALS_UNLIT]){let u=s[fe.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,e))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new At(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],gn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",u.baseColorTexture,_e)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Le);let h=r.alphaMode||tf.OPAQUE;if(h===tf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===tf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Te&&(l.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new at(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Te&&(l.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Te){let u=r.emissiveFactor;a.emissive=new At().setRGB(u[0],u[1],u[2],gn)}return r.emissiveTexture!==void 0&&o!==Te&&l.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,_e)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),qi(u,r),e.associations.set(u,{materials:t}),r.extensions&&$s(s,u,r),u})}createUniqueName(t){let e=Fe.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[fe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return _m(c,a,e)})}let o=[];for(let a=0,c=t.length;a<c;a++){let l=t[a],h=L1(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[fe.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=_m(new ae,l,e),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,s=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?C1(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let v=h[d],g=o[d],p,S=l[d];if(g.mode===Jn.TRIANGLES||g.mode===Jn.TRIANGLE_STRIP||g.mode===Jn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new lc(v,S):new rt(v,S),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Jn.TRIANGLE_STRIP?p.geometry=ju(p.geometry,Ic):g.mode===Jn.TRIANGLE_FAN&&(p.geometry=ju(p.geometry,Jo));else if(g.mode===Jn.LINES)p=new qr(v,S);else if(g.mode===Jn.LINE_STRIP)p=new Xr(v,S);else if(g.mode===Jn.LINE_LOOP)p=new pc(v,S);else if(g.mode===Jn.POINTS)p=new Yr(v,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&P1(p,r),p.name=e.createUniqueName(r.name||"mesh_"+t),qi(p,r),g.extensions&&$s(s,p,g),e.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return r.extensions&&$s(s,u[0],r),u[0];let f=new he;r.extensions&&$s(s,f,r),e.associations.set(f,{meshes:t});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(t){let e,n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new on(jo.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new hs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),qi(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new Xt;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new uc(a,c)})}loadAnimation(t){let e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],m=s.samplers[d.sampler],v=d.target,g=v.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,S=s.parameters!==void 0?s.parameters[m.output]:m.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",S)),l.push(m),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],v=u[3],g=u[4],p=[];for(let S=0,M=f.length;S<M;S++){let y=f[S],T=d[S],x=m[S],w=v[S],E=g[S];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let b=n._createAnimationTracks(y,T,x,w,E);if(b)for(let _=0;_<b.length;_++)p.push(b[_])}return new wc(r,void 0,p)})}createNodeMesh(t){let e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(t){let e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,N1)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Ho:l.length>1?h=new he:l.length===1?h=l[0]:h=new He,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),qi(h,r),r.extensions&&$s(n,h,r),r.matrix!==void 0){let u=new Xt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],s=this,r=new he;n.name&&(r.name=s.createUniqueName(n.name)),qi(r,n),n.extensions&&$s(e,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof kn||f instanceof cn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(t,e,n,s,r){let o=[],a=t.name?t.name:t.uuid,c=[];_s[r.path]===_s.weights?t.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(_s[r.path]){case _s.weights:l=Gi;break;case _s.rotation:l=Vi;break;case _s.position:case _s.scale:l=Wi;break;default:switch(n.itemSize){case 1:l=Gi;break;case 2:case 3:default:l=Wi;break}break}let h=s.interpolation!==void 0?R1[s.interpolation]:kr,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+_s[r.path],e.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Af(e.constructor),s=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let s=this instanceof Vi?Ef:Uc;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function U1(i,t,e){let n=t.attributes,s=new mn;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new N(c[0],c[1],c[2]),new N(l[0],l[1],l[2])),a.normalized){let h=Af(eo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new N,c=new N;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=e.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let v=Af(eo[f.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new On;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function _m(i,t,e){let n=t.attributes,s=[];function r(o,a){return e.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Tf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(t.indices!==void 0&&!i.index){let o=e.getDependency("accessor",t.indices).then(function(a){i.setIndex(a)});s.push(o)}return oe.workingColorSpace!==gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${oe.workingColorSpace}" not supported.`),qi(i,t),U1(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?I1(i,t.targets,e):i})}var Cf=new WeakMap,io=class extends fi{constructor(t){super(t),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(t){return this.decoderPath=t,this}setDecoderConfig(t){return this.decoderConfig=t,this}setWorkerLimit(t){return this.workerLimit=t,this}load(t,e,n,s){let r=new vs(this.manager);r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(t,o=>{this.parse(o,e,s)},n,s)}parse(t,e,n=()=>{}){this.decodeDracoFile(t,e,null,null,_e,n).catch(n)}decodeDracoFile(t,e,n,s,r=gn,o=()=>{}){let a={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:s||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(t,a).then(e).catch(o)}decodeGeometry(t,e){let n=JSON.stringify(e);if(Cf.has(t)){let c=Cf.get(t);if(c.key===n)return c.promise;if(t.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let s,r=this.workerNextTaskID++,o=t.byteLength,a=this._getWorker(r,o).then(c=>(s=c,new Promise((l,h)=>{s._callbacks[r]={resolve:l,reject:h},s.postMessage({type:"decode",id:r,taskConfig:e,buffer:t},[t])}))).then(c=>this._createGeometry(c.geometry));return a.catch(()=>!0).then(()=>{s&&r&&this._releaseTask(s,r)}),Cf.set(t,{key:n,promise:a}),a}_createGeometry(t){let e=new ae;t.index&&e.setIndex(new Vt(t.index.array,1));for(let n=0;n<t.attributes.length;n++){let s=t.attributes[n],r=s.name,o=s.array,a=s.itemSize,c=new Vt(o,a);r==="color"&&(this._assignVertexColorSpace(c,s.vertexColorSpace),c.normalized=!(o instanceof Float32Array)),e.setAttribute(r,c)}return e}_assignVertexColorSpace(t,e){if(e!==_e)return;let n=new At;for(let s=0,r=t.count;s<r;s++)n.fromBufferAttribute(t,s),oe.toWorkingColorSpace(n,_e),t.setXYZ(s,n.r,n.g,n.b)}_loadLibrary(t,e){let n=new vs(this.manager);return n.setPath(this.decoderPath),n.setResponseType(e),n.setWithCredentials(this.withCredentials),new Promise((s,r)=>{n.load(t,s,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let t=typeof WebAssembly!="object"||this.decoderConfig.type==="js",e=[];return t?e.push(this._loadLibrary("draco_decoder.js","text")):(e.push(this._loadLibrary("draco_wasm_wrapper.js","text")),e.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(e).then(n=>{let s=n[0];t||(this.decoderConfig.wasmBinary=n[1]);let r=z1.toString(),o=["/* draco decoder */",s,"","/* worker */",r.substring(r.indexOf("{")+1,r.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([o]))}),this.decoderPending}_getWorker(t,e){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let s=new Worker(this.workerSourceURL);s._callbacks={},s._taskCosts={},s._taskLoad=0,s.postMessage({type:"init",decoderConfig:this.decoderConfig}),s.onmessage=function(r){let o=r.data;switch(o.type){case"decode":s._callbacks[o.id].resolve(o);break;case"error":s._callbacks[o.id].reject(o);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+o.type+'"')}},this.workerPool.push(s)}else this.workerPool.sort(function(s,r){return s._taskLoad>r._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[t]=e,n._taskLoad+=e,n})}_releaseTask(t,e){t._taskLoad-=t._taskCosts[e],delete t._callbacks[e],delete t._taskCosts[e]}debug(){console.log("Task load: ",this.workerPool.map(t=>t._taskLoad))}dispose(){for(let t=0;t<this.workerPool.length;++t)this.workerPool[t].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function z1(){let i,t;onmessage=function(o){let a=o.data;switch(a.type){case"init":i=a.decoderConfig,t=new Promise(function(h){i.onModuleLoaded=function(u){h({draco:u})},DracoDecoderModule(i)});break;case"decode":let c=a.buffer,l=a.taskConfig;t.then(h=>{let u=h.draco,f=new u.Decoder;try{let d=e(u,f,new Int8Array(c),l),m=d.attributes.map(v=>v.array.buffer);d.index&&m.push(d.index.array.buffer),self.postMessage({type:"decode",id:a.id,geometry:d},m)}catch(d){console.error(d),self.postMessage({type:"error",id:a.id,error:d.message})}finally{u.destroy(f)}});break}};function e(o,a,c,l){let h=l.attributeIDs,u=l.attributeTypes,f,d,m=a.GetEncodedGeometryType(c);if(m===o.TRIANGULAR_MESH)f=new o.Mesh,d=a.DecodeArrayToMesh(c,c.byteLength,f);else if(m===o.POINT_CLOUD)f=new o.PointCloud,d=a.DecodeArrayToPointCloud(c,c.byteLength,f);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!d.ok()||f.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+d.error_msg());let v={index:null,attributes:[]};for(let g in h){let p=self[u[g]],S,M;if(l.useUniqueIDs)M=h[g],S=a.GetAttributeByUniqueId(f,M);else{if(M=a.GetAttributeId(f,o[h[g]]),M===-1)continue;S=a.GetAttribute(f,M)}let y=s(o,a,f,g,p,S);g==="color"&&(y.vertexColorSpace=l.vertexColorSpace),v.attributes.push(y)}return m===o.TRIANGULAR_MESH&&(v.index=n(o,a,f)),o.destroy(f),v}function n(o,a,c){let h=c.num_faces()*3,u=h*4,f=o._malloc(u);a.GetTrianglesUInt32Array(c,u,f);let d=new Uint32Array(o.HEAPF32.buffer,f,h).slice();return o._free(f),{array:d,itemSize:1}}function s(o,a,c,l,h,u){let f=u.num_components(),m=c.num_points()*f,v=m*h.BYTES_PER_ELEMENT,g=r(o,h),p=o._malloc(v);a.GetAttributeDataArrayForAllPoints(c,u,g,v,p);let S=new h(o.HEAPF32.buffer,p,m).slice();return o._free(p),{name:l,array:S,itemSize:f}}function r(o,a){switch(a){case Float32Array:return o.DT_FLOAT32;case Int8Array:return o.DT_INT8;case Int16Array:return o.DT_INT16;case Int32Array:return o.DT_INT32;case Uint8Array:return o.DT_UINT8;case Uint16Array:return o.DT_UINT16;case Uint32Array:return o.DT_UINT32}}}var Ve=[{id:"ferrari458",name:"Ferrari 458",w:2.26,len:4.53,maxKmh:300,accel:13,handling:10},{id:"aventador",name:"Lamborghini Aventador",w:2.27,len:4.78,maxKmh:320,accel:14,handling:9.5},{id:"valhalla",name:"Aston Martin Valhalla",w:2.2,len:4.7,maxKmh:330,accel:15,handling:10.5},{id:"porsche911",name:"Porsche 911 Turbo",w:2.14,len:4.29,maxKmh:250,accel:11,handling:10},{id:"tesla3",name:"Tesla Model 3",w:2.18,len:4.69,maxKmh:240,accel:12,handling:9},{id:"urus",name:"Lamborghini Urus",w:2.26,len:5.11,maxKmh:280,accel:11,handling:8.5},{id:"peugeot3008",name:"Peugeot 3008",w:2.1,len:4.45,maxKmh:190,accel:8,handling:8},{id:"bolide",name:"Bugatti Bolide",w:2.12,len:4.76,maxKmh:500,accel:17,handling:10.5},{id:"roadster",name:"Tesla Roadster",w:1.88,len:4.6,maxKmh:400,accel:18,handling:9.5},{id:"ferrari599",name:"Ferrari 599 GTO",w:2.14,len:4.71,maxKmh:335,accel:14,handling:9.5},{id:"gt40",name:"Ford GT40",w:1.81,len:4.18,maxKmh:330,accel:13,handling:9},{id:"gtr",name:"Nissan GT-R",w:2.05,len:4.71,maxKmh:315,accel:14,handling:10},{id:"challenger",name:"Dodge Challenger",w:2.08,len:5.03,maxKmh:280,accel:11,handling:7.5},{id:"lancia037",name:"Lancia 037 Rally",w:1.88,len:3.92,maxKmh:220,accel:9,handling:9.5},{id:"kombi",name:"VW Kombi",w:2,len:4.5,maxKmh:120,accel:4.5,handling:6.5},{id:"beetle",name:"VW Beetle",w:1.56,len:4.08,maxKmh:130,accel:5,handling:7},{id:"kwid",name:"Renault Kwid",w:1.71,len:3.68,maxKmh:150,accel:6,handling:7.5},{id:"corolla",name:"Toyota Corolla",w:1.9,len:4.63,maxKmh:170,accel:7,handling:8},{id:"swift",name:"Suzuki Swift",w:1.8,len:3.85,maxKmh:180,accel:8,handling:9},{id:"ranger",name:"Ford Ranger",w:2.1,len:5.37,maxKmh:180,accel:8,handling:7},{id:"polo",name:"VW Polo",w:1.9,len:4.05,maxKmh:190,accel:8.5,handling:8.5},{id:"cullinan",name:"Rolls-Royce Cullinan",w:2.1,len:5.34,maxKmh:250,accel:10,handling:7.5},{id:"gt3",name:"Porsche 911 GT3 RS",w:1.99,len:4.57,maxKmh:312,accel:14,handling:10.5},{id:"huayra",name:"Pagani Huayra",w:2.2,len:4.6,maxKmh:383,accel:16,handling:10},{id:"chiron",name:"Bugatti Chiron",w:2.1,len:4.54,maxKmh:440,accel:17.5,handling:10},{id:"jesko",name:"Koenigsegg Jesko",w:2.2,len:4.61,maxKmh:480,accel:18,handling:10.5}],bm=new io;bm.setDecoderPath("draco/");var wm=new no;wm.setDRACOLoader(bm);var di={},so={};function F1(i,t){let e=i.scene,n=[],s=[];return e.traverse(r=>{if(!r.isMesh)return;r.castShadow=!0,r.receiveShadow=!1,r.frustumCulled=!1;let o=Array.isArray(r.material)?r.material:[r.material];for(let a of o){if(!a)continue;a.transparent&&a.opacity<.99&&(a.depthWrite=!1),a.transmission>0&&(a.transmission=0,a.transparent=!0,a.opacity=Math.min(a.opacity,.45),a.depthWrite=!1,a.needsUpdate=!0);let c=(a.name||"").toLowerCase();/tail|brake|rear.?light|back.?light|lights_?glass_?back|stop|red_glass/.test(c)&&!/front/.test(c)?s.push(a):(/head|front.?light|light.*front|lights?front|led|lamp|phare|lights_red|lichter|projector|lightemissive|lighta_material|headlights/.test(c)||/^light/.test(c))&&n.push(a),a.envMapIntensity===void 0&&(a.envMapIntensity=1)}}),{scene:e,headMats:n,tailMats:s}}function ta(i,t,e){let n=i+(t?"_lo":"");return di[n]?Promise.resolve(di[n]):(so[n]||(so[n]=new Promise((s,r)=>{Nc(wm,`models/${n}.glb`,o=>{di[n]=F1(o,!t),delete so[n],s(di[n])},e,o=>{delete so[n],r(o)})})),so[n])}var Js=(i,t)=>!!di[i+(t?"_lo":"")],zc=null;function O1(){if(zc)return zc;let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,10,64,64,64);return e.addColorStop(0,"rgba(0,0,0,0.55)"),e.addColorStop(.6,"rgba(0,0,0,0.3)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),zc=new Tn(i),zc}function js(i,t,e){let n=di[i+(t?"_lo":"")]||di[i+"_lo"],s=Ve.find(u=>u.id===i),r=n.scene.clone(!0),o=new Map;r.traverse(u=>{if(!u.isMesh)return;let f=d=>{if(d&&/^BODY_PAINT/.test(d.name)){if(!o.has(d)){let m=d.clone();m.color.setHex(e),m.metalness=Math.max(m.metalness,.5),m.roughness=Math.min(m.roughness,.35),m.envMapIntensity=1.2,o.set(d,m)}return o.get(d)}return d};u.material=Array.isArray(u.material)?u.material.map(f):f(u.material)});let a=[],c=[];r.traverse(u=>{/^wheel_(FL|FR|RL|RR)$/.test(u.name)&&c.push(u)});for(let u of c){let f=new he;f.position.copy(u.position),u.position.set(0,0,0),r.add(f),f.add(u);let d=new mn().setFromObject(u);f.userData.spin=u,f.userData.front=/F/.test(u.name),f.userData.radius=Math.max(.25,(d.max.y-d.min.y)/2),a.push(f)}let l=new rt(new De(s.w+.9,s.len+.9),new Te({map:O1(),transparent:!0,depthWrite:!1,opacity:.9}));l.rotation.x=-Math.PI/2,l.position.y=.06,l.renderOrder=1,l.userData.own=!0,r.add(l);let h=new rt(new In(.3,10,8),new Te({color:5609983,transparent:!0,opacity:0,depthWrite:!1,blending:Mn}));return h.position.set(0,.38,s.len/2+.35),h.scale.set(1.6,.45,2.2),h.userData.own=!0,r.add(h),r.userData={spec:s,wheels:a,glow:h,paint:[...o.values()],proto:n},r}function Sm(i){for(let t in di){let e=di[t];for(let n of e.headMats)n.emissive=n.emissive||new At,n.emissive.setHex(16773840),n.emissiveIntensity=i?4:0;for(let n of e.tailMats)n.emissive=n.emissive||new At,n.emissive.setHex(16722458),n.emissiveIntensity=i?2.5:0}}function Em(i){for(let t in di)di[t].scene.traverse(e=>{if(e.isMesh){let n=Array.isArray(e.material)?e.material:[e.material];for(let s of n)s&&(s.envMapIntensity=i)}})}function Qs(i){if(i){for(let t of i.userData.paint||[])t.dispose();i.traverse(t=>{t.isMesh&&t.userData.own&&(t.geometry.dispose(),t.material&&t.material.dispose&&t.material.dispose())})}}var ea=class i extends rt{constructor(){let t=i.SkyShader,e=new Ue({name:t.name,uniforms:_i.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:an,depthWrite:!1});super(new $t(1,1,1),e),this.isSky=!0}};ea.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new N},up:{value:new N(0,1,0)}},vertexShader:`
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

		}`};var Fc=i=>i[Math.floor(Math.random()*i.length)],Um="kidcars-progress-v1",it={stars:0,missions:0,deliveries:0,km:0,bestKmh:0,boosts:0,horns:0,worlds:{},cars:{},nightKm:0,photos:0,duas:0,masjids:0,goodStops:0,pads:0,stickers:{}};try{Object.assign(it,JSON.parse(localStorage.getItem(Um)||"{}"))}catch(i){}function Yi(){try{localStorage.setItem(Um,JSON.stringify(it))}catch(i){}}var kc=[{id:"star1",e:"\u2B50",n:"First Star",ok:()=>it.stars>=1},{id:"star50",e:"\u{1F31F}",n:"Star Collector",ok:()=>it.stars>=50},{id:"star200",e:"\u2728",n:"Star Hunter",ok:()=>it.stars>=200},{id:"star500",e:"\u{1F4AB}",n:"Star Master",ok:()=>it.stars>=500},{id:"star1000",e:"\u{1F320}",n:"Star Legend",ok:()=>it.stars>=1e3},{id:"m1",e:"\u{1F3AF}",n:"First Mission",ok:()=>it.missions>=1},{id:"m5",e:"\u{1F3C5}",n:"Five Missions",ok:()=>it.missions>=5},{id:"m20",e:"\u{1F3C6}",n:"Mission Champ",ok:()=>it.missions>=20},{id:"km5",e:"\u{1F6E3}\uFE0F",n:"5 km Driven",ok:()=>it.km>=5},{id:"km25",e:"\u{1F5FA}\uFE0F",n:"25 km Driven",ok:()=>it.km>=25},{id:"km100",e:"\u{1F30D}",n:"100 km Driven",ok:()=>it.km>=100},{id:"sp100",e:"\u{1F4A8}",n:"100 km/h",ok:()=>it.bestKmh>=100},{id:"sp200",e:"\u{1F680}",n:"200 km/h",ok:()=>it.bestKmh>=200},{id:"sp300",e:"\u26A1",n:"300 km/h",ok:()=>it.bestKmh>=300},{id:"wc",e:"\u{1F333}",n:"Country Driver",ok:()=>(it.worlds.country||0)>=1},{id:"wd",e:"\u{1F335}",n:"Desert Driver",ok:()=>(it.worlds.desert||0)>=1},{id:"wci",e:"\u{1F3D9}\uFE0F",n:"City Driver",ok:()=>(it.worlds.city||0)>=1},{id:"ws",e:"\u26C4",n:"Snow Driver",ok:()=>(it.worlds.snow||0)>=1},{id:"wl",e:"\u{1F3D8}\uFE0F",n:"Lenasia Driver",ok:()=>(it.worlds.lenasia||0)>=1},{id:"night",e:"\u{1F319}",n:"Night Owl",ok:()=>it.nightKm>=1},{id:"d1",e:"\u{1F6CB}\uFE0F",n:"Recliner Delivered",ok:()=>it.deliveries>=1},{id:"d10",e:"\u{1F69A}",n:"Delivery Pro",ok:()=>it.deliveries>=10},{id:"cars",e:"\u{1F697}",n:"Drove 14 Cars",ok:()=>Object.keys(it.cars).length>=14},{id:"cars26",e:"\u{1F3CE}\uFE0F",n:"Drove Every Car",ok:()=>Object.keys(it.cars).length>=26},{id:"fast",e:"\u{1F3CE}\uFE0F",n:"Speed Demon",ok:()=>it.bestKmh>=400},{id:"horn",e:"\u{1F4E3}",n:"Beep Beep",ok:()=>it.horns>=20},{id:"photo",e:"\u{1F4F8}",n:"Photographer",ok:()=>it.photos>=1},{id:"dua",e:"\u{1F932}",n:"Bismillah",ok:()=>(it.duas||0)>=5},{id:"masjid",e:"\u{1F54C}",n:"Masjid Visitor",ok:()=>(it.masjids||0)>=10},{id:"stop",e:"\u{1F6A6}",n:"Good Driver",ok:()=>(it.goodStops||0)>=5},{id:"pad",e:"\u26A1",n:"Zoom Zoom",ok:()=>(it.pads||0)>=10},{id:"jump",e:"\u{1FABD}",n:"High Flyer",ok:()=>(it.jumps||0)>=5},{id:"kind1",e:"\u{1F496}",n:"Kind Driver",ok:()=>(it.kindStars||0)>=1},{id:"kind10",e:"\u{1F49D}",n:"Super Kind",ok:()=>(it.kindStars||0)>=10},{id:"gentle",e:"\u{1F422}",n:"Gentle Driver",ok:()=>(it.gentleKm||0)>=10},{id:"days",e:"\u{1F381}",n:"Came Back 5 Days",ok:()=>(it.days||0)>=5},{id:"race1",e:"\u{1F3C1}",n:"First Win",ok:()=>(it.raceWins||0)>=1},{id:"race5",e:"\u{1F3C6}",n:"Race Champion",ok:()=>(it.raceWins||0)>=5},{id:"drift",e:"\u{1F300}",n:"Drift Star",ok:()=>(it.driftM||0)>=300},{id:"trap3",e:"\u26A1",n:"Zoom Gate Star",ok:()=>(it.trap3||0)>=1},{id:"park",e:"\u{1F17F}\uFE0F",n:"Perfect Parker",ok:()=>(it.perfectParks||0)>=1},{id:"near",e:"\u{1F62E}",n:"Close Call",ok:()=>(it.nears||0)>=10},{id:"combo",e:"\u{1F525}",n:"Combo King",ok:()=>(it.bestChain||0)>=1e3},{id:"dash",e:"\u23F1\uFE0F",n:"Dash Champion",ok:()=>(it.dashes||0)>=3}];function ro(){let i=[];for(let t of kc)!it.stickers[t.id]&&t.ok()&&(it.stickers[t.id]=1,i.push(t));return i.length&&Yi(),i}var zm=400,pi=null,tr=[],Tm=new Xt,Am=new N,Rm=new tn,k1=new N(1,1,1),Cm=new ln;function Fm(i){let t=new ui;for(let s=0;s<10;s++){let r=s%2?.3:.7,o=s/10*Math.PI*2-Math.PI/2,a=Math.cos(o)*r,c=Math.sin(o)*r;s?t.lineTo(a,c):t.moveTo(a,c)}t.closePath();let e=new fs(t,{depth:.16,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2});e.center();let n=new ce({color:16762940,emissive:16751104,emissiveIntensity:.8,roughness:.3,metalness:.4});return pi=new Qt(e,n,zm),pi.frustumCulled=!1,pi.count=0,i.add(pi),pi}function er(i,t,e){tr.length>=zm||tr.push({x:i,z:t,g:e,alive:!0,ph:Math.random()*6.28})}function Ms(i){for(let t=tr.length-1;t>=0;t--)tr[t].g===i&&tr.splice(t,1)}function Om(){tr.length=0,pi&&(pi.count=0)}var If=0;function km(i,t,e){if(!pi)return 0;If+=i*2.2;let n=0,s=0;for(let r of tr){if(!r.alive)continue;let o=!1;for(let[a,c]of t){let l=r.x-a,h=r.z-c;if(l*l+h*h<2.3*2.3){o=!0;break}}if(o){r.alive=!1,s++,e&&e(r.x,r.z);continue}Am.set(r.x,1.05+Math.sin(If*1.4+r.ph)*.14,r.z),Cm.set(0,If+r.ph,0),Rm.setFromEuler(Cm),Tm.compose(Am,Rm,k1),pi.setMatrixAt(n++,Tm)}return pi.count=n,pi.instanceMatrix.needsUpdate=!0,s}function Bm(i){let t=new he,e=new Te({color:16766282,transparent:!0,opacity:.32,depthWrite:!1,blending:Mn,side:Le,fog:!1}),n=new rt(new Ge(1.6,2.2,60,16,1,!0),e);n.position.y=30,t.add(n);let s=new rt(new ds(3.2,.25,8,32),new ce({color:16766282,emissive:16756736,emissiveIntensity:1.2,roughness:.3}));return s.rotation.x=Math.PI/2,s.position.y=.4,t.add(s),t.visible=!1,i.add(t),t.userData.tick=(r,o)=>{s.position.y=.5+Math.sin(o*2.5)*.3,s.rotation.z+=r,e.opacity=.26+Math.sin(o*3)*.08},t}function Hm(){let i=new he,t=new ce({color:5913382,roughness:.55,metalness:.05}),e=new ce({color:2825492,roughness:.7}),n=new ce({color:13677676,roughness:.35,metalness:.7}),s=(r,o,a,c,l,h,u,f=0)=>{let d=new rt(new $t(r,o,a),c);return d.position.set(l,h,u),d.rotation.x=f,d.castShadow=!0,i.add(d),d};return s(.95,.12,.9,e,0,.06,0),s(.8,.3,.8,t,0,.3,.05),s(.8,.85,.28,t,0,.78,-.42,-.22),s(.2,.42,.85,t,-.45,.42,0),s(.2,.42,.85,t,.45,.42,0),s(.7,.14,.42,t,0,.36,.62,.35),s(.5,.06,.06,n,0,1.18,-.5),i.scale.setScalar(.85),i}var Pf=26,Mi=null,Im=new Xt,Pm=new N,Lm=new tn,Dm=new N,Nm=new ln;function Gm(i){let t=new ui;t.moveTo(0,.9),t.lineTo(.75,-.1),t.lineTo(.3,-.1),t.lineTo(.3,-.9),t.lineTo(-.3,-.9),t.lineTo(-.3,-.1),t.lineTo(-.75,-.1),t.closePath();let e=new fs(t,{depth:.14,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:1});e.rotateX(-Math.PI/2),e.rotateY(Math.PI),e.scale(2,1.6,2);let n=new ce({color:16766282,emissive:16752640,emissiveIntensity:.7,roughness:.35,metalness:.3,transparent:!0,opacity:.95});return Mi=new Qt(e,n,Pf),Mi.frustumCulled=!1,Mi.count=0,i.add(Mi),Mi}function Lf(i,t,e,n){if(!i||i.length<2)return null;let s={d:1/0,i:0,t:0};for(let u=0;u<i.length-1;u++){let f=i[u],d=i[u+1],m=d[0]-f[0],v=d[1]-f[1],g=m*m+v*v||1,p=((t-f[0])*m+(e-f[1])*v)/g;p=Math.max(0,Math.min(1,p));let S=Math.hypot(t-f[0]-m*p,e-f[1]-v*p);S<s.d&&(s={d:S,i:u,t:p})}let r=s.i,o=i[r],a=i[r+1],c=n,l=o[0]+(a[0]-o[0])*s.t,h=o[1]+(a[1]-o[1])*s.t;for(;r<i.length-1;){let u=i[r+1],f=Math.hypot(u[0]-l,u[1]-h);if(f>=c){l+=(u[0]-l)*c/(f||1),h+=(u[1]-h)*c/(f||1),c=0;break}c-=f,l=u[0],h=u[1],r++}return{d:s.d,x:l,z:h}}function na(i,t,e,n){if(!Mi)return;if(!i||i.length<2){Mi.count=0;return}let s=0,r=7,o=9,a=[];{let h={d:1/0,i:0,t:0};for(let d=0;d<i.length-1;d++){let m=i[d],v=i[d+1],g=v[0]-m[0],p=v[1]-m[1],S=g*g+p*p||1,M=((t-m[0])*g+(e-m[1])*p)/S;M=Math.max(0,Math.min(1,M));let y=Math.hypot(t-m[0]-g*M,e-m[1]-p*M);y<h.d&&(h={d:y,i:d,t:M})}let u=i[h.i],f=i[h.i+1];a.push([u[0]+(f[0]-u[0])*h.t,u[1]+(f[1]-u[1])*h.t]);for(let d=h.i+1;d<i.length;d++)a.push(i[d])}let c=0,l=r;for(let h=0;h<a.length-1&&s<Pf;h++){let u=a[h],f=a[h+1],d=Math.hypot(f[0]-u[0],f[1]-u[1]);if(d<.01)continue;let m=(f[0]-u[0])/d,v=(f[1]-u[1])/d,g=Math.atan2(-m,-v);for(;l<=c+d&&s<Pf;){let p=l-c;Pm.set(u[0]+m*p,.75+Math.sin(n*4+s*.9)*.12,u[1]+v*p),Nm.set(0,g,0),Lm.setFromEuler(Nm);let S=1+Math.sin(n*4+s*.9)*.08;Dm.set(S,1,S),Im.compose(Pm,Lm,Dm),Mi.setMatrixAt(s++,Im),l+=o}c+=d}Mi.count=s,Mi.instanceMatrix.needsUpdate=!0}var B1=i=>{let t=(i.name||"").toLowerCase(),e=i.k;return/masjid|mosque|islam|sufi|jumma/.test(t)||e==="mosque"||e==="place_of_worship"?"\u{1F54C}":{mall:"\u{1F6CD}\uFE0F",school:"\u{1F3EB}",park:"\u{1F333}",supermarket:"\u{1F6D2}",hospital:"\u{1F3E5}",clinic:"\u{1F3E5}",library:"\u{1F4DA}",police:"\u{1F693}",fuel:"\u26FD",sports_centre:"\u26BD",community_centre:"\u{1F3DB}\uFE0F",childcare:"\u{1F9F8}",retail:"\u{1F3EA}",commercial:"\u{1F3EA}",chemist:"\u{1F48A}",butcher:"\u{1F969}",stationery:"\u270F\uFE0F"}[e]||"\u{1F4CD}"},H1=/cemetery|parking|residential/,Oc=class{constructor(){this.cur=null,this.seq=0,this.ownStars=0}next(t){let e=this.seq++,n={stars:()=>({kind:"stars",icon:"\u2B50",text:`Collect ${10+5*(e%3)} stars`,need:10+5*(e%3),have:0,reward:20}),km:()=>({kind:"km",icon:"\u{1F6E3}\uFE0F",text:`Drive ${e>6?2:1} km`,need:(e>6?2:1)*1e3,have:0,reward:20,unit:"km"}),speed:()=>{let a=Math.round(t.maxKmh*(.5+Math.min(.3,e*.03))/10)*10;return{kind:"speed",icon:"\u{1F4A8}",text:`Reach ${a} km/h`,need:a,have:0,reward:20,unit:"kmh"}},clean:()=>({kind:"clean",icon:"\u{1F422}",text:"Gentle driver: 600 m with no bumps",need:600,have:0,reward:25,unit:"m"}),boost:()=>({kind:"boost",icon:"\u26A1",text:"Use boost 3 times",need:3,have:0,reward:15}),horn:()=>({kind:"horn",icon:"\u{1F4E3}",text:"Honk the horn 5 times",need:5,have:0,reward:10}),pass:()=>({kind:"pass",icon:"\u{1F697}",text:`Pass ${3+e%2*2} cars`,need:3+e%2*2,have:0,reward:25}),race:()=>({kind:"race",icon:"\u{1F3C1}",text:"Race to the finish line!",need:1,have:0,reward:60}),trap:()=>({kind:"trap",icon:"\u26A1",text:`Get ${e>8?"\u2B50\u2B50\u2B50":"\u2B50\u2B50"} at a zoom gate`,need:e>8?3:2,have:0,reward:30,unit:"rating"}),drift:()=>({kind:"drift",icon:"\u{1F300}",text:`Drift for ${e>8?150:80} m`,need:e>8?150:80,have:0,reward:30,unit:"m",hint:"Turn hard and tap STOP to slide!"}),near:()=>({kind:"near",icon:"\u{1F62E}",text:`${e>8?5:3} close passes`,need:e>8?5:3,have:0,reward:30,hint:"Zoom past cars, close but no touching!"}),skill:()=>({kind:"skill",icon:"\u{1F525}",text:`Make a ${e>8?800:400}-point combo`,need:e>8?800:400,have:0,reward:35,unit:"pts",hint:"Drift, jump and pass cars in a row!"})},r=["stars","race","drift","trap","km","near","speed","skill","clean","race","boost","pass","drift","horn"].filter(a=>t.traffic||a!=="pass"&&a!=="near").filter(a=>!t.isMap||a!=="trap"&&a!=="pass"&&a!=="race").map(a=>n[a]),o=null;if(t.force&&(o=t.force==="raceMap"?this.raceMission(t):n[t.force]?n[t.force]():null),!o)if(t.isMap){let a=e%6;if(a===0?o=this.gotoMission(t):a===1?o=this.deliverMission(t):a===2?o=this.raceMission(t):a===3?o=this.starStreetMission(t):a===4&&(o=this.gotoMission(t,!0)),!o&&e%12===11&&t.showroomAt){let c=this.snap(t.road,t.showroomAt[0],t.showroomAt[1],!0),l=c?Math.hypot(c[0]-t.x,c[1]-t.z):0;c&&l>300&&l<9e3&&(o={kind:"goto",icon:"\u{1F6CB}\uFE0F",text:"Big trip: drive to Glyde-X Recliners",target:[c[0],c[1]],poi:t.showroomAt,need:1,have:0,reward:80})}o||(o=Fc([n.drift,n.skill,n.stars,n.near].filter(c=>t.traffic||c!==n.near))())}else o=r[e%r.length]();return o.phase=0,this.cur=o,this.ownStars=0,o}snap(t,e,n,s){let r=t.nearest(e,n,{skipMinor:!0});return s&&(!r||r.d>60)&&(r=t.nearest(e,n)),!r||r.d>1e8||r.d>90?null:[r.px,r.pz,r.name]}nearPoi(t,e,n){let r=t.road.data.pois.filter(o=>o.name&&!H1.test(o.k)&&o.name.length<34).map(o=>({p:o,d:Math.hypot(o.c[0]-t.x,o.c[1]-t.z)})).filter(o=>o.d>e&&o.d<n);for(let o=0;o<12&&r.length;o++){let a=Fc(r),c=this.snap(t.road,a.p.c[0],a.p.c[1]);if(c)return{p:a.p,t:c,d:a.d}}return null}gotoMission(t,e){let n=this.nearPoi(t,150,e?500:650);if(!n)return null;let s={kind:"goto",icon:B1(n.p),text:`Drive to ${n.p.name}`,target:[n.t[0],n.t[1]],poi:n.p.c,need:1,have:0,reward:25};return e&&(s.text=`Dash to ${n.p.name}!`,s.timer=Math.round(Math.max(30,n.d/6)),s.timeLimit=s.timer,s.reward=50,s.icon="\u23F1\uFE0F"),s}starStreetMission(t){let e=t.road.nodes,n=[];for(let u of t.road.roads){if(!u.name||!/residential|tertiary|secondary|unclassified/.test(u.t)||u.len<120)continue;let f=e[u.n[Math.floor(u.n.length/2)]],d=Math.hypot(f[0]-t.x,f[1]-t.z);d<150||d>600||n.push({r:u,p:f,d})}if(!n.length)return null;let{r:s,p:r}=Fc(n),o=s.n.map(u=>e[u]),a=0;for(let u of s.seg)a+=u;let c=a/2-30,l=0,h=[];for(let u=0;u<o.length-1&&h.length<10;u++){let f=o[u],d=o[u+1],m=s.seg[u],v=(d[0]-f[0])/m,g=(d[1]-f[1])/m;for(;c<l+m&&h.length<10;){if(c>=l){let p=c-l;h.push([f[0]+v*p-g*s.w/4,f[1]+g*p+v*s.w/4])}c+=6}l+=m}if(h.length<5)return null;for(let u of h)er(u[0],u[1],"mission");return{kind:"stars",icon:"\u2B50",text:`Collect ${h.length} stars on ${s.name}`,target:[h[Math.floor(h.length/2)][0],h[Math.floor(h.length/2)][1]],need:h.length,have:0,reward:30,placed:!0}}raceMission(t){let e=this.nearPoi(t,300,700);if(!e)return null;let n=t.road.route(t.x,t.z,e.t[0],e.t[1]);if(!n||n.length<3)return null;let s=0;for(let r=1;r<n.length;r++)s+=Math.hypot(n[r][0]-n[r-1][0],n[r][1]-n[r-1][1]);return s<250||s>1400?null:{kind:"race",icon:"\u{1F3C1}",text:`Race to ${e.p.name}!`,target:[e.t[0],e.t[1]],poi:e.p.c,route:n,need:1,have:0,reward:60}}deliverMission(t){if(!t.showroomAt)return null;let e=null,n=!1,s="";if(Math.hypot(t.showroomAt[0]-t.x,t.showroomAt[1]-t.z)<900&&(e=this.snap(t.road,t.showroomAt[0],t.showroomAt[1],!0)),!e){let h=this.nearPoi(t,120,500);if(!h)return null;e=h.t,n=!0,s=h.p.name}let o=t.road.nodes,a=[];for(let h of t.road.roads){if(!h.name||!/residential|living_street|unclassified/.test(h.t)||h.len<80)continue;let u=o[h.n[Math.floor(h.n.length/2)]],f=Math.hypot(u[0]-e[0],u[1]-e[1]);f<200||f>(n?600:3200)||a.push({r:h,p:u})}if(!a.length)return null;a.sort((h,u)=>Math.hypot(h.p[0]-e[0],h.p[1]-e[1])-Math.hypot(u.p[0]-e[0],u.p[1]-e[1]));let{r:c,p:l}=Fc(a.slice(0,Math.max(6,Math.ceil(a.length/4))));return{kind:"deliver",icon:"\u{1F6CB}\uFE0F",text:n?`Fetch a recliner from the Glyde-X van at ${s}`:"Pick up a recliner at Glyde-X",text2:`Deliver it to a house on ${c.name}`,target:[e[0],e[1]],target2:[l[0],l[1]],need:2,have:0,reward:40,van:n}}event(t,e){let n=this.cur;if(!n||n.done)return!1;switch(n.kind){case"stars":t==="star"&&n.have++;break;case"km":t==="dist"&&(n.have+=e);break;case"speed":t==="speed"&&(n.have=Math.max(n.have,e));break;case"clean":t==="dist"&&(n.have+=e),t==="hit"&&(n.have=0);break;case"boost":t==="boost"&&n.have++;break;case"horn":t==="horn"&&n.have++;break;case"pass":t==="pass"&&n.have++;break;case"goto":t==="pos"&&(Math.hypot(e[0]-n.target[0],e[1]-n.target[1])<22||Math.hypot(e[0]-n.poi[0],e[1]-n.poi[1])<45)&&(n.have=1);break;case"deliver":if(t==="pos"){let s=n.phase===0?n.target:n.target2;if(n.phase===0&&Math.hypot(e[0]-s[0],e[1]-s[1])<22)return n.phase=1,n.have=1,"pickup";n.phase===1&&!n.bay&&Math.hypot(e[0]-s[0],e[1]-s[1])<22&&(n.have=2)}t==="parked"&&n.phase===1&&(n.have=2);break;case"race":t==="race"&&(n.have=1,n.won=!!e,e||(n.reward=15));break;case"trap":t==="trap"&&(n.have=Math.max(n.have,e));break;case"drift":t==="driftm"&&(n.have+=e);break;case"near":t==="near"&&n.have++;break;case"skill":t==="bank"&&(n.have=Math.max(n.have,e));break}return n.have>=n.need?(n.done=!0,"done"):!1}target(){let t=this.cur;return!t||t.done?null:t.kind==="goto"||t.kind==="race"&&t.target||t.kind==="stars"&&t.placed&&t.have===0?t.target:t.kind==="deliver"?t.phase===0?t.target:t.target2:null}tick(t){let e=this.cur;return!e||e.done||e.timer==null?null:(e.timer-=t,e.timer<=0?(e.timer=null,e.reward=25,e.text=e.text.replace(/^Dash to (.*)!$/,"Drive to $1"),e.icon="\u{1F4CD}","timeout"):null)}label(){let t=this.cur;if(!t)return{icon:"",text:"",prog:""};let e=t.kind==="deliver"&&t.phase===1?t.text2:t.text,n="";return t.unit==="km"?n=`${(Math.min(t.have,t.need)/1e3).toFixed(1)} / ${(t.need/1e3).toFixed(0)} km`:t.unit==="m"?n=`${Math.min(t.have,t.need).toFixed(0)} / ${t.need} m`:t.unit==="rating"?n=t.have?"\u2B50".repeat(t.have):"":t.kind==="race"?n="":t.unit==="kmh"?n=`${Math.round(t.have)} / ${t.need}`:t.timer!=null?n=`${Math.floor(t.timer/60)}:${String(Math.ceil(t.timer%60)).padStart(2,"0")}`:t.kind==="goto"||t.kind==="deliver"?n="":n=`${t.have} / ${t.need}`,{icon:t.icon,text:e,prog:n}}};var bi=4,nr=64,Ne=13.5,en=[-4.3,0,4.3],oo=Ne/2+3.3,te=(i,t)=>i+Math.random()*(t-i);var wi=new tn,Si=new N,Ei=new N(1,1,1),jn=new Xt,Qn=new ln;function bs(i,t,e,n,s,r,o){Si.set(e,n,s),Qn.set(0,r,0),wi.setFromEuler(Qn),Ei.set(o,o,o),jn.compose(Si,wi,Ei),i.setMatrixAt(t,jn)}function Vm(i,t){let e=new Qt(i.trunk.geometry,i.trunk.material,t.length),n=new Qt(i.cards.geometry,i.cards.material,t.length*i.cards.n),s=0;return t.forEach((r,o)=>{let{x:a,z:c,scale:l}=r;Si.set(a,0,c),Qn.set(0,r.rot||0,0),wi.setFromEuler(Qn),Ei.set(l,i.trunk.h*l,l),jn.compose(Si,wi,Ei),e.setMatrixAt(o,jn);let h=i.cards;for(let u=0;u<h.n;u++){let f=te(0,6.28),d=te(-1,1),m=Math.sqrt(1-d*d)*te(.35,1),v=h.yc+d*h.ry,g=h.rx;if(h.cone){let S=(u+.5)/h.n;v=h.yc-h.ry+S*h.ry*2,g=h.rx*(1.15-S)}Si.set(a+Math.cos(f)*m*g*l,v*l,c+Math.sin(f)*m*g*l),h.flat?Qn.set(Math.PI/2-te(.15,.45),te(0,6.28),0,"YXZ"):Qn.set(te(-h.tilt,h.tilt),te(0,6.28),te(-.3,.3),"YXZ"),wi.setFromEuler(Qn);let p=l*te(.8,1.15);Ei.set(p,p,p),jn.compose(Si,wi,Ei),n.setMatrixAt(s++,jn)}}),e.castShadow=!0,n.castShadow=!0,e.frustumCulled=!1,n.frustumCulled=!1,[e,n]}var Bc=class{constructor(t,e){this.scene=t,this.style=e,this.group=new he,t.add(this.group),this.samples=[],this.chunks=new Map,this.gen={x:0,z:0,h:0,s:0,k:0,kTarget:0,left:0,rampLen:40},this.piece=null,this.piece={type:"straight",left:200},this.extend(1500)}nextPiece(){if(Math.random()<.35)return{type:"straight",left:te(80,260)};let e=te(140,480),n=te(12,65)*Math.PI/180;return{type:"curve",k:(Math.random()<.5?-1:1)/e,left:e*n,ramp:40}}extend(t){let e=this.gen;for(;e.s<t;){(!this.piece||this.piece.left<=0)&&(this.piece=this.nextPiece());let n=this.piece,s=n.type==="curve"?n.k:0;e.k+=(s-e.k)*Math.min(1,bi/35),e.h+=e.k*bi,e.x+=-Math.sin(e.h)*bi,e.z+=-Math.cos(e.h)*bi,e.s+=bi,n.left-=bi,this.samples.push({x:e.x,z:e.z,h:e.h,s:e.s,k:e.k})}}pointAt(t){let e=t/bi,n=Math.floor(e),s=e-n;n<0&&(n=0),n>=this.samples.length-1&&(n=this.samples.length-2);let r=this.samples[n],o=this.samples[n+1],a=o.h-r.h;a>Math.PI&&(a-=Math.PI*2),a<-Math.PI&&(a+=Math.PI*2);let c=r.h+a*s;return{x:r.x+(o.x-r.x)*s,z:r.z+(o.z-r.z)*s,h:c,rx:Math.cos(c),rz:-Math.sin(c),fx:-Math.sin(c),fz:-Math.cos(c)}}nearest(t,e,n){let s=this.samples.length,r=-1,o=1/0,a=Math.max(0,n-40),c=Math.min(s-1,n+40);for(let g=a;g<=c;g++){let p=this.samples[g],S=(p.x-t)**2+(p.z-e)**2;S<o&&(o=S,r=g)}let l=this.samples[r],h=Math.cos(l.h),u=-Math.sin(l.h),f=-Math.sin(l.h),d=-Math.cos(l.h),m=t-l.x,v=e-l.z;return{i:r,d:m*h+v*u,along:m*f+v*d,s:l.s+(m*f+v*d),h:l.h,fx:f,fz:d,rx:h,rz:u,k:l.k}}ensure(t){let e=Math.max(0,Math.floor((t-70)/nr)),n=Math.floor((t+330)/nr);this.extend((n+2)*nr*bi);for(let[s,r]of this.chunks)(s<e||s>n+1)&&(this.disposeChunk(r),this.chunks.delete(s));for(let s=e;s<=n;s++)this.chunks.has(s)||this.chunks.set(s,this.buildChunk(s))}disposeChunk(t){this.group.remove(t.group),Ms("c"+t.ci),t.group.traverse(e=>{if(e.isInstancedMesh){e.dispose();return}e.isMesh&&!e.userData.shared&&e.geometry.dispose()})}obstaclesNear(t){let e=[],n=Math.floor((t-20)/nr),s=Math.floor((t+20)/nr);for(let r=n;r<=s;r++){let o=this.chunks.get(r);if(o)for(let a of o.obstacles)e.push(a)}return e}ribbon(t,e,n,s,r,o,a=!1){let c=e-t+1,l=new Float32Array(c*2*3),h=new Float32Array(c*2*2),u=[];for(let d=0;d<c;d++){let m=this.samples[t+d],v=Math.cos(m.h),g=-Math.sin(m.h);l.set([m.x+v*n,r,m.z+g*n,m.x+v*s,r,m.z+g*s],d*6);let p=m.s*o;if(h.set([0,p,1,p],d*4),d<c-1){let S=d*2;s>n?u.push(S,S+1,S+2,S+1,S+3,S+2):u.push(S,S+2,S+1,S+1,S+2,S+3)}}let f=new ae;return f.setAttribute("position",new Vt(l,3)),f.setAttribute("uv",new Vt(h,2)),f.setIndex(u),f.computeVertexNormals(),f}shortRibbon(t,e,n,s,r){let a=new Float32Array(12),c=new Float32Array(8);[t,e].forEach((h,u)=>{let f=this.pointAt(h);a.set([f.x+f.rx*n,r,f.z+f.rz*n,f.x+f.rx*s,r,f.z+f.rz*s],u*6),c.set([0,u,1,u],u*4)});let l=new ae;return l.setAttribute("position",new Vt(a,3)),l.setAttribute("uv",new Vt(c,2)),l.setIndex(s>n?[0,1,2,1,3,2]:[0,2,1,1,2,3]),l.computeVertexNormals(),l}buildChunk(t){let e=this.style,n=e.mats,s=t*nr,r=Math.min(this.samples.length-1,(t+1)*nr),o=new he,a=[],c=this.samples[s].s,l=this.samples[r].s,h=new rt(this.ribbon(s,r,-Ne/2,Ne/2,.05,1/7),n.road);h.receiveShadow=!0,o.add(h);for(let m of[-1,1]){let v=new rt(this.ribbon(s,r,m*Ne/2,m*(Ne/2+3.2),.035,.14285714285714285),n.shoulder);v.receiveShadow=!0,o.add(v),o.add(new rt(this.ribbon(s,r,m*(Ne/2-.45),m*(Ne/2-.27),.07,1),n.line))}let u=[];for(let m=Math.ceil(c/9)*9;m<l;m+=9)for(let v of[-2.15,2.15])u.push(this.shortRibbon(m,m+3.2,v-.08,v+.08,.07));if(u.length){let m=G1(u);o.add(new rt(m,n.line))}if(e.guardrail){let m=(r-s+1)*2,v=new Qt(n.railGeo,n.rail,m),g=new Qt(n.postGeo,n.rail,m),p=0;for(let S=s;S<=r;S++)for(let M of[-1,1]){let y=this.samples[S],T=Math.cos(y.h),x=-Math.sin(y.h);bs(v,p,y.x+T*M*oo,.7,y.z+x*M*oo,y.h,1),bs(g,p,y.x+T*M*(oo+.05),.38,y.z+x*M*(oo+.05),y.h,1),p++}v.frustumCulled=!1,g.frustumCulled=!1,o.add(v,g)}if(e.poles){let m=Math.floor((l-c)/10)*2,v=new Qt(n.poleGeo,n.pole,m),g=0;for(let p=c;p<l-1&&g<m;p+=10)for(let S of[-1,1]){let M=this.pointAt(p);bs(v,g++,M.x+M.rx*S*(Ne/2+.9),.7,M.z+M.rz*S*(Ne/2+.9),M.h,1)}v.count=g,o.add(v)}for(let m of e.scatter){if(m.tree){let p=m.tree,S=m.perChunk,M=new Qt(p.trunk.geometry,p.trunk.material,S),y=new Qt(p.cards.geometry,p.cards.material,S*p.cards.n),T=0;for(let x=0;x<S;x++){let w=te(c,l),b=(Math.random()<.5?-1:1)*te(m.lat[0],m.lat[1]),_=this.pointAt(w),R=te(m.scale[0],m.scale[1]),P=_.x+_.rx*b,L=_.z+_.rz*b;Si.set(P,0,L),Qn.set(0,te(0,6.28),0),wi.setFromEuler(Qn),Ei.set(R,p.trunk.h*R,R),jn.compose(Si,wi,Ei),M.setMatrixAt(x,jn);let z=p.cards;for(let V=0;V<z.n;V++){let B=te(0,6.28),H=te(-1,1),O=Math.sqrt(1-H*H)*te(.35,1),Q=z.yc+H*z.ry,tt=z.rx;if(z.cone){let Y=(V+.5)/z.n;Q=z.yc-z.ry+Y*z.ry*2,tt=z.rx*(1.15-Y)}let nt=P+Math.cos(B)*O*tt*R,ct=L+Math.sin(B)*O*tt*R;Si.set(nt,Q*R,ct),z.flat?Qn.set(Math.PI/2-te(.15,.45),te(0,6.28),0,"YXZ"):Qn.set(te(-z.tilt,z.tilt),te(0,6.28),te(-.3,.3),"YXZ"),wi.setFromEuler(Qn);let dt=R*te(.8,1.15);Ei.set(dt,dt,dt),jn.compose(Si,wi,Ei),y.setMatrixAt(T++,jn)}Math.abs(b)<45&&a.push({type:"circle",x:P,z:L,r:p.obstacle*R})}M.castShadow=!0,y.castShadow=!0,M.frustumCulled=!1,y.frustumCulled=!1,o.add(M,y);continue}if(m.grass){let p=m.perChunk,S=new Qt(m.grass.geometry,m.grass.material,p);for(let M=0;M<p;M++){let y=te(c,l),x=(Math.random()<.5?-1:1)*te(m.lat[0],m.lat[1]),w=this.pointAt(y),E=te(m.scale[0],m.scale[1]);bs(S,M,w.x+w.rx*x,0,w.z+w.rz*x,te(0,6.28),E)}S.frustumCulled=!1,o.add(S);continue}let v=m.perChunk,g=m.parts.map(p=>new Qt(p.geometry,p.material,v));for(let p=0;p<v;p++){let S=te(c,l),y=(Math.random()<.5?-1:1)*te(m.lat[0],m.lat[1]),T=this.pointAt(S),x=te(m.scale[0],m.scale[1]),w=m.billboard?(Math.random()<.5?0:.5)+T.h:te(0,6.28),E=T.x+T.rx*y,b=T.z+T.rz*y;g.forEach((_,R)=>{let P=m.parts[R];bs(_,p,E,(P.y||0)*x,b,w+(P.rotY||0),x*(P.scale||1))}),m.obstacle&&Math.abs(y)<45&&a.push({type:"circle",x:E,z:b,r:m.obstacle*x})}g.forEach((p,S)=>{p.frustumCulled=!1,p.castShadow=!!m.parts[S].shadow,o.add(p)})}if(t>0)for(let m=0;m<3;m++){let v=te(c+12,l-30),g=en[Math.floor(te(0,3))];for(let p=0;p<5;p++){let S=this.pointAt(v+p*5);er(S.x+S.rx*g,S.z+S.rz*g,"c"+t)}}let f=[];if(t>0&&t%2===0&&n.padGeo){let m=te(c+40,l-40),v=en[Math.floor(te(0,3))],g=this.pointAt(m),p=new rt(n.padGeo,n.pad);p.position.set(g.x+g.rx*v,.1,g.z+g.rz*v),p.rotation.y=g.h,p.userData.shared=!0,p.renderOrder=1,o.add(p),f.push({x:p.position.x,z:p.position.z,fx:g.fx,fz:g.fz})}let d=[];if(t>1&&t%4===3&&n.rampGeo){let m=te(c+50,l-50),v=en[Math.floor(te(0,3))],g=this.pointAt(m),p=new rt(n.rampGeo,n.ramp);p.position.set(g.x+g.rx*v,.02,g.z+g.rz*v),p.rotation.y=g.h,p.castShadow=!0,p.userData.shared=!0,o.add(p),d.push({x:p.position.x,z:p.position.z,fx:g.fx,fz:g.fz})}if([[c+20,c+90],[c+100,c+170],[c+180,l-20]].forEach((v,g)=>{let p=te(v[0],v[1]),S=(t+g)%2===0?-1:1,M=this.pointAt(p),y=new he,T=n.billboards[(t*3+g)%n.billboards.length],x=new rt(n.bbPanelGeo,[n.rail,n.rail,n.rail,n.rail,T,n.rail]);x.position.set(0,7.5,0),x.userData.shared=!0,y.add(x);for(let _ of[-3.5,3.5]){let R=new rt(n.bbPostGeo,n.rail);R.position.set(_,2.25,0),R.userData.shared=!0,y.add(R)}let w=e.buildings?Ne/2+2.2:19;y.position.set(M.x+M.rx*S*w,0,M.z+M.rz*S*w),y.rotation.y=M.h-S*(e.buildings?.08:.55),o.add(y);let E=Math.cos(y.rotation.y),b=Math.sin(y.rotation.y);for(let _ of[-3.5,3.5])a.push({type:"circle",x:y.position.x+_*E,z:y.position.z-_*b,r:.3})}),t%2===1){let v=(c+l)/2,g=this.pointAt(v),p=new he;for(let y of[-1,1]){let T=new rt(n.gantryPostGeo,n.rail);T.position.set(y*(Ne/2+1.2),3.75,0),T.userData.shared=!0,p.add(T),a.push({type:"circle",x:g.x+g.rx*y*(Ne/2+1.2),z:g.z+g.rz*y*(Ne/2+1.2),r:.4})}let S=new rt(n.gantryBeamGeo,n.rail);S.position.set(0,7.5,0),S.userData.shared=!0,p.add(S);let M=new rt(n.gantrySignGeo,[n.rail,n.rail,n.rail,n.rail,n.sign,n.rail]);M.position.set(0,6,.2),M.userData.shared=!0,p.add(M),p.position.set(g.x,0,g.z),p.rotation.y=g.h,o.add(p)}if(e.buildings){let m=c+te(0,10),v=0;for(;m<l-8;){for(let x of[-1,1]){let w=(Math.floor(m/37)+x)%6===0,E=e.makeBuilding(w),b=this.pointAt(m+E.d/2),_=x*(Ne/2+4.5+E.w/2+E.gap);if(E.group.position.set(b.x+b.rx*_,0,b.z+b.rz*_),E.group.rotation.y=b.h+(w?x===-1?-Math.PI/2:Math.PI/2:0),!w&&v%3===0){let L=new rt(n.bbPanelGeo,[n.rail,n.rail,n.rail,n.rail,n.billboards[v%n.billboards.length],n.billboards[(v+1)%n.billboards.length]]),z=Math.min(1,E.d/13);L.scale.set(z,.7,1),L.position.set(x===-1?E.w/2-.3:-E.w/2+.3,E.h+2.3,0),L.rotation.y=x===-1?Math.PI/2:-Math.PI/2,L.userData.shared=!0,E.group.add(L);for(let V of[-3,3]){let B=new rt(n.bbPostGeo,n.rail);B.scale.set(.6,.5,.6),B.position.set(L.position.x,E.h+1.1,V*z),B.userData.shared=!0,E.group.add(B)}}o.add(E.group);let R=w?E.d/2:E.w/2,P=w?E.w/2:E.d/2;a.push({type:"box",x:E.group.position.x,z:E.group.position.z,hw:R,hl:P,h:E.group.rotation.y}),v++}m+=te(14,24)}let g=Math.floor((l-c)/26)*2,p=new Qt(n.lampGeo,n.lamp,g),S=new Qt(n.lampGlowGeo,n.lampGlow,g),M=new Qt(n.poolGeo,n.pool,g),y=0;for(let x=c+5;x<l-5&&y<g;x+=26)for(let w of[-1,1]){let E=this.pointAt(x),b=E.x+E.rx*w*(Ne/2+1),_=E.z+E.rz*w*(Ne/2+1);bs(p,y,b,0,_,E.h+(w===1?Math.PI:0),1),bs(S,y,b,0,_,E.h+(w===1?Math.PI:0),1),bs(M,y,b,0,_,E.h+(w===1?Math.PI:0),1),y++,a.push({type:"circle",x:b,z:_,r:.2})}let T=new Qt(n.bannerGeo,n.banner,g);for(let x=0;x<y;x++)p.getMatrixAt(x,jn),T.setMatrixAt(x,jn);T.count=y,T.frustumCulled=!1,p.count=y,S.count=y,M.count=y,M.renderOrder=2,o.add(p,S,M,T)}return this.group.add(o),{ci:t,i0:s,i1:r,group:o,obstacles:a,pads:f,ramps:d}}rampAt(t,e){for(let n of this.chunks.values())for(let s of n.ramps||[]){let r=t-s.x,o=e-s.z;if(r*r+o*o>64)continue;let a=r*s.fx+o*s.fz,c=r*s.fz-o*s.fx;if(a>-.5&&a<6.5&&Math.abs(c)<1.7)return{ramp:s,t:Math.max(0,Math.min(1,a/6))}}return null}padAt(t,e){for(let n of this.chunks.values())for(let s of n.pads||[]){let r=t-s.x,o=e-s.z;if(r*r+o*o>16)continue;let a=r*s.fx+o*s.fz,c=r*s.fz-o*s.fx;if(Math.abs(a)<2.4&&Math.abs(c)<1.9)return s}return null}dispose(){for(let t of this.chunks.values())this.disposeChunk(t);this.chunks.clear(),this.scene.remove(this.group)}};function G1(i){let t=0,e=0;for(let h of i)t+=h.attributes.position.count,e+=h.index.count;let n=new Float32Array(t*3),s=new Float32Array(t*2),r=new Float32Array(t*3),o=new Uint32Array(e),a=0,c=0;for(let h of i){n.set(h.attributes.position.array,a*3),s.set(h.attributes.uv.array,a*2),r.set(h.attributes.normal.array,a*3);let u=h.index.array;for(let f=0;f<u.length;f++)o[c+f]=u[f]+a;a+=h.attributes.position.count,c+=u.length,h.dispose()}let l=new ae;return l.setAttribute("position",new Vt(n,3)),l.setAttribute("uv",new Vt(s,2)),l.setAttribute("normal",new Vt(r,3)),l.setIndex(new Vt(o,1)),l}var Zm=new io;Zm.setDecoderPath("draco/");var $m=new no;$m.setDRACOLoader(Zm);var ao={masjid:{w:1,h:.827,d:.944},mall:{w:1,h:.31,d:.602},house:{w:1,h:.618,d:.739},showroom:{w:1,h:.457,d:.98},school:{w:1,h:.27,d:.518},engen:{w:1,h:.552,d:1.017},bigmall:{w:1,h:.236,d:.834}},Gc={},Hc=null,ti=i=>!!Gc[i];function Jm(i){if(Hc)return Hc;let t=Object.keys(ao);return Hc=Promise.all(t.map(e=>new Promise(n=>{Nc($m,`models/lm_${e}.glb`,s=>{let r=null,o=null;if(s.scene.traverse(a=>{a.isMesh&&!r&&(r=a.geometry,o=a.material)}),!r)return n();r.computeBoundingSphere(),o.roughness=.9,o.metalness=0,Gc[e]={geo:r,mat:o,...ao[e]},n()},void 0,()=>n())}))).then(()=>{i&&i()}),Hc}var Wm=new N,Xm=new tn,qm=new ln,Ym=new N,Km=new Xt;function jm(i,t){let e=Gc[i];if(!e||!t.length)return null;/test=1/.test(location.search)&&console.log("LM "+i+" "+JSON.stringify(t.map(s=>[s.x|0,s.z|0,+s.yaw.toFixed(2),+s.sx.toFixed(1),+s.sz.toFixed(1),+s.sy.toFixed(1)])));let n=new Qt(e.geo,e.mat,t.length);return t.forEach((s,r)=>{Wm.set(s.x,0,s.z),qm.set(0,s.yaw,0),Xm.setFromEuler(qm),Ym.set(s.sx,s.sy,s.sz),Km.compose(Wm,Xm,Ym),n.setMatrixAt(r,Km)}),n.castShadow=!0,n.receiveShadow=!0,n.userData.shared=!0,n.computeBoundingSphere(),n}function ia(i,t,e,n,s){let r=ao[i];if(!Gc[i])return null;let o=e-t.x,a=n-t.z,c=null;for(let g=0;g<4;g++){let p=t.h+g*Math.PI/2,S=Math.sin(p)*o+Math.cos(p)*a;(!c||S>c.dot)&&(c={yaw:p,k:g,dot:S})}let l=c.k%2===0?t.hw:t.hl,h=c.k%2===0?t.hl:t.hw,u=2*l/r.w,f=2*h/r.d,d=Math.min(u,f);if(d<(s.min||0))return null;let m=s.stretch||1;u=Math.min(u,d*m),f=Math.min(f,d*m);let v=Math.min(d,(s.maxH||1e9)/r.h);return{id:i,x:t.x,z:t.z,yaw:c.yaw,sx:u,sy:v,sz:f,h:r.h*v}}var Zt=400,Vc=["arch","white","blue","brick","modern","white","arch"],Wc=["brick","grey","peach","brick","peach"],Qm=(i,t)=>i+Math.random()*(t-i),V1=(i,t,e)=>Math.max(t,Math.min(e,i)),Me=new tn,ye=new N,be=new N(1,1,1),pe=new Xt,Ae=new ln;function se(i,t,e=0){let n=i*374761393+t*668265263+e*2147483647|0;return n=(n^n>>>13)*1274126177,n=n^n>>>16,(n>>>0)%1e5/1e5}var t0={motorway:.09,trunk:.09,primary:.085,secondary:.08,tertiary:.075,residential:.07,unclassified:.07,living_street:.065,service:.06,track:.055},e0={motorway:30,trunk:26,primary:20,secondary:17,tertiary:15,residential:11,unclassified:12,living_street:7,service:7,track:6},Yc=class{constructor(t,e,n){if(this.scene=t,this.style=e,this.data=n,this.M=e.mats,this.group=new he,t.add(this.group),this.nodes=n.nodes,this.roads=n.roads,!n.widened){for(let s of this.roads)s.w=s.t==="track"?s.w*1.15:s.t==="service"?s.w*1.3:s.w*1.45;n.widened=!0}this.suburbs=n.suburbs||[],this.signs=n.signs||[],this.tlHeads=[],this.hasRails=!1,this.isMap=!0,this.tiles=new Map,this.roadMeshes=new Map,this.areaMeshes=new Map,this.signCache=new Map,this.signMats=[],this.buildIndex(),this.makeMaterials(),this.lm=[],Jm(()=>{for(let[s,r]of this.tiles)this.disposeTile(r),this.tiles.delete(s)})}buildIndex(){let t=this.nodes;this.cell=60,this.hash=new Map,this.nodeRoads=new Map,this.roadTiles=new Map,this.tileRoads=new Map,this.tileBuildings=new Map,this.tileAreas=new Map,this.tileTrees=new Map,this.tilePois=new Map;let e=(s,r)=>s*100003+r;this.roads.forEach((s,r)=>{s.len=0,s.seg=[];for(let u=0;u<s.n.length-1;u++){let f=t[s.n[u]],d=t[s.n[u+1]],m=Math.hypot(d[0]-f[0],d[1]-f[1]);s.seg.push(m),s.len+=m;let v=Math.min(f[0],d[0]),g=Math.max(f[0],d[0]),p=Math.min(f[1],d[1]),S=Math.max(f[1],d[1]);for(let M=Math.floor(v/this.cell);M<=Math.floor(g/this.cell);M++)for(let y=Math.floor(p/this.cell);y<=Math.floor(S/this.cell);y++){let T=e(M,y),x=this.hash.get(T);x||(x=[],this.hash.set(T,x)),x.push(r*4096+u)}}s.n.forEach((u,f)=>{let d=this.nodeRoads.get(u);d||(d=[],this.nodeRoads.set(u,d)),d.push([r,f])});let o=1/0,a=-1/0,c=1/0,l=-1/0;for(let u of s.n){let f=t[u];o=Math.min(o,f[0]),a=Math.max(a,f[0]),c=Math.min(c,f[1]),l=Math.max(l,f[1])}let h=[];for(let u=Math.floor(o/Zt);u<=Math.floor(a/Zt);u++)for(let f=Math.floor(c/Zt);f<=Math.floor(l/Zt);f++){let d=e(u,f);h.push(d);let m=this.tileRoads.get(d);m||(m=[],this.tileRoads.set(d,m)),m.push(r)}this.roadTiles.set(r,h)});let n=(s,r,o,a)=>{let c=e(Math.floor(r/Zt),Math.floor(o/Zt)),l=s.get(c);l||(l=[],s.set(c,l)),l.push(a)};this.data.buildings.forEach((s,r)=>{let o=qc(s.p);s.c=o,n(this.tileBuildings,o[0],o[1],r)}),this.data.areas.forEach((s,r)=>{let o=1/0,a=-1/0,c=1/0,l=-1/0;for(let h of s.p)o=Math.min(o,h[0]),a=Math.max(a,h[0]),c=Math.min(c,h[1]),l=Math.max(l,h[1]);if(!((a-o)*(l-c)>4e6))for(let h=Math.floor(o/Zt);h<=Math.floor(a/Zt);h++)for(let u=Math.floor(c/Zt);u<=Math.floor(l/Zt);u++){let f=e(h,u),d=this.tileAreas.get(f);d||(d=[],this.tileAreas.set(f,d)),d.push(r)}}),this.data.trees.forEach(s=>n(this.tileTrees,s[0],s[1],s));for(let s of this.data.treeRows)for(let r=0;r<s.length-1;r++){let o=s[r],a=s[r+1],c=Math.hypot(a[0]-o[0],a[1]-o[1]);for(let l=0;l<c;l+=9){let h=l/c;n(this.tileTrees,o[0]+(a[0]-o[0])*h,o[1]+(a[1]-o[1])*h,[o[0]+(a[0]-o[0])*h,o[1]+(a[1]-o[1])*h])}}this.data.pois.forEach(s=>n(this.tilePois,s.c[0],s.c[1],s)),this.tileSigns=new Map,this.signs.forEach(s=>n(this.tileSigns,s[0],s[1],s)),this.tileGB=new Map,this.gb=this.data.gb&&this.data.gb.b||[],this.gb.forEach((s,r)=>{s.c=qc(s.p),n(this.tileGB,s.c[0],s.c[1],r)}),this.key=e}nearest(t,e,n){let s=this.nodes,r=null,o=1/0,a=n&&n.skipMinor,c=n&&n.exclude,l=Math.floor(t/this.cell),h=Math.floor(e/this.cell);for(let f=-1;f<=1;f++)for(let d=-1;d<=1;d++){let m=this.hash.get(this.key(l+f,h+d));if(m)for(let v of m){let g=Math.floor(v/4096),p=v%4096,S=this.roads[g];if(a&&(S.t==="service"||S.t==="track")||c===g)continue;let M=s[S.n[p]],y=s[S.n[p+1]],T=y[0]-M[0],x=y[1]-M[1],w=T*T+x*x||1,E=((t-M[0])*T+(e-M[1])*x)/w;E=V1(E,0,1);let b=M[0]+T*E,_=M[1]+x*E,R=Math.hypot(t-b,e-_),P=R-S.w/2;P<o&&(o=P,r={d:R,w:S.w,r:g,i:p,t:E,ex:T,ez:x,px:b,pz:_})}}if(!r)return{d:1e9,w:0,onRoad:!1,h:0,name:"",type:""};let u=this.roads[r.r];return r.h=Math.atan2(-r.ex,-r.ez),r.onRoad=r.d<=u.w/2+.9,r.name=u.name,r.type=u.t,r}route(t,e,n,s){let r=this.nearest(t,e),o=this.nearest(n,s);if(r.d>1e8||o.d>1e8)return null;let a=this.nodes,c=this.roads[r.r],l=this.roads[o.r];if(r.r===o.r&&r.i===o.i)return[[r.px,r.pz],[o.px,o.pz]];let h=new Map;h.set(l.n[o.i+1],Math.hypot(a[l.n[o.i+1]][0]-o.px,a[l.n[o.i+1]][1]-o.pz)),l.one||h.set(l.n[o.i],Math.hypot(a[l.n[o.i]][0]-o.px,a[l.n[o.i]][1]-o.pz));let u=b=>Math.hypot(a[b][0]-o.px,a[b][1]-o.pz),f=new Map,d=new Map,m=[],v=(b,_)=>{let R=m.length;for(m.push([_+u(b),b,_]);R>0;){let P=R-1>>1;if(m[P][0]<=m[R][0])break;[m[P],m[R]]=[m[R],m[P]],R=P}},g=()=>{let b=m[0],_=m.pop();if(m.length){m[0]=_;let R=0;for(;;){let P=2*R+1,L=P+1,z=R;if(P<m.length&&m[P][0]<m[z][0]&&(z=P),L<m.length&&m[L][0]<m[z][0]&&(z=L),z===R)break;[m[z],m[R]]=[m[R],m[z]],R=z}}return b},p=(b,_,R)=>{let P=f.get(b)+R;P<(f.has(_)?f.get(_):1/0)&&(f.set(_,P),d.set(_,b),v(_,P))},S=(b,_)=>_*(b.t==="service"?1.8:b.t==="living_street"?1.2:1),M=c.n[r.i+1],y=c.n[r.i];f.set(M,Math.hypot(a[M][0]-r.px,a[M][1]-r.pz)),v(M,f.get(M)),c.one||(f.set(y,Math.hypot(a[y][0]-r.px,a[y][1]-r.pz)),v(y,f.get(y)));let T=new Set,x=null,w=0;for(;m.length&&w++<6e4;){let[,b,_]=g();if(!T.has(b)){if(T.add(b),h.has(b)){x=b;break}for(let[R,P]of this.nodeRoads.get(b)||[]){let L=this.roads[R];L.t!=="track"&&(P<L.n.length-1&&p(b,L.n[P+1],S(L,L.seg[P])),P>0&&!L.one&&p(b,L.n[P-1],S(L,L.seg[P-1])))}}}if(x==null)return null;let E=[[o.px,o.pz]];for(let b=x;b!=null;b=d.get(b))E.push([a[b][0],a[b][1]]);return E.push([r.px,r.pz]),E.reverse(),E}stopMaterial(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");e.fillStyle="#c8102e",e.beginPath();for(let s=0;s<8;s++){let r=Math.PI/8+s*Math.PI/4;e.lineTo(64+Math.cos(r)*62,64+Math.sin(r)*62)}e.closePath(),e.fill(),e.strokeStyle="#fff",e.lineWidth=5,e.stroke(),e.fillStyle="#fff",e.font="900 40px Arial",e.textAlign="center",e.textBaseline="middle",e.fillText("STOP",64,66);let n=new Tn(t);return n.colorSpace=_e,new ce({map:n,transparent:!0,alphaTest:.5,side:Le,roughness:.5})}streetSignMaterial(t){let e="st:"+t;if(this.signCache.has(e))return this.signCache.get(e);let n=document.createElement("canvas");n.width=512,n.height=96;let s=n.getContext("2d");s.fillStyle="#1f6b3a",s.fillRect(0,0,512,96),s.strokeStyle="#fff",s.lineWidth=4,s.strokeRect(6,6,500,84),s.fillStyle="#fff",s.textAlign="center",s.textBaseline="middle";let r=44;for(s.font=`800 ${r}px Arial`;s.measureText(t.toUpperCase()).width>470&&r>20;)r-=3,s.font=`800 ${r}px Arial`;s.fillText(t.toUpperCase(),256,50);let o=new Tn(n);o.colorSpace=_e;let a=new ce({map:o,roughness:.5,side:Le});return this.signCache.set(e,a),a}suburbAt(t,e){for(let n of this.suburbs)if(ra(t,e,n.p))return n.name;return""}buildFurniture(t,e,n,s,r){var M;let o=this.nodes,a=t*Zt,c=e*Zt,l=[],h=[],u=[],f=[],d=[],m=[],v=[];for(let y of this.tileSigns.get(n)||[]){let[T,x,w]=y,E=this.nearest(T,x);if(E.d>1e8)continue;let b=E.h,_=-Math.sin(b),R=-Math.cos(b),P=Math.cos(b),L=-Math.sin(b),z=E.w;if(w==="tl"){let V=[];for(let H=-1;H<=1;H++)for(let O=-1;O<=1;O++){let Q=this.hash.get(this.key(Math.floor(T/this.cell)+H,Math.floor(x/this.cell)+O));if(Q)for(let tt of Q){let nt=Math.floor(tt/4096),ct=tt%4096,dt=this.roads[nt];if(!(dt.t==="service"||dt.t==="track"))for(let[Y,ot]of[[dt.n[ct],dt.n[ct+1]],[dt.n[ct+1],dt.n[ct]]]){let yt=o[Y],ft=o[ot];if(Math.hypot(yt[0]-T,yt[1]-x)>1.5)continue;let Lt=ft[0]-yt[0],Ht=ft[1]-yt[1],zt=Math.hypot(Lt,Ht)||1;V.push({ux:Lt/zt,uz:Ht/zt,w:dt.w})}}}let B=[];for(let H of V){if(B.some(ct=>ct.ux*H.ux+ct.uz*H.uz>.9))continue;B.push(H);let O=T+H.ux*(H.w/2+3)-H.uz*(H.w/2+1.2),Q=x+H.uz*(H.w/2+3)+H.ux*(H.w/2+1.2),tt=Math.atan2(-H.ux,-H.uz),nt=Math.abs(Math.atan2(H.uz,H.ux))%Math.PI<Math.PI/4||Math.abs(Math.atan2(H.uz,H.ux))%Math.PI>3*Math.PI/4?0:1;l.push({x:O,z:Q,h:4.2}),h.push({x:O,z:Q,yaw:tt,axis:nt,node:T*7+x*13,nx:T,nz:x,ux:H.ux,uz:H.uz}),r.push({type:"circle",x:O,z:Q,r:.15})}}else if(w==="stop"){let V=T-P*(z/2+.9),B=x-L*(z/2+.9);l.push({x:V,z:B,h:2.4}),f.push({x:V,z:B,yaw:b}),r.push({type:"circle",x:V,z:B,r:.12})}else if(w==="hump")d.push({x:E.px,z:E.pz,yaw:b,w:z});else if(w==="xing")for(let V=-2;V<=2;V++){let B=V*(z/6);m.push({x:E.px+P*B,z:E.pz+L*B,yaw:b,len:z/6*.55})}}let g=new Set,p=0;for(let y of this.tileRoads.get(n)||[]){let T=this.roads[y];if(!(!T.name||p>28))for(let x of T.n){if(g.has(x))continue;let w=o[x];if(w[0]<a||w[0]>=a+Zt||w[1]<c||w[1]>=c+Zt)continue;let E=(this.nodeRoads.get(x)||[]).map(([dt])=>this.roads[dt]).filter(dt=>dt.name&&dt.name!==T.name&&!/service|track/.test(dt.t));if(!E.length)continue;g.add(x);let b=E[0],_=o[T.n[Math.max(0,T.n.indexOf(x)-1)]],R=o[T.n[Math.min(T.n.length-1,T.n.indexOf(x)+1)]],P=R[0]-_[0],L=R[1]-_[1],z=Math.hypot(P,L)||1;P/=z,L/=z;let V=b.n.indexOf(x),B=o[b.n[Math.max(0,V-1)]],H=o[b.n[Math.min(b.n.length-1,V+1)]],O=H[0]-B[0],Q=H[1]-B[1],tt=Math.hypot(O,Q)||1;O/=tt,Q/=tt;let nt=w[0]+-L*(b.w/2+1.6)+-Q*(T.w/2+1.6),ct=w[1]+P*(b.w/2+1.6)+O*(T.w/2+1.6);this.nearest(nt,ct).d<3.5||(l.push({x:nt,z:ct,h:2.6}),v.push({x:nt,z:ct,yaw:Math.atan2(-L,P),name:T.name,y:2.45}),v.push({x:nt,z:ct,yaw:Math.atan2(-Q,O),name:b.name,y:2.15}),r.push({type:"circle",x:nt,z:ct,r:.1}),p++)}}if(l.length){let y=new Qt(this.poleGeo,this.mat.pole,l.length);l.forEach((T,x)=>{ye.set(T.x,0,T.z),Ae.set(0,0,0),Me.setFromEuler(Ae),be.set(1,T.h,1),pe.compose(ye,Me,be),y.setMatrixAt(x,pe)}),y.castShadow=!0,y.userData.shared=!0,s.add(y)}if(h.length){let y=new Qt(this.tlHeadGeo,this.mat.tlHead,h.length),T=new Qt(this.tlBulbGeo,this.mat.bulb,h.length*3);h.forEach((x,w)=>{ye.set(x.x,3.6,x.z),Ae.set(0,x.yaw,0),Me.setFromEuler(Ae),be.set(1,1,1),pe.compose(ye,Me,be),y.setMatrixAt(w,pe);let E=-Math.sin(x.yaw),b=-Math.cos(x.yaw);[.36,0,-.36].forEach((_,R)=>{ye.set(x.x+E*.16,3.6+_,x.z+b*.16),pe.compose(ye,Me,be),T.setMatrixAt(w*3+R,pe),T.setColorAt(w*3+R,new At(2236962))})}),y.userData.shared=!0,T.userData.shared=!0,s.add(y,T),this.tlHeads.push({tile:n,mesh:T,heads:h})}if(f.length){let y=new De(.75,.75),T=new Qt(y,this.mat.stop,f.length);f.forEach((x,w)=>{ye.set(x.x,2.1,x.z),Ae.set(0,x.yaw,0),Me.setFromEuler(Ae),be.set(1,1,1),pe.compose(ye,Me,be),T.setMatrixAt(w,pe)}),s.add(T)}if(d.length){let y=new Qt(this.humpGeo,this.mat.hump,d.length);d.forEach((T,x)=>{ye.set(T.x,.02,T.z),Ae.set(0,T.yaw,0),Me.setFromEuler(Ae),be.set(T.w-.6,.24,.9),pe.compose(ye,Me,be),y.setMatrixAt(x,pe)}),y.userData.shared=!0,s.add(y),this.humpList=this.humpList||[]}if(m.length){let y=new De(1,1);y.rotateX(-Math.PI/2);let T=new Qt(y,this.mat.stripe,m.length);m.forEach((x,w)=>{ye.set(x.x,.1,x.z),Ae.set(0,x.yaw,0),Me.setFromEuler(Ae),be.set(x.len,1,2.2),pe.compose(ye,Me,be),T.setMatrixAt(w,pe)}),T.userData.shared=!0,s.add(T)}for(let y of v){let T=new rt(new De(1.3,.25),this.streetSignMaterial(y.name));T.position.set(y.x,y.y,y.z),T.rotation.y=y.yaw,s.add(T)}let S=[];for(let y of this.tileRoads.get(n)||[]){let T=this.roads[y];if(!/^(primary|secondary|tertiary|trunk)$/.test(T.t)||T.len<120)continue;let x=T.n.map(E=>this.nodes[E]),w=90+se(y,3,17)*200|0;for(let E=0;E<x.length-1;E++){let b=x[E],_=x[E+1],R=T.seg[E],P=(_[0]-b[0])/R,L=(_[1]-b[1])/R;for(;w<R;){let z=b[0]+P*w,V=b[1]+L*w;if(z>=t*Zt&&z<(t+1)*Zt&&V>=e*Zt&&V<(e+1)*Zt&&!((M=this.tileSigns.get(n))!=null&&M.some(B=>Math.hypot(B[0]-z,B[1]-V)<30)))for(let B of T.one?[1]:[1,-1]){let H=P*B,O=L*B,Q=O,tt=-H,nt=T.w/4;S.push({x:z+Q*nt,z:V+tt*nt,yaw:Math.atan2(-H,-O),fx:H,fz:O})}w+=320}w-=R}}if(S.length){let y=this.M,T=new Qt(y.padGeo,y.pad,S.length);S.forEach((x,w)=>{ye.set(x.x,.1,x.z),Ae.set(0,x.yaw,0),Me.setFromEuler(Ae),be.set(1,1,1),pe.compose(ye,Me,be),T.setMatrixAt(w,pe)}),T.userData.shared=!0,T.renderOrder=1,s.add(T)}return{humps:d,pads:S}}lightAhead(t,e,n,s){let r=performance.now()/1e3,o=null;for(let a of this.tlHeads)if(a.mesh.parent)for(let c of a.heads){let l=c.nx-t,h=c.nz-e,u=l*n+h*s;if(u<-3||u>40||Math.abs(l*s-h*n)>9||-(c.ux*n+c.uz*s)<.75)continue;let f=u-6;(!o||f<o.dist)&&(o={state:this.headState(c,r),dist:f,key:c.node+":"+c.axis})}return o}headState(t,e){let s=(e%24+t.node%7)%24,r=t.axis===0?s:(s+12)%24;return r<8?"g":r<10?"a":"r"}nearFuel(t,e,n){this.fuelPois||(this.fuelPois=this.data.pois.filter(s=>s.k==="fuel"));for(let s of this.fuelPois)if(Math.hypot(s.c[0]-t,s.c[1]-e)<n)return!0;return!1}inSchool(t,e){this.schoolAreas||(this.schoolAreas=this.data.areas.filter(n=>n.k==="school").map(n=>({p:n.p,bb:Df(n.p)})));for(let n of this.schoolAreas)if(!(t<n.bb[0]||t>n.bb[2]||e<n.bb[1]||e>n.bb[3])&&ra(t,e,n.p))return!0;return!1}masjidNear(t,e,n){this.masjids||(this.masjids=this.data.buildings.filter(o=>o.rel==="muslim"||/masjid|mosque/i.test(o.name||"")).map(o=>({c:o.c,name:o.name&&!/place_of_worship/.test(o.name)?o.name:"Masjid"})));let s=null,r=n;for(let o of this.masjids){let a=Math.hypot(o.c[0]-t,o.c[1]-e);a<r&&(r=a,s=o)}return s}padAt(t,e){let n=this.tiles.get(this.key(Math.floor(t/Zt),Math.floor(e/Zt)));if(!n||!n.pads)return null;for(let s of n.pads){let r=t-s.x,o=e-s.z;if(r*r+o*o>16)continue;let a=r*s.fx+o*s.fz,c=r*s.fz-o*s.fx;if(Math.abs(a)<2.4&&Math.abs(c)<1.9)return s}return null}tickLights(t,e,n){let s=new At;for(let r of this.tlHeads){if(!r.mesh.parent)continue;let o=r.heads[0];Math.abs(o.x-e)>300||Math.abs(o.z-n)>300||(r.heads.forEach((a,c)=>{let l=this.headState(a,t);r.mesh.setColorAt(c*3,s.setHex(l==="r"?16719904:3344392)),r.mesh.setColorAt(c*3+1,s.setHex(l==="a"?16756768:3350536)),r.mesh.setColorAt(c*3+2,s.setHex(l==="g"?2162528:537368))}),r.mesh.instanceColor.needsUpdate=!0)}}makeMaterials(){let t=this.style,e=this.M,n=a=>new ce(a);this.mat={road:e.road,roadDirt:n({map:t.tex("sand"),color:10127978,roughness:1}),line:e.line,rail:e.rail,house:t.fMatsHouse,wall:t.wallMat,roof:t.roofTileMat,roofFlat:n({color:5922406,roughness:1}),park:n({map:t.tex("grass"),color:9420650,roughness:1}),pitch:n({map:t.tex("grass"),color:7320666,roughness:1}),water:n({color:4161456,roughness:.1,metalness:.3,envMapIntensity:1.5}),farm:n({map:t.tex("sand"),color:12099696,roughness:1}),lot:n({map:t.tex("pavement"),color:11184810,roughness:1}),scrub:n({map:t.tex("grass"),color:10525802,roughness:1}),railbed:n({color:5591114,roughness:1}),railsteel:n({color:9080208,roughness:.4,metalness:.8}),pavement:n({map:t.tex("pavement"),color:12170925,roughness:1}),kerb:n({color:10131600,roughness:.9,side:Le}),lineYellow:n({color:15254586,roughness:.7}),white:n({color:15921126,roughness:.8}),dome:n({color:4169082,roughness:.35,metalness:.2}),gold:n({color:13677676,roughness:.3,metalness:.7}),navy:n({color:1517628,roughness:.6})};for(let a of[this.mat.park,this.mat.pitch,this.mat.farm,this.mat.lot,this.mat.scrub])a.map=a.map.clone(),a.map.repeat.set(1/8,1/8),a.map.needsUpdate=!0;this.mat.pavement.map=this.mat.pavement.map.clone(),this.mat.pavement.map.repeat.set(1,1),this.mat.pavement.map.needsUpdate=!0,this.houseGeo=new $t(1,1,1),this.houseGeo.translate(0,.5,0);let s=this.houseGeo.attributes.uv;for(let a=0;a<s.count;a++)s.setXY(a,s.getX(a)*2.6,s.getY(a)*1);this.roofGeo=new Kr(1,1,4),this.roofGeo.rotateY(Math.PI/4),this.roofGeo.translate(0,.5,0),this.wallGeo=new $t(1,1,1),this.wallGeo.translate(0,.5,0);let r=this.wallGeo.attributes.uv;for(let a=0;a<r.count;a++)r.setXY(a,r.getX(a)*3,r.getY(a)*.5);let o=this.houseGeo.attributes.uv;for(let a=0;a<o.count;a++)o.setXY(a,o.getX(a),o.getY(a));this.fenceGeo=new De(1,1),this.fenceGeo.rotateY(Math.PI/2),this.fenceGeo.translate(0,.5,0);{let a=this.fenceGeo.attributes.uv;for(let c=0;c<a.count;c++)a.setXY(c,a.getX(c)*2,a.getY(c))}this.humpGeo=new Ge(.5,.5,1,10),this.humpGeo.rotateZ(Math.PI/2),this.poleGeo=new Ge(.07,.09,1,7),this.poleGeo.translate(0,.5,0),this.tlHeadGeo=new $t(.42,1.15,.3),this.tlBulbGeo=new In(.13,8,6),this.mat.tlHead=new ce({color:1711394,roughness:.6}),this.mat.pole=new ce({color:9080208,roughness:.5,metalness:.7}),this.mat.bulb=new ce({color:16777215,emissive:16777215,emissiveIntensity:1,roughness:.4}),this.mat.stop=this.stopMaterial(),this.mat.hump=new ce({color:6974058,roughness:1}),this.mat.stripe=new ce({color:16053492,roughness:.7})}ensure(t,e,n){let s=Math.floor(t/Zt),r=Math.floor(e/Zt),o=2;for(let[f,d]of this.tiles)(Math.abs(d.tx-s)>o+1||Math.abs(d.tz-r)>o+1)&&(this.disposeTile(d),this.tiles.delete(f));let a=0;for(let f=-o;f<=o;f++)for(let d=-o;d<=o;d++){if(a>=1&&(Math.abs(f)>1||Math.abs(d)>1)&&!n)continue;let m=this.key(s+f,r+d);this.tiles.has(m)||(this.tiles.set(m,this.buildTile(s+f,r+d,m)),a++)}let c=[];for(let f of this.tiles.values())f.steps.length&&c.push(f);if(!c.length)return;c.sort((f,d)=>Math.abs(f.tx-s)+Math.abs(f.tz-r)-(Math.abs(d.tx-s)+Math.abs(d.tz-r)));let l=n?1e9:6,h=performance.now(),u=0;for(let f of c){for(;f.steps.length&&(u===0||performance.now()-h<l);){let d=f.steps.shift();this.lm=f.lm;let m=performance.now();d();let v=performance.now()-m;this.stepMax=Math.max(this.stepMax||0,v),this.stepBy=this.stepBy||{},this.stepBy[d.label||"?"]=Math.max(this.stepBy[d.label||"?"]||0,v),this.stepN=(this.stepN||0)+1,this.stepSum=(this.stepSum||0)+v,u++}if(u&&performance.now()-h>=l)break}}finishTiles(t,e){this.ensure(t,e,!0)}obstaclesNear(t,e){let n=[],s=Math.floor(t/Zt),r=Math.floor(e/Zt);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){let c=this.tiles.get(this.key(s+o,r+a));if(c)for(let l of c.obstacles)Math.abs(l.x-t)<60&&Math.abs(l.z-e)<60&&n.push(l)}return n}disposeTile(t){this.group.remove(t.group),Ms("t"+t.tx+"_"+t.tz),this.tlHeads=this.tlHeads.filter(e=>e.tile!==this.key(t.tx,t.tz));for(let e of t.parked||[])Qs(e);t.group.traverse(e=>{if(e.isInstancedMesh){e.dispose();return}e.geometry&&!e.userData.shared&&e.geometry.dispose()});for(let e of t.roads){let n=this.roadMeshes.get(e);n&&--n.refs<=0&&(this.group.remove(n.mesh),n.mesh.traverse(s=>{s.geometry&&s.geometry.dispose()}),this.roadMeshes.delete(e))}for(let e of t.areas){let n=this.areaMeshes.get(e);n&&--n.refs<=0&&(this.group.remove(n.mesh),n.mesh.geometry.dispose(),this.areaMeshes.delete(e))}}buildTile(t,e,n){let s=new he,r=[],o=this.nodes;this.lm=[];let a=t*Zt,c=e*Zt,l={tx:t,tz:e,group:s,obstacles:r,roads:null,areas:this.tileAreas.get(n)||[],humps:[],pads:[],parked:[],steps:[],lm:this.lm},h=this.tileRoads.get(n)||[];l.roads=h;for(let M of h){let y=this.roadMeshes.get(M);y||(y={refs:0,mesh:this.buildRoad(M)},this.roadMeshes.set(M,y),this.group.add(y.mesh)),y.refs++}let u=[];for(let M of h){let y=this.roads[M];for(let T of y.n){let x=o[T];if(x[0]<a||x[0]>=a+Zt||x[1]<c||x[1]>=c+Zt)continue;let w=this.nodeRoads.get(T);if(!w||w.length<2)continue;let E=0,b=0;for(let[_]of w)E=Math.max(E,this.roads[_].w),b=Math.max(b,t0[this.roads[_].t]||.06);u.find(_=>_[0]===T)||u.push([T,x,E,b])}}if(u.length){let M=u.map(([,T,x,w])=>{let E=new Ks(x/2,14);E.rotateX(-Math.PI/2),E.translate(T[0],w+.002,T[1]);let b=E.attributes.uv;for(let _=0;_<b.count;_++)b.setXY(_,b.getX(_)*x/7,b.getY(_)*x/7);return E}),y=new rt(Xc(M),this.mat.road);y.receiveShadow=!0,s.add(y)}for(let M of this.tileAreas.get(n)||[]){let y=this.areaMeshes.get(M);if(!y){let T=this.buildArea(M);if(!T)continue;y={refs:0,mesh:T},this.areaMeshes.set(M,y),this.group.add(T)}y.refs++}let f=l.parked;for(let M of this.tileAreas.get(n)||[])l.steps.push(Object.assign(()=>{let y=this.data.areas[M];if(y.k!=="park_lot")return;let T=qc(y.p);if(T[0]<a||T[0]>=a+Zt||T[1]<c||T[1]>=c+Zt)return;let x=co(y.p);if(x.hw<8||x.hl<6)return;let w=x.hw>=x.hl,E=Math.cos(x.h)*(w?1:0)+-Math.sin(x.h)*(w?0:1),b=-Math.sin(x.h)*(w?1:0)+-Math.cos(x.h)*(w?0:1),_=-b,R=E,P=w?x.hw:x.hl,L=w?x.hl:x.hw,z=Math.max(1,Math.min(4,Math.floor(L*2/16))),V=[],B=0;for(let H=0;H<z;H++){let O=-L+8+H*16-(z>1?0:L-8);for(let Q=-P+3;Q<P-3;Q+=2.6){let tt=x.x+E*Q+_*O,nt=x.z+b*Q+R*O;if(!(!ra(tt,nt,y.p)||this.nearest(tt,nt).d<4)){for(let ct of[-1,1]){let dt=new De(.12,5);dt.rotateX(-Math.PI/2),dt.rotateY(Math.atan2(_,R)),dt.translate(tt+_*ct*2.6,.03,nt+R*ct*2.6),V.push(dt)}if(B<6&&se(tt|0,nt|0,8)<.22){let ct=se(tt|0,nt|0,9)<.5?-1:1,dt=Ve[Math.floor(se(tt|0,nt|0,10)*Ve.length)];if(Js(dt.id,!0)){let Y=js(dt.id,!0,[13832735,1525449,15921906,1381914,10133670,7153881][Math.floor(se(tt|0,nt|0,11)*6)]);Y.position.set(tt+_*ct*2.6,0,nt+R*ct*2.6),Y.rotation.y=Math.atan2(-_*ct,-R*ct),Y.traverse(ot=>{ot.userData.shared=!0}),s.add(Y),f.push(Y),B++,r.push({type:"box",x:Y.position.x,z:Y.position.z,hw:dt.w/2,hl:dt.len/2,h:Y.rotation.y})}}}}}if(V.length){let H=new rt(Xc(V),this.mat.stripe);s.add(H)}},{label:"parks"}));l.steps.push(Object.assign(()=>{for(let M of this.tilePois.get(n)||[])M.k==="fuel"&&(ti("engen")||!this.nearBuilding(M.c[0],M.c[1],6))&&this.buildFuel(M,s,r)},{label:"fuel"}));{let M=this.tileBuildings.get(n)||[];for(let y=0;y<M.length;y+=8){let T=M.slice(y,y+8);l.steps.push(Object.assign(()=>{for(let x of T){let w=this.data.buildings[x],E=this.buildBuilding(w);if(!E)continue;s.add(E);let b=co(w.p);r.push({type:"box",...b})}},{label:"osm"}))}}let d=[],m=[],v=[],g=[],p=this.tileGB.get(n)||[],S=p.length>0;for(let M=0;M<p.length;M+=60){let y=p.slice(M,M+60);l.steps.push(Object.assign(()=>this.buildGB(y,s,r,d),{label:"gb"}))}for(let M of h)l.steps.push(Object.assign(()=>{{let y=this.roads[M];if(!/residential|unclassified|living_street/.test(y.t))return;let T=21,x=10,w=0;for(let E=0;E<y.n.length-1;E++){let b=o[y.n[E]],_=o[y.n[E+1]],R=y.seg[E],P=(_[0]-b[0])/R,L=(_[1]-b[1])/R,z=-L,V=P;for(;x<R;x+=T){w++;let B=b[0]+P*x,H=b[1]+L*x;if(!(B<a||B>=a+Zt||H<c||H>=c+Zt))for(let O of[-1,1]){if(se(M,w,O+2)<.18)continue;if(S){let lt=B+z*O*(y.w/2+10),wt=H+V*O*(y.w/2+10);if(!this.gbNear(lt,wt,14))continue;let ut=y.w/2+2.2,Ut=B+z*O*ut,St=H+V*O*ut,C=(se(M,w,23)-.5)*8,A=se(M,w,47)<.45;for(let k of[C-5.5,C+5.5]){let q=Ut+P*k,K=St+L*k,Z=!0;for(let vt of[-3.75,-1.9,0,1.9,3.75]){let gt=this.nearest(q+P*vt,K+L*vt);if(gt.d<gt.w/2+1.6){Z=!1;break}}Z&&(d.push({wall:!0,palisade:A,x:q,z:K,yaw:Math.atan2(-P,-L)+(O===1?Math.PI:0),len:7.5}),r.push({type:"box",x:q,z:K,hw:.15,hl:3.75,h:Math.atan2(-P,-L)+(O===1?Math.PI:0)}))}if(se(M,w,29)<.35){let k=B+z*O*(y.w/2+1.1)+P*6,q=H+V*O*(y.w/2+1.1)+L*6;this.nearest(k,q,{exclude:M}).d>3&&((se(M,w,53)<.5?v:m).push({x:k,z:q,scale:.6+se(M,w,31)*.5,rot:se(M,w,37)*6.28}),r.push({type:"circle",x:k,z:q,r:.4}))}continue}let tt=y.w/2+8.5+se(M,w,O+7)*3,nt=B+z*O*tt,ct=H+V*O*tt,dt=this.nearest(nt,ct,{exclude:M});if(dt.d<dt.w/2+7||this.nearest(nt+P*6,ct+L*6,{exclude:M}).d<6||this.nearest(nt-P*6,ct-L*6,{exclude:M}).d<6||this.nearBuilding(nt,ct,14))continue;let Y=Math.atan2(-P,-L)+(O===1?Math.PI:0),ot=se(M,w,41),yt=se(M,w,43)<.5,ft=yt?Wc[Math.floor(ot*Wc.length)]:Vc[Math.floor(ot*Vc.length)],Lt=5.5+se(M,w,11)*1.8,Ht=4.5+se(M,w,13)*1.4,zt=(yt?6.3:3.3)+se(M,w,17)*.4;d.push({x:nt,z:ct,yaw:Y,hw:Lt,hd:Ht,hh:zt,style:ft,flat:ft==="modern"||ft==="grey"||ft==="peach"}),r.push({type:"box",x:nt,z:ct,hw:Ht,hl:Lt,h:Y});let Kt=y.w/2+2.2,st=B+z*O*Kt,xt=H+V*O*Kt,D=(se(M,w,23)-.5)*8,Nt=se(M,w,47)<.45;for(let lt of[D-5.5,D+5.5]){let wt=st+P*lt,ut=xt+L*lt,Ut=!0;for(let St of[-3.75,-1.9,0,1.9,3.75]){let C=this.nearest(wt+P*St,ut+L*St);if(C.d<C.w/2+1.6){Ut=!1;break}}Ut&&(d.push({wall:!0,palisade:Nt,x:wt,z:ut,yaw:Y,len:7.5}),r.push({type:"box",x:wt,z:ut,hw:.15,hl:3.75,h:Y}))}if(se(M,w,29)<.35){let lt=B+z*O*(y.w/2+1.1)+P*6,wt=H+V*O*(y.w/2+1.1)+L*6;(se(M,w,53)<.5?v:m).push({x:lt,z:wt,scale:.6+se(M,w,31)*.5,rot:se(M,w,37)*6.28}),r.push({type:"circle",x:lt,z:wt,r:.4})}}}x-=R}}},{label:"houses"}));return l.steps.push(Object.assign(()=>{let M=d.filter(y=>y.wall);for(let y of["arch","brick","modern","white","blue","grey","peach"]){let T=d.filter(R=>!R.wall&&R.style===y);if(!T.length)continue;let x=new Qt(this.houseGeo,this.style.lenMats[y],T.length),w=T.filter(R=>!R.flat),E=T.filter(R=>R.flat),b=w.length?new Qt(this.roofGeo,this.mat.roof,w.length):null,_=E.length?new Qt(this.wallGeo,this.mat.roofFlat,E.length):null;T.forEach((R,P)=>{ye.set(R.x,0,R.z),Ae.set(0,R.yaw,0),Me.setFromEuler(Ae),be.set(R.hd*2,R.hh,R.hw*2),pe.compose(ye,Me,be),x.setMatrixAt(P,pe)}),w.forEach((R,P)=>{ye.set(R.x,R.hh,R.z),Ae.set(0,R.yaw,0),Me.setFromEuler(Ae),be.set((R.hd+.6)*2*Math.SQRT1_2,2+R.hd*.12,(R.hw+.6)*2*Math.SQRT1_2),pe.compose(ye,Me,be),b.setMatrixAt(P,pe)}),E.forEach((R,P)=>{ye.set(R.x,R.hh,R.z),Ae.set(0,R.yaw,0),Me.setFromEuler(Ae),be.set(R.hd*2+.3,.35,R.hw*2+.3),pe.compose(ye,Me,be),_.setMatrixAt(P,pe)}),x.castShadow=!0,x.receiveShadow=!0,x.userData.shared=!0,s.add(x),b&&(b.castShadow=!0,b.userData.shared=!0,s.add(b)),_&&(_.userData.shared=!0,s.add(_))}for(let y of[!1,!0]){let T=M.filter(w=>!!w.palisade===y);if(!T.length)continue;let x=new Qt(y?this.fenceGeo:this.wallGeo,y?this.style.palisadeMat:this.mat.wall,T.length);T.forEach((w,E)=>{ye.set(w.x,0,w.z),Ae.set(0,w.yaw,0),Me.setFromEuler(Ae),be.set(y?1:.25,1.8,w.len),pe.compose(ye,Me,be),x.setMatrixAt(E,pe)}),x.castShadow=!y,x.userData.shared=!0,s.add(x)}},{label:"housemesh"})),l.steps.push(Object.assign(()=>{let M=0,y=[];for(let T of h){let x=this.roads[T];if(!/primary|secondary|tertiary|trunk/.test(x.t)||/link/.test(x.t))continue;let w=12+se(T,3)*20,E=0;for(let b=0;b<x.n.length-1;b++){let _=o[x.n[b]],R=o[x.n[b+1]],P=x.seg[b],L=(R[0]-_[0])/P,z=(R[1]-_[1])/P,V=-z,B=L;for(;w<P-4;w+=34){E++;let H=_[0]+L*w,O=_[1]+z*w;if(H<a||H>=a+Zt||O<c||O>=c+Zt)continue;let Q=E%2?-1:1,tt=Q*(x.w/2+1),nt=H+V*tt,ct=O+B*tt;if(!(this.nearest(nt,ct,{exclude:T}).d<4)){if(y.push({x:nt,z:ct,h:Math.atan2(-L,-z)+(Q===1?Math.PI/2:-Math.PI/2)}),M++,r.push({type:"circle",x:nt,z:ct,r:.2}),E%5===2){let dt=H+V*Q*(x.w/2+6.5),Y=O+B*Q*(x.w/2+6.5);if(this.nearest(dt,Y,{exclude:T}).d>7&&!this.nearBuilding(dt,Y,12)&&!this.gbNear(dt,Y,9)){let ot=this.M,yt=new he,ft=ot.billboards[(T+E)%ot.billboards.length],Lt=new rt(ot.bbPanelGeo,[ot.rail,ot.rail,ot.rail,ot.rail,ft,ft]);Lt.position.set(0,7.5,0),Lt.userData.shared=!0,yt.add(Lt);for(let Kt of[-3.5,3.5]){let st=new rt(ot.bbPostGeo,ot.rail);st.position.set(Kt,2.25,0),st.userData.shared=!0,yt.add(st)}yt.position.set(dt,0,Y),yt.rotation.y=Math.atan2(-L,-z)-Q*.5,s.add(yt);let Ht=Math.cos(yt.rotation.y),zt=Math.sin(yt.rotation.y);for(let Kt of[-3.5,3.5])r.push({type:"circle",x:dt+Kt*Ht,z:Y-Kt*zt,r:.3})}}if(E%3===0){let dt=H+V*-Q*(x.w/2+1.4),Y=O+B*-Q*(x.w/2+1.4);this.nearest(dt,Y,{exclude:T}).d>4&&!this.nearBuilding(dt,Y,9)&&((se(T,E,61)<.5?g:v).push({x:dt,z:Y,scale:.9+se(T,E,63)*.4,rot:se(T,E,67)*6.28}),r.push({type:"circle",x:dt,z:Y,r:.45}))}}}w-=P}}if(M){let T=this.M,x=new Qt(T.lampGeo,T.lamp,M),w=new Qt(T.lampGlowGeo,T.lampGlow,M),E=new Qt(T.poolGeo,T.pool,M);y.forEach((_,R)=>{ye.set(_.x,0,_.z),Ae.set(0,_.h,0),Me.setFromEuler(Ae),be.set(1,1,1),pe.compose(ye,Me,be),x.setMatrixAt(R,pe),w.setMatrixAt(R,pe),E.setMatrixAt(R,pe)});let b=new Qt(T.bannerGeo,T.banner,M);for(let _=0;_<M;_++)x.getMatrixAt(_,pe),b.setMatrixAt(_,pe);x.castShadow=!0,E.renderOrder=2;for(let _ of[x,w,E,b])_.userData.shared=!0,_.frustumCulled=!1,s.add(_)}},{label:"lamps"})),l.steps.push(Object.assign(()=>{let M=this.buildFurniture(t,e,n,s,r);l.humps=M.humps,l.pads=M.pads;for(let y of this.tileTrees.get(n)||[])m.push({x:y[0],z:y[1],scale:.8+se(y[0]|0,y[1]|0)*.5,rot:0}),r.push({type:"circle",x:y[0],z:y[1],r:.5});for(let y of this.tileAreas.get(n)||[]){let T=this.data.areas[y];if(T.k!=="park"&&T.k!=="grass")continue;let x=qc(T.p);if(x[0]<a||x[0]>=a+Zt||x[1]<c||x[1]>=c+Zt)continue;let w=Df(T.p),E=Math.min(14,Math.floor((w[2]-w[0])*(w[3]-w[1])/2500));for(let b=0;b<E;b++){let _=w[0]+se(y,b,1)*(w[2]-w[0]),R=w[1]+se(y,b,2)*(w[3]-w[1]);ra(_,R,T.p)&&(this.nearest(_,R).d<8||(m.push({x:_,z:R,scale:.9+se(y,b,3)*.5,rot:0}),r.push({type:"circle",x:_,z:R,r:.5})))}}if(m.length){let[y,T]=Vm(this.style.treeStyles.oakTree,m);y.userData.shared=!0,T.userData.shared=!0,s.add(y,T)}for(let[y,T]of[[v,this.style.jacaranda],[g,this.style.palm]])if(!(!y.length||!T))for(let x of T){let w=new Qt(x.geometry,x.material,y.length);y.forEach((E,b)=>{ye.set(E.x,0,E.z),Ae.set(0,E.rot,0),Me.setFromEuler(Ae),be.set(E.scale,E.scale,E.scale),pe.compose(ye,Me,be),w.setMatrixAt(b,pe)}),w.castShadow=!0,w.userData.shared=!0,w.frustumCulled=!1,s.add(w)}{let y=0;for(let T of h){let x=this.roads[T];if(x.t==="service"||x.t==="track"||x.len<60)continue;let w=30+se(T,1)*40,E=0;for(let b=0;b<x.n.length-1&&y<30;b++){let _=o[x.n[b]],R=o[x.n[b+1]],P=x.seg[b],L=(R[0]-_[0])/P,z=(R[1]-_[1])/P,V=-z,B=L;for(;w+12<P&&y<30;w+=90){E++;let H=_[0]+L*w,O=_[1]+z*w;if(H<a||H>=a+Zt||O<c||O>=c+Zt)continue;let tt=(se(T,E,5)<.5?-1:1)*x.w/4;for(let nt=0;nt<3;nt++)er(H+L*nt*5+V*tt,O+z*nt*5+B*tt,"t"+t+"_"+e);y+=3}w-=P}}}if(this.style.showroomAt&&Math.floor(this.style.showroomAt[0]/Zt)===t&&Math.floor(this.style.showroomAt[1]/Zt)===e){let[y,T,x]=this.style.showroomAt;if(ti("showroom")){let E=ao.showroom;this.lm.push({id:"showroom",x:y,z:T,yaw:x,sx:18,sy:18,sz:18});let b=new rt(new De(6.4,1.6),this.M.sign);b.position.set(y+Math.sin(x)*(E.d*18/2+.06),E.h*18*.64,T+Math.cos(x)*(E.d*18/2+.06)),b.rotation.y=x,b.userData.shared=!0,s.add(b),r.push({type:"box",x:y,z:T,hw:18/2,hl:E.d*18/2,h:x})}else{let w=this.style.makeBuilding(!0);w.group.position.set(y,0,T),w.group.rotation.y=x,s.add(w.group),r.push({type:"box",x:y,z:T,hw:w.w/2,hl:w.d/2,h:x})}}{let y={};for(let T of this.lm)(y[T.id]=y[T.id]||[]).push(T);for(let T in y){let x=jm(T,y[T]);x&&s.add(x)}this.lm=[]}},{label:"furniture"})),this.group.add(s),l}gbNear(t,e,n){let s=Math.floor(t/Zt),r=Math.floor(e/Zt);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++)for(let c of this.tileGB.get(this.key(s+o,r+a))||[]){let l=this.gb[c].c;if(Math.hypot(l[0]-t,l[1]-e)<n)return!0}return!1}buildGB(t,e,n,s){let r=this.style.lenMats,o={arch:[],brick:[],modern:[],white:[],blue:[],grey:[],peach:[],flats:[]},a=[],c=[];for(let l of t){let h=this.gb[l],u=h.c;if(this.nearBuilding(u[0],u[1],9)||this.style.showroomAt&&Math.hypot(u[0]-this.style.showroomAt[0],u[1]-this.style.showroomAt[1])<26||ti("engen")&&this.nearFuel(u[0],u[1],24))continue;let f=this.nearest(u[0],u[1]);if(f.d<f.w/2+2.5)continue;let d=co(h.p),m=h.a,v=se(u[0]|0,u[1]|0,3),g,p,S=!1;if(m>450)g="flats",p=m>1200?8:6.6,S=!0;else if(m<70)g=v<.5?"arch":v<.8?"white":"modern",p=3.2,S=g==="modern";else{let M=m>150?se(u[0]|0,u[1]|0,4)<.6:se(u[0]|0,u[1]|0,4)<.25;g=M?Wc[Math.floor(v*Wc.length)]:Vc[Math.floor(v*Vc.length)],p=M?6.3:3.4,S=g==="modern"||g==="grey"||g==="peach"}if(m>=220&&ti("school")&&m/(4*d.hw*d.hl)>.7&&Math.max(d.hw,d.hl)/Math.min(d.hw,d.hl)>1.6&&this.inSchool(u[0],u[1])){let M=ia("school",d,f.px!=null?f.px:u[0]+1,f.px!=null?f.pz:u[1],{min:12,maxH:7.5,stretch:1.8});if(M){this.lm.push(M),n.push({type:"box",...d});continue}}if(m>=190&&m<=450&&ti("house")&&m/(4*d.hw*d.hl)>.78&&se(u[0]|0,u[1]|0,6)<.45){let M=ia("house",d,f.px!=null?f.px:u[0]+1,f.px!=null?f.pz:u[1],{min:9,maxH:7.4,stretch:1.3});if(M){this.lm.push(M),n.push({type:"box",...d});continue}}if(m>450&&h.p.length>4){let M=new ui(h.p.map(w=>new at(w[0],-w[1]))),y=new fs(M,{depth:p,bevelEnabled:!1});y.rotateX(-Math.PI/2);let T=y.attributes.uv;for(let w=0;w<T.count;w++)T.setXY(w,T.getX(w)/9,T.getY(w)/(p>7?p/2:p));let x=new rt(y,[this.mat.roofFlat,r.flats]);x.castShadow=!0,x.receiveShadow=!0,e.add(x),n.push({type:"box",...d});continue}o[g].push({x:d.x,z:d.z,yaw:d.h,hw:d.hw,hl:d.hl,h:p}),S?c.push({x:d.x,z:d.z,yaw:d.h,hw:d.hw,hl:d.hl,h:p}):a.push({x:d.x,z:d.z,yaw:d.h,hw:d.hw,hl:d.hl,h:p}),n.push({type:"box",...d})}for(let l in o){let h=o[l];if(!h.length)continue;let u=new Qt(this.houseGeo,r[l],h.length);h.forEach((f,d)=>{ye.set(f.x,0,f.z),Ae.set(0,f.yaw,0),Me.setFromEuler(Ae),be.set(f.hw*2,f.h,f.hl*2),pe.compose(ye,Me,be),u.setMatrixAt(d,pe)}),u.castShadow=!0,u.receiveShadow=!0,u.userData.shared=!0,e.add(u)}if(a.length){let l=new Qt(this.roofGeo,this.mat.roof,a.length);a.forEach((h,u)=>{ye.set(h.x,h.h,h.z),Ae.set(0,h.yaw,0),Me.setFromEuler(Ae),be.set((h.hw+.5)*2*Math.SQRT1_2,1.6+Math.min(h.hw,h.hl)*.2,(h.hl+.5)*2*Math.SQRT1_2),pe.compose(ye,Me,be),l.setMatrixAt(u,pe)}),l.castShadow=!0,l.userData.shared=!0,e.add(l)}if(c.length){let l=new Qt(this.wallGeo,this.mat.roofFlat,c.length);c.forEach((h,u)=>{ye.set(h.x,h.h,h.z),Ae.set(0,h.yaw,0),Me.setFromEuler(Ae),be.set(h.hw*2+.3,.35,h.hl*2+.3),pe.compose(ye,Me,be),l.setMatrixAt(u,pe)}),l.userData.shared=!0,e.add(l)}}humpAt(t,e){let n=this.tiles.get(this.key(Math.floor(t/Zt),Math.floor(e/Zt)));if(!n||!n.humps)return null;for(let s of n.humps){let r=t-s.x,o=e-s.z;if(r*r+o*o>s.w*s.w)continue;let a=-Math.sin(s.yaw),c=-Math.cos(s.yaw),l=r*a+o*c;if(Math.abs(l)<.6)return s}return null}nearBuilding(t,e,n){let s=Math.floor(t/Zt),r=Math.floor(e/Zt);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++)for(let c of this.tileBuildings.get(this.key(s+o,r+a))||[]){let l=this.data.buildings[c].c;if(Math.hypot(l[0]-t,l[1]-e)<n)return!0}return!1}buildRoad(t){let e=this.roads[t],n=this.nodes,s=e.n.map(u=>n[u]),r=e.w,o=t0[e.t]||.06,a=new he,c=e.t==="track"?this.mat.roadDirt:this.mat.road,l=new rt(sa(s,-r/2,r/2,o,1/7),c);l.receiveShadow=!0,a.add(l);let h=[s[0],s[s.length-1]].map(u=>{let f=new Ks(r/2,12);return f.rotateX(-Math.PI/2),f.translate(u[0],o,u[1]),f});if(a.add(new rt(Xc(h),c)),/residential|tertiary|secondary|primary|unclassified|living_street/.test(e.t)&&!/link/.test(e.t))for(let u of[-1,1]){let f=new rt(sa(s,u*(r/2-.05),u*(r/2+1.9),o+.12,.25),this.mat.pavement);f.receiveShadow=!0,a.add(f),a.add(new rt(sa(s,u*(r/2-.08),u*(r/2-.05),o,1,o+.12),this.mat.kerb))}if(r>=8.4){for(let g of[-1,1])a.add(new rt(sa(s,g*(r/2-.45),g*(r/2-.3),o+.01,1),this.mat.lineYellow));let u=e.one?Math.max(2,e.lanes||Math.round(r/3.6)):2,f=[],d=[];if(e.one)for(let g=1;g<u;g++)d.push(-r/2+r/u*g);else d.push(0);let m=0,v=e.len;for(let g=0;g<s.length-1;g++){let p=s[g],S=s[g+1],M=e.seg[g],y=(S[0]-p[0])/M,T=(S[1]-p[1])/M,x=-T,w=y;for(let E=(9-m%9)%9;E+3<M;E+=9)for(let b of d){let _=[p[0]+y*E+x*b,p[1]+T*E+w*b],R=[p[0]+y*(E+3)+x*b,p[1]+T*(E+3)+w*b];f.push(sa([_,R],-.08,.08,o+.01,1))}m+=M}f.length&&a.add(new rt(Xc(f),this.mat.line))}return a}buildArea(t){let e=this.data.areas[t];if(e.p.length<3)return null;let n={park:this.mat.park,grass:this.mat.park,pitch:this.mat.pitch,water:this.mat.water,wet:this.mat.water,farm:this.mat.farm,ind:this.mat.lot,com:this.mat.lot,park_lot:this.mat.lot,scrub:this.mat.scrub,school:this.mat.park,quarry:this.mat.farm}[e.k];if(!n)return null;let s=new ui(e.p.map(c=>new at(c[0],-c[1]))),r=new Mc(s);r.rotateX(-Math.PI/2);let o={water:.03,wet:.025,park:.02,grass:.02,pitch:.022,farm:.015,scrub:.015,ind:.018,com:.018,park_lot:.019,school:.02,quarry:.015}[e.k]||.02;r.translate(0,o,0);let a=new rt(r,n);return a.receiveShadow=!0,a}buildBuilding(t){if(t.p.length<3)return null;let n=this.style.lenMats,s=t.k+" "+(t.am||"")+" "+(t.shop||"")+" "+(t.name||""),r=t.rel==="muslim"||/masjid|mosque|islam|jumma|sufi|musallah/i.test(s)||t.k==="mosque",o=/mall|supermarket|plaza|shopping|centre|center|hyper|spar|pick n pay|checkers|shoprite/i.test(s)&&!/school|clinic|community|civic|sports|recreation|health/i.test(s),a=!o&&/retail|commercial|shop|kfc|mcdonald|hardware|station|store|pharmacy|chemist|butcher|cafe|restaurant|takeaway/i.test(s),c=/school|college|madressa|madrasah|academy/i.test(s),l=/hospital|clinic|police|library|court|civic|municipal|community|hall|post office|bank/i.test(s),h=/apartments|flats|residential;?apartments/i.test(t.k),u=Df(t.p),f=Math.min(u[2]-u[0],u[3]-u[1]),d=W1(t.p),m=t.c,v=t.lv?t.lv*3.3:t.h;t.lv||(r?v=Math.max(v,7.5):o?v=Math.max(v,d>2500?9:7):c||l?v=Math.max(v,6.6):h?v=Math.max(v,9.6):a?v=Math.max(v,5.5):(t.k==="house"||t.k==="residential"||t.k==="yes")&&(v=Math.max(v,se(t.c[0]|0,t.c[1]|0,5)<.45&&d>110?6.3:3.5)));let g=null,p=null;if(r&&ti("masjid")){let b=co(t.p),_=this.nearest(m[0],m[1]);g=ia("masjid",b,_.px!=null?_.px:m[0]+1,_.px!=null?_.pz:m[1],{min:13,maxH:34,stretch:1.25}),g&&(this.lm.push(g),v=d/(4*b.hw*b.hl)>.72?0:2.4)}else if(o&&ti("mall")&&d>1500){let b=this.entranceEdge(t);if(b){let _=d>6e3&&ti("bigmall"),R=_?"bigmall":"mall",P=ao[R],L=_?Math.max(40,Math.min(64,b.L*.9)):Math.max(24,Math.min(36,b.L*.9)),z=Math.min(L,11/P.h);p={id:R,x:b.mx+b.nx*(.6-P.d*L/2),z:b.mz+b.nz*(.6-P.d*L/2),yaw:Math.atan2(b.nx,b.nz),sx:L,sy:z,sz:L},this.lm.push(p)}}else if(c&&ti("school")&&d>350){let b=co(t.p),_=this.nearest(m[0],m[1]);g=ia("school",b,_.px!=null?_.px:m[0]+1,_.px!=null?_.pz:m[1],{min:16,maxH:8,stretch:1.6}),g&&(this.lm.push(g),v=d/(4*b.hw*b.hl)>.72?0:3.4)}let S=new ui(t.p.map(b=>new at(b[0],-b[1]))),M=v>0?new fs(S,{depth:v,bevelEnabled:!1}):null;if(M&&M.rotateX(-Math.PI/2),M){let b=M.attributes.uv;for(let _=0;_<b.count;_++)b.setXY(_,b.getX(_)/9,b.getY(_)/(v>7?v/2:v))}let y=se(t.c[0]|0,t.c[1]|0,9),T=y<.4?n.arch:y<.75?n.brick:n.modern,x=r?n.mosque:o?n.mall:a?n.shops:c||l||h||v>7.5?n.flats:T,w=new he;if(M){let b=new rt(M,[this.mat.roofFlat,x]);b.castShadow=!0,b.receiveShadow=!0,w.add(b)}let E=t.c;if(!r&&!o&&!a&&!c&&!l&&!h&&v<=7&&t.p.length<=6&&f>5){let b=co(t.p),_=new rt(this.roofGeo,this.mat.roof);_.position.set(b.x,v,b.z),_.rotation.y=b.h,_.scale.set((b.hw+.5)*2*Math.SQRT1_2,1.8+b.hw*.15,(b.hl+.5)*2*Math.SQRT1_2),_.castShadow=!0,_.userData.shared=!0,w.add(_)}if(r&&!g){let b=Math.min(7,Math.max(2.5,f*.26)),_=new rt(new In(b,24,14,0,Math.PI*2,0,Math.PI/2),this.mat.dome);_.position.set(E[0],v,E[1]),_.castShadow=!0,w.add(_);let R=new rt(new Ge(b,b,1.2,24),this.mat.white);R.position.set(E[0],v+.6,E[1]),w.add(R),_.position.y=v+1.2;let P=new rt(new ds(.55,.09,6,18,Math.PI*1.5),this.mat.gold);P.position.set(E[0],v+1.2+b+.8,E[1]),P.rotation.z=Math.PI*.25,w.add(P);let L=new rt(new Ge(.06,.06,1,6),this.mat.gold);L.position.set(E[0],v+1.2+b+.4,E[1]),w.add(L);let z=[[u[0]+2.2,u[1]+2.2],[u[2]-2.2,u[1]+2.2],[u[0]+2.2,u[3]-2.2],[u[2]-2.2,u[3]-2.2]].filter(([Q,tt])=>ra(Q,tt,t.p));for(let[Q,tt]of z){let nt=new rt(new In(1.2,14,8,0,Math.PI*2,0,Math.PI/2),this.mat.dome);nt.position.set(Q,v,tt),w.add(nt)}let V=v+8+Math.min(10,f*.45),B=f>18?[[u[0]+1.6,u[1]+1.6],[u[2]-1.6,u[1]+1.6]]:[[u[0]+1.6,u[1]+1.6]];for(let[Q,tt]of B){let nt=new rt(new Ge(.85,1.05,V,12),this.mat.white);nt.position.set(Q,V/2,tt),nt.castShadow=!0,w.add(nt);for(let Y of[.55,.8]){let ot=new rt(new Ge(1.35,1.1,.5,12),this.mat.dome);ot.position.set(Q,V*Y,tt),w.add(ot)}let ct=new rt(new In(1.2,12,8,0,Math.PI*2,0,Math.PI/2),this.mat.dome);ct.position.set(Q,V,tt),w.add(ct);let dt=new rt(new Ge(.05,.05,1.2,6),this.mat.gold);dt.position.set(Q,V+1.6,tt),w.add(dt)}let H=this.nearest(E[0],E[1]),O=this.roadEdge(t,H);if(O){let Q=Math.min(10,O.L*.6),tt=new rt(new $t(Q,Math.min(v,5.5),2.4),[n.mosque,n.mosque,this.mat.roofFlat,this.mat.roofFlat,n.mosque,n.mosque]);tt.position.set(O.mx+O.nx*1.3,Math.min(v,5.5)/2,O.mz+O.nz*1.3),tt.rotation.y=Math.atan2(O.nx,O.nz),tt.castShadow=!0,w.add(tt)}}else if(o){let b=this.nearest(E[0],E[1]),_=this.roadEdge(t,b);if(_&&!p){let P=new rt(new $t(Math.min(16,_.L*.5),.5,5),this.mat.navy);P.position.set(_.mx+_.nx*2.5,4.2,_.mz+_.nz*2.5),P.rotation.y=Math.atan2(_.nx,_.nz),P.castShadow=!0,w.add(P);for(let L of[-1,1]){let z=new rt(new Ge(.15,.15,4,8),this.mat.pole),V=_.mx+_.nx*4.6+-_.nz*L*Math.min(7,_.L*.22),B=_.mz+_.nz*4.6+_.nx*L*Math.min(7,_.L*.22);z.position.set(V,2,B),w.add(z)}}let R=new rt(new $t(Math.max(4,f*.25),2,Math.max(4,f*.25)),this.mat.roofFlat);R.position.set(E[0],v+1,E[1]),w.add(R)}if((o||a||h||l)&&!g&&!r&&d>500&&se(E[0]|0,E[1]|0,21)<.6){let b=this.nearest(E[0],E[1]),_=this.roadEdge(t,b);if(_){let R=this.M,P=Math.min(1,_.L/14),L=new rt(R.bbPanelGeo,[R.rail,R.rail,R.rail,R.rail,R.billboards[(t.c[0]|0)%6<0?0:Math.abs(t.c[0]|0)%6],R.rail]);L.scale.set(P,.75,1),L.position.set(_.mx-_.nx*2.5,v+2.4,_.mz-_.nz*2.5),L.rotation.y=Math.atan2(_.nx,_.nz),L.userData.shared=!0,w.add(L);for(let z of[-3,3]){let V=new rt(R.bbPostGeo,R.rail);V.scale.set(.6,.55,.6),V.position.set(_.mx-_.nx*2.5+-_.nz*z*P,v+1.2,_.mz-_.nz*2.5+_.nx*z*P),V.userData.shared=!0,w.add(V)}}}if(t.name&&!/^(yes|house|residential)$/i.test(t.name)){let b=this.nearest(E[0],E[1]),_=this.roadEdge(t,b);if(_){let R=Math.min(o?22:16,Math.max(6,_.L*.8)),P=R*(o?.14:.16),L=this.nameTexture(t.name,r?"\u{1F54C}":c?"\u{1F3EB}":o?"\u{1F6CD}\uFE0F":l?"\u{1F3DB}\uFE0F":""),z=new rt(new $t(R,P,.25),[this.mat.navy,this.mat.navy,this.mat.navy,this.mat.navy,L,L]),V=g?Math.min(v+P/2+.4,1.2):v+P/2+.4,B=g?1.2:.3;z.position.set(_.mx+_.nx*B,V,_.mz+_.nz*B),z.rotation.y=Math.atan2(_.nx,_.nz),w.add(z)}}return w}entranceEdge(t){let e=t.c,n=null,s=-1/0;for(let r=0;r<t.p.length;r++){let o=t.p[r],a=t.p[(r+1)%t.p.length],c=Math.hypot(a[0]-o[0],a[1]-o[1]);if(c<18)continue;let l=(o[0]+a[0])/2,h=(o[1]+a[1])/2,u=-(a[1]-o[1])/c,f=(a[0]-o[0])/c;(l-e[0])*u+(h-e[1])*f<0&&(u=-u,f=-f);let d=this.nearest(l+u*14,h+f*14,{skipMinor:!0}),m=d.px!=null?Math.hypot(l+u*14-d.px,h+f*14-d.pz):999,v=Math.min(c,60)-m*.8;v>s&&(s=v,n={a:o,q:a,mx:l,mz:h,L:c,nx:u,nz:f,d:m})}return n&&n.d<70?n:null}roadEdge(t,e){let n=t.c,s=null,r=1/0;for(let u=0;u<t.p.length;u++){let f=t.p[u],d=t.p[(u+1)%t.p.length],m=(f[0]+d[0])/2,v=(f[1]+d[1])/2,g=Math.hypot(d[0]-f[0],d[1]-f[1]);if(g<4)continue;let p=e.px!=null?Math.hypot(m-e.px,v-e.pz):0;p<r&&(r=p,s={a:f,q:d,mx:m,mz:v,L:g})}if(!s)return null;let o=s.q[0]-s.a[0],c=-(s.q[1]-s.a[1]),l=o,h=Math.hypot(c,l)||1;return c/=h,l/=h,(s.mx-n[0])*c+(s.mz-n[1])*l<0&&(c=-c,l=-l),s.nx=c,s.nz=l,s}nameTexture(t,e){let n=e+t;if(this.signCache.has(n))return this.signCache.get(n);let s=document.createElement("canvas");s.width=1024,s.height=160;let r=s.getContext("2d");r.fillStyle="#17283C",r.fillRect(0,0,1024,160),r.fillStyle="#D0B46C",r.fillRect(0,146,1024,14),r.fillStyle="#ffffff",r.textAlign="center",r.textBaseline="middle";let o=84;r.font=`900 ${o}px Poppins, "Segoe UI", Arial, sans-serif`;let a=(e?e+"  ":"")+t.toUpperCase();for(;r.measureText(a).width>960&&o>34;)o-=4,r.font=`900 ${o}px Poppins, "Segoe UI", Arial, sans-serif`;r.fillText(a,512,78);let c=new Tn(s);c.colorSpace=_e,c.anisotropy=4;let l=new ce({map:c,emissiveMap:c,emissive:16777215,emissiveIntensity:this.style.nightNow?.8:0,roughness:.6});return this.signCache.set(n,l),this.signMats.push(l),l}buildFuel(t,e,n){let s=this.nearest(t.c[0],t.c[1]);if(s.d>1e8)return;let r=s.h,o=new he;o.position.set(t.c[0],0,t.c[1]),o.rotation.y=r;let a=(l,h)=>[t.c[0]+l*Math.cos(r)+h*Math.sin(r),t.c[1]-l*Math.sin(r)+h*Math.cos(r)];if(ti("engen")){let h=t.c[0],u=t.c[1],f=r;if(s.px!=null){let v=s.px-h,g=s.pz-u,p=Math.hypot(v,g)||1;f=Math.atan2(v,g);let S=Math.max(0,p-s.w/2-8.5);S>0&&this.nearBuilding(h,u,6)&&(h+=v/p*S,u+=g/p*S)}this.lm.push({id:"engen",x:h,z:u,yaw:f,sx:13,sy:13,sz:13}),o.position.set(h,0,u);let d=Math.cos(f),m=Math.sin(f);for(let[v,g]of[[-4.5,-4.5],[4.5,-4.5],[-4.5,4.5],[4.5,4.5],[-2.2,0],[2.2,0]])n.push({type:"circle",x:h+v*d+g*m,z:u-v*m+g*d,r:g===0?.6:.3})}else{let l=new rt(new $t(14,.6,9),this.mat.white);l.position.y=4.8,l.castShadow=!0,o.add(l);let h=new rt(new $t(14.2,.9,9.2),this.mat.navy);h.position.y=4.1,o.add(h);for(let[u,f]of[[-5,-3],[5,-3],[-5,3],[5,3]]){let d=new rt(new Ge(.2,.2,4,8),this.mat.white);d.position.set(u,2,f),o.add(d);let[m,v]=a(u,f);n.push({type:"circle",x:m,z:v,r:.25})}for(let u of[-2.5,2.5]){let f=new rt(new $t(.9,1.7,.5),this.mat.gold);f.position.set(u,.85,0),o.add(f);let[d,m]=a(u,0);n.push({type:"box",x:d,z:m,hw:.5,hl:.3,h:r})}}let c=new rt(new $t(3,1,.2),[this.mat.navy,this.mat.navy,this.mat.navy,this.mat.navy,this.nameTexture(t.name||"Petrol","\u26FD"),this.mat.navy]);c.position.set(0,ti("engen")?8.2:5.9,0),o.add(c),e.add(o)}spawnAgent(t,e,n){for(let s=0;s<30;s++){let r=Math.floor(Math.random()*this.roads.length),o=this.roads[r];if(o.t==="service"||o.t==="track"||o.len<40)continue;let a=Math.floor(Math.random()*(o.n.length-1)),c=this.nodes[o.n[a]],l=Math.hypot(c[0]-e,c[1]-n);if(!(l<60||l>350))return t.r=r,t.i=a,t.t=Math.random(),t.dir=o.one||Math.random()<.5?1:-1,t.speed=(e0[o.t]||10)*Qm(.8,1),!0}return!1}agentRed(t){let e=this.roads[t.r],n=e.seg[t.i],s=t.dir>0?(1-t.t)*n:t.t*n;if(s>9||s<.5)return!1;let r=this.nodes[e.n[t.dir>0?t.i+1:t.i]],o=performance.now()/1e3,a=this.nodes[e.n[t.i]],c=this.nodes[e.n[t.i+1]],l=(c[0]-a[0])/n*t.dir,h=(c[1]-a[1])/n*t.dir;for(let u of this.tlHeads)if(u.mesh.parent){for(let f of u.heads)if(!(Math.abs(f.nx-r[0])>2||Math.abs(f.nz-r[1])>2)&&!(-(f.ux*l+f.uz*h)<.75))return this.headState(f,o)!=="g"}return!1}advanceAgent(t,e){let n=this.roads[t.r],s=this.nodes,r=t.speed*e;for(;r>0;){let g=n.seg[t.i],p=t.t*g,S=t.dir>0?g-p:p;if(r<S){t.t+=t.dir*r/g,r=0;break}r-=S;let M=t.dir>0?t.i+1:t.i,y=n.n[M],T=[];for(let[R,P]of this.nodeRoads.get(y)||[]){let L=this.roads[R];L.t==="service"||L.t==="track"||(P<L.n.length-1&&!(R===t.r&&L.one===0&&P===t.i&&t.dir<0)&&T.push([R,P,1]),P>0&&!L.one&&!(R===t.r&&P-1===t.i&&t.dir>0)&&T.push([R,P-1,-1]))}let x=T.filter(([R])=>R===t.r),w=Math.random()<.7&&x.length?x:T;if(!w.length){t.dir=-t.dir;break}let[E,b,_]=w[Math.floor(Math.random()*w.length)];return t.r=E,t.i=b,t.dir=_,t.t=_>0?0:1,t.speed=(e0[E===t.r?n.t:this.roads[E].t]||10)*Qm(.8,1),this.advanceAgent(t,r/t.speed)}let o=this.roads[t.r],a=s[o.n[t.i]],c=s[o.n[t.i+1]],l=(c[0]-a[0])/o.seg[t.i],h=(c[1]-a[1])/o.seg[t.i],u=l*t.dir,f=h*t.dir,d=f,m=-u,v=o.one?o.w/4*(Math.random()<.5?1:-1)*0+o.w/4:o.w/4;t.x=a[0]+l*t.t*o.seg[t.i]+d*v,t.z=a[1]+h*t.t*o.seg[t.i]+m*v,t.h=Math.atan2(-u,-f)}startPose(){let[t,e]=this.style.start,n=null;for(let o=0;o<400&&!(n&&n.d<1e8);o+=40)for(let a=0;a<6.3&&!(n&&n.d<1e8);a+=.8){let c=this.nearest(t+Math.cos(a)*o,e+Math.sin(a)*o,{skipMinor:!0});c.d<1e8&&(n=c)}n||(n=this.nearest(t,e));let s=-Math.cos(n.h)*0+Math.cos(n.h),r=-Math.sin(n.h);return{x:n.px-s*n.w/4,z:n.pz-r*n.w/4,h:n.h}}dispose(){for(let t of this.tiles.values())this.disposeTile(t);this.tiles.clear(),this.scene.remove(this.group)}};function sa(i,t,e,n,s,r=n){let o=i.length,a=new Float32Array(o*6),c=new Float32Array(o*4),l=[],h=0;for(let d=0;d<o;d++){let m=i[d],v=i[Math.max(0,d-1)],g=i[Math.min(o-1,d+1)],p=m[0]-v[0],S=m[1]-v[1],M=g[0]-m[0],y=g[1]-m[1],T=Math.hypot(p,S)||1,x=Math.hypot(M,y)||1;p/=T,S/=T,M/=x,y/=x,d===0&&(p=M,S=y),d===o-1&&(M=p,y=S);let w=-(S+y),E=p+M,b=Math.hypot(w,E)||1;w/=b,E/=b;let R=1/Math.max(.5,w*-y+E*M);if(a.set([m[0]+w*t*R,n,m[1]+E*t*R,m[0]+w*e*R,r,m[1]+E*e*R],d*6),d>0&&(h+=Math.hypot(m[0]-v[0],m[1]-v[1])),c.set([0,h*s,1,h*s],d*4),d<o-1){let P=d*2;l.push(P,P+1,P+2,P+1,P+3,P+2)}}let u=new ae;if(u.setAttribute("position",new Vt(a,3)),u.setAttribute("uv",new Vt(c,2)),u.setIndex(l),u.computeVertexNormals(),u.attributes.normal.getY(0)<0){let d=u.index.array;for(let m=0;m<d.length;m+=3){let v=d[m+1];d[m+1]=d[m+2],d[m+2]=v}u.computeVertexNormals()}return u}function Xc(i){let t=0,e=0;for(let h of i)t+=h.attributes.position.count,e+=h.index.count;let n=new Float32Array(t*3),s=new Float32Array(t*2),r=new Float32Array(t*3),o=new Uint32Array(e),a=0,c=0;for(let h of i){n.set(h.attributes.position.array,a*3),h.attributes.uv&&s.set(h.attributes.uv.array,a*2),r.set(h.attributes.normal.array,a*3);let u=h.index.array;for(let f=0;f<u.length;f++)o[c+f]=u[f]+a;a+=h.attributes.position.count,c+=u.length,h.dispose()}let l=new ae;return l.setAttribute("position",new Vt(n,3)),l.setAttribute("uv",new Vt(s,2)),l.setAttribute("normal",new Vt(r,3)),l.setIndex(new Vt(o,1)),l}function W1(i){let t=0;for(let e=0,n=i.length-1;e<i.length;n=e++)t+=(i[n][0]+i[e][0])*(i[n][1]-i[e][1]);return Math.abs(t/2)}function qc(i){let t=0,e=0;for(let n of i)t+=n[0],e+=n[1];return[t/i.length,e/i.length]}function Df(i){let t=1/0,e=-1/0,n=1/0,s=-1/0;for(let r of i)t=Math.min(t,r[0]),e=Math.max(e,r[0]),n=Math.min(n,r[1]),s=Math.max(s,r[1]);return[t,n,e,s]}function ra(i,t,e){let n=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){let o=e[s],a=e[r];o[1]>t!=a[1]>t&&i<(a[0]-o[0])*(t-o[1])/(a[1]-o[1])+o[0]&&(n=!n)}return n}function co(i){let t=0,e=-1;for(let d=0;d<i.length;d++){let m=i[d],v=i[(d+1)%i.length],g=Math.hypot(v[0]-m[0],v[1]-m[1]);g>e&&(e=g,t=Math.atan2(v[1]-m[1],v[0]-m[0]))}let n=Math.cos(-t),s=Math.sin(-t),r=1/0,o=-1/0,a=1/0,c=-1/0;for(let d of i){let m=d[0]*n-d[1]*s,v=d[0]*s+d[1]*n;r=Math.min(r,m),o=Math.max(o,m),a=Math.min(a,v),c=Math.max(c,v)}let l=(r+o)/2,h=(a+c)/2,u=l*Math.cos(t)-h*Math.sin(t),f=l*Math.sin(t)+h*Math.cos(t);return{x:u,z:f,hw:(o-r)/2,hl:(c-a)/2,h:-t}}var oa=class i extends rt{constructor(){super(i.Geometry,new Te({opacity:0,transparent:!0})),this.isLensflare=!0,this.type="Lensflare",this.frustumCulled=!1,this.renderOrder=1/0;let t=new N,e=new N,n=new Vo(16,16),s=new Vo(16,16),r=Kn,o=i.Geometry,a=new ps({uniforms:{scale:{value:null},screenPosition:{value:null}},vertexShader:`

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

				}`,depthTest:!1,depthWrite:!1,transparent:!1}),l=new rt(o,a),h=[],u=Ti.Shader,f=new ps({name:u.name,uniforms:{map:{value:null},occlusionMap:{value:s},color:{value:new At(16777215)},scale:{value:new at},screenPosition:{value:new N}},vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Mn,transparent:!0,depthWrite:!1}),d=new rt(o,f);this.addElement=function(S){h.push(S)};let m=new at,v=new at,g=new Ac,p=new me;this.onBeforeRender=function(S,M,y){S.getCurrentViewport(p);let T=S.getRenderTarget(),x=T!==null?T.texture.type:Kn;r!==x&&(n.dispose(),s.dispose(),n.type=s.type=x,r=x);let w=p.w/p.z,E=p.z/2,b=p.w/2,_=16/p.w;if(m.set(_*w,_),g.min.set(p.x,p.y),g.max.set(p.x+(p.z-16),p.y+(p.w-16)),e.setFromMatrixPosition(this.matrixWorld),e.applyMatrix4(y.matrixWorldInverse),!(e.z>0)&&(t.copy(e).applyMatrix4(y.projectionMatrix),v.x=p.x+t.x*E+E-8,v.y=p.y+t.y*b+b-8,g.containsPoint(v))){S.copyFramebufferToTexture(n,v);let R=a.uniforms;R.scale.value=m,R.screenPosition.value=t,S.renderBufferDirect(y,null,o,a,l,null),S.copyFramebufferToTexture(s,v),R=c.uniforms,R.scale.value=m,R.screenPosition.value=t,S.renderBufferDirect(y,null,o,c,l,null);let P=-t.x*2,L=-t.y*2;for(let z=0,V=h.length;z<V;z++){let B=h[z],H=f.uniforms;H.color.value.copy(B.color),H.map.value=B.texture,H.screenPosition.value.x=t.x+P*B.distance,H.screenPosition.value.y=t.y+L*B.distance,_=B.size/p.w;let O=p.w/p.z;H.scale.value.set(_*O,_),f.uniformsNeedUpdate=!0,S.renderBufferDirect(y,null,o,f,d,null)}}},this.dispose=function(){a.dispose(),c.dispose(),f.dispose(),n.dispose(),s.dispose();for(let S=0,M=h.length;S<M;S++)h[S].texture.dispose()}}},Ti=class{constructor(t,e=1,n=0,s=new At(16777215)){this.texture=t,this.size=e,this.distance=n,this.color=s}};Ti.Shader={name:"LensflareElementShader",uniforms:{map:{value:null},occlusionMap:{value:null},color:{value:null},scale:{value:null},screenPosition:{value:null}},vertexShader:`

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

		}`};oa.Geometry=function(){let i=new ae,t=new Float32Array([-1,-1,0,0,0,1,-1,0,1,0,1,1,0,1,1,-1,1,0,0,1]),e=new Xs(t,5);return i.setIndex([0,1,2,0,2,3]),i.setAttribute("position",new us(e,3,0,!1)),i.setAttribute("uv",new us(e,2,3,!1)),i}();var Kc=(i,t)=>i+Math.random()*(t-i),X1=new Zr,Nf={};function Ye(i,{mirror:t=!0,srgb:e=!0}={}){if(Nf[i])return Nf[i];let n=X1.load(`tex/${i}.webp`);return n.wrapS=n.wrapT=t?Vs:Hi,e&&(n.colorSpace=_e),n.anisotropy=8,Nf[i]=n,n}var We=i=>new ce(i);function lo(i,t,e,n={}){let s=Ye(i,{mirror:!1}),r=t*e,o=new De(r,t);o.translate(0,t/2-(n.sink||0),0);let a=We({map:s,alphaTest:.45,side:Le,roughness:1,metalness:0}),c=new De(r,t);return c.translate(0,t/2-(n.sink||0),0),c.rotateY(Math.PI/2),[{geometry:o,material:a},{geometry:c,material:a}]}function Uf(i,t,e,n){let s=i.attributes.uv,r=[[n,e],[n,e],[t,n],[t,n],[t,e],[t,e]];for(let o=0;o<6;o++)for(let a=0;a<4;a++){let c=o*4+a;s.setXY(c,s.getX(c)*r[o][0],s.getY(c)*r[o][1])}s.needsUpdate=!0}function n0(i,t){let e={scene:i,worlds:{},current:null,road:null},n=new ea;n.scale.setScalar(2e4),i.add(n);let s=new jr(16777215,2.2);s.castShadow=!0,s.shadow.mapSize.set(2048,2048),s.shadow.camera.left=-22,s.shadow.camera.right=22,s.shadow.camera.top=30,s.shadow.camera.bottom=-30,s.shadow.camera.near=1,s.shadow.camera.far=160,s.shadow.bias=-8e-4,s.shadow.normalBias=.02,i.add(s),i.add(s.target);let r=new Sc(12574719,4876842,.5);i.add(r);let o=new Vr(t);e.sky=n,e.sun=s,e.hemi=r;let a=new Ue({side:an,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new At},uHor:{value:new At},uSun:{value:new N(0,1,0)},uSunCol:{value:new At},uGain:{value:2},uStars:{value:0}},vertexShader:"varying vec3 vDir; void main(){ vec4 wp = modelMatrix * vec4(position, 1.0); vDir = wp.xyz - cameraPosition; gl_Position = projectionMatrix * viewMatrix * wp; gl_Position.z = gl_Position.w * 0.99999; }",fragmentShader:`uniform vec3 uTop; uniform vec3 uHor; uniform vec3 uSun; uniform vec3 uSunCol; uniform float uGain; uniform float uStars; varying vec3 vDir;
      float hash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      void main(){ vec3 d = normalize(vDir); float h = d.y;
        vec3 c = mix(uHor, uTop, pow(smoothstep(-0.02, 0.55, h), 0.65));
        float s = max(dot(d, normalize(uSun)), 0.0);
        c += uSunCol * (pow(s, 6.0) * 0.22 + pow(s, 60.0) * 0.5 + smoothstep(0.9993, 0.9997, s) * 6.0);
        if (uStars > 0.0 && h > 0.04) { vec3 q = floor(d * 380.0); float st = step(0.9965, hash(q)); c += vec3(st) * uStars * smoothstep(0.04, 0.3, h); }
        gl_FragColor = vec4(c * uGain, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),c=new rt(new In(1300,32,16),a);c.renderOrder=-10,c.frustumCulled=!1,i.add(c),c.onBeforeRender=(C,A,k)=>{c.position.copy(k.position)},e.dome=c;let l=We({roughness:1,metalness:0}),h=new rt(new De(1600,1600),l);h.rotation.x=-Math.PI/2,h.receiveShadow=!0,i.add(h);let u=new Te({transparent:!0,alphaTest:.2,side:an,fog:!1,depthWrite:!1}),f=new rt(new Ge(560,560,150,48,1,!0),u);f.renderOrder=-1,i.add(f);let d=Ye("asphalt");d.repeat.set(2,1);let m=Ye("asphalt_n",{srgb:!1});m.repeat.set(2,1);let v=Ye("asphalt_r",{srgb:!1});v.repeat.set(2,1);let g=[1,2,3,4,5,6].map(C=>Ye("billboard"+C,{mirror:!1})),p=Ye("banner",{mirror:!1}),S=Ye("shopsign",{mirror:!1}),M={road:We({map:d,normalMap:m,normalScale:new at(.45,.45),roughnessMap:v,roughness:1,metalness:0,envMapIntensity:.6}),shoulder:We({roughness:1}),line:We({color:16053492,roughness:.7}),rail:We({color:12106946,roughness:.45,metalness:.8}),railGeo:new $t(.08,.32,4.1),postGeo:new $t(.1,.75,.1),pole:We({color:16734774,roughness:.7}),poleGeo:new $t(.12,1.4,.12),billboards:g.map(C=>We({map:C,emissiveMap:C,emissive:16777215,emissiveIntensity:0,roughness:.6})),bbPanelGeo:new $t(12,6,.25),bbPostGeo:new Ge(.18,.22,4.5,8),sign:We({map:S,emissiveMap:S,emissive:16777215,emissiveIntensity:0,roughness:.5}),gantryPostGeo:new $t(.5,7.5,.5),gantryBeamGeo:new $t(Ne+3,.5,.5),gantrySignGeo:new $t(12,3,.2),lamp:We({color:10133670,roughness:.4,metalness:.8}),lampGlow:We({color:16773824,emissive:16769184,emissiveIntensity:0}),banner:We({map:p,emissiveMap:p,emissive:16777215,emissiveIntensity:0,side:Le,roughness:.8}),bannerGeo:(()=>{let C=new De(.7,2.1);return C.translate(.65,4.4,0),C})(),pool:new Te({color:16766346,transparent:!0,opacity:0,blending:Mn,depthWrite:!1,fog:!1})};M.poolGeo=new Ks(5.5,20),M.poolGeo.rotateX(-Math.PI/2),M.poolGeo.translate(2,.06,0);{let C=document.createElement("canvas");C.width=128,C.height=192;let A=C.getContext("2d");A.clearRect(0,0,128,192);for(let q=0;q<3;q++){let K=150-q*52;A.fillStyle=q===2?"#fff6c8":"#ffd64a",A.beginPath(),A.moveTo(12,K),A.lineTo(64,K-42),A.lineTo(116,K),A.lineTo(116,K-22),A.lineTo(64,K-64),A.lineTo(12,K-22),A.closePath(),A.fill()}let k=new Tn(C);k.colorSpace=_e,M.pad=new Te({map:k,transparent:!0,depthWrite:!1,fog:!1,opacity:.95}),M.padGeo=new De(3.2,4.8),M.padGeo.rotateX(-Math.PI/2)}{let q=[[-1.7,0,0],[1.7,0,0],[1.7,1.1,-6],[-1.7,1.1,-6],[-1.7,0,-6],[1.7,0,-6]],K=[],Z=(gt,Et,qt)=>{for(let mt of[gt,Et,qt])K.push(...q[mt])};Z(0,2,1),Z(0,3,2),Z(0,4,3),Z(1,2,5),Z(3,4,5),Z(3,5,2);let vt=new ae;vt.setAttribute("position",new ue(K,3)),vt.computeVertexNormals(),M.rampGeo=vt,M.ramp=new ce({color:16106776,roughness:.5,metalness:.2,side:Le})}{let C=document.createElement("canvas");C.width=C.height=128;let A=C.getContext("2d"),k=A.createRadialGradient(64,64,0,64,64,64);k.addColorStop(0,"rgba(255,255,255,1)"),k.addColorStop(1,"rgba(255,255,255,0)"),A.fillStyle=k,A.fillRect(0,0,128,128),M.pool.map=new Tn(C),M.pool.alphaMap=M.pool.map}{let C=new Ge(.08,.12,7,6);C.translate(0,3.5,0);let A=new $t(2,.1,.1);A.translate(1,6.95,0),M.lampGeo=q1([C,A]),M.lampGlowGeo=new $t(.6,.15,.3),M.lampGlowGeo.translate(1.8,6.9,0)}e.M=M;let T=["facade_glass","facade_brick","facade_shops"].map(C=>Ye(C,{mirror:!1})).map(C=>We({map:C,emissiveMap:C,emissive:16777215,emissiveIntensity:0,roughness:.5,metalness:.1})),x=We({color:4869717,roughness:1});function w(C){let A=C?18:Kc(10,18),k=C?9:Kc(9,42),q=C?12:Kc(10,16),K=new he;if(C){let Z=new rt(new $t(A,5,q),[T[2],T[2],x,x,T[2],T[2]]);Uf(Z.geometry,A/9,5/9,q/9),Z.position.y=2.5,K.add(Z);let vt=new rt(new $t(A,1.3,q+.2),[x,x,x,x,M.sign,x]);vt.position.y=5.65,K.add(vt);let gt=new rt(new $t(A,2.7,q),[T[1],T[1],x,x,T[1],T[1]]);Uf(gt.geometry,A/12,2.7/12,q/12),gt.position.y=7.65,K.add(gt)}else{let Z=T[Math.random()<.5?0:1],vt=Z===T[0]?10:12,gt=new rt(new $t(A,k,q),[Z,Z,x,x,Z,Z]);if(Uf(gt.geometry,A/vt,k/vt,q/vt),gt.position.y=k/2,K.add(gt),k>20){let Et=new rt(new $t(A*.5,2,q*.5),x);Et.position.y=k+1,K.add(Et)}}return{group:K,w:A,h:k,d:q,gap:Kc(0,4)}}let E=Ye("clouds",{mirror:!0});E.repeat.set(3,3);let b=new Te({map:E,transparent:!0,depthWrite:!1,fog:!1,opacity:.95,side:Le}),_=new rt(new De(3600,3600),b);_.rotation.x=-Math.PI/2,_.position.y=330,_.renderOrder=-2,i.add(_),e.clouds=_;let R=new oa,P=Ye("lensflare0",{mirror:!1}),L=Ye("lensflare3",{mirror:!1});R.addElement(new Ti(P,420,0,new At(16773840))),R.addElement(new Ti(L,60,.6)),R.addElement(new Ti(L,70,.7)),R.addElement(new Ti(L,120,.9)),R.addElement(new Ti(L,70,1));let z=new He;z.add(R),i.add(z),e.flare=z;let V=We({color:5915440,roughness:1}),B=C=>We({map:Ye(C,{mirror:!1}),alphaTest:.5,side:Le,roughness:.9,metalness:0}),H=(C,A)=>new De(C,A),O=new Ge(.22,.42,1,7);O.translate(0,.5,0);let Q={trunk:{geometry:O,material:V,h:3.4},cards:{geometry:H(5.6,3.65),material:B("leaf_oak"),n:9,rx:3.6,ry:2.4,yc:5.6,tilt:.55,flat:!1},obstacle:.5},tt={trunk:{geometry:O,material:V,h:6},cards:{geometry:H(4.2,2.8),material:B("leaf_pine"),n:11,rx:2.6,ry:4.6,yc:7.6,tilt:.35,flat:!0,cone:!0},obstacle:.45},nt=H(1.1,.75);nt.translate(0,.33,0);let ct=We({map:Ye("grass_tuft",{mirror:!1}),alphaTest:.5,side:Le,roughness:1,metalness:0}),dt=We({map:Ye("grass_tuft",{mirror:!1}),alphaTest:.5,side:Le,roughness:1,metalness:0,color:13217914});e.treeStyles={oakTree:Q,pineTree:tt};let Y=lo("tree_oak",11,768/670,{sink:.2}),ot=lo("tree_pine",14,476/1045),yt=lo("cactus",6,362/1059),ft=lo("tree_snowpine",12,599/1084),Lt={geometry:new _c(1.2,0),material:We({color:11043420,roughness:1}),y:.5,shadow:!0},Ht={geometry:new In(1.5,8,6),material:We({color:15791615,roughness:1}),y:.2};e.worlds={country:{ground:"grass",tile:7,shoulder:"sand",shoulderTint:9075290,backdrop:"hills_green",backdropH:70,guardrail:!0,scatter:[{tree:Q,perChunk:12,lat:[12,60],scale:[.8,1.35]},{tree:tt,perChunk:10,lat:[13,75],scale:[.8,1.3]},{parts:Y,perChunk:10,lat:[60,140],scale:[.9,1.4],billboard:!0},{parts:ot,perChunk:10,lat:[60,160],scale:[.9,1.4],billboard:!0},{grass:{geometry:nt,material:ct},perChunk:220,lat:[10.2,26],scale:[.6,1.2]}],fog:{day:11127016,sunset:15316106,night:659230},fogFar:430,offroadGrip:.78},desert:{ground:"sand",tile:8,shoulder:"sand",shoulderTint:16777215,backdrop:"mesas_desert",backdropH:46,guardrail:!0,scatter:[{parts:yt,perChunk:12,lat:[11,70],scale:[.8,1.6],billboard:!0,obstacle:.4},{parts:[Lt],perChunk:16,lat:[9,90],scale:[.5,2.4],obstacle:1},{grass:{geometry:nt,material:dt},perChunk:90,lat:[10.2,30],scale:[.5,1]}],fog:{day:14273974,sunset:15771242,night:1183522},fogFar:470,offroadGrip:.7},snow:{ground:"snow",tile:6,shoulder:"snow",shoulderTint:16777215,backdrop:"mountains_snow",backdropH:110,poles:!0,scatter:[{parts:ft,perChunk:18,lat:[11,80],scale:[.7,1.5],billboard:!0,obstacle:.5},{parts:[Ht],perChunk:12,lat:[8,30],scale:[.6,1.8]},{tree:tt,perChunk:6,lat:[12,50],scale:[.8,1.2]}],fog:{day:13031660,sunset:15776144,night:857128},fogFar:340,offroadGrip:.55},city:{ground:"pavement",tile:4,shoulder:"pavement",shoulderTint:16777215,backdrop:"skyline_city",backdropH:90,buildings:!0,makeBuilding:w,scatter:[],fog:{day:11717090,sunset:15247480,night:724506},fogFar:400,offroadGrip:.9,fMats:T}};let zt=Ye("house_front",{mirror:!0}),Kt=Ye("precast_wall",{mirror:!0}),st=Ye("roof_tiles",{mirror:!0}),xt=We({map:zt,roughness:.9,metalness:0}),D=(C,A=.85)=>{let k=Ye(C,{mirror:!0});return We({map:k,emissiveMap:k,emissive:16777215,emissiveIntensity:0,roughness:A,metalness:0})},Nt={brick:D("house_brick"),arch:D("house_arch"),modern:D("house_modern",.6),white:D("house_white"),blue:D("house_blue"),grey:D("house_grey",.6),peach:D("house_peach"),flats:D("flats_block"),shops:D("shops_row"),mall:D("mall_facade",.6),mosque:D("mosque_wall")},lt=We({map:Ye("palisade",{mirror:!0}),alphaTest:.5,side:Le,roughness:.6,metalness:.6}),wt=lo("tree_jacaranda",9,768/544,{sink:.1}),ut=lo("tree_palm",11,364/991),Ut=We({map:Kt,roughness:1,metalness:0}),St=We({map:st,roughness:.9,metalness:0});st.repeat.set(2,2),e.worlds.lenasia={ground:"grass",tile:7,groundTint:12037496,shoulder:"sand",shoulderTint:16777215,backdrop:"hills_green",backdropH:38,map:"lenasia.json",fog:{day:11848934,sunset:15316106,night:659230},fogFar:520,offroadGrip:.78,scatter:[],tex:Ye,fMats:T,fMatsHouse:xt,wallMat:Ut,roofTileMat:St,makeBuilding:w,treeStyles:null,start:[-3567,-4324],showroomReal:[3852,-967],showroomAt:null,lenMats:Nt,palisadeMat:lt,jacaranda:wt,palm:ut};for(let C in e.worlds)e.worlds[C].mats=M;return e.worlds.lenasia.treeStyles={oakTree:Q,pineTree:tt},e.mapData={},e.setWorld=C=>{let A=e.worlds[C];e.current=A,e.currentName=C;let k=Ye(A.ground);k.repeat.set(1600/A.tile,1600/A.tile),l.map=k,l.needsUpdate=!0;let q=Ye(A.shoulder);M.shoulder.map=q,M.shoulder.color.setHex(A.shoulderTint),M.shoulder.needsUpdate=!0;let K=Ye(A.backdrop,{mirror:!0});if(K.repeat.set(4,1),u.map=K,u.needsUpdate=!0,f.scale.y=A.backdropH/150,f.position.y=A.backdropH/2-2,l.color.setHex(A.groundTint||16777215),e.road&&e.road.dispose(),e.road=null,A.map){e.loading=!0;let Z=vt=>{let gt=new Yc(i,A,vt),Et=gt.startPose(),qt=gt.nearest(Et.x,Et.z,{skipMinor:!0}),mt=-Math.sin(qt.h),Mt=-Math.cos(qt.h),Wt=Mt,Yt=-mt;if(A.showroomReal){let[Dt,le]=A.showroomReal,Jt=gt.nearest(Dt,le),Pe=Jt.px!=null?Math.atan2(Jt.px-Dt,Jt.pz-le):0;A.showroomAt=[Dt,le,Pe]}else A.showroomAt=[qt.px+mt*70+Wt*(qt.w/2+12),qt.pz+Mt*70+Yt*(qt.w/2+12),qt.h+Math.PI/2];e.road=gt,e.loading=!1};e.mapData[A.map]?Z(e.mapData[A.map]):Promise.all([fetch(A.map).then(vt=>vt.json()),fetch(A.map.replace(".json","-bld.json")).then(vt=>vt.ok?vt.json():null).catch(()=>null)]).then(([vt,gt])=>{gt&&(vt.gb=gt),e.mapData[A.map]=vt,e.current===A&&Z(vt)})}else e.road=new Bc(i,A)},e.setTime=C=>{let A=e.current,k=C==="night",q=C==="rain",K=n.material.uniforms,Z,vt;C==="day"?(Z=34,vt=150,K.turbidity.value=1.8,K.rayleigh.value=1.35,K.mieCoefficient.value=.003,K.mieDirectionalG.value=.8):q?(Z=35,vt=160,K.turbidity.value=20,K.rayleigh.value=.2,K.mieCoefficient.value=.1,K.mieDirectionalG.value=.999):C==="sunset"?(Z=4,vt=235,K.turbidity.value=10,K.rayleigh.value=3,K.mieCoefficient.value=.006,K.mieDirectionalG.value=.85):(Z=-4,vt=180,K.turbidity.value=2,K.rayleigh.value=.3,K.mieCoefficient.value=.002,K.mieDirectionalG.value=.7);let gt=jo.degToRad(90-Z),Et=jo.degToRad(vt),qt=new N().setFromSphericalCoords(1,gt,Et);K.sunPosition.value.copy(qt),e.envRT&&e.envRT.dispose();let mt=new Wr;mt.add(n),e.envRT=o.fromScene(mt,0,.1,200),i.environment=e.envRT.texture,i.background=null;{let Mt=a.uniforms,Wt=q?9345190:A.fog[C],Yt={day:2909892,sunset:3882878,night:198159}[C]||5660781;Mt.uTop.value.setHex(q?5660781:Yt),Mt.uHor.value.setHex(Wt),Mt.uSun.value.copy(qt),Mt.uSunCol.value.setHex(k||q?0:C==="sunset"?16751184:16773590),Mt.uStars.value=k?1.2:0,Mt.uGain.value=k?1.6:2}C==="day"?(s.color.setHex(16772300),s.intensity=4.5,r.color.setHex(11849983),r.groundColor.setHex(5922376),r.intensity=.75,i.environmentIntensity=1):q?(s.color.setHex(13620960),s.intensity=1.1,r.color.setHex(10135224),r.groundColor.setHex(3817284),r.intensity=1.6,i.environmentIntensity=.9):C==="sunset"?(s.color.setHex(16754784),s.intensity=3.2,r.color.setHex(15906186),r.groundColor.setHex(4865846),r.intensity=.8,i.environmentIntensity=1):(s.color.setHex(9412824),s.intensity=1.3,r.color.setHex(3952256),r.groundColor.setHex(1315864),r.intensity=1.5,i.environmentIntensity=.7),e.sunDir=qt.clone().normalize(),k&&e.sunDir.set(.3,.8,-.2).normalize(),i.fog=new cc(q?9345190:A.fog[C],q?20:C==="day"?90:50,A.fogFar*(k?.7:q?.55:C==="day"?1.3:1)),u.color.setHex(k?2765648:C==="sunset"?16765096:q?8226708:16777215),M.road.roughness=q?.3:1,M.road.envMapIntensity=q?1.6:.6,M.road.color.setHex(q?9079434:16777215),M.pool.opacity=k?.5:0,e.rain=q;for(let Mt of M.billboards)Mt.emissiveIntensity=k?.9:0;if(M.banner.emissiveIntensity=k?.6:0,M.sign.emissiveIntensity=k?.9:0,T.forEach(Mt=>{Mt.emissiveIntensity=k?.55:0,Mt.emissive.setHex(k?16769968:16777215)}),M.lampGlow.emissiveIntensity=k?5:0,A.nightNow=k,e.road&&e.road.signMats)for(let Mt of e.road.signMats)Mt.emissiveIntensity=k?.8:0;for(let Mt in Nt)Nt[Mt].emissiveIntensity=k?.45:0;b.color.setHex(k?3818080:C==="sunset"?16763296:q?7305092:16777215),b.opacity=k?.6:q?1:.95,z.visible=!k&&!q,e.night=k},e.follow=(C,A,k,q)=>{let K=e.current;h.position.set(C,0,A),l.map&&l.map.offset.set(C/K.tile%2,-A/K.tile%2),f.position.x=C,f.position.z=A,_.position.x=C,_.position.z=A,E.offset.set(C/1200%2+performance.now()*4e-6,-A/1200%2),z.position.set(C+e.sunDir.x*900,e.sunDir.y*900,A+e.sunDir.z*900),s.target.position.set(C+k*8,0,A+q*8),s.position.copy(e.sunDir).multiplyScalar(80).add(s.target.position)},e}function q1(i){let t=0,e=0;for(let h of i)t+=h.attributes.position.count,e+=h.index.count;let n=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t*2),o=new Uint32Array(e),a=0,c=0;for(let h of i){n.set(h.attributes.position.array,a*3),s.set(h.attributes.normal.array,a*3),r.set(h.attributes.uv.array,a*2);let u=h.index.array;for(let f=0;f<u.length;f++)o[c+f]=u[f]+a;a+=h.attributes.position.count,c+=u.length}let l=new ae;return l.setAttribute("position",new Vt(n,3)),l.setAttribute("normal",new Vt(s,3)),l.setAttribute("uv",new Vt(r,2)),l.setIndex(new Vt(o,1)),l}var ir=(i,t,e)=>Math.max(t,Math.min(e,i)),ws=class{constructor(t){this.spec=t,this.x=0,this.z=0,this.h=0,this.vx=0,this.vz=0,this.yawRate=0,this.throttle=0,this.brake=0,this.steer=0,this.offRoad=!1,this.surfaceGrip=1,this.steerAngle=0,this.vf=0,this.vl=0,this.halfW=t.w/2,this.halfL=t.len/2,this.mass=t.len>5?2.2:1.6}fwd(){return[-Math.sin(this.h),-Math.cos(this.h)]}right(){return[Math.cos(this.h),-Math.sin(this.h)]}speed(){return Math.hypot(this.vx,this.vz)}circles(){let[t,e]=this.fwd(),n=this.halfL*.55,s=this.halfW+.08;return[[this.x+t*n,this.z+e*n,s],[this.x-t*n,this.z-e*n,s]]}update(t,e,n,s,r){let[o,a]=this.fwd(),[c,l]=this.right(),h=this.vx*o+this.vz*a,u=this.vx*c+this.vz*l,f=e*(r?1.3:1)*(this.offRoad?.55:1);this.throttle>0&&(h+=this.throttle*n*(r?2:1)*Math.max(.12,1-.7*ir(h/f,0,1))*t),this.brake>0&&(h>.5?h-=this.brake*16*t:h=Math.max(h-this.brake*4*t,-4)),h-=h*(this.offRoad?.3:.12)*t,h-=.0018*h*Math.abs(h)*t,h>f&&(h+=(f-h)*Math.min(1,2*t)),Math.abs(h)<.05&&this.throttle===0&&this.brake===0&&(h=0);let d=Math.abs(h),m=s*.09,v=-this.steer*m*ir(d/6,0,1)*(1/(1+d/28))*Math.sign(h||1);this.yawRate+=(v-this.yawRate)*Math.min(1,8*t),this.h+=this.yawRate*t,this.steerAngle+=(this.steer*.42-this.steerAngle)*Math.min(1,10*t);let g=(this.offRoad?4.5:7.5)*this.surfaceGrip;u-=u*Math.min(1,g*t);let p=this.yawRate*d*.08*(this.offRoad?2.5:1);u+=p*t,u=ir(u,-12,12);let[S,M]=this.fwd(),[y,T]=this.right();this.vx=S*h+y*u,this.vz=M*h+T*u,this.x+=this.vx*t,this.z+=this.vz*t,this.vf=h,this.vl=u}};function sr(i,t,e=.35){let n=0,s=i.circles(),r=t.circles();for(let[o,a,c]of s)for(let[l,h,u]of r){let f=l-o,d=h-a,m=Math.hypot(f,d),v=c+u;if(m>=v||m<1e-4)continue;let g=f/m,p=d/m,S=v-m,M=i.mass,y=t.mass,T=M+y;i.x-=g*S*(y/T),i.z-=p*S*(y/T),t.x+=g*S*(M/T),t.z+=p*S*(M/T);let x=t.vx-i.vx,w=t.vz-i.vz,E=x*g+w*p;if(E<0){let b=-(1+e)*E/(1/M+1/y);i.vx-=b*g/M,i.vz-=b*p/M,t.vx+=b*g/y,t.vz+=b*p/y;let[_,R]=i.right(),P=g*_+p*R;i.yawRate+=P*Math.min(2,-E*.08),t.yawRate-=P*Math.min(2,-E*.08),n=Math.max(n,-E)}}return n}function s0(i,t,e,n,s=.25){let r=0;for(let[o,a,c]of i.circles()){let l=o-t,h=a-e,u=Math.hypot(l,h),f=c+n;if(u>=f||u<1e-4)continue;let d=l/u,m=h/u,v=f-u;i.x+=d*v,i.z+=m*v;let g=i.vx*d+i.vz*m;g<0&&(i.vx-=(1+s)*g*d,i.vz-=(1+s)*g*m,r=Math.max(r,-g),i.yawRate+=(Math.random()-.5)*Math.min(3,-g*.15))}return r}function r0(i,t,e,n,s,r,o=.2){let a=0,c=Math.cos(r),l=Math.sin(r);for(let[h,u,f]of i.circles()){let d=h-t,m=u-e,v=d*c-m*l,g=-d*l-m*c,p=ir(v,-n,n),S=ir(g,-s,s),M=v-p,y=g-S,T=Math.hypot(M,y),x,w,E;if(T>1e-4){if(T>=f)continue;x=M/T,w=y/T,E=f-T}else{let P=n-Math.abs(v),L=s-Math.abs(g);P<L?(x=Math.sign(v)||1,w=0,E=P+f):(x=0,w=Math.sign(g)||1,E=L+f)}let b=x*c-w*l,_=-x*l-w*c;i.x+=b*E,i.z+=_*E;let R=i.vx*b+i.vz*_;R<0&&(i.vx-=(1+o)*R*b,i.vz-=(1+o)*R*_,a=Math.max(a,-R))}return a}var aa=9.81;function i0(i,t){let e=i/t,n=Math.abs(e),s=n<1?Math.sin(n*Math.PI/2):Math.max(.82,1-(n-1)*.06);return Math.sign(e)*s}var ca=class extends ws{constructor(t){super(t),this.L=t.len*.6,this.a=this.L*.48,this.b=this.L*.52,this.cgH=.48,this.gear=1,this.rpm=.15,this.shiftT=0,this.thr=0,this.brk=0,this.ax=0,this.slipR=0,this.slipF=0,this.drift=0,this.assist=1,this.powerSlide=.45,this.brakeSlide=.2,this.wheelSpin=0}update(t,e,n,s,r){let o=Math.max(1,Math.ceil(t/.008)),a=t/o;for(let f=0;f<o;f++)this.step(a,e,n,s,r);this.vx=0,this.vz=0;let[c,l]=this.fwd(),[h,u]=this.right();this.vx=c*this.vf+h*this.vl,this.vz=l*this.vf+u*this.vl}step(t,e,n,s,r){let[o,a]=this.fwd(),[c,l]=this.right(),h=this.vx*o+this.vz*a,u=this.vx*c+this.vz*l,f=this.yawRate,d=Math.abs(h),m=e*(r?1.3:1)*(this.offRoad?.55:1);this.thr+=(this.throttle-this.thr)*Math.min(1,(this.throttle>this.thr?5:10)*t),this.brk+=(this.brake-this.brk)*Math.min(1,(this.brake>this.brk?7:12)*t);let v=(.9+s*.022)*this.surfaceGrip,g=H=>m*1.04*Math.pow(H/6,.85);this.shiftT>0?this.shiftT-=t:this.gear<6&&d>g(this.gear)&&this.thr>.1?(this.gear++,this.shiftT=.16,this.shifted=1):this.gear>1&&d<g(this.gear-1)*.72&&(this.gear--,this.shiftT=.08,this.shifted=-1);let p=this.gear===1?0:g(this.gear-1)*.72,S=g(this.gear),M=Math.max(0,Math.min(1.05,(d-p)/Math.max(1,S-p))),y=d<1&&this.thr>.1?.55:.18+M*.82;this.rpm+=(y-this.rpm)*Math.min(1,9*t);let T=0,x=h<1.2&&this.brk>.3&&this.thr<.1;if(this.thr>0&&h>-.5){let H=.75+.45*Math.sin(Math.min(1,this.rpm)*Math.PI*.9),O=Math.max(.08,1-Math.pow(Math.max(0,h)/m,3));T+=this.thr*n*.72*(r?2.2:1)*H*O*(this.shiftT>0&&this.shifted>0?.25:1)*(this.gear===1?1.15:1)}this.brk>0&&(h>.5?T-=this.brk*Math.min(11.5,v*aa*1.05):x&&(T-=h>-7?7:0)),this.thr>0&&h<-.3&&(T+=12),T-=h*(this.offRoad?.22:.015)+n*.72*.18*h*Math.abs(h)/(m*m),h>m&&(T-=(h-m)*2),this.ax+=(T-this.ax)*Math.min(1,8*t);let w=Math.max(.2,this.b/this.L-this.ax*this.cgH/(this.L*aa)),E=Math.max(.2,1-w),b=.62/(1+d/11)+.03,_=this.steer*b,R=0,P=0;if(d>2.5){let H=u-this.a*f,O=u+this.b*f,Q=Math.max(d,1),tt=Math.atan2(u,Q);Math.abs(tt)>.06&&(_+=tt*this.assist*Math.min(1,(Math.abs(tt)-.06)*6)*Math.sign(h||1));let nt=Math.atan2(H,Q)-_*Math.sign(h||1),ct=Math.atan2(O,Q);this.slipF=nt,this.slipR=ct;let dt=Math.min(.9,Math.abs(T>0?T*this.powerSlide:T*this.brakeSlide)/(v*aa*E)),Y=v*aa*E*1.06*Math.sqrt(1-dt*dt);R=-(v*aa*w*1.02)*i0(nt,.13),P=-Y*i0(ct,.14);let yt=this.a*this.b*1.05,ft=(-this.a*R*Math.cos(_)+this.b*P)/yt;Math.abs(tt)>.55&&(ft+=-Math.sign(tt)*(Math.abs(tt)-.55)*60*Math.sign(h||1)),f+=ft*t,u+=(R*Math.cos(_)+P+h*f)*t,h+=(T-R*Math.sin(_)-u*f)*t,f*=1-Math.min(.5,.35*t)}else{h+=T*t;let H=-this.steer*(h/this.L)*Math.tan(b);f+=(H-f)*Math.min(1,12*t),u-=u*Math.min(1,12*t),this.slipF=this.slipR=0}Math.abs(h)<.05&&this.thr<.05&&this.brk<.05&&(h=0),u=ir(u,-18,18),f=ir(f,-3.2,3.2),this.h+=f*t,this.yawRate=f,this.steerAngle+=(_-this.steerAngle)*Math.min(1,14*t);let[L,z]=this.fwd(),[V,B]=this.right();this.vx=L*h+V*u,this.vz=z*h+B*u,this.x+=this.vx*t,this.z+=this.vz*t,this.vf=h,this.vl=u,this.drift=d>6?Math.abs(Math.atan2(u,d)):0,this.wheelSpin=this.gear===1&&this.thr>.9&&n>=13&&d<7&&d>.3?(1-d/7)*.8:0}};var la=(i,t,e)=>Math.max(t,Math.min(e,i)),Bt={ctx:null,on:!0,engine:null,wind:null,gear:0,shiftT:0,rpm:.2,rain:!1,init(){if(this.ctx)return;let i=window.AudioContext||window.webkitAudioContext;if(!i)return;let t=this.ctx=new i,e=this.master=t.createGain();e.gain.value=0,e.connect(t.destination);let n=t.createGain();n.gain.value=0;let s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=500,s.Q.value=2.5;let r=t.createOscillator();r.type="sawtooth",r.frequency.value=60;let o=t.createOscillator();o.type="sawtooth",o.frequency.value=61;let a=t.createGain();a.gain.value=.5;let c=t.createOscillator();c.type="square",c.frequency.value=30;let l=t.createGain();l.gain.value=.3;let h=t.createBiquadFilter();h.type="bandpass",h.frequency.value=180,h.Q.value=1.2;let u=t.createGain();u.gain.value=.5,r.connect(s),o.connect(a),a.connect(s),c.connect(l),l.connect(s),s.connect(n),r.connect(h),h.connect(u),u.connect(n),n.connect(e),r.start(),c.start(),o.start(),this.engine={o1:r,o2:c,o3:o,lp:s,eg:n,ex:h};let f=t.createBuffer(1,t.sampleRate*2,t.sampleRate),d=f.getChannelData(0);for(let v=0;v<d.length;v++)d[v]=Math.random()*2-1;let m=(v,g,p)=>{let S=t.createBufferSource();S.buffer=f,S.loop=!0;let M=t.createBiquadFilter();M.type=v,M.frequency.value=g,p&&(M.Q.value=p);let y=t.createGain();return y.gain.value=0,S.connect(M),M.connect(y),y.connect(e),S.start(),{g:y,f:M}};this.wind={...m("lowpass",600),buf:f},this.squeal=m("bandpass",1900,6),this.gravel=m("lowpass",900),this.rainN=m("highpass",2600),this.setOn(this.on)},setOn(i){this.on=i,this.master&&(this.master.gain.value=i?.8:0)},resume(){this.ctx&&this.ctx.state==="suspended"&&!this.paused&&this.ctx.resume()},pause(){this.paused=!0,this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()},unpause(){this.paused=!1,this.resume()},quiet(){this.engine&&(this.engine.eg.gain.value=0,this.wind.g.gain.value=0,this.squeal.g.gain.value=0,this.gravel.g.gain.value=0,this.rpm=0)},update(i,t,e,n,s=0,r=!1,o=.016){if(!this.engine)return;let a,c;if(this.ext)a=this.ext.gear-1,this.rpm+=(this.ext.rpm-this.rpm)*Math.min(1,20*o),c=this.ext.shift&&this.ext.up;else{let v=t/6;a=Math.min(5,Math.floor(i/v)),a!==this.gear&&(this.shiftT=.14,this.gear=a),this.shiftT=Math.max(0,this.shiftT-o);let g=la((i-a*v)/v,0,1),p=i<.5?e?.45:.15:.25+g*.7+(e?.05:0);this.rpm+=(p-this.rpm)*Math.min(1,(e?6:3)*o),c=this.shiftT>0}let l=c?this.rpm*.75:this.rpm,h=42+l*125+a*8+(n?35:0),u=(m,v,g)=>{m.value+=(v-m.value)*g};u(this.engine.o1.frequency,h,.3),u(this.engine.o3.frequency,h*1.012,.3),u(this.engine.o2.frequency,h/2,.3),u(this.engine.ex.frequency,120+l*500,.2),u(this.engine.lp.frequency,260+l*1500+(e?350:0),.15),u(this.engine.eg.gain,(e?.17:.07+l*.04)*(c?.55:1),.15);let f=Math.pow(la(i/60,0,1),2);u(this.wind.g.gain,f*.12,.08);let d=r?0:la((Math.abs(s)-2.2)/5,0,1)*la(i/12,0,1);u(this.squeal.g.gain,d*.16,.2),u(this.squeal.f.frequency,1700+d*500,.1),u(this.gravel.g.gain,r?la(i/15,0,1)*.2:0,.15),u(this.rainN.g.gain,this.rain?.045:0,.05)},horn(i=1){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime;for(let e of[420*i,525*i]){let n=this.ctx.createOscillator();n.type="square",n.frequency.value=e;let s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=1200;let r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.exponentialRampToValueAtTime(.18,t+.03),r.gain.setValueAtTime(.18,t+.45),r.gain.exponentialRampToValueAtTime(1e-4,t+.6),n.connect(s),s.connect(r),r.connect(this.master),n.start(t),n.stop(t+.65)}},bump(i){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.wind.buf;let n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.value=250+i*400;let s=this.ctx.createGain();if(s.gain.setValueAtTime(.55*i,t),s.gain.exponentialRampToValueAtTime(1e-4,t+.22+i*.2),e.connect(n),n.connect(s),s.connect(this.master),e.start(t),e.stop(t+.5),i>.4){let r=this.ctx.createOscillator();r.type="triangle",r.frequency.setValueAtTime(900,t),r.frequency.exponentialRampToValueAtTime(220,t+.15);let o=this.ctx.createGain();o.gain.setValueAtTime(.25*i,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.2),r.connect(o),o.connect(this.master),r.start(t),r.stop(t+.22)}},boop(i){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=.4+i*.6,n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(420,t),n.frequency.exponentialRampToValueAtTime(150,t+.18),n.frequency.exponentialRampToValueAtTime(260,t+.32);let s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.exponentialRampToValueAtTime(.28*e,t+.015),s.gain.exponentialRampToValueAtTime(1e-4,t+.38),n.connect(s),s.connect(this.master),n.start(t),n.stop(t+.4)},heart(){if(!this.ctx||!this.on)return;let i=this.ctx.currentTime;[784,1175].forEach((t,e)=>{let n=this.ctx.createOscillator();n.type="sine",n.frequency.value=t;let s=this.ctx.createGain(),r=i+e*.12;s.gain.setValueAtTime(1e-4,r),s.gain.exponentialRampToValueAtTime(.22,r+.02),s.gain.exponentialRampToValueAtTime(1e-4,r+.5),n.connect(s),s.connect(this.master),n.start(r),n.stop(r+.55)})},ping(i=0){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=880*Math.pow(2,Math.min(12,i)/12),n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(e,t),n.frequency.exponentialRampToValueAtTime(e*1.5,t+.08);let s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.exponentialRampToValueAtTime(.22,t+.01),s.gain.exponentialRampToValueAtTime(1e-4,t+.22),n.connect(s),s.connect(this.master),n.start(t),n.stop(t+.25)},fanfare(i=!1){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=i?[523,659,784,1047]:[659,784,1047];e.forEach((n,s)=>{let r=this.ctx.createOscillator();r.type="triangle",r.frequency.value=n;let o=this.ctx.createGain(),a=t+s*.11;o.gain.setValueAtTime(1e-4,a),o.gain.exponentialRampToValueAtTime(.25,a+.02),o.gain.exponentialRampToValueAtTime(1e-4,a+(s===e.length-1?.6:.25)),r.connect(o),o.connect(this.master),r.start(a),r.stop(a+.7)})},click(){if(!this.ctx||!this.on)return;let i=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.wind.buf;let e=this.ctx.createBiquadFilter();e.type="highpass",e.frequency.value=2500;let n=this.ctx.createGain();n.gain.setValueAtTime(.3,i),n.gain.exponentialRampToValueAtTime(1e-4,i+.05),t.connect(e),e.connect(n),n.connect(this.master),t.start(i),t.stop(i+.06)},pop(){if(!this.ctx||!this.on)return;let i=this.ctx.currentTime;for(let t=0;t<3;t++){let e=i+.02+t*(.035+Math.random()*.03),n=this.ctx.createBufferSource();n.buffer=this.wind.buf,n.playbackRate.value=.6+Math.random()*.5;let s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.value=260+Math.random()*300,s.Q.value=1.4;let r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(.32,e+.005),r.gain.exponentialRampToValueAtTime(1e-4,e+.07),n.connect(s),s.connect(r),r.connect(this.master),n.start(e,Math.random()),n.stop(e+.1)}},swish(i=1){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.wind.buf;let n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(1800,t),n.frequency.exponentialRampToValueAtTime(500,t+.35),n.Q.value=2;let s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.exponentialRampToValueAtTime(.28*i,t+.06),s.gain.exponentialRampToValueAtTime(1e-4,t+.4),e.connect(n),n.connect(s),s.connect(this.master),e.start(t),e.stop(t+.45)},beep(i){if(!this.ctx||!this.on)return;let t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="square",e.frequency.value=i?1320:660;let n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.value=2400;let s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.exponentialRampToValueAtTime(.2,t+.01),s.gain.setValueAtTime(.2,t+(i?.45:.18)),s.gain.exponentialRampToValueAtTime(1e-4,t+(i?.6:.25)),e.connect(n),n.connect(s),s.connect(this.master),e.start(t),e.stop(t+.65)},whoosh(){if(!this.ctx||!this.on)return;let i=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.wind.buf;let e=this.ctx.createBiquadFilter();e.type="bandpass",e.frequency.setValueAtTime(400,i),e.frequency.exponentialRampToValueAtTime(3e3,i+.6),e.Q.value=1.5;let n=this.ctx.createGain();n.gain.setValueAtTime(1e-4,i),n.gain.exponentialRampToValueAtTime(.3,i+.15),n.gain.exponentialRampToValueAtTime(1e-4,i+.9),t.connect(e),e.connect(n),n.connect(this.master),t.start(i),t.stop(i+1)}};var de={on:!0,lastT:0,lastText:"",can(i){try{if(window.Android&&window.Android.canSpeak)return window.Android.canSpeak(i||"en")}catch(t){}return!!window.speechSynthesis},say(i,t){let e=t||{};if(!this.on||!i)return!1;let n=performance.now();if(e.min&&n-this.lastT<e.min||e.once&&this.lastText===i)return!1;this.lastT=n,this.lastText=i;try{if(window.Android&&window.Android.speak)return window.Android.speak(i,e.lang||"en");if(window.speechSynthesis){let s=new SpeechSynthesisUtterance(i);return s.lang=e.lang==="ar"?"ar-SA":"en-GB",s.rate=.95,s.pitch=1.05,speechSynthesis.cancel(),speechSynthesis.speak(s),!0}}catch(s){}return!1},stop(){try{window.Android&&window.Android.stopSpeaking?window.Android.stopSpeaking():window.speechSynthesis&&speechSynthesis.cancel()}catch(i){}}},o0=["Red","Blue","Yellow","Green","White","Black","Orange","Purple","Turquoise"];function a0(i){if(!i)return null;if(i.kind==="goto"||i.kind==="deliver"){let s=(i.kind==="deliver"?"Recliner":i.text.replace(/^Drive to /,"")).replace(/^(the|al|a) /i,"").split(/\s+/)[0],r=s[0].toUpperCase();return/[A-Z]/.test(r)?{L:r,word:s}:null}let e={stars:"Stars",km:"Drive",speed:"Fast",clean:"Careful",boost:"Boost",horn:"Horn",pass:"Pass"}[i.kind];return e?{L:e[0],word:e}:null}var Zc=["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen","twenty"];var $c=class{constructor(t,e=1400){this.n=e,this.box={w:60,h:30,d:60};let n=new Float32Array(e*3*2);this.off=new Float32Array(e*3);for(let r=0;r<e;r++)this.off[r*3]=Math.random()*this.box.w-this.box.w/2,this.off[r*3+1]=Math.random()*this.box.h,this.off[r*3+2]=Math.random()*this.box.d-this.box.d/2;this.geo=new ae,this.geo.setAttribute("position",new Vt(n,3));let s=new Ys({color:13623536,transparent:!0,opacity:.35,fog:!0});this.mesh=new qr(this.geo,s),this.mesh.frustumCulled=!1,this.mesh.visible=!1,t.add(this.mesh),this.t=0}set(t){this.mesh.visible=t}update(t,e,n,s,r){if(!this.mesh.visible)return;this.t+=t;let o=this.geo.attributes.position.array,{w:a,h:c,d:l}=this.box,h=28,u=-s*.05,f=-r*.05;for(let d=0;d<this.n;d++){let m=this.off[d*3],v=this.off[d*3+2],g=((this.off[d*3+1]-this.t*h)%c+c)%c,p=e+m,S=n+v;o[d*6]=p,o[d*6+1]=g,o[d*6+2]=S,o[d*6+3]=p+u,o[d*6+4]=g+1.1,o[d*6+5]=S+f}this.geo.attributes.position.needsUpdate=!0}},Jc=class{constructor(t,e=320){this.max=e,this.head=0;let n=new Float32Array(e*4*3),s=new Float32Array(e*4),r=new Uint16Array(e*6);for(let a=0;a<e;a++){let c=a*4;r.set([c,c+1,c+2,c,c+2,c+3],a*6)}this.geo=new ae,this.geo.setAttribute("position",new Vt(n,3)),this.geo.setAttribute("aA",new Vt(s,1)),this.geo.setIndex(new Vt(r,1));let o=new Ue({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:{},vertexShader:"attribute float aA; varying float vA; void main(){ vA = aA; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vA; void main(){ gl_FragColor = vec4(0.05, 0.05, 0.05, vA * 0.55); }"});this.mesh=new rt(this.geo,o),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,t.add(this.mesh),this.last=[null,null]}clear(){this.geo.attributes.aA.array.fill(0),this.geo.attributes.aA.needsUpdate=!0,this.last=[null,null]}update(t,e,n,s,r=.1){for(let o=0;o<2;o++){let a=e[o];if(t<=0){this.last[o]=null;continue}let c=this.last[o];if(!(c&&Math.hypot(a[0]-c[0],a[1]-c[1])<.35)){if(c){let l=this.head;this.head=(this.head+1)%this.max;let h=this.geo.attributes.position.array,u=this.geo.attributes.aA.array,f=.13;h.set([c[0]-n*f,r,c[1]-s*f,c[0]+n*f,r,c[1]+s*f,a[0]+n*f,r,a[1]+s*f,a[0]-n*f,r,a[1]-s*f],l*12),u.fill(t,l*4,l*4+4),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aA.needsUpdate=!0}this.last[o]=[a[0],a[1]]}}}};var rr=(i,t,e)=>Math.max(t,Math.min(e,i)),jc=(i,t)=>{let e=i-t;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e};function Qc(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Tn(n);return s.colorSpace=_e,s.anisotropy=4,s}var tl=class{constructor(t){this.onShow=t,this.reset()}reset(){this.chain=0,this.mult=1,this.n=0,this.t=0,this.label="",this.drifting=0,this.driftM=0,this.driftPts=0,this.endT=0,this.show()}add(t,e){this.n++,this.mult=Math.min(5,1+Math.floor(this.n/2)),this.chain+=Math.round(e*this.mult),this.t=3.2,this.label=t,this.show(!0)}drift(t,e,n,s){if(s&&e>.15&&n>9){let o=n*t;return this.driftM+=o,this.driftPts+=o*(2+e*6),this.drifting=1,this.endT=.35,this.label="DRIFT",this.t=Math.max(this.t,2.2),this.show(),o}if(this.drifting&&(this.endT-=t,this.endT<=0)){if(this.drifting=0,this.driftM>6){let o=this.driftPts;return this.driftM=0,this.driftPts=0,this.add(o>200?"BIG DRIFT!":"DRIFT!",o),0}this.driftM=0,this.driftPts=0}return 0}crash(){return this.chain>0||this.drifting?(this.chain=0,this.n=0,this.mult=1,this.t=0,this.drifting=0,this.driftM=0,this.driftPts=0,this.label="",this.show(!1,!0),!0):!1}update(t){if(this.t>0&&!this.drifting&&(this.t-=t,this.t<=0&&this.chain>0)){let e=this.chain;return this.chain=0,this.n=0,this.mult=1,this.label="",this.show(),{pts:e,stars:Math.max(1,Math.round(e/40))}}return this.t>0&&this.show(),null}live(){return Math.round(this.chain+(this.drifting?this.driftPts*this.mult:0))}show(t,e){this.onShow&&this.onShow({label:this.label,pts:this.live(),mult:this.mult,t:rr(this.t/3.2,0,1),active:this.chain>0||this.drifting>0,pop:t,lost:e})}};function zf(i,t,e){let n=i.body;if(!n)return!1;let[s,r]=t.fwd(),o=n.x-t.x,a=n.z-t.z,c=o*s+a*r,l=Math.abs(o*r-a*s),h=i.nmAlong;if(i.nmAlong=c,h==null||!(h>0&&c<=0))return!1;let u=l-(t.halfW+(n.halfW||1)),f=Math.hypot(t.vx-n.vx,t.vz-n.vz);return u>.05&&u<1.5&&f>7&&e-(i.lastHitT||-9)>1&&e-(t.lastHitT||-9)>.6}var el=class{constructor(t){this.scene=t,this.list=[],this.next=350;let e=Qc(512,128,(n,s,r)=>{n.fillStyle="#17283C",n.fillRect(0,0,s,r),n.strokeStyle="#D0B46C",n.lineWidth=8,n.strokeRect(6,6,s-12,r-12),n.fillStyle="#ffd54a",n.font="bold italic 64px sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("\u26A1 ZOOM GATE \u26A1",s/2,r/2+4)});this.mats={post:new ce({color:2831426,roughness:.4,metalness:.7}),sign:new ce({map:e,emissiveMap:e,emissive:16777215,emissiveIntensity:.35,roughness:.5}),line:new Te({color:16766282,transparent:!0,opacity:.85,blending:Mn,depthWrite:!1}),lamp:new Te({color:16726843})},this.geo={post:new $t(.45,7.2,.45),beam:new $t(Ne+3.4,.55,.55),sign:new $t(7,1.75,.3),line:new De(Ne,.6),lamp:new In(.28,10,8)}}reset(){for(let t of this.list)this.scene.remove(t.g);this.list.length=0,this.next=350}make(t,e){let n=t.pointAt(e),s=new he;s.position.set(n.x,0,n.z),s.rotation.y=n.h;for(let l of[-1,1]){let h=new rt(this.geo.post,this.mats.post);h.position.set(l*(Ne/2+1.5),3.6,0),h.castShadow=!0,s.add(h)}let r=new rt(this.geo.beam,this.mats.post);r.position.y=7,r.castShadow=!0,s.add(r);let o=new rt(this.geo.sign,this.mats.sign);o.position.set(0,7.2,.45),o.rotation.y=Math.PI,s.add(o);let a=o.clone();a.position.z=-.45,a.rotation.y=0,s.add(a);for(let l of[-2.6,2.6]){let h=new rt(this.geo.lamp,this.mats.lamp);h.position.set(l,6.55,.35),s.add(h)}let c=new rt(this.geo.line,this.mats.line);return c.rotation.x=-Math.PI/2,c.position.y=.07,s.add(c),this.scene.add(s),{s:e,g:s,done:!1}}update(t,e,n,s){for(;this.next<e+650;)this.next>e+120&&(t.extend(this.next+40),this.list.push(this.make(t,this.next))),this.next+=850+Math.random()*300;let r=null;for(let o=this.list.length-1;o>=0;o--){let a=this.list[o];if(!a.done&&e>=a.s){a.done=!0;let c=Math.min(s,300),l=n>=c*.75?3:n>=c*.6?2:n>=c*.42?1:0;r={kmh:Math.round(n),rating:l,need:[.42,.6,.75].map(h=>Math.round(c*h/5)*5)}}a.s<e-150&&(this.scene.remove(a.g),this.list.splice(o,1))}return r}ahead(t){let e=null;for(let n of this.list)!n.done&&n.s>t&&(!e||n.s<e.s)&&(e=n);return e?e.s-t:null}};function Y1(i){let t=new he,e=Qc(256,64,(c,l,h)=>{for(let d=0;d<16;d++)for(let m=0;m<4;m++)c.fillStyle=(d+m)%2?"#111":"#fff",c.fillRect(d*l/16,m*h/4,l/16,h/4)}),n=new ce({color:13677676,roughness:.35,metalness:.8}),s=new ce({map:e,roughness:.6,side:Le});for(let c of[-1,1]){let l=new rt(new Ge(.35,.4,7.5,12),n);l.position.set(c*(i/2+1),3.75,0),l.castShadow=!0,t.add(l)}let r=new rt(new $t(i+2.6,1.6,.3),[n,n,n,n,s,s]);r.position.y=7,t.add(r);let o=Qc(256,32,(c,l,h)=>{for(let u=0;u<32;u++)for(let f=0;f<4;f++)c.fillStyle=(u+f)%2?"#111":"#f4f4f4",c.fillRect(u*l/32,f*h/4,l/32,h/4)}),a=new rt(new De(i,1.4),new ce({map:o,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}));return a.rotation.x=-Math.PI/2,a.position.y=.06,t.add(a),t}var nl=class{constructor(t,e){this.scene=t,this.api=e,this.on=!1,this.arch=null,this.rival=null}clear(){this.rival&&(this.scene.remove(this.rival.mesh),this.api.disposeInstance(this.rival.mesh)),this.arch&&this.scene.remove(this.arch),this.rival=null,this.arch=null,this.on=!1,this.countdown=0}start(t){this.clear();let{api:e}=this,n=e.pickRival(t.spec),s=e.instantiate(n.id,!0,e.rivalColor);this.scene.add(s);let r=new ws(n);if(r.mass=2.4,this.rival={mesh:s,body:r,spec:n,lane:0,s:0,idx:0},this.isMap=t.isMap,this.road=t.road,this.playerMax=t.spec.maxKmh/3.6,this.result=null,this.t=0,this.left=null,this.pos=1,t.isMap){this.route=t.route,this.target=t.target,this.routeLen=0;for(let d=1;d<this.route.length;d++)this.routeLen+=Math.hypot(this.route[d][0]-this.route[d-1][0],this.route[d][1]-this.route[d-1][1]);let o=this.pointOnRoute(3),a=this.pointOnRoute(12),c=Math.atan2(-(a[0]-o[0]),-(a[1]-o[1])),l=Math.cos(c),h=-Math.sin(c),u=t.road.nearest(o[0],o[1]),f=rr((u.w||7)/4,1.3,1.9);t.body.x=o[0]-l*f,t.body.z=o[1]-h*f,t.body.h=c,r.x=o[0]+l*f,r.z=o[1]+h*f,r.h=c,this.stuck={acc:0,t:0},this.base=17}else{let o=t.road.nearest(t.body.x,t.body.z,t.idx),a=en.reduce((u,f,d)=>Math.abs(o.d-f)<Math.abs(o.d-en[u])?d:u,0),c=a===0?1:a-1;this.rival.lane=c;let l=t.road.pointAt(o.s);r.x=l.x+l.rx*en[c],r.z=l.z+l.rz*en[c],r.h=l.h,this.rival.idx=o.i,t.body.x=l.x+l.rx*en[a],t.body.z=l.z+l.rz*en[a],t.body.h=l.h,this.finishS=o.s+1400,t.road.extend(this.finishS+60);let h=t.road.pointAt(this.finishS);this.arch=Y1(Ne),this.arch.position.set(h.x,0,h.z),this.arch.rotation.y=h.h,this.scene.add(this.arch),this.base=Math.min(this.playerMax,300/3.6)*.84}r.vx=r.vz=0,t.body.vx=t.body.vz=0,t.body.yawRate=0,this.countdown=3.6,this.on=!0,this.lastBeep=4,this.started=!1,this.place()}place(){let t=this.rival;t.mesh.position.set(t.body.x,0,t.body.z),t.mesh.rotation.y=t.body.h}routeProgress(t,e){let n=this.route,s={d:1/0,acc:0},r=0;for(let o=0;o<n.length-1;o++){let a=n[o],c=n[o+1],l=c[0]-a[0],h=c[1]-a[1],u=Math.hypot(l,h)||1,f=((t-a[0])*l+(e-a[1])*h)/(u*u);f=rr(f,0,1);let d=Math.hypot(t-a[0]-l*f,e-a[1]-h*f);d<s.d&&(s={d,acc:r+u*f,i:o}),r+=u}return s}pointOnRoute(t){let e=this.route,n=0;for(let s=0;s<e.length-1;s++){let r=e[s],o=e[s+1],a=Math.hypot(o[0]-r[0],o[1]-r[1]);if(n+a>=t){let c=(t-n)/(a||1);return[r[0]+(o[0]-r[0])*c,r[1]+(o[1]-r[1])*c]}n+=a}return e[e.length-1]}update(t,e,n,s,r){if(!this.on)return null;let o=this.rival,a=o.body,c=null;if(this.t+=t,this.countdown>0){this.countdown-=t;let d=Math.ceil(this.countdown-.6);if(d!==this.lastBeep&&d>=0&&(this.lastBeep=d,c=d>0?{type:"beep",n:d}:{type:"go"}),e.vx*=.5,e.vz*=.5,a.vx=a.vz=0,this.place(),this.countdown<=.6&&!this.started&&(this.started=!0),this.countdown>.6)return c}let l,h,u;if(this.isMap){let d=this.routeProgress(a.x,a.z),m=this.routeProgress(e.x,e.z),v=this.pointOnRoute(d.acc+7+a.vf*.45),g=jc(Math.atan2(-(v[0]-a.x),-(v[1]-a.z)),a.h);a.steer=rr(-g*2.6,-1,1);let p=this.pointOnRoute(d.acc+6),S=this.pointOnRoute(d.acc+26),M=Math.abs(jc(Math.atan2(-(S[0]-p[0]),-(S[1]-p[1])),Math.atan2(-(p[0]-a.x),-(p[1]-a.z)))),y=rr(24-M*22,6.5,24),T=d.acc-m.acc,x=T>60?.75:T>25?.9:T<-60?1.2:T<-25?1.08:1,w=Math.min(y,this.base*x);if(a.throttle=a.vf<w?1:0,a.brake=a.vf>w+2?.8:0,a.offRoad=!1,a.surfaceGrip=1,a.update(t,w+2,9,9.5,!1),d.d>6){let E=this.pointOnRoute(d.acc+2);a.x+=(E[0]-a.x)*Math.min(1,2*t),a.z+=(E[1]-a.z)*Math.min(1,2*t)}if(this.stuck.t+=t,this.stuck.t>3){if(d.acc-this.stuck.acc<4){let E=this.pointOnRoute(d.acc+8),b=this.pointOnRoute(d.acc+16);a.x=E[0],a.z=E[1],a.h=Math.atan2(-(b[0]-E[0]),-(b[1]-E[1])),a.vx=a.vz=0,a.yawRate=0}this.stuck={acc:d.acc,t:0}}l=d.acc,h=m.acc,u=this.routeLen,this.playerNear=Math.hypot(e.x-this.target[0],e.z-this.target[1]),this.rivalNear=Math.hypot(a.x-this.target[0],a.z-this.target[1])}else{let d=this.road.nearest(a.x,a.z,o.idx);o.idx=d.i,o.s=d.s;let m=!1;for(let E of s){if(!E.active||!E.body||E.lane!==o.lane)continue;let b=E.s-o.s;b>0&&b<45&&(m=!0)}if(m)for(let E of[o.lane-1,o.lane+1]){if(E<0||E>2)continue;let b=!0;for(let _ of s)_.active&&_.lane===E&&Math.abs(_.s-o.s)<25&&(b=!1);if(b){o.lane=E;break}}let v=this.road.pointAt(o.s+12+a.vf*.5),g=v.x+v.rx*en[o.lane],p=v.z+v.rz*en[o.lane],S=jc(Math.atan2(-(g-a.x),-(p-a.z)),a.h);a.steer=rr(-S*2.4,-1,1);let M=Math.abs(this.road.nearest(v.x,v.z,o.idx+10).k||0)+1e-4,y=Math.sqrt(10/M),T=o.s-n,x=T>80?.78:T>30?.9:T<-80?1.12:T<-30?1.04:1,w=Math.min(y,Math.min(this.playerMax*1.02,this.base*x)*(this.t<3?.9:1));a.throttle=a.vf<w?1:0,a.brake=a.vf>w+3?.7:0,a.offRoad=Math.abs(d.d)>Ne/2+.6,a.surfaceGrip=1,a.update(t,Math.max(w,10)+2,11,9,!1),l=o.s,h=n,u=this.finishS}for(let d of o.mesh.userData.wheels)d.userData.spin.rotation.x-=a.vf*t/d.userData.radius,d.userData.front&&(d.rotation.y=-a.steerAngle);let f=sr(e,a,.3);f>0&&r&&r(f*.6);for(let d of s)d.active&&d.body&&sr(a,d.body,.3);if(this.place(),this.pos=h>=l?1:2,this.left=Math.max(0,u-h),!c&&!this.result){let d=this.isMap?this.playerNear<18:h>=u,m=this.isMap?this.rivalNear<14:l>=u;(d||m)&&(this.result=d&&(!m||h>=l)?"win":"lose",c={type:this.result})}return c}},il=class{constructor(t){let e=Qc(128,256,(r,o,a)=>{r.clearRect(0,0,o,a),r.fillStyle="rgba(255,213,74,0.32)",r.fillRect(0,0,o,a),r.strokeStyle="#ffe27a",r.lineWidth=14,r.setLineDash([22,12]),r.strokeRect(6,6,o-12,a-12),r.setLineDash([]),r.fillStyle="#ffffff",r.font="bold 90px sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText("P",o/2,a/2)});this.mat=new Te({map:e,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),this.W=3.4,this.L=6.6,this.mesh=new rt(new De(this.W,this.L),this.mat),this.mesh.rotation.x=-Math.PI/2,this.mesh.renderOrder=2,this.g=new he,this.g.add(this.mesh),this.mesh.position.y=.08;let n=new ce({color:16738835,roughness:.5}),s=new Kr(.22,.6,12);s.translate(0,.3,0);for(let[r,o]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let a=new rt(s,n);a.position.set(r*(this.W/2+.25),0,o*(this.L/2+.2)),a.castShadow=!0,this.g.add(a)}this.g.visible=!1,t.add(this.g),this.held=0,this.near=0}place(t,e,n){this.x=t,this.z=e,this.h=n,this.g.position.set(t,0,e),this.g.rotation.y=n,this.g.visible=!0,this.held=0,this.near=0}hide(){this.g.visible=!1}update(t,e,n){if(!this.g.visible)return null;this.mat.opacity=.85+Math.sin(n*5)*.15;let s=-Math.sin(this.h),r=-Math.cos(this.h),o=Math.cos(this.h),a=-Math.sin(this.h),c=e.x-this.x,l=e.z-this.z,h=Math.abs(c*s+l*r),u=Math.abs(c*o+l*a),f=Math.abs(jc(e.h,this.h)),d=Math.min(f,Math.PI-f)<.55,m=Math.hypot(e.vx,e.vz)<.9;if(u<this.W/2&&h<this.L/2-.6&&d&&m){if(this.held+=t,this.held>.7){let g=rr(1-(u/(this.W/2)+h/(this.L/2))/2,0,1);return{score:g,perfect:g>.6&&Math.min(f,Math.PI-f)<.25}}}else this.held=0;if(m&&Math.hypot(c,l)<11){if(this.near+=t,this.near>5)return{score:.2,perfect:!1}}else this.near=0;return null}};var sl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Gn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},K1=new hs(-1,1,1,-1,0,1),Ff=class extends ae{constructor(){super(),this.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ue([0,2,0,0,2,0],2))}},Z1=new Ff,Ss=class{constructor(t){this._mesh=new rt(Z1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,K1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var ho=class extends Gn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ue?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=_i.clone(t.uniforms),this.material=new Ue({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ss(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ha=class extends Gn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},rl=class extends Gn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var ol=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new at);this._width=n.width,this._height=n.height,e=new xn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Hn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ho(sl),this.copyPass.material.blending=vi,this.clock=new Qr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ha!==void 0&&(o instanceof ha?n=!0:o instanceof rl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new at);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var al=class extends Gn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new At}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var c0={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new At(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var uo=class i extends Gn{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new at(t.x,t.y):new at(256,256),this.clearColor=new At(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new xn(r,o,{type:Hn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new xn(r,o,{type:Hn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new xn(r,o,{type:Hn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=c0;this.highPassUniforms=_i.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ue({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new at(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=sl;this.copyUniforms=_i.clone(h.uniforms),this.blendMaterial=new Ue({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Mn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new At,this.oldClearAlpha=1,this.basic=new Te,this.fsQuad=new Ss(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new at(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ue({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new at(.5,.5)},direction:{value:new at(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Ue({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};uo.BlurDirectionX=new at(1,0);uo.BlurDirectionY=new at(0,1);var l0={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var cl=class extends Gn{constructor(){super();let t=l0;this.uniforms=_i.clone(t.uniforms),this.material=new ps({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ss(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},oe.getTransfer(this._outputColorSpace)===Ee&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Nu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Uu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===zu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===$o?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Fu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ou&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var j=i=>document.getElementById(i),ei=(i,t,e)=>Math.max(t,Math.min(e,i)),ll=(i,t,e)=>i+(t-i)*e,ni=(i,t)=>i+Math.random()*(t-i),$1=(i,t)=>Math.floor(ni(i,t+1)),Is=i=>i[Math.floor(Math.random()*i.length)],v0="kidcars-v3",bt={car:0,color:0,world:"country",time:"day",traffic:!0,sound:!0,tilt:!1,cam:0,controls:"wheel",eco:!0,voice:!0};try{Object.assign(bt,JSON.parse(localStorage.getItem(v0)||"{}"))}catch(i){}Ve[bt.car]||(bt.car=0);bt.gfx2||(bt.gfx2=1,bt.eco=!1);function Nn(){try{localStorage.setItem(v0,JSON.stringify(bt))}catch(i){}}var y0=j("c"),ar=/[?&]test/.test(location.search),wn=new ac({canvas:y0,antialias:!ar,powerPreference:"high-performance"});wn.setPixelRatio(ar?.35:Math.min(window.devicePixelRatio||1,bt.eco?1:1.5));wn.shadowMap.enabled=!ar;wn.shadowMap.type=bt.eco?Zo:Rc;wn.toneMapping=$o;wn.toneMappingExposure=.5;var rn=new Wr,Xe=new on(60,1,.3,1400);function wl(){let i=window.innerWidth,t=window.innerHeight;wn.setSize(i,t,!1),Xe.aspect=i/t,Xe.updateProjectionMatrix(),Ai&&(Ai.setPixelRatio(wn.getPixelRatio()),Ai.setSize(i,t))}window.addEventListener("resize",wl);var pt=n0(rn,wn);Fm(rn);var fo=Bm(rn);Gm(rn);var qf=new $c(rn),_0=new Jc(rn),Ts=new he;{let i=new rt(new Ge(4.6,4.9,.14,56),new ce({color:1778736,roughness:.25,metalness:.6,envMapIntensity:1.2}));i.position.y=.07,i.receiveShadow=!0,Ts.add(i);let t=new rt(new ds(4.75,.07,8,64),new ce({color:13677676,roughness:.3,metalness:.8}));t.rotation.x=Math.PI/2,t.position.y=.14,Ts.add(t),Ts.visible=!1,rn.add(Ts)}var je=new Oc,Dn=document.getElementById("skill"),mo=0;function J1(i){if(i.lost){j("sklabel").textContent="OOPS! A BUMP",j("skpts").textContent="0",j("skmult").textContent="",Dn.classList.add("lost"),Dn.classList.remove("hidden"),mo=1.6;return}i.active&&(Dn.classList.remove("lost","hidden"),mo=0,j("sklabel").textContent=i.label,j("skpts").textContent=i.pts.toLocaleString(),j("skmult").textContent="\xD7"+i.mult,Dn.querySelector("#skbar i").style.transform=`scaleX(${i.t.toFixed(3)})`,i.pop&&(Dn.classList.remove("pop"),Dn.offsetWidth,Dn.classList.add("pop")))}var Ln=new tl(J1),Sl=new el(rn),Ps=new il(rn),$e=null,As=null,j1={uniforms:{tDiffuse:{value:null},uVig:{value:.32},uSat:{value:1.1},uSpeed:{value:0},uWarm:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uVig; uniform float uSat; uniform float uSpeed; uniform float uWarm; varying vec2 vUv;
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
      gl_FragColor = vec4(c, 1.0); }`},Ai=null,h0=null,go=null,Qf=!ar&&!bt.eco;function Q1(){let i=new xn(1,1,{type:Hn,samples:2});Ai=new ol(wn,i),Ai.addPass(new al(rn,Xe)),h0=new uo(new at(256,128),.22,.45,1.25),Ai.addPass(h0),Ai.addPass(new cl),go=new ho(j1),Ai.addPass(go)}Q1();wl();var Yf=0;function M0(){let i=!!bt.eco;ar||(wn.setPixelRatio(Math.min(window.devicePixelRatio||1,i?1:1.5)),Qf=!i&&fa>1),Yf=i&&!ar?1e3/30:0;let t=i?1024:2048;pt.sun.shadow.mapSize.x!==t&&(pt.sun.shadow.mapSize.set(t,t),pt.sun.shadow.map&&(pt.sun.shadow.map.dispose(),pt.sun.shadow.map=null)),wn.shadowMap.type=i?Zo:Rc,wn.shadowMap.needsUpdate=!0,j("optEco").textContent=i?"\u{1F50B}":"\u2728",j("optEco").classList.toggle("off",!i),wl()}var El=[13832735,1525449,16106776,1414215,15921906,1381914,16738835,7153881,2078920];$e=new nl(rn,{instantiate:js,disposeInstance:Qs,rivalColor:1517628,pickRival:i=>{let t=Ve.filter(e=>e.id!==i.id).sort((e,n)=>Math.abs(e.maxKmh-i.maxKmh)-Math.abs(n.maxKmh-i.maxKmh));return t[Math.floor(Math.random()*Math.min(3,t.length))]}});var tb=j("loading"),eb=j("loadfill"),td=j("loadtxt"),u0=0,b0=0;function f0(i){u0++,eb.style.width=Math.round(u0/b0*100)+"%",i&&(td.textContent=i)}async function nb(){let i=Ve[bt.car].id;b0=Ve.length+1,await ta(i,!1),f0("Polishing the "+Ve[bt.car].name+"\u2026");for(let t of Ve)await ta(t.id,!0),f0("Loading traffic\u2026");td.textContent="Ready!",setTimeout(()=>tb.classList.add("hidden"),350),(async()=>{for(let t of Ve)if(!Js(t.id,!1)){try{await ta(t.id,!1)}catch(e){console.warn(e)}xe==="menu"&&Ve[bt.car].id===t.id&&da()}})()}var lr=160,Zi=new ae,dl=new Float32Array(lr*3),w0=new Float32Array(lr),S0=new Float32Array(lr),pl=new Float32Array(lr*3);Zi.setAttribute("position",new Vt(dl,3));Zi.setAttribute("aSize",new Vt(w0,1));Zi.setAttribute("aAlpha",new Vt(S0,1));Zi.setAttribute("aCol",new Vt(pl,3));var ib=new Ue({transparent:!0,depthWrite:!1,uniforms:{uColor:{value:new At(7829367)}},vertexShader:"attribute float aSize; attribute float aAlpha; attribute vec3 aCol; varying float vA; varying vec3 vC; void main(){ vA = aAlpha; vC = aCol; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = aSize * 300.0 / -mv.z; gl_Position = projectionMatrix * mv; }",fragmentShader:"varying float vA; varying vec3 vC; void main(){ vec2 c = gl_PointCoord - 0.5; float d = length(c); if (d > 0.5) discard; float a = smoothstep(0.5, 0.1, d) * vA; gl_FragColor = vec4(vC, a); }"}),E0=new Yr(Zi,ib);E0.frustumCulled=!1;rn.add(E0);var ed=[];for(let i=0;i<lr;i++)ed.push({x:0,y:-10,z:0,vx:0,vy:0,vz:0,life:0,max:1,size:1,r:.5,g:.5,b:.5});var Of=0;function hl(i,t,e,n,s){let r=ed[Of];Of=(Of+1)%lr,s?(r.r=s[0],r.g=s[1],r.b=s[2]):r.r=r.g=r.b=.45,r.x=i+ni(-.3,.3),r.y=t,r.z=e+ni(-.3,.3),r.vx=ni(-.4,.4),r.vy=ni(.8,1.6)*n,r.vz=ni(-.4,.4),r.life=0,r.max=ni(.9,1.8),r.size=ni(.5,1)*n}function sb(i){for(let t=0;t<lr;t++){let e=ed[t];e.life<e.max&&(e.life+=i,e.x+=e.vx*i,e.y+=e.vy*i,e.z+=e.vz*i,e.vy*=.98);let n=e.life/e.max,s=e.life<e.max;dl[t*3]=e.x,dl[t*3+1]=e.y,dl[t*3+2]=e.z,w0[t]=s?e.size*(.6+n*2.2):0,S0[t]=s?(1-n)*.55:0,pl[t*3]=e.r,pl[t*3+1]=e.g,pl[t*3+2]=e.b}Zi.attributes.position.needsUpdate=!0,Zi.attributes.aSize.needsUpdate=!0,Zi.attributes.aAlpha.needsUpdate=!0,Zi.attributes.aCol.needsUpdate=!0}var ge=null,bn=Ve[0],U=null,ml=null,F={s:0,idx:0,damage:0,totaled:!1,boostFuel:1,boosting:!1,shake:0,dist:0,menuAngle:.7,lastHitT:0,spin:0,combo:0,lastStarT:-9,saveT:0,missionT:0};function da(){ge&&(rn.remove(ge),Qs(ge)),bn=Ve[bt.car],ge=js(bn.id,!Js(bn.id,!1),El[bt.color]),rn.add(ge),ml=new he;for(let i of[-1,1]){let t=new Jr(16774358,0,90,.55,.5,1);t.position.set(i*.65,.7,-bn.len/2+.1),t.target.position.set(i*1.8,0,-45),ml.add(t,t.target)}ge.add(ml),U=new ca(bn);{let i=new mn().setFromObject(ge);ge.userData.h=i.max.y-i.min.y}rb(),nd()}var _l=null,kf=null;function rb(){if(!kf){let n=document.createElement("canvas");n.width=n.height=64;let s=n.getContext("2d"),r=s.createRadialGradient(32,32,2,32,32,32);r.addColorStop(0,"rgba(255,240,230,1)"),r.addColorStop(.25,"rgba(255,40,20,0.9)"),r.addColorStop(1,"rgba(255,0,0,0)"),s.fillStyle=r,s.fillRect(0,0,64,64),kf=new Tn(n)}let i=new mn().setFromObject(ge),t=i.max.y-i.min.y,e=new Te({map:kf,transparent:!0,opacity:0,depthWrite:!1,blending:Mn});_l={mat:e,meshes:[]};for(let n of[-1,1]){let s=new rt(new De(.9,.5),e);s.position.set(n*(bn.w/2-.42),i.min.y+t*.62,bn.len/2+.06),s.userData.own=!0,ge.add(s),_l.meshes.push(s)}}var An=[];for(let i=0;i<10;i++)An.push({mesh:null,spec:Ve[0],body:null,lane:0,s:0,target:20,active:!1,idx:0});function T0(i,t){let e=$1(0,2),n=t?F.s+ni(120,420):F.s-ni(60,90);for(let r=0;r<10;r++){let o=!0;for(let a of An)a!==i&&a.active&&a.lane===e&&Math.abs(a.s-n)<50&&(o=!1);if(o)break;n+=40}i.mesh&&(rn.remove(i.mesh),Qs(i.mesh)),i.spec=Is(Ve),i.mesh=js(i.spec.id,!0,Is(El)),rn.add(i.mesh),i.body=new ws(i.spec),i.lane=e,i.s=n,i.target=t?ni(14,27):ni(30,40);let s=pt.road.pointAt(n);i.body.x=s.x+s.rx*en[e],i.body.z=s.z+s.rz*en[e],i.body.h=s.h,i.body.vx=s.fx*i.target,i.body.vz=s.fz*i.target,i.idx=Math.floor(n/bi),i.active=!0,i.mesh.visible=!0,i.ahead=n>F.s}function d0(i){i.mesh.position.set(i.body.x,0,i.body.z),i.mesh.rotation.y=i.body.h}function nd(){pt.setTime(bt.time),Sm(pt.night||pt.rain),Em(pt.night?.5:1),qf.set(!!pt.rain),Bt.rain=!!pt.rain,ge&&(ge.userData.paint.forEach(i=>i.envMapIntensity=pt.night?.6:1.25),ml.children.forEach(i=>{i.isSpotLight&&(i.intensity=pt.night?400:0)}))}var Ie={left:!1,right:!1,gas:!1,brake:!1,boost:!1,tilt:0,wheel:0},gl=["btnLeft","btnRight","btnGas","btnBrake","btnBoost"],xl={btnLeft:"left",btnRight:"right",btnGas:"gas",btnBrake:"brake",btnBoost:"boost"},cr=j("wheel"),A0=j("wheelimg"),Ki=0,Ze=null,Kf=120,Vn=new Map,xo=new Map;function id(i,t){let e=cr.getBoundingClientRect();return Math.atan2(t-(e.top+e.height/2),i-(e.left+e.width/2))*180/Math.PI}function R0(i,t){let e=id(i,t),n=e-Ze.last;for(;n>180;)n-=360;for(;n<-180;)n+=360;Ze.last=e,!(Math.abs(n)>120)&&(Ki=ei(Ki+n,-Kf,Kf),A0.style.transform=`rotate(${Ki}deg)`)}function or(i,t,e){let n=i.getBoundingClientRect();return t>=n.left&&t<=n.right&&e>=n.top&&e<=n.bottom}function vo(){let i={};for(let t of gl)i[xl[t]]=!1;for(let t of Vn.values())if(!t.wheel)for(let e of gl)or(j(e),t.x,t.y)&&(i[xl[e]]=!0);for(let t of gl){let e=xl[t],n=i[e]||xo.has(e);Ie[e]=n,j(t).classList.toggle("pressed",n)}}function ob(i){i.cancelable&&i.preventDefault(),i.type==="touchstart"&&(Bt.init(),Bt.resume());let t=new Set(Array.from(i.touches).map(e=>e.identifier));for(let e of Array.from(Vn.keys()))if(!t.has(e)&&!Array.from(i.changedTouches).some(n=>n.identifier===e)){let n=Vn.get(e);Vn.delete(e),n&&n.wheel&&Ze&&Ze.id===e&&(Ze=null),n&&n.lock&&yo("reconcile "+i.type)}for(let e of Array.from(i.changedTouches)){let n=e.identifier;if(i.type==="touchstart"){let s=bt.controls==="wheel"&&xe==="drive"&&or(cr,e.clientX,e.clientY)&&!Ze;Vn.set(n,{x:e.clientX,y:e.clientY,wheel:s,lock:xe==="menu"&&or(j("btnLock"),e.clientX,e.clientY)}),Vn.get(n).lock&&z0("touch"),s&&(Ze={id:n,last:id(e.clientX,e.clientY)}),xe==="drive"&&or(j("btnHorn"),e.clientX,e.clientY)&&(sd(),j("btnHorn").classList.add("pressed"),setTimeout(()=>j("btnHorn").classList.remove("pressed"),200))}else if(i.type==="touchmove"){let s=Vn.get(n);if(!s)continue;s.x=e.clientX,s.y=e.clientY,s.wheel&&Ze&&Ze.id===n&&R0(e.clientX,e.clientY)}else{let s=Vn.get(n);Vn.delete(n),s&&s.wheel&&Ze&&Ze.id===n&&(Ze=null),s&&s.lock&&yo("touchend "+i.type)}}vo()}for(let i of["touchstart","touchmove","touchend","touchcancel"])document.addEventListener(i,ob,{passive:!1});function ab(i,t){let e=j(i);e.addEventListener("pointerdown",s=>{s.pointerType!=="touch"&&(s.preventDefault(),xo.set(t,!0),vo(),Bt.init(),Bt.resume())});let n=s=>{s&&s.pointerType==="touch"||(xo.delete(t),vo())};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("pointerleave",n)}gl.forEach(i=>ab(i,xl[i]));window.addEventListener("blur",()=>{Vn.clear(),xo.clear(),Ze=null,yo("blur"),vo()});cr.addEventListener("pointerdown",i=>{i.pointerType!=="touch"&&(i.preventDefault(),cr.setPointerCapture(i.pointerId),Ze={id:"mouse",last:id(i.clientX,i.clientY)})});cr.addEventListener("pointermove",i=>{i.pointerType==="touch"||!Ze||Ze.id!=="mouse"||R0(i.clientX,i.clientY)});var C0=i=>{i.pointerType!=="touch"&&Ze&&Ze.id==="mouse"&&(Ze=null)};cr.addEventListener("pointerup",C0);cr.addEventListener("pointercancel",C0);function sd(){if(Bt.horn(),it.horns++,Pn("horn"),U){let[i,t]=U.fwd();for(let e of An){if(!e.active||!e.body)continue;let n=e.body.x-U.x,s=e.body.z-U.z,r=n*i+s*t;r>0&&r<40&&Math.abs(n*t-s*i)<7&&(e.beepT=.45+Math.random()*.3,e.hurry=3.5)}}}j("btnHorn").addEventListener("pointerdown",i=>{i.pointerType!=="touch"&&(i.preventDefault(),Bt.init(),Bt.resume(),sd())});j("btnCam").addEventListener("pointerdown",i=>{i.pointerType!=="touch"&&(bt.cam=(bt.cam+1)%3,Nn())});j("btnFix").addEventListener("pointerdown",i=>{i.pointerType!=="touch"&&fd()});document.addEventListener("touchend",i=>{if(xe==="drive")for(let t of Array.from(i.changedTouches))or(j("btnCam"),t.clientX,t.clientY)&&(bt.cam=(bt.cam+1)%3,Nn()),or(j("btnPhoto"),t.clientX,t.clientY)&&cd(),!j("totaled").classList.contains("hidden")&&or(j("btnFix"),t.clientX,t.clientY)&&fd()},{passive:!1});function cb(i){Ze||(Ki+=(0-Ki)*Math.min(1,9*i),Math.abs(Ki)<.3&&(Ki=0),A0.style.transform=`rotate(${Ki}deg)`),Ie.wheel=Ki/Kf}function I0(){let i=bt.controls==="wheel";j("leftpad").classList.toggle("hidden",i),j("wheel").classList.toggle("hidden",!i),j("rightpad").classList.toggle("pedals",i),j("optCtl").textContent=i?"\u{1F3A1}":"\u{1F579}\uFE0F",j("leftextras").classList.toggle("btns",!i)}window.addEventListener("keydown",i=>{(i.code==="ArrowLeft"||i.code==="KeyA")&&(Ie.left=!0),(i.code==="ArrowRight"||i.code==="KeyD")&&(Ie.right=!0),(i.code==="ArrowUp"||i.code==="KeyW")&&(Ie.gas=!0),(i.code==="ArrowDown"||i.code==="KeyS")&&(Ie.brake=!0),(i.code==="ShiftLeft"||i.code==="Space")&&(Ie.boost=!0),i.code==="KeyH"&&sd(),i.code==="KeyC"&&(bt.cam=(bt.cam+1)%3,Nn()),i.code==="KeyF"&&fd(),i.code==="KeyP"&&cd(),i.code==="Escape"&&(xe==="drive"?pa():xe==="pause"&&N0())});window.addEventListener("keyup",i=>{(i.code==="ArrowLeft"||i.code==="KeyA")&&(Ie.left=!1),(i.code==="ArrowRight"||i.code==="KeyD")&&(Ie.right=!1),(i.code==="ArrowUp"||i.code==="KeyW")&&(Ie.gas=!1),(i.code==="ArrowDown"||i.code==="KeyS")&&(Ie.brake=!1),(i.code==="ShiftLeft"||i.code==="Space")&&(Ie.boost=!1)});window.addEventListener("deviceorientation",i=>{if(i.beta==null)return;let t=i.beta/22,e=screen.orientation&&screen.orientation.angle||window.orientation||0;(e===270||e===-90)&&(t=-t),Ie.tilt=ei(t,-1,1)});var Tl=j("menu"),P0=j("hud"),xe="menu";function $i(){let i=Ve[bt.car];j("carname").textContent=i.name+"  "+(i.maxKmh<160?"\u{1F422}":i.maxKmh<260?"\u{1F697}":i.maxKmh<360?"\u{1F680}":"\u26A1"),ge&&j("colorcard").classList.toggle("nopaint",!(ge.userData.paint||[]).length),j("stSpeed").style.width=Math.round(100*i.maxKmh/500)+"%",j("stPower").style.width=Math.round(100*i.accel/18)+"%",j("stGrip").style.width=Math.round(100*i.handling/10.5)+"%",document.querySelectorAll("#worldRow .opt").forEach(t=>t.classList.toggle("on",t.dataset.world===bt.world)),document.querySelectorAll("#timeRow .opt").forEach(t=>t.classList.toggle("on",t.dataset.time===bt.time)),j("optTraffic").classList.toggle("off",!bt.traffic),j("optSound").classList.toggle("off",!bt.sound),j("optSound").textContent=bt.sound?"\u{1F50A}":"\u{1F507}",j("optTilt").classList.toggle("off",!bt.tilt),j("optVoice").classList.toggle("off",!bt.voice),de.on=bt.voice,document.querySelectorAll(".swatch").forEach((t,e)=>t.classList.toggle("on",e===bt.color))}var lb=j("colors");El.forEach((i,t)=>{let e=document.createElement("button");e.className="swatch",e.style.background="#"+i.toString(16).padStart(6,"0"),e.addEventListener("pointerdown",()=>{bt.color=t,Nn(),da(),$i(),de.say(o0[t],{min:300})}),lb.appendChild(e)});function L0(i){bt.car=(bt.car+i+Ve.length)%Ve.length,Nn(),da(),$i(),F.menuAngle=.7,de.say(Ve[bt.car].name,{min:500}),Js(Ve[bt.car].id,!1)||ta(Ve[bt.car].id,!1).then(()=>{xe==="menu"&&Ve[bt.car].id===bn.id&&da()})}j("prevCar").addEventListener("pointerdown",i=>{i.preventDefault(),L0(-1)});j("nextCar").addEventListener("pointerdown",i=>{i.preventDefault(),L0(1)});document.querySelectorAll("#worldRow .opt").forEach(i=>i.addEventListener("pointerdown",()=>{bt.world=i.dataset.world,Nn(),pt.setWorld(bt.world),Om(),nd(),$i()}));function rd(){j("bookstars").textContent="\u2B50 "+it.stars,j("starnum").textContent=it.stars;let i=Object.keys(it.stickers).length;j("bookstats").textContent=`${i} / ${kc.length} stickers \xB7 ${it.km.toFixed(1)} km driven \xB7 ${it.missions} missions \xB7 ${it.deliveries} recliners delivered`;let t=j("bookgrid");t.innerHTML="";for(let e of kc){let n=document.createElement("div");n.className="sticker"+(it.stickers[e.id]?"":" locked"),n.innerHTML=`<span class="e">${e.e}</span><span class="n">${e.n}</span>`,t.appendChild(n)}}j("btnBook").addEventListener("pointerdown",i=>{i.preventDefault(),rd(),j("book").classList.remove("hidden")});j("btnBookClose").addEventListener("pointerdown",i=>{i.preventDefault(),j("book").classList.add("hidden")});var Zf=[],vl=!1;function sn(i,t,e){if(Zf.push({big:i,txt:t,confetti:e}),vl)return;let n=()=>{let s=Zf.shift();if(!s){vl=!1;return}vl=!0;let r=j("toast");if(r.classList.remove("hidden"),j("toastbig").textContent=s.big,j("toasttxt").textContent=s.txt,r.style.animation="none",r.offsetWidth,r.style.animation="",s.confetti){let o=j("confetti"),a=["#D0B46C","#ef4444","#3b82f6","#22c55e","#f59e0b","#ffffff"];for(let c=0;c<36;c++){let l=document.createElement("i");l.style.left=Math.random()*100+"%",l.style.background=Is(a),l.style.animationDelay=Math.random()*.6+"s",l.style.animationDuration=1.8+Math.random()*1.2+"s",o.appendChild(l),setTimeout(()=>l.remove(),3200)}}setTimeout(()=>{r.classList.add("hidden"),setTimeout(n,150)},2300)};n()}function Pn(i,t){if(xe!=="drive")return;let e=je.event(i,t);e==="pickup"?(pb(),Al(),F.route=null,fb(),sn("GOT IT! \u{1F6CB}\uFE0F",je.label().text),Bt.fanfare(),Ml(),de.say("Got the recliner! "+je.label().text)):e==="done"&&db()}var Es=null;function hb(){let i=pt.current.mats,t=new he,e=new ce({color:1517628,roughness:.5,metalness:.2}),n=new ce({color:16053492,roughness:.5}),s=new ce({color:1381914,roughness:.9}),r=i&&i.billboards&&i.billboards[0]||e,o=new rt(new $t(2.2,2.3,4.2),[r,r,e,e,e,e]);o.position.set(0,1.55,.5),o.castShadow=!0,t.add(o);let a=new rt(new $t(2.2,1.7,1.7),n);a.position.set(0,1.25,-2.4),a.castShadow=!0,t.add(a);let c=new rt(new $t(2,.7,.1),new ce({color:9417689,roughness:.2,metalness:.4}));c.position.set(0,1.5,-3.26),t.add(c);for(let[h,u]of[[-1,-2.2],[1,-2.2],[-1,1.6],[1,1.6]]){let f=new rt(new Ge(.42,.42,.3,14),s);f.rotation.z=Math.PI/2,f.position.set(h,.42,u),t.add(f)}let l=new rt(new De(1.9,.5),i&&i.sign?i.sign:n);return l.position.set(0,2.45,.5),l.rotation.y=Math.PI,t.add(l),t}function ub(i,t){Es||(Es=hb(),rn.add(Es));let e=pt.road.nearest(i,t),n=e.px!=null?e.h:0,s=Math.cos(n),r=-Math.sin(n);Es.position.set(i-s*(e.w/2+1.6),0,t-r*(e.w/2+1.6)),Es.rotation.y=n,Es.visible=!0}function Al(){Es&&(Es.visible=!1)}function fb(){let i=je.cur;if(!i||!i.target2||!pt.road.isMap)return;let t=pt.road.nearest(i.target2[0],i.target2[1],{skipMinor:!0});if(!t||t.px==null||t.d>40)return;let e=Math.cos(t.h),n=-Math.sin(t.h),s=Math.max(1.2,t.w/2-1.6),r=t.px-e*s,o=t.pz-n*s;Ps.place(r,o,t.h),i.target2=[r,o],i.bay=!0}function db(){let i=je.cur;Ps.hide(),i.kind==="race"&&(j("racebox").classList.add("hidden"),setTimeout(()=>{je.cur===i&&$e.clear()},2500)),it.stars+=i.reward,it.missions++,i.kind==="deliver"&&(it.deliveries++,ad()),i.timer!=null&&(it.dashes=(it.dashes||0)+1),Al(),Ms("mission"),F.route=null,i.kind==="race"&&!i.won?(sn("SO CLOSE! \u{1F948}",`Next time! \xB7 +${i.reward} \u2B50`),Bt.fanfare(),de.say("So close! You came second. Next time!")):(sn(i.kind==="race"?"YOU WIN! \u{1F3C6}":"GREAT JOB!",`Alhamdulillah \xB7 +${i.reward} \u2B50`,!0),Bt.fanfare(!0),de.say(i.kind==="race"?"You win! Alhamdulillah!":"Alhamdulillah! Great job!")),i.kind==="race"&&i.won&&(it.raceWins=(it.raceWins||0)+1),i.kind==="deliver"&&setTimeout(()=>po("YOU HELPED! \u{1F91D}","A family got their new recliner","You helped a family. That is so kind!"),2500),j("starnum").textContent=it.stars,Yi();for(let t of ro())sn("NEW STICKER!",`${t.e} ${t.n}`);F.missionT=3.5}function od(i){Ms("mission"),Al(),F.route=null,$e.clear(),Ps.hide(),j("racebox").classList.add("hidden"),je.next({force:i,isMap:!!pt.road.isMap,road:pt.road,x:U.x,z:U.z,maxKmh:bn.maxKmh,traffic:bt.traffic,showroomAt:pt.current.showroomAt});let t=je.cur;t.van&&ub(t.target[0],t.target[1]),t.kind==="race"&&(pt.road.isMap&&pt.road.ensure(U.x,U.z,!0),$e.start({road:pt.road,isMap:!!pt.road.isMap,body:U,idx:F.idx,spec:bn,route:t.route,target:t.target}),j("racebox").classList.remove("hidden"),j("racepos").textContent="GO!",j("racedist").textContent=pt.road.isMap?"":"1.4 km",Ln.reset(),Dn.classList.add("hidden"),Oe.init=!1,F.route=t.route||null),Ml(),sn(t.icon+" "+t.text,t.timer!=null?`Get there in ${t.timer} seconds!`:t.kind==="race"?"Beat the navy car! Get ready\u2026":t.hint||"New mission!");let e=a0(je.cur);e?(sn(`${e.L} is for ${e.word}`,je.cur.icon+" "+e.word),de.say(`New mission! ${e.L} is for ${e.word}. ${je.cur.text}`)):de.say("New mission! "+je.cur.text)}var p0="";function Ml(){let i=je.label(),t=i.icon+i.text+i.prog;t!==p0&&(p0=t,j("micon").textContent=i.icon,j("mtext").textContent=i.text,je.target()||(j("mprog").textContent=i.prog))}function pb(){As||(As=Hm());let i=new mn().setFromObject(ge);As.position.set(0,i.max.y-.05,-.1),ge.add(As)}function ad(){As&&As.parent&&As.parent.remove(As)}document.querySelectorAll("#timeRow .opt").forEach(i=>i.addEventListener("pointerdown",()=>{bt.time=i.dataset.time,Nn(),nd(),$i()}));j("optTraffic").addEventListener("pointerdown",()=>{bt.traffic=!bt.traffic,Nn(),$i()});j("optVoice").addEventListener("pointerdown",()=>{bt.voice=!bt.voice,Nn(),$i(),bt.voice?de.say("Voice on!"):de.stop()});j("optSound").addEventListener("pointerdown",()=>{bt.sound=!bt.sound,Nn(),Bt.init(),Bt.setOn(bt.sound),$i()});j("optCtl").addEventListener("pointerdown",()=>{bt.controls=bt.controls==="wheel"?"buttons":"wheel",Nn(),I0()});j("optEco").addEventListener("pointerdown",()=>{bt.eco=!bt.eco,Nn(),M0()});j("optTilt").addEventListener("pointerdown",()=>{bt.tilt=!bt.tilt,Nn(),$i(),bt.tilt&&typeof DeviceOrientationEvent!="undefined"&&DeviceOrientationEvent.requestPermission&&DeviceOrientationEvent.requestPermission().catch(()=>{})});j("btnPlay").addEventListener("pointerdown",i=>{i.preventDefault(),pt.road&&(Bt.init(),Bt.resume(),Bt.setOn(bt.sound),ar?F0():xb())});var mb="\u0628\u0650\u0633\u0652\u0645\u0650 \u0627\u0644\u0644\u064E\u0651\u0647\u0650. \u0633\u064F\u0628\u0652\u062D\u064E\u0627\u0646\u064E \u0627\u0644\u064E\u0651\u0630\u0650\u064A \u0633\u064E\u062E\u064E\u0651\u0631\u064E \u0644\u064E\u0646\u064E\u0627 \u0647\u064E\u0670\u0630\u064E\u0627 \u0648\u064E\u0645\u064E\u0627 \u0643\u064F\u0646\u064E\u0651\u0627 \u0644\u064E\u0647\u064F \u0645\u064F\u0642\u0652\u0631\u0650\u0646\u0650\u064A\u0646\u064E\u060C \u0648\u064E\u0625\u0650\u0646\u064E\u0651\u0627 \u0625\u0650\u0644\u064E\u0649\u0670 \u0631\u064E\u0628\u0650\u0651\u0646\u064E\u0627 \u0644\u064E\u0645\u064F\u0646\u0652\u0642\u064E\u0644\u0650\u0628\u064F\u0648\u0646\u064E",gb="Bismillah. Subhaanal-lazee sakh-khara lanaa haaza, wa maa kunnaa lahoo muqrineen. Wa innaa ilaa Rabbinaa lamun-qaliboon.";function xb(){xe="dua",Tl.classList.add("hidden"),j("dua").classList.remove("hidden"),F.duaT=Je,de.can("ar")&&de.say(mb,{lang:"ar"})||de.say(gb)}function D0(){j("dua").classList.add("hidden")}j("btnBismillah").addEventListener("pointerdown",i=>{i.preventDefault(),xe==="dua"&&(D0(),it.duas=(it.duas||0)+1,de.say("Ameen! Let's drive safely."),F0())});j("btnPause").addEventListener("pointerdown",i=>{i.preventDefault(),pa()});j("btnResume").addEventListener("pointerdown",i=>{i.preventDefault(),N0()});j("btnGarage").addEventListener("pointerdown",i=>{i.preventDefault(),ud()});function pa(){if(xe==="drive"){xe="pause",j("pauseov").classList.remove("hidden");for(let i in Ie)i!=="tilt"&&(Ie[i]=!1);Vn.clear(),xo.clear(),Ze=null,vo(),Bt.engine&&Bt.update(0,1,!1,!1),Bt.pause(),de.stop()}}function N0(){xe==="pause"&&(xe="drive",j("pauseov").classList.add("hidden"),Rl.getDelta(),Bt.unpause())}var bl=!1;function cd(){xe!=="drive"||bl||(bl=!0)}function vb(){bl=!1;try{let i=y0.toDataURL("image/jpeg",.9);j("polaimg").src=i,j("polaroid").classList.remove("hidden"),setTimeout(()=>j("polaroid").classList.add("hidden"),2600);let t=j("flash");t.classList.remove("go"),t.offsetWidth,t.classList.add("go"),Bt.click(),ii(20),it.photos++,Yi(),window.Android&&window.Android.savePhoto&&window.Android.savePhoto(i.split(",")[1]);for(let e of ro())sn("NEW STICKER!",`${e.e} ${e.n}`)}catch(i){console.warn("photo failed",i)}}j("btnPhoto").addEventListener("pointerdown",i=>{i.pointerType!=="touch"&&cd()});var Cs=!1,ld=0;function U0(){bt.lock=!1,j("options").classList.toggle("locked",!!bt.lock),j("btnLock").querySelector("span").textContent=bt.lock?"\u{1F512}":"\u{1F513}"}var $f=0,yl=[],hd=i=>{yl.push(Math.round(performance.now())+" "+i),yl.length>40&&yl.shift()};function z0(i){hd("start "+i+(Cs?" (ignored: held)":performance.now()<$f?" (ignored: cool)":"")),!(Cs||performance.now()<$f)&&(Cs=!0,ld=performance.now(),j("btnLock").classList.add("holding"))}function yo(i){Cs&&hd("end "+i),Cs=!1,j("btnLock").classList.remove("holding")}function yb(){Cs&&performance.now()-ld>=2e3&&(yo("tick"),hd("toggle -> "+!bt.lock),$f=performance.now()+1500,bt.lock=!bt.lock,Nn(),U0(),ii(40),Bt.ping(4))}j("btnLock").addEventListener("pointerdown",i=>{i.preventDefault();try{j("btnLock").setPointerCapture(i.pointerId)}catch(t){}z0("pointer "+i.pointerType)});for(let i of["pointerup","pointercancel","lostpointercapture"])j("btnLock").addEventListener(i,()=>yo("pointer "+i));document.addEventListener("contextmenu",i=>i.preventDefault());j("options").addEventListener("pointerdown",()=>{bt.lock&&(j("lockhint").classList.remove("hidden"),setTimeout(()=>j("lockhint").classList.add("hidden"),1800))});function F0(){xe="drive",Tl.classList.add("hidden"),P0.classList.remove("hidden"),Ts.visible=!1,F.driveT0=Je,j("mapbox").classList.toggle("hidden",!pt.road.isMap),jf.textContent="",F.s=40,F.idx=10,F.dist=0,F.boostFuel=1,F.damage=0,F.totaled=!1,F.spin=0;let i=pt.road.isMap?pt.road.startPose():pt.road.pointAt(F.s);U=new ca(bn),U.x=i.x,U.z=i.z,U.h=i.h,Oe.init=!1,Oe.off=null,j("totaled").classList.add("hidden"),An.forEach((t,e)=>{bt.traffic&&(pt.road.isMap||e<6)?pt.road.isMap?O0(t):T0(t,!0):(t.active=!1,t.mesh&&(t.mesh.visible=!1))}),it.cars[bn.id]=1,j("starnum").textContent=it.stars,F.combo=0,F.missionT=0,F.starsRun=0,F.saidStreet="",F.lastMasjid=null,F.redStop=F.greenSaid=F.redRun=null,F.lastPad=null,F.padT=0,ad(),_0.clear();for(let t of["roll","pitch","heave"])nn[t].x=0,nn[t].v=0;nn.prevVf=0,nn.wasOff=!1,pt.road.isMap?pt.road.ensure(U.x,U.z,!0):pt.road.ensure(F.idx),Rs=0,Jf(),F.cleanM=0,F.stopDone=F.xingSeen=null;{let t=new Date().toDateString();it.lastDay!==t&&(it.lastDay=t,it.days=(it.days||0)+1,it.stars+=10,setTimeout(()=>{sn("DAILY GIFT \u{1F381}","Welcome back! +10 \u2B50"),Bt.fanfare()},2500))}Ln.reset(),Dn.classList.add("hidden"),Sl.reset(),$e.clear(),Ps.hide(),j("racebox").classList.add("hidden"),j("count").classList.add("hidden"),od()}function O0(i){if(i.mesh&&(rn.remove(i.mesh),Qs(i.mesh)),i.spec=Is(Ve),i.mesh=js(i.spec.id,!0,Is(El)),rn.add(i.mesh),i.body=new ws(i.spec),i.body.mass=60,i.agent={},!pt.road.spawnAgent(i.agent,U.x,U.z)){i.active=!1,i.mesh.visible=!1;return}pt.road.advanceAgent(i.agent,0),i.body.x=i.agent.x,i.body.z=i.agent.z,i.body.h=i.agent.h,i.active=!0,i.mesh.visible=!0,i.spd=null}function ud(){xe="menu",Bt.unpause(),P0.classList.add("hidden"),Tl.classList.remove("hidden"),j("totaled").classList.add("hidden"),j("pauseov").classList.add("hidden"),j("polaroid").classList.add("hidden");for(let i in Ie)i!=="tilt"&&(Ie[i]=!1);Vn.clear(),xo.clear(),Ze=null,yo("menu"),vo(),An.forEach(i=>{i.active=!1,i.mesh&&(i.mesh.visible=!1)}),ge.position.set(0,0,0),ge.rotation.set(0,0,0),F.menuAngle=.7,F.damage=0,F.totaled=!1,Bt.engine&&(Bt.update(0,1,!1,!1),Bt.quiet()),ad(),fo.visible=!1,Al(),Ms("mission"),$e.clear(),Ps.hide(),Sl.reset(),Dn.classList.add("hidden"),j("racebox").classList.add("hidden"),j("count").classList.add("hidden"),F.route=null,na(null),j("toast").classList.add("hidden"),Zf.length=0,vl=!1,Yi(),rd()}function fd(){if(xe!=="drive")return;F.damage=0,F.totaled=!1,F.spin=0;let i=pt.road.nearest(U.x,U.z,F.idx);if(pt.road.isMap)U.x=i.px,U.z=i.pz,U.h=i.h;else{let t=pt.road.pointAt(i.s+2);U.x=t.x+t.rx*en[1],U.z=t.z+t.rz*en[1],U.h=t.h}U.vx=U.vz=0,U.yawRate=0,Oe.init=!1,Bt.whoosh()}var Rs=0;function Jf(i){document.querySelectorAll("#hearts i").forEach((e,n)=>{e.classList.toggle("on",n<Rs),i&&n===Rs-1&&(e.classList.remove("pop"),e.offsetWidth,e.classList.add("pop"))}),j("kindbar").classList.toggle("full",Rs>=5)}function po(i,t,e){Rs>=5||(Rs++,it.hearts=(it.hearts||0)+1,Jf(!0),Bt.heart(),ii(20),sn(i,t+" \xB7 \u{1F49B}"),e&&de.say(e,{min:1200}),Rs>=5&&setTimeout(()=>{if(xe==="drive"){Rs=0,it.kindStars=(it.kindStars||0)+1,it.stars+=20,j("starnum").textContent=it.stars,Jf(),sn("KIND DRIVER! \u{1F496}","Five hearts \xB7 +20 \u2B50",!0),Bt.fanfare(!0),de.say("MashaAllah! You are a kind and careful driver!");for(let n of ro())sn("NEW STICKER!",`${n.e} ${n.n}`);Yi()}},2600))}function m0(){Ln.add("CLOSE ONE!",120),Bt.swish(),ii(15),it.nears=(it.nears||0)+1,Pn("near")}function ua(i){i<1.5||(U.lastHitT=Je,F.cleanM=0,i>3.5&&Ln.crash(),F.shake=Math.max(F.shake,Math.min(.5,i*.04)),Bt.boop(Math.min(1,i/12)),ii(Math.min(60,15+i*3)),nn.heave.v-=Math.min(.8,i*.05),Pn("hit"),i>5&&Je-(F.gentleT||-99)>14&&(F.gentleT=Je,de.say(Is(["Oops! Let's drive gently.","Gently does it!","Careful, slow and gentle!"]),{min:3e3})))}var Rl=new Qr,Oe={yaw:0,init:!1,pull:0},Bf=(i,t)=>{let e=i-t;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e},g0=new N,ul=new N,_b=j("speedval"),Mb=j("gaugearc"),bb=j("dist"),wb=j("boostfill"),Sb=j("btnBoost"),jf=j("street"),k0=j("minimap"),Eb=k0.getContext("2d"),Tb=0;function Ab(){if(++Tb%3)return;let i=k0.width/2,t=i/210,e=Eb,n=pt.road,s=n.nodes;e.clearRect(0,0,i*2,i*2),e.save(),e.beginPath(),e.arc(i,i,i-2,0,Math.PI*2),e.clip(),e.fillStyle="rgba(20,28,40,0.78)",e.fillRect(0,0,i*2,i*2),e.translate(i,i),e.rotate(U.h),e.scale(t,t),e.translate(-U.x,-U.z);let r=Math.floor(U.x/n.cell),o=Math.floor(U.z/n.cell),a=new Set;e.lineCap="round";for(let u=-4;u<=4;u++)for(let f=-4;f<=4;f++){let d=n.hash.get(n.key(r+u,o+f));if(d)for(let m of d){if(a.has(m))continue;a.add(m);let v=Math.floor(m/4096),g=m%4096,p=n.roads[v],S=s[p.n[g]],M=s[p.n[g+1]];e.strokeStyle=p.w>9?"#ffd58a":p.t==="service"||p.t==="track"?"#8a93a3":"#e8edf5",e.lineWidth=p.w*.9,e.beginPath(),e.moveTo(S[0],S[1]),e.lineTo(M[0],M[1]),e.stroke()}}let c=Math.floor(U.x/400),l=Math.floor(U.z/400);for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++)for(let d of n.tilePois.get(n.key(c+u,l+f))||[])e.fillStyle=/school/i.test(d.k)?"#60a5fa":/worship|mosque/i.test(d.k)?"#34d399":/fuel/i.test(d.k)?"#f97316":"#f472b6",e.beginPath(),e.arc(d.c[0],d.c[1],7,0,Math.PI*2),e.fill();if(pt.current.showroomAt&&(e.fillStyle="#D0B46C",e.beginPath(),e.arc(pt.current.showroomAt[0],pt.current.showroomAt[1],9,0,Math.PI*2),e.fill()),F.route&&F.route.length>1){e.strokeStyle="rgba(255,213,74,0.95)",e.lineWidth=4/t,e.lineJoin="round",e.beginPath(),e.moveTo(F.route[0][0],F.route[0][1]);for(let u=1;u<F.route.length;u++)e.lineTo(F.route[u][0],F.route[u][1]);e.stroke()}let h=je.target();if(h){let u=(9+Math.sin(Je*5)*3)/t;e.strokeStyle="#ffd54a",e.lineWidth=3/t,e.beginPath(),e.arc(h[0],h[1],u,0,Math.PI*2),e.stroke(),e.fillStyle="#ffd54a",e.beginPath(),e.arc(h[0],h[1],4/t,0,Math.PI*2),e.fill()}e.restore(),e.save(),e.translate(i,i),e.fillStyle="#ef4444",e.beginPath(),e.moveTo(0,-9),e.lineTo(6,7),e.lineTo(-6,7),e.closePath(),e.fill(),e.restore()}var Hf=0,Gf=0,Vf=0,nn={roll:{x:0,v:0},pitch:{x:0,v:0},heave:{x:0,v:0},prevVf:0,wasOff:!1};function Wf(i,t,e,n=90,s=11){i.v+=((t-i.x)*n-i.v*s)*e,i.x+=i.v*e}function ii(i){if(!(bt.haptics===!1||!navigator.vibrate))try{navigator.vibrate(i)}catch(t){}}function Rb(i){let t=bn,e=t.maxKmh/3.6;if(xe==="drive"){let n=Ie.boost&&F.boostFuel>.05&&!F.totaled;n&&!F.boosting&&(Bt.whoosh(),it.boosts++,Pn("boost")),F.boosting=n||(F.padT||0)>0,F.boostFuel=F.boosting?Math.max(0,F.boostFuel-i/3):Math.min(1,F.boostFuel+i/9),wb.style.width=(F.boostFuel*100).toFixed(0)+"%",Sb.classList.toggle("cooling",F.boostFuel<.05);let s=(Ie.right?1:0)-(Ie.left?1:0);F.btnSteer=(F.btnSteer||0)+(s-(F.btnSteer||0))*Math.min(1,(s===0?10:5)*i),Math.abs(F.btnSteer)<.01&&(F.btnSteer=0);let r=s!==0||F.btnSteer!==0?F.btnSteer:0;bt.controls==="wheel"&&(cb(i),r===0&&(r=Math.sign(Ie.wheel)*Math.pow(Math.abs(Ie.wheel),1.25))),bt.tilt&&r===0&&(r=Ie.tilt),F.totaled?(U.throttle=0,U.brake=.4,U.steer=0,U.yawRate=F.spin,F.spin*=Math.pow(.4,i)):(U.throttle=Ie.gas?1:0,U.brake=Ie.brake?1:0,U.steer=F.air>0?0:r),$e.on&&$e.countdown>.6&&(U.throttle=0,U.brake=0),F.air>0&&(U.surfaceGrip=.03,U.brake=0);let o=!!pt.road.isMap,a=pt.road.nearest(U.x,U.z,F.idx);o||(F.idx=a.i,F.s=a.s);let c=Math.abs(a.d);if(U.offRoad=o?!a.onRoad:c>Ne/2+.6,U.surfaceGrip=(U.offRoad?pt.current.offroadGrip:1)*(pt.rain?.7:1),o){(F.frameN=(F.frameN||0)+1)%20===0&&(F.suburb=pt.road.suburbAt(U.x,U.z));let x=a.onRoad&&a.name?a.name:"",w=x+(F.suburb?(x?" \xB7 ":"")+F.suburb:"");if(w!==jf.textContent&&(jf.textContent=w),x&&x!==F.saidStreet&&Math.abs(U.vf)>3&&(F.saidStreet=x,de.say(x,{min:7e3})),F.frameN%15===0&&Je-(F.driveT0||0)>20){let E=pt.road.masjidNear(U.x,U.z,75);E&&E!==F.lastMasjid&&(F.lastMasjid=E,it.masjids=(it.masjids||0)+1,sn("\u{1F54C} \uFDFA Sallallahu alaihi wasallam",E.name),de.can("ar")&&de.say("\u0635\u064E\u0644\u064E\u0651\u0649 \u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0639\u064E\u0644\u064E\u064A\u0652\u0647\u0650 \u0648\u064E\u0633\u064E\u0644\u064E\u0651\u0645\u064E",{lang:"ar"})||de.say("Sallallahu alaihi wasallam"),Bt.ping(0))}if(F.frameN%6===0){let E=Math.abs(U.vf);for(let b of pt.road.signs){let _=b[0]-U.x,R=b[1]-U.z;if(Math.abs(_)>30||Math.abs(R)>30)continue;let P=Math.hypot(_,R),L=b[0]+","+b[1];b[2]==="stop"&&P<14&&E<1&&F.stopDone!==L&&Je-(F.driveT0||0)>5&&(F.stopDone=L,po("STOP SIGN! \u270B","You stopped properly","Well done! You stopped at the stop sign.")),b[2]==="xing"&&P<8&&F.xingSeen!==L&&(F.xingSeen=L,E*3.6<32&&E>.5?po("CROSSING \u{1F6B8}","Slow for people walking","Good! Slow down at the crossing."):E*3.6>45&&de.say("Slow down at the crossing!",{min:8e3}))}}{let[E,b]=U.fwd(),_=pt.road.lightAhead(U.x,U.z,E,b),R=Math.abs(U.vf);_&&_.state==="r"&&_.dist>2&&_.dist<26&&R<.6&&F.redStop!==_.key&&(F.redStop=_.key,it.goodStops=(it.goodStops||0)+1,it.stars+=5,j("starnum").textContent=it.stars,po("GOOD STOP! \u{1F6D1}","Red means STOP \xB7 +5 \u2B50","Good stop! Red means stop.")),_&&_.state==="g"&&F.redStop===_.key&&F.greenSaid!==_.key&&(F.greenSaid=_.key,sn("GREEN! \u{1F7E2}","Green means GO"),de.say("Green means go!")),_&&_.state==="r"&&_.dist<1.5&&R>5&&F.redRun!==_.key&&(F.redRun=_.key,sn("OOPS! \u{1F6A6}","Red means STOP"),de.say("Oops! Red means stop. Green means go."))}}{let x=pt.road.padAt?pt.road.padAt(U.x,U.z):null;if(x&&x!==F.lastPad){F.lastPad=x;let[w,E]=U.fwd();U.vx+=w*7,U.vz+=E*7,F.boostFuel=1,F.padT=1.4,it.pads=(it.pads||0)+1,Ln.add("ZOOM!",60),Bt.whoosh(),ii(40),de.say("Zoom!",{min:4e3})}else x||(F.lastPad=null);F.padT=Math.max(0,(F.padT||0)-i)}{let x=!o&&pt.road.rampAt?pt.road.rampAt(U.x,U.z):null;if(x){if(F.rampY=x.t*1.1,x.t>.9&&!(F.air>0)&&Math.abs(U.vf)>7){let w=Math.abs(U.vf);F.air=1,F.airT=0,F.jumpV=Math.min(8,2.5+w*.17),F.jumpY=1.1,it.jumps=(it.jumps||0)+1,Bt.whoosh(),ii(30),de.say("Wheee!",{min:3e3})}}else F.rampY=0;F.air>0&&(F.airT+=i,F.jumpY+=F.jumpV*i,F.jumpV-=16*i,F.jumpY<=0&&(F.jumpY=0,F.air=0,Ln.add(F.airT>.9?"BIG AIR!":"AIR TIME!",80+F.airT*220),nn.heave.v-=2.5,nn.pitch.v+=.6,Bt.bump(.5),ii(50),F.shake=Math.max(F.shake,.5)))}if(o){let x=pt.road.humpAt(U.x,U.z);if(x&&x!==F.lastHump){F.lastHump=x;let w=Math.abs(U.vf);w>4&&(nn.heave.v+=Math.min(1.6,w*.09),nn.pitch.v-=Math.min(.5,w*.02),Bt.bump(Math.min(.6,w/30)),ii(Math.min(60,w*2)),w>12&&(U.vx*=.93,U.vz*=.93))}else x||(F.lastHump=null)}let l=0;U.update(i,e*(1-l*.45),t.accel*(1-l*.5),t.handling,F.boosting),F.dist+=Math.max(0,U.vf)*i;{let x=Ln.drift(i,U.drift,Math.abs(U.vf),!(F.air>0)&&!F.totaled);x&&(it.driftM=(it.driftM||0)+x,Pn("driftm",x))}if(!o&&(pt.current.guardrail||pt.current.poles)){let x=(pt.current.guardrail?oo:Ne/2+.75)-.15,w=pt.road.nearest(U.x,U.z,F.idx);if(Math.abs(w.d)+U.halfW>x){let E=Math.sign(w.d),b=Math.abs(w.d)+U.halfW-x;U.x-=w.rx*E*b,U.z-=w.rz*E*b;let _=U.vx*w.rx*E+U.vz*w.rz*E;_>0&&(U.vx-=_*w.rx*E*1.3,U.vz-=_*w.rz*E*1.3,ua(_),U.yawRate*=.5),U.vx*=1-.6*i,U.vz*=1-.6*i}}for(let x of o?pt.road.obstaclesNear(U.x,U.z):pt.road.obstaclesNear(F.idx)){if(Math.abs(x.x-U.x)>40||Math.abs(x.z-U.z)>40)continue;let w=x.type==="circle"?s0(U,x.x,x.z,x.r):r0(U,x.x,x.z,x.hw,x.hl,x.h);w>0&&ua(w)}for(let x of An){if(!x.active)continue;if(x.beepT!=null&&(x.beepT-=i,x.beepT<=0&&(x.beepT=null,Bt.horn(1.3))),x.hurry>0&&(x.hurry-=i),o){let ct=x.agent,dt=x.body,Y=U.x-dt.x,ot=U.z-dt.z,[yt,ft]=dt.fwd(),Lt=Y*yt+ot*ft,Ht=Math.abs(Y*ft-ot*yt),zt=Lt>0&&Lt<16&&Ht<3,Kt=!1;for(let ut of An){if(ut===x||!ut.active||!ut.body)continue;let Ut=ut.body.x-dt.x,St=ut.body.z-dt.z,C=Ut*yt+St*ft;if(C>0&&C<12&&Math.abs(Ut*ft-St*yt)<2.6){Kt=!0;break}}{let ut=-Lt,Ut=Math.cos(Bf(dt.h,U.h)),St=Math.abs(U.vf);ut>3&&ut<18&&Ht<2.6&&Ut>.8&&St>.8&&St<(x.spd||0)+1.5?(x.patT=(x.patT||0)+i,x.patT>4.5&&!x.patDone&&(x.patDone=!0,po("PATIENT DRIVER \u{1F642}","You waited nicely behind the car","Patient driving! Well done."))):x.patT=0}let st=pt.road.agentRed(ct),xt=zt?Math.max(0,Math.abs(U.vf)-1):Kt||st?0:ct.speed*(x.hurry>0?1.35:1);x.spd=(x.spd==null?ct.speed:x.spd)+(xt-(x.spd==null?ct.speed:x.spd))*Math.min(1,(xt<(x.spd||0)?5:1.6)*i);let D=x.spd,Nt=ct.speed;ct.speed=D,pt.road.advanceAgent(ct,i),ct.speed=Nt,dt.x+=(ct.x-dt.x)*Math.min(1,10*i),dt.z+=(ct.z-dt.z)*Math.min(1,10*i);let lt=ct.h-dt.h;for(;lt>Math.PI;)lt-=Math.PI*2;for(;lt<-Math.PI;)lt+=Math.PI*2;if(dt.h+=lt*Math.min(1,10*i),dt.vx=yt*D,dt.vz=ft*D,dt.vf=D,Math.hypot(Y,ot)>420){O0(x);continue}d0(x);for(let ut of x.mesh.userData.wheels)ut.userData.spin.rotation.x-=D*i/ut.userData.radius;x.mesh.traverse(ut=>{ut.isMesh&&(ut.castShadow=Math.hypot(Y,ot)<70)});let wt=sr(U,dt);wt>0&&(x.lastHitT=Je,ua(wt)),zf(x,U,Je)&&m0();continue}let w=x.body,E=pt.road.nearest(w.x,w.z,x.idx);if(x.idx=E.i,x.s=E.s,x.s<F.s-120||x.s>F.s+520){T0(x,x.s<F.s);continue}let b=x.s>F.s;x.ahead&&!b&&U.vf>2&&(Pn("pass"),Je-(x.lastHitT||-9)>2&&Ln.add("OVERTAKE",40)),x.ahead=b;let _=pt.road.pointAt(x.s+14+w.vf*.6),R=_.x+_.rx*en[x.lane],P=_.z+_.rz*en[x.lane],L=R-w.x,z=P-w.z,B=Math.atan2(-L,-z)-w.h;for(;B>Math.PI;)B-=Math.PI*2;for(;B<-Math.PI;)B+=Math.PI*2;w.steer=ei(-B*2.2,-1,1);let H=1e9,O=Math.abs(a.d-en[x.lane])<2.4?F.s-x.s:1e9;O>0&&O<H&&(H=O);for(let ct of An)if(ct!==x&&ct.active&&ct.lane===x.lane){let dt=ct.s-x.s;dt>0&&dt<H&&(H=dt)}let Q=x.target*(x.hurry>0?1.4:1),tt=H<12?0:H<30?Math.min(Q,H*.6):Q;w.throttle=w.vf<tt?.7:0,w.brake=w.vf>tt+2?.6:0,w.offRoad=Math.abs(E.d)>Ne/2+.6,w.surfaceGrip=w.offRoad?.6:1,w.update(i,45,7,6,!1),d0(x);for(let ct of x.mesh.userData.wheels)ct.userData.spin.rotation.x-=w.vf*i/ct.userData.radius,ct.userData.front&&(ct.rotation.y=-w.steerAngle);x.mesh.traverse(ct=>{ct.isMesh&&(ct.castShadow=Math.abs(x.s-F.s)<70)});let nt=sr(U,w);nt>0&&(x.lastHitT=Je,ua(nt)),zf(x,U,Je)&&m0()}if(!o)for(let x=0;x<An.length;x++)for(let w=x+1;w<An.length;w++)An[x].active&&An[w].active&&sr(An[x].body,An[w].body);let h=(U.vf-nn.prevVf)/Math.max(i,.001);nn.prevVf=U.vf;let u=U.yawRate*U.vf;if(Wf(nn.roll,ei(-u*.011,-.11,.11)-U.vl*.006,i),Wf(nn.pitch,ei(h*.0055,-.05,.05),i),Wf(nn.heave,0,i),U.offRoad!==nn.wasOff&&(nn.wasOff=U.offRoad,Math.abs(U.vf)>3&&(nn.heave.v+=.5,F.shake=Math.max(F.shake,.2),Bt.bump(.25),ii(25))),ge.position.set(U.x,Math.max(-.02,nn.heave.x)+(F.rampY||0)+(F.jumpY||0),U.z),ge.rotation.y=U.h,ge.rotation.z=nn.roll.x,ge.rotation.x=nn.pitch.x,U.offRoad){ge.position.y+=Math.abs(U.vf)>2?Math.sin(Rl.elapsedTime*31)*.03:0,F.shake=Math.max(F.shake,ei(Math.abs(U.vf)/40,0,.18)),Gf+=i*ei(Math.abs(U.vf)/3,0,10);let x=pt.currentName==="snow"?[.95,.97,1]:pt.currentName==="desert"?[.78,.66,.45]:[.55,.47,.32];for(;Gf>=1;){Gf-=1;let[w,E]=U.fwd();hl(U.x-w*(t.len/2-.5),.3,U.z-E*(t.len/2-.5),.9,x)}}for(let x of ge.userData.wheels)x.userData.spin.rotation.x-=U.vf*i/x.userData.radius,x.userData.front&&(x.rotation.y=-U.steerAngle);ge.userData.glow.material.opacity=F.boosting?.8:0,Hf=0;let[f,d]=U.fwd();for(;Hf>=1;)Hf-=1,hl(U.x+f*(t.len/2-.6),.9,U.z+d*(t.len/2-.6),F.totaled?1.4:.8);{let x=Math.abs(U.vf),w=U.offRoad||F.air>0?0:Math.max(ei((U.drift-.1)/.3,0,1),U.brk>.8&&x>16&&!pt.rain?.35:0,(U.wheelSpin||0)*.9,F.totaled&&x>3?.6:0),[E,b]=U.right(),_=U.halfL*.62,R=U.halfW-.28,P=[U.x-f*_-E*R,U.z-d*_-b*R],L=[U.x-f*_+E*R,U.z-d*_+b*R];for(_0.update(w,[P,L],E,b),Vf+=i*(w>.3&&!pt.rain?w*(8+x*.6):0);Vf>=1;){Vf-=1;let z=Math.random()<.5?P:L;hl(z[0],.35,z[1],.9+w*.8,[.86,.86,.88])}}qf.update(i,Xe.position.x,Xe.position.z,U.vx,U.vz);let m=km(i,[[U.x,U.z],[U.x+f*1.7,U.z+d*1.7]],(x,w)=>{for(let E=0;E<5;E++)hl(x,1,w,.5,[1,.85,.3])});if(m){F.combo=Je-F.lastStarT<1.6?F.combo+m:0,F.lastStarT=Je,it.stars+=m,Bt.ping(F.combo),ii(12),j("starnum").textContent=it.stars;let x=j("starcount");x.classList.remove("pop"),x.offsetWidth,x.classList.add("pop");for(let w=0;w<m;w++)Pn("star");F.starsRun=(F.starsRun||0)+m,(F.starsRun%5===0||F.starsRun<5&&m===1)&&de.say(`${Zc[F.starsRun]||F.starsRun} ${F.starsRun===1?"star":"stars"}!`,{min:1500});for(let w of ro())sn("NEW STICKER!",`${w.e} ${w.n}`),Bt.fanfare()}let v=Math.max(0,U.vf)*i,g=Math.abs(U.vf)*3.6;it.km+=v/1e3,it.worlds[pt.currentName]=(it.worlds[pt.currentName]||0)+v/1e3,pt.night&&(it.nightKm+=v/1e3),g>it.bestKmh&&(it.bestKmh=g),F.cleanM=(F.cleanM||0)+v,F.cleanM>900&&(F.cleanM=0,it.gentleKm=(it.gentleKm||0)+1,po("GENTLE DRIVER \u{1F422}","900 m with no bumps",Is(["Lovely gentle driving!","Careful driver, well done!"]))),Pn("dist",v),Pn("speed",g),Pn("pos",[U.x,U.z]);{let x=Ln.update(i);x&&(it.stars+=x.stars,it.bestChain=Math.max(it.bestChain||0,x.pts),j("starnum").textContent=it.stars,j("sklabel").textContent=`+${x.stars} \u2B50 BANKED`,j("skpts").textContent=x.pts.toLocaleString(),mo=1.4,Bt.ping(6),Pn("bank",x.pts),x.pts>=600&&de.say(Is(["Awesome combo!","Amazing!","Super driving!"]),{min:4e3}))}if(mo>0?(mo-=i,mo<=0&&Dn.classList.add("hidden")):!Ln.live()&&!Ln.drifting&&!Dn.classList.contains("hidden")&&Ln.t<=0&&Dn.classList.add("hidden"),!o){let x=Sl.update(pt.road,F.s,g,t.maxKmh);if(x){let w="\u2B50".repeat(x.rating)||"\u2014",E=[0,3,6,12][x.rating];it.stars+=E,j("starnum").textContent=it.stars,x.rating&&(Ln.add("ZOOM GATE",x.rating*70),x.rating===3&&(it.trap3=(it.trap3||0)+1)),sn(`\u26A1 ${x.kmh} km/h  ${w}`,x.rating?`Zoom gate! +${E} \u2B50`:`Go faster! \u2B50 at ${x.need[0]} km/h`),Bt.ping(x.rating*3),de.say(x.rating===3?"Three stars! Super fast!":x.rating?`${Zc[x.rating]} ${x.rating===1?"star":"stars"}!`:"Go faster!",{min:2e3}),Pn("trap",x.rating)}}if($e.on){let x=$e.update(i,U,F.s,An,ua),w=j("count");if(x&&x.type==="beep"&&(w.textContent=x.n,w.classList.remove("hidden","go","tick"),w.offsetWidth,w.classList.add("tick"),Bt.beep(!1),de.say(Zc[x.n]||String(x.n),{min:300})),x&&x.type==="go"&&(w.textContent="GO!",w.classList.remove("hidden","tick"),w.classList.add("go"),w.offsetWidth,w.classList.add("tick"),Bt.beep(!0),ii(60),setTimeout(()=>w.classList.add("hidden"),900)),x&&(x.type==="win"||x.type==="lose")&&Pn("race",x.type==="win"),$e.countdown>.6&&Dn.classList.add("hidden"),!$e.result&&$e.left!=null&&isFinite($e.left)){let E=j("racepos");E.textContent=$e.pos===1?"1st":"2nd",E.classList.toggle("second",$e.pos!==1),j("racedist").textContent=$e.isMap?"":($e.left>=1e3?($e.left/1e3).toFixed(1)+" km":Math.round($e.left/10)*10+" m")+" to go"}}{let x=Ps.update(i,U,Je);if(x){Ps.hide();let w=x.perfect,E=w?15:x.score>.3?8:0;it.stars+=E,w&&(it.perfectParks=(it.perfectParks||0)+1),sn(w?"PERFECT PARKING! \u{1F17F}\uFE0F":x.score>.3?"NICE PARKING! \u{1F17F}\uFE0F":"DELIVERED! \u{1F6CB}\uFE0F",E?`+${E} \u2B50 bonus`:"Recliner delivered"),de.say(w?"Perfect parking!":"Nice parking!",{min:1500}),Pn("parked")}}if(F.missionT>0&&(F.missionT-=i,F.missionT<=0&&od()),je.cur&&!je.cur.done){Ml();let x=je.target();if(je.tick(i)==="timeout"&&(sn("TIME'S UP \u23F1\uFE0F","No worries \u2014 just drive there"),de.say("Time's up! No worries, just drive there."),Ml()),x){fo.visible=!0,fo.position.set(x[0],0,x[1]),fo.userData.tick(i,Je);let E=x[0]-U.x,b=x[1]-U.z,_=Math.hypot(E,b),R=x[0],P=x[1];if(o){F.routeT=(F.routeT||0)-i;let B=x[0]+","+x[1],H=F.route?Lf(F.route,U.x,U.z,28):null;(F.routeKey!==B||!F.route||F.routeT<=0||H&&H.d>30)&&(F.route=_>25?pt.road.route(U.x,U.z,x[0],x[1]):null,F.routeKey=B,F.routeT=2.5);let O=F.route?Lf(F.route,U.x,U.z,28):null;O&&_>30&&(R=O.x,P=O.z),na(_>25?F.route:null,U.x,U.z,Je)}let L=Math.atan2(-(R-U.x),-(P-U.z))-U.h;for(;L>Math.PI;)L-=Math.PI*2;for(;L<-Math.PI;)L+=Math.PI*2;let z=_<1e3?Math.round(_/10)*10+" m":(_/1e3).toFixed(1)+" km",V=je.cur;j("marrow").classList.remove("off"),j("marrow").style.transform=`rotate(${-90-L*180/Math.PI}deg)`,j("mprog").textContent=V.timer!=null?`${Math.floor(V.timer/60)}:${String(Math.ceil(V.timer%60)).padStart(2,"0")} \xB7 ${z}`:z}else fo.visible=!1,j("marrow").classList.add("off"),na(null)}else fo.visible=!1,j("marrow").classList.add("off"),na(null);if(F.saveT+=i,F.saveT>10){F.saveT=0,Yi();for(let x of ro())sn("NEW STICKER!",`${x.e} ${x.n}`),Bt.fanfare()}o?(pt.road.ensure(U.x,U.z),Ab(),pt.road.tickLights&&F.frameN%10===0&&pt.road.tickLights(Je,U.x,U.z)):pt.road.ensure(F.idx),pt.follow(U.x,U.z,f,d);let p=Math.round(g);_b.textContent=p,Mb.style.strokeDashoffset=(258*(1-Math.min(1,p/(bn.maxKmh||300)))).toFixed(1),bb.textContent=(F.dist/1e3).toFixed(1)+" km";let S=ei(Math.abs(U.vf)/e,0,1),[M,y]=U.right();if(bt.cam===0||bt.cam===1){let w=Math.hypot(U.vx,U.vz)>4&&U.vf>0?Math.atan2(-U.vx,-U.vz):U.h,E=U.h+Bf(w,U.h)*.6;Oe.init||(Oe.yaw=E,Oe.init=!0),Oe.yaw+=Bf(E,Oe.yaw)*Math.min(1,4.5*i),Oe.pull+=(ei((U.ax||0)*.045,-.5,.7)-Oe.pull)*Math.min(1,3*i);let b=-Math.sin(Oe.yaw),_=-Math.cos(Oe.yaw),R=bt.cam===0,P=Math.max(0,(ge.userData.h||1.3)-1.2),L=(R?6.4:4.8)+t.len*(R?.3:.2)+S*(R?1.6:.8)+Oe.pull,z=(R?2.55:2)+P*1.1+S*.35-Oe.pull*.15,V=-b*L,B=z+(F.jumpY||0)*.6+(F.rampY||0),H=-_*L;Oe.off||(Oe.off=new N(V,B,H));let O=Math.min(1,(R?8:10)*i);Oe.off.x+=(V-Oe.off.x)*O,Oe.off.y+=(B-Oe.off.y)*O,Oe.off.z+=(H-Oe.off.z)*O,Xe.position.set(U.x+Oe.off.x,Math.max(.5,Oe.off.y),U.z+Oe.off.z),ul.set(U.x+b*5,(R?.75:.7)+P*.5+(F.jumpY||0)*.5+(F.rampY||0),U.z+_*5)}else g0.set(U.x+f*(t.len/2-.9),1.15,U.z+d*(t.len/2-.9)),ul.set(U.x+f*40,.9,U.z+d*40),Xe.position.copy(g0);if(go){let x=go.uniforms;x.uSpeed.value=ll(x.uSpeed.value,bt.cam===2?0:ei((Math.abs(U.vf)-22)/45,0,1)*.8+(F.boosting?.45:0),Math.min(1,4*i))}Xe.fov=ll(Xe.fov,56+S*16+(F.boosting?9:0),Math.min(1,3*i)),Xe.updateProjectionMatrix(),F.shake=Math.max(0,F.shake-i*1.8);let T=F.shake*.12+S*S*.01+(F.boosting?.02:0);Xe.position.x+=(Math.random()-.5)*T,Xe.position.y+=(Math.random()-.5)*T,F.lookAt&&(Xe.position.set(F.lookAt[2],F.lookAt[3],F.lookAt[4]),ul.set(F.lookAt[0],4,F.lookAt[1])),Xe.lookAt(ul),Xe.rotation.z+=-U.yawRate*.025*ei(Math.abs(U.vf)/20,0,1),Bt.ext={rpm:U.rpm,gear:U.gear,shift:U.shiftT>0,up:U.shifted>0},U.shifted&&(U.shifted>0&&U.rpm>.8&&U.thr>.8&&(Bt.pop(),F.popT=.12),U.shifted=0),Bt.update(Math.abs(U.vf),e,!!U.throttle,F.boosting,U.vl,U.offRoad,i),_l&&(_l.mat.opacity=U.brk>.1&&U.vf>.5||U.brk>.1&&U.vf<0?1:pt.night?.4:0),j("gearval").textContent=U.vf<-.3?"R":U.gear,j("gearval").classList.toggle("rev",U.vf<-.3),U.vf<-.3?(F.revBeep=(F.revBeep||0)-i,F.revBeep<=0&&(F.revBeep=.9,Bt.beep(!1)),F.revSaid||(F.revSaid=!0,de.say("Reversing. Look behind you!",{min:3e3}))):U.vf>1&&(F.revSaid=!1)}else{if(F.menuAngle+=i*.3,go&&(go.uniforms.uSpeed.value=0),!pt.road)return;let n=pt.road.isMap?pt.road.startPose():pt.road.pointAt(40);pt.road.isMap&&(n.fx=-Math.sin(n.h),n.fz=-Math.cos(n.h)),ge.position.set(n.x,.14,n.z),ge.rotation.y=n.h+F.menuAngle,ge.rotation.x=ge.rotation.z=0,Ts.visible=!0,Ts.position.set(n.x,0,n.z),Ts.rotation.y=n.h+F.menuAngle;let s=4.2+bn.len*.5;Xe.position.set(n.x+Math.sin(.8)*s,1.7+bn.len*.08,n.z+Math.cos(.8)*s),Xe.lookAt(n.x,.7,n.z),Xe.fov=ll(Xe.fov,42,Math.min(1,4*i)),Xe.updateProjectionMatrix();for(let r of ge.userData.wheels)r.userData.front&&(r.rotation.y=ll(r.rotation.y,0,i*3));ge.userData.glow.material.opacity=0,pt.road.isMap?pt.road.ensure(n.x,n.z):pt.road.ensure(10),pt.follow(n.x,n.z,n.fx,n.fz),Bt.ext=null,Bt.engine&&Bt.update(0,e,!1,!1),qf.update(i,Xe.position.x,Xe.position.z,0,0)}sb(i)}var fl=0,Xf=0,fa=3;function Cb(i){if(xe!=="drive"||(fl+=i,Xf++,fl<4))return;let t=Xf/fl;fl=0,Xf=0,t<26&&fa>0&&(fa--,fa===2?Qf=!1:fa===1?(wn.setPixelRatio(Math.min(window.devicePixelRatio||1,1)),pt.sun.shadow.mapSize.set(1024,1024),pt.sun.shadow.map&&(pt.sun.shadow.map.dispose(),pt.sun.shadow.map=null)):(wn.setPixelRatio(.8),wn.shadowMap.enabled=!1),wl())}var Je=0,x0=0;function B0(i){if(requestAnimationFrame(B0),Yf&&i-x0<Yf-1)return;x0=i;let t=Math.min(.05,Rl.getDelta());xe!=="pause"&&(Je+=t),yb(),ge&&(pt.road||xe==="menu")&&(xe!=="pause"&&(Rb(t),Cb(t)),Qf&&Ai?Ai.render():wn.render(rn,Xe),bl&&vb())}pt.setWorld(bt.world);I0();M0();nb().then(()=>{da(),$i(),ud(),rd()}).catch(i=>{td.textContent="Something went wrong: "+i,console.error(i)});Xe.position.set(6,3,7);B0(0);document.addEventListener("visibilitychange",()=>{document.hidden?(Ie.gas=Ie.brake=Ie.boost=!1,pa(),Bt.pause(),de.stop(),Yi()):(xe!=="pause"&&Bt.unpause(),Rl.getDelta())});U0();window.__kidcars={G:F,P:it,settings:bt,missions:je,race:$e,skill:Ln,traps:Sl,bay:Ps,startMission:i=>od(i),state:()=>xe,hasCar:Js,body:()=>U,simTime:()=>Je,roadReady:()=>!!pt.road,inputs:()=>({...Ie}),world:()=>pt,toast:sn,addStarAhead:i=>{let[t,e]=U.fwd();for(let n=0;n<i;n++)er(U.x+t*(8+n*4),U.z+e*(8+n*4),"test")},teleport:(i,t)=>{U.x=i,U.z=t,U.vx=U.vz=0,Xe.position.set(i+Math.sin(U.h)*8,2.7,t+Math.cos(U.h)*8)},sleep:()=>{xe==="drive"&&pa(),Bt.pause(),de.stop(),Yi()},lookAt:(i,t,e,n,s)=>{F.lookAt=i==null?null:[i,t,e,n,s]},lockDbg:()=>({held:Cs,heldFor:Cs?Math.round(performance.now()-ld):0,state:xe,lock:bt.lock,touches:Array.from(Vn.values()),log:yl.slice()}),back:()=>xe==="dua"?(D0(),xe="menu",Tl.classList.remove("hidden"),"handled"):xe==="drive"?(pa(),"handled"):xe==="pause"?(ud(),"handled"):j("book").classList.contains("hidden")?"exit":(j("book").classList.add("hidden"),"handled")};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
