var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)},n=`attached`,r=1e3,i=1001,a=1002,o=1003,s=1004,c=1005,l=1006,u=1007,d=1008,f=1009,p=1010,m=1011,h=1012,g=1013,_=1014,v=1015,y=1016,b=1017,x=1018,S=1020,C=35902,w=35899,T=1021,E=1022,D=1023,O=1026,k=1027,A=1028,j=1029,M=1030,N=1031,P=1033,ee=33776,F=33777,te=33778,ne=33779,re=35840,ie=35841,ae=35842,oe=35843,se=36196,ce=37492,le=37496,ue=37488,de=37489,fe=37490,pe=37491,me=37808,he=37809,ge=37810,_e=37811,ve=37812,ye=37813,be=37814,xe=37815,Se=37816,Ce=37817,we=37818,Te=37819,Ee=37820,et=37821,tt=36492,nt=36494,rt=36495,it=36283,at=36284,ot=36285,I=36286,st=2300,ct=2301,lt=2302,L=2303,ut=2400,dt=2401,ft=2402,pt=2500,mt=3200,ht=`srgb`,gt=`srgb-linear`,_t=`linear`,vt=`srgb`,yt=7680,bt=35044,xt=35048,St=2e3;function Ct(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function wt(e,t){let n=e.length;for(e.push(t);n>0;){let r=n-1>>1;if(e[r]<=t)break;e[n]=e[r],n=r}e[n]=t}function Tt(e){let t=e[0],n=e.pop(),r=e.length;if(r===0)return t;let i=0,a;for(;(a=2*i+1)<r&&(a+1<r&&e[a+1]<e[a]&&a++,!(e[a]>=n));)e[i]=e[a],i=a;return e[i]=n,t}function Et(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function en(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function tn(){let e=en(`canvas`);return e.style.display=`block`,e}var nn={};function rn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function an(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function on(...e){e=an(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function sn(...e){e=an(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function cn(...e){let t=e.join(` `);t in nn||(nn[t]=!0,on(...e))}function ln(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var un={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},dn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},fn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),pn=1234567,mn=Math.PI/180,hn=180/Math.PI;function gn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(fn[e&255]+fn[e>>8&255]+fn[e>>16&255]+fn[e>>24&255]+`-`+fn[t&255]+fn[t>>8&255]+`-`+fn[t>>16&15|64]+fn[t>>24&255]+`-`+fn[n&63|128]+fn[n>>8&255]+`-`+fn[n>>16&255]+fn[n>>24&255]+fn[r&255]+fn[r>>8&255]+fn[r>>16&255]+fn[r>>24&255]).toLowerCase()}function _n(e,t,n){return Math.max(t,Math.min(n,e))}function vn(e,t){return(e%t+t)%t}function yn(e,t,n){return(1-n)*e+n*t}function bn(e){return 2**Math.floor(Math.log2(e))}function xn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function Sn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=xn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Cn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=xn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var wn={DEG2RAD:mn,RAD2DEG:hn,generateUUID:gn,clamp:_n,euclideanModulo:vn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:yn,damp:function(e,t,n,r){return yn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(vn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(pn=e);let t=pn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*mn},radToDeg:function(e){return e*hn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:bn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:on(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:Cn,denormalize:Sn},R=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_n(this.x,e.x,t.x),this.y=_n(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_n(this.x,e,t),this.y=_n(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_n(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_n(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:on(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_n(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(er.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(er.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_n(this.x,e.x,t.x),this.y=_n(this.y,e.y,t.y),this.z=_n(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_n(this.x,e,t),this.y=_n(this.y,e,t),this.z=_n(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_n(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return En.copy(this).projectOnVector(e),this.sub(En)}reflect(e){return this.sub(En.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_n(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},En=new z,er=new Tn,tr=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return cn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(nr.makeScale(e,t)),this}rotate(e){return cn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(nr.makeRotation(-e)),this}translate(e,t){return cn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(nr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nr=new tr,rr=new tr().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ir=new tr().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ar=function(){let e={enabled:!0,workingColorSpace:gt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=or(e.r),e.g=or(e.g),e.b=or(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=sr(e.r),e.g=sr(e.g),e.b=sr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_t:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[gt]:{primaries:t,whitePoint:r,transfer:_t,toXYZ:rr,fromXYZ:ir,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ht},outputColorSpaceConfig:{drawingBufferColorSpace:ht}},[ht]:{primaries:t,whitePoint:r,transfer:vt,toXYZ:rr,fromXYZ:ir,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ht}}}),e}();function or(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function sr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var cr,lr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{cr===void 0&&(cr=en(`canvas`)),cr.width=e.width,cr.height=e.height;let t=cr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=cr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=en(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=or(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(or(t[e]/255)*255):t[e]=or(t[e]);return{data:t,width:e.width,height:e.height}}return on(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ur=0,dr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ur++}),this.uuid=gn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(fr(r[t].image)):e.push(fr(r[t]))}else e=fr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function fr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?lr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(on(`Texture: Unable to serialize Texture.`),{})}var pr=0,mr=new z,hr=class e extends dn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=i,a=i,o=l,s=d,c=D,u=f,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pr++}),this.uuid=gn(),this.name=``,this.source=new dr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=c,this.internalFormat=null,this.type=u,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tr,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mr).x}get height(){return this.source.getSize(mr).y}get depth(){return this.source.getSize(mr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){on(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?on(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case r:e.x-=Math.floor(e.x);break;case i:e.x=e.x<0?0:1;break;case a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case r:e.y-=Math.floor(e.y);break;case i:e.y=e.y<0?0:1;break;case a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hr.DEFAULT_IMAGE=null,hr.DEFAULT_MAPPING=300,hr.DEFAULT_ANISOTROPY=1;var gr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=_n(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_n(this.x,e.x,t.x),this.y=_n(this.y,e.y,t.y),this.z=_n(this.z,e.z,t.z),this.w=_n(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_n(this.x,e,t),this.y=_n(this.y,e,t),this.z=_n(this.z,e,t),this.w=_n(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_n(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_r=class extends dn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:l,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gr(0,0,e,t),this.scissorTest=!1,this.viewport=new gr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new hr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:l,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new dr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},vr=class extends _r{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yr=class extends hr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},br=class extends hr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},xr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Sr.setFromMatrixColumn(e,0).length(),i=1/Sr.setFromMatrixColumn(e,1).length(),a=1/Sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wr,e,Tr)}lookAt(e,t,n){let r=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Er.crossVectors(n,ti),Er.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Er.crossVectors(n,ti)),Er.normalize(),ei.crossVectors(ti,Er),r[0]=Er.x,r[4]=ei.x,r[8]=ti.x,r[1]=Er.y,r[5]=ei.y,r[9]=ti.y,r[2]=Er.z,r[6]=ei.z,r[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Sr.set(r[0],r[1],r[2]).length(),o=Sr.set(r[4],r[5],r[6]).length(),s=Sr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Cr.copy(this);let c=1/a,l=1/o,u=1/s;return Cr.elements[0]*=c,Cr.elements[1]*=c,Cr.elements[2]*=c,Cr.elements[4]*=l,Cr.elements[5]*=l,Cr.elements[6]*=l,Cr.elements[8]*=u,Cr.elements[9]*=u,Cr.elements[10]*=u,t.setFromRotationMatrix(Cr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Sr=new z,Cr=new xr,wr=new z(0,0,0),Tr=new z(1,1,1),Er=new z,ei=new z,ti=new z,ni=new xr,ri=new Tn,ii=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(_n(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-_n(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(_n(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-_n(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(_n(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-_n(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:on(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ni.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ni,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ri.setFromEuler(this),this.setFromQuaternion(ri,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER=`XYZ`;var ai=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},oi=0,si=new z,ci=new Tn,li=new xr,ui=new z,di=new z,fi=new z,pi=new Tn,mi=new z(1,0,0),hi=new z(0,1,0),gi=new z(0,0,1),_i={type:`added`},vi={type:`removed`},yi={type:`childadded`,child:null},bi={type:`childremoved`,child:null},xi=!0,Si=!0,Ci=class e extends dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:oi++}),this.uuid=gn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new ii,r=new Tn,i=new z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new xr},normalMatrix:{value:new tr}}),this.matrix=new xr,this.matrixWorld=new xr,this.matrixAutoUpdate=xi,this.matrixWorldAutoUpdate=Si,this.matrixWorldNeedsUpdate=!1,this.layers=new ai,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ci.setFromAxisAngle(e,t),this.quaternion.multiply(ci),this}rotateOnWorldAxis(e,t){return ci.setFromAxisAngle(e,t),this.quaternion.premultiply(ci),this}rotateX(e){return this.rotateOnAxis(mi,e)}rotateY(e){return this.rotateOnAxis(hi,e)}rotateZ(e){return this.rotateOnAxis(gi,e)}translateOnAxis(e,t){return si.copy(e).applyQuaternion(this.quaternion),this.position.add(si.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mi,e)}translateY(e){return this.translateOnAxis(hi,e)}translateZ(e){return this.translateOnAxis(gi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ui.copy(e):ui.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),di.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(di,ui,this.up):li.lookAt(ui,di,this.up),this.quaternion.setFromRotationMatrix(li),r&&(li.extractRotation(r.matrixWorld),ci.setFromRotationMatrix(li),this.quaternion.premultiply(ci.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(sn(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_i),yi.child=e,this.dispatchEvent(yi),yi.child=null):sn(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vi),bi.child=e,this.dispatchEvent(bi),bi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_i),yi.child=e,this.dispatchEvent(yi),yi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(di,e,fi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(di,pi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return cn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),xi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){cn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),xi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return cn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Si}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){cn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Si=e}};Ci.DEFAULT_UP=new z(0,1,0);var wi=class extends Ci{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ti={type:`move`},Ei=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ti)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ea={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ta={h:0,s:0,l:0},na={h:0,s:0,l:0};function ra(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var B=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ar.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ar.workingColorSpace){return this.r=e,this.g=t,this.b=n,ar.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ar.workingColorSpace){if(e=vn(e,1),t=_n(t,0,1),n=_n(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ra(i,r,e+1/3),this.g=ra(i,r,e),this.b=ra(i,r,e-1/3)}return ar.colorSpaceToWorking(this,r),this}setStyle(e,t=ht){function n(t){t!==void 0&&parseFloat(t)<1&&on(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:on(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);on(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){let n=ea[e.toLowerCase()];return n===void 0?on(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}copyLinearToSRGB(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return ar.workingToColorSpace(ia.copy(this),e),Math.round(_n(ia.r*255,0,255))*65536+Math.round(_n(ia.g*255,0,255))*256+Math.round(_n(ia.b*255,0,255))}getHexString(e=ht){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ar.workingColorSpace){ar.workingToColorSpace(ia.copy(this),t);let n=ia.r,r=ia.g,i=ia.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ar.workingColorSpace){return ar.workingToColorSpace(ia.copy(this),t),e.r=ia.r,e.g=ia.g,e.b=ia.b,e}getStyle(e=ht){ar.workingToColorSpace(ia.copy(this),e);let t=ia.r,n=ia.g,r=ia.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ta),this.setHSL(ta.h+e,ta.s+t,ta.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ta),e.getHSL(na),ta.s===0&&(ta.h=na.h),na.s===0&&(na.h=ta.h);let n=yn(ta.h,na.h,t),r=yn(ta.s,na.s,t),i=yn(ta.l,na.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ia=new B;B.NAMES=ea;var aa=class extends Ci{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},oa=new z,sa=new z,ca=new z,la=new z,ua=new z,da=new z,fa=new z,pa=new z,ma=new z,ha=new z,ga=new gr,_a=new gr,va=new gr,ya=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),oa.subVectors(e,t),r.cross(oa);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){oa.subVectors(r,t),sa.subVectors(n,t),ca.subVectors(e,t);let a=oa.dot(oa),o=oa.dot(sa),s=oa.dot(ca),c=sa.dot(sa),l=sa.dot(ca),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,la)!==null&&la.x>=0&&la.y>=0&&la.x+la.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,la)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,la.x),s.addScaledVector(a,la.y),s.addScaledVector(o,la.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ga.setScalar(0),_a.setScalar(0),va.setScalar(0),ga.fromBufferAttribute(e,t),_a.fromBufferAttribute(e,n),va.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ga,i.x),a.addScaledVector(_a,i.y),a.addScaledVector(va,i.z),a}static isFrontFacing(e,t,n,r){return oa.subVectors(n,t),sa.subVectors(e,t),oa.cross(sa).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oa.subVectors(this.c,this.b),sa.subVectors(this.a,this.b),oa.cross(sa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ua.subVectors(r,n),da.subVectors(i,n),pa.subVectors(e,n);let s=ua.dot(pa),c=da.dot(pa);if(s<=0&&c<=0)return t.copy(n);ma.subVectors(e,r);let l=ua.dot(ma),u=da.dot(ma);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ua,a);ha.subVectors(e,i);let f=ua.dot(ha),p=da.dot(ha);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(da,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return fa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(fa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ua,a).addScaledVector(da,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ba=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Sa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Sa):Sa.fromBufferAttribute(r,t),Sa.applyMatrix4(e.matrixWorld),this.expandByPoint(Sa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Ca.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Ca.copy(e.boundingBox)),Ca.applyMatrix4(e.matrixWorld),this.union(Ca)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,Sa),Sa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ro),io.subVectors(this.max,ro),wa.subVectors(e.a,ro),Ta.subVectors(e.b,ro),Ea.subVectors(e.c,ro),!co(so,wa,Ta,Ea,io)))return!1;eo.subVectors(Ta,wa),to.subVectors(Ea,Ta),no.subVectors(wa,Ea);let t=[0,-eo.z,eo.y,0,-to.z,to.y,0,-no.z,no.y,eo.z,0,-eo.x,to.z,0,-to.x,no.z,0,-no.x,-eo.y,eo.x,0,-to.y,to.x,0,-no.y,no.x,0];return co(t,wa,Ta,Ea,io)?(ao.crossVectors(eo,to),t=[ao.x,ao.y,ao.z],co(t,wa,Ta,Ea,io)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(xa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xa=[new z,new z,new z,new z,new z,new z,new z,new z],Sa=new z,Ca=new ba,wa=new z,Ta=new z,Ea=new z,eo=new z,to=new z,no=new z,ro=new z,io=new z,ao=new z,oo=new z,so=[1,0,0,0,1,0,0,0,1];function co(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){oo.fromArray(e,a);let o=i.x*Math.abs(oo.x)+i.y*Math.abs(oo.y)+i.z*Math.abs(oo.z),s=t.dot(oo),c=n.dot(oo),l=r.dot(oo);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var lo=new z,uo=new R,fo=0,po=class extends dn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=bt,this.updateRanges=[],this.gpuType=v,this.version=0,this._normalizationScale=e===void 0?void 0:xn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)uo.fromBufferAttribute(this,t),uo.applyMatrix3(e),this.setXY(t,uo.x,uo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)lo.fromBufferAttribute(this,t),lo.applyMatrix3(e),this.setXYZ(t,lo.x,lo.y,lo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)lo.fromBufferAttribute(this,t),lo.applyMatrix4(e),this.setXYZ(t,lo.x,lo.y,lo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)lo.fromBufferAttribute(this,t),lo.applyNormalMatrix(e),this.setXYZ(t,lo.x,lo.y,lo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)lo.fromBufferAttribute(this,t),lo.transformDirection(e),this.setXYZ(t,lo.x,lo.y,lo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Sn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Cn(e,this.array):Math.round(e*t)}},mo=class extends po{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ho=class extends po{constructor(e,t,n){super(new Uint32Array(e),t,n)}},V=class extends po{constructor(e,t,n){super(new Float32Array(e),t,n)}},go=new ba,_o=new z,vo=new z,yo=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?go.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_o.subVectors(e,this.center);let t=_o.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(_o,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_o.copy(e.center).add(vo)),this.expandByPoint(_o.copy(e.center).sub(vo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bo=0,xo=new xr,So=new Ci,Co=new z,wo=new ba,To=new ba,Eo=new z,es=new z,ts=new z,ns=class e extends dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bo++}),this.uuid=gn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ct(e)?ho:mo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new tr().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xo.makeRotationFromQuaternion(e),this.applyMatrix4(xo),this}rotateX(e){return xo.makeRotationX(e),this.applyMatrix4(xo),this}rotateY(e){return xo.makeRotationY(e),this.applyMatrix4(xo),this}rotateZ(e){return xo.makeRotationZ(e),this.applyMatrix4(xo),this}translate(e,t,n){return xo.makeTranslation(e,t,n),this.applyMatrix4(xo),this}scale(e,t,n){return xo.makeScale(e,t,n),this.applyMatrix4(xo),this}lookAt(e){return So.lookAt(e),So.updateMatrix(),this.applyMatrix4(So.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Co).negate(),this.translate(Co.x,Co.y,Co.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new V(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&on(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ba);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)sn(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];wo.setFromBufferAttribute(n),this.morphTargetsRelative?(es.addVectors(this.boundingBox.min,wo.min),ts.addVectors(this.boundingBox.max,wo.max),this.boundingBox.expandByPoint(es),this.boundingBox.expandByPoint(ts)):(this.boundingBox.expandByPoint(wo.min),this.boundingBox.expandByPoint(wo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&sn(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)sn(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(wo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];To.setFromBufferAttribute(n),this.morphTargetsRelative?(es.addVectors(wo.min,To.min),ts.addVectors(wo.max,To.max),wo.expandByPoint(es),wo.expandByPoint(ts)):(wo.expandByPoint(To.min),wo.expandByPoint(To.max))}wo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Eo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Eo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Eo.fromBufferAttribute(a,t),o&&(Co.fromBufferAttribute(e,t),Eo.add(Co)),r=Math.max(r,n.distanceToSquared(Eo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&sn(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){sn(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new po(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let l=new z,u=new z,d=new z,f=new R,p=new R,m=new R,h=new z,g=new z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new z,b=new z,x=new z,S=new z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new po(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Eo.fromBufferAttribute(e,t),Eo.normalize(),e.setXYZ(t,Eo.x,Eo.y,Eo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new po(a,r,i)}if(this.index===null)return on(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},rs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=bt,this.updateRanges=[],this.version=0,this.uuid=gn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=is(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=is(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function is(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=gn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var as=new z,os=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:xn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)as.fromBufferAttribute(this,t),as.applyMatrix4(e),this.setXYZ(t,as.x,as.y,as.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)as.fromBufferAttribute(this,t),as.applyNormalMatrix(e),this.setXYZ(t,as.x,as.y,as.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)as.fromBufferAttribute(this,t),as.transformDirection(e),this.setXYZ(t,as.x,as.y,as.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){rn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new po(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){rn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Sn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Cn(e,this.data.array):Math.round(e*t)}},ss=new z,cs=new z,ls=new tr,us=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ss.subVectors(n,t).cross(cs.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ss),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ls.getNormalMatrix(e),r=this.coplanarPoint(ss).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ds=0,fs=class extends dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ds++}),this.uuid=gn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new B(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yt,this.stencilZFail=yt,this.stencilZPass=yt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){on(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?on(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new B().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new us().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new R().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new R().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ps=class extends fs{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new B(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ms,hs=new z,gs=new z,_s=new z,vs=new R,ys=new R,bs=new xr,xs=new z,Ss=new z,Cs=new z,ws=new R,Ts=new R,Es=new R,ec=class extends Ci{constructor(e=new ps){if(super(),this.isSprite=!0,this.type=`Sprite`,ms===void 0){ms=new ns;let e=new rs(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ms.setIndex([0,1,2,0,2,3]),ms.setAttribute(`position`,new os(e,3,0,!1)),ms.setAttribute(`uv`,new os(e,2,3,!1))}this.geometry=ms,this.material=e,this.center=new R(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&sn(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),gs.setFromMatrixScale(this.matrixWorld),bs.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),_s.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gs.multiplyScalar(-_s.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;tc(xs.set(-.5,-.5,0),_s,a,gs,r,i),tc(Ss.set(.5,-.5,0),_s,a,gs,r,i),tc(Cs.set(.5,.5,0),_s,a,gs,r,i),ws.set(0,0),Ts.set(1,0),Es.set(1,1);let o=e.ray.intersectTriangle(xs,Ss,Cs,!1,hs);if(o===null&&(tc(Ss.set(-.5,.5,0),_s,a,gs,r,i),Ts.set(0,1),(o=e.ray.intersectTriangle(xs,Cs,Ss,!1,hs))===null))return;let s=e.ray.origin.distanceTo(hs);s<e.near||s>e.far||t.push({distance:s,point:hs.clone(),uv:ya.getInterpolation(hs,xs,Ss,Cs,ws,Ts,Es,new R),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function tc(e,t,n,r,i,a){vs.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ys.copy(vs):(ys.x=a*vs.x-i*vs.y,ys.y=i*vs.x+a*vs.y),e.copy(t),e.x+=ys.x,e.y+=ys.y,e.applyMatrix4(bs)}var nc=new z,rc=new z,ic=new z,ac=new z,oc=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,nc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=nc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(nc.copy(this.origin).addScaledVector(this.direction,t),nc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){rc.copy(e).add(t).multiplyScalar(.5),ic.copy(t).sub(e).normalize(),ac.copy(this.origin).sub(rc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ic),o=ac.dot(this.direction),s=-ac.dot(ic),c=ac.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(rc).addScaledVector(ic,d),f}intersectSphere(e,t){if(e.radius<0)return null;nc.subVectors(e.center,this.origin);let n=nc.dot(this.direction),r=nc.dot(nc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,nc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,F=1/w,te=T-P*D,ne=E-ee*D,re=O-P*A,ie=k-ee*A,ae=j-P*N,oe=M-ee*N,se=ae*ie-oe*re,ce=te*oe-ne*ae,le=re*ne-ie*te;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=F*(se*D+ce*A+le*N);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sc=class extends fs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new B(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cc=new xr,lc=new oc,uc=new yo,dc=new z,fc=new z,pc=new z,mc=new z,hc=new z,gc=new z,_c=new z,vc=new R,yc=new R,bc=new R,xc=new gr,Sc=new gr,Cc=new z,wc=new z,Tc=class extends Ci{constructor(e=new ns,t=new sc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Sc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(xc.fromBufferAttribute(a[e],t),o?Sc.addScaledVector(xc,r):Sc.addScaledVector(xc.sub(n),r))}n.add(Sc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uc.copy(n.boundingSphere),uc.applyMatrix4(i),lc.copy(e.ray).recast(e.near),uc.containsPoint(lc.origin)===!1&&(lc.intersectSphere(uc,dc)===null||lc.origin.distanceToSquared(dc)>(e.far-e.near)**2)||(cc.copy(i).invert(),lc.copy(e.ray).applyMatrix4(cc),(n.boundingBox===null||lc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,lc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=el(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=el(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=el(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=el(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ec(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;wc.copy(s),wc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(wc);return c<n.near||c>n.far?null:{distance:c,point:wc.clone(),object:e}}function el(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,fc),e.getVertexAttribute(`position`,c,pc),e.getVertexAttribute(`position`,l,mc);let u=Ec(e,t,n,r,fc,pc,mc,Cc);if(u){let t=new z;ya.getBarycoord(Cc,fc,pc,mc,t),i&&(e.getVertexAttribute(`uv`,s,vc),e.getVertexAttribute(`uv`,c,yc),e.getVertexAttribute(`uv`,l,bc),u.uv=new R().addScaledVector(vc,t.x).addScaledVector(yc,t.y).addScaledVector(bc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,vc),e.getVertexAttribute(`uv1`,c,yc),e.getVertexAttribute(`uv1`,l,bc),u.uv1=new R().addScaledVector(vc,t.x).addScaledVector(yc,t.y).addScaledVector(bc,t.z)),o&&(e.getVertexAttribute(`normal`,s,hc),e.getVertexAttribute(`normal`,c,gc),e.getVertexAttribute(`normal`,l,_c),u.normal=new z().addScaledVector(hc,t.x).addScaledVector(gc,t.y).addScaledVector(_c,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new z,materialIndex:0};ya.getNormal(fc,pc,mc,n.normal),u.face=n,u.barycoord=t}return u}var tl=new gr,nl=new gr,rl=new gr,il=new gr,al=new gr,ol=new z,sl=new yo,cl=new xr,ll=new oc,ul=class extends Tc{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=n,this.bindMatrix=new xr,this.bindMatrixInverse=new xr,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ba),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ol),this.boundingBox.expandByPoint(ol)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ol),this.boundingSphere.expandByPoint(ol)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sl.copy(this.boundingSphere),sl.applyMatrix4(r),e.ray.intersectsSphere(sl)!==!1&&(cl.copy(r).invert(),ll.copy(e.ray).applyMatrix4(cl),this.boundingBox===null||ll.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,ll))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(al.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,al),n.x=al.x,n.y=al.y,n.z=al.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():on(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;nl.fromBufferAttribute(r.attributes.skinIndex,e),rl.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(tl.copy(t),t.set(0,0,0,0)):(tl.set(t.x,t.y,t.z,1),t.set(0,0,0)),tl.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=rl.getComponent(e);if(r!==0){let i=nl.getComponent(e);il.copy(tl).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(il,r)}}return t.isVector4&&(t.w=tl.w),t.applyMatrix4(this.bindMatrixInverse)}},dl=class extends Ci{constructor(){super(),this.isBone=!0,this.type=`Bone`}},fl=class extends hr{constructor(e=null,t=1,n=1,r,i,a,s,c,l=o,u=o,d,f){super(null,a,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pl=new xr,ml=new xr,hl=class e{constructor(e=[],t=[]){this.uuid=gn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){on(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new xr)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new xr;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:ml;pl.multiplyMatrices(i,t[r]),pl.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new fl(t,e,e,D,v);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(on(`Skeleton: No bone found with UUID:`,r),i=new dl),this.bones.push(i),this.boneInverses.push(new xr().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},gl=class extends po{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_l=new xr,vl=new xr,yl=[],bl=new ba,xl=new xr,Sl=new Tc,Cl=new yo,wl=class extends Tc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,xl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ba),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_l),bl.copy(e.boundingBox).applyMatrix4(_l),this.boundingBox.union(bl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_l),Cl.copy(e.boundingSphere).applyMatrix4(_l),this.boundingSphere.union(Cl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Sl.geometry=this.geometry,Sl.material=this.material,Sl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cl.copy(this.boundingSphere),Cl.applyMatrix4(n),e.ray.intersectsSphere(Cl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,_l),vl.multiplyMatrices(n,_l),Sl.matrixWorld=vl,Sl.raycast(e,yl);for(let e=0,n=yl.length;e<n;e++){let n=yl[e];n.instanceId=i,n.object=this,t.push(n)}yl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new fl(new Float32Array(r*this.count),r,this.count,A,v));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Tl=new yo,El=new R(.5,.5),eu=new z,tu=class{constructor(e=new us,t=new us,n=new us,r=new us,i=new us,a=new us){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=St,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Tl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Tl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Tl)}intersectsSprite(e){return Tl.center.set(0,0,0),Tl.radius=.7071067811865476+El.distanceTo(e.center),Tl.applyMatrix4(e.matrixWorld),this.intersectsSphere(Tl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(eu.x=r.normal.x>0?e.max.x:e.min.x,eu.y=r.normal.y>0?e.max.y:e.min.y,eu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(eu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nu=new xr,ru=class e{constructor(){this.coordinateSystem=St,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];nu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new tu),n[e].setFromProjectionMatrix(nu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new tu),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}};function iu(e,t){return e-t}function au(e,t){return e.z-t.z}function ou(e,t){return t.z-e.z}var su=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let i=this.pool,a=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1,index:-1});let o=i[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}},cu=new xr,lu=new B(1,1,1),uu=new tu,du=new ru,fu=new ba,pu=new yo,mu=new z,hu=new z,gu=new z,_u=new z,vu=new su,yu=new Tc,bu=[];function xu(e,t,n=0){let r=t.itemSize;if(e.isInterleavedBufferAttribute||e.array.constructor!==t.array.constructor){let i=e.count;for(let a=0;a<i;a++)for(let i=0;i<r;i++)t.setComponent(a+n,i,e.getComponent(a,i))}else t.array.set(e.array,n*r);t.needsUpdate=!0}function Su(e,t){if(e.constructor!==t.constructor){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++)t[r]=e[r]}else{let n=Math.min(e.length,t.length);t.set(new e.constructor(e.buffer,0,n))}}var Cu=class extends Tc{constructor(e,t,n=t*2,r){super(new ns,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(e){if(e===0)return this._indirectTexture;let t=this._indirectTextures,n=t[e-1];return n===void 0&&(n=this._createIndirectTexture(),t[e-1]=n),n}_createIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);return e=Math.ceil(e),new fl(new Uint32Array(e*e),e,e,j,_)}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new fl(new Float32Array(e*e*4),e,e,D,v);this._matricesTexture=t}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new fl(new Float32Array(e*e*4).fill(1),e,e,D,v);t.colorSpace=ar.workingColorSpace,this._colorsTexture=t}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let{array:i,itemSize:a,normalized:o}=e.getAttribute(r),s=new po(new i.constructor(n*a),a,o);t.setAttribute(r,s)}if(e.getIndex()!==null){let e=n>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new po(e,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw Error(`THREE.BatchedMesh: All geometries must consistently have "index".`);for(let n in t.attributes){if(!e.hasAttribute(n))throw Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let r=e.getAttribute(n),i=t.getAttribute(n);if(r.itemSize!==i.itemSize||r.normalized!==i.normalized)throw Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ba);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,cu),this.getBoundingBoxAt(r,fu).applyMatrix4(cu),e.union(fu)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yo);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,r=t.length;n<r;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,cu),this.getBoundingSphereAt(r,pu).applyMatrix4(cu),e.union(pu)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw Error(`THREE.BatchedMesh: Maximum item count reached.`);let t={visible:!0,active:!0,geometryIndex:e},n=null;this._availableInstanceIds.length>0?(n=Tt(this._availableInstanceIds),this._instanceInfo[n]=t):(n=this._instanceInfo.length,this._instanceInfo.push(t));let r=this._matricesTexture;cu.identity().toArray(r.image.data,n*16),r.needsUpdate=!0;let i=this._colorsTexture;return i&&(lu.toArray(i.image.data,n*4),i.needsUpdate=!0),this._visibilityChanged=!0,n}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},i=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute(`position`).count:t;let a=e.getIndex(),o;if(a!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=n===-1?a.count:n),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw Error(`THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.`);return this._availableGeometryIds.length>0?(o=Tt(this._availableGeometryIds),i[o]=r):(o=this._geometryCount,this._geometryCount++,i.push(r)),this.setGeometryAt(o,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,o}setGeometryAt(e,t){if(e>=this._geometryCount)throw Error(`THREE.BatchedMesh: Maximum geometry count reached.`);this._validateGeometry(t);let n=this.geometry,r=n.getIndex()!==null,i=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(r&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw Error(`THREE.BatchedMesh: Reserved space not large enough for provided geometry.`);let s=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute(`position`).count;for(let e in n.attributes){let r=t.getAttribute(e),i=n.getAttribute(e);xu(r,i,s);let a=r.itemSize;for(let e=r.count,t=c;e<t;e++){let t=s+e;for(let e=0;e<a;e++)i.setComponent(t,e,0)}i.needsUpdate=!0,i.addUpdateRange(s*a,c*a)}if(r){let e=o.indexStart,n=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let t=0;t<a.count;t++)i.setX(e+t,s+a.getX(t));for(let t=a.count,r=n;t<r;t++)i.setX(e+t,s);i.needsUpdate=!0,i.addUpdateRange(e,o.reservedIndexCount)}return o.start=r?o.indexStart:o.vertexStart,o.count=r?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let t=0,r=n.length;t<r;t++)n[t].active&&n[t].geometryIndex===e&&this.deleteInstance(t);return t[e].active=!1,wt(this._availableGeometryIds,e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,wt(this._availableInstanceIds,e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,r=n.map((e,t)=>t).sort((e,t)=>n[e].vertexStart-n[t].vertexStart),i=this.geometry;for(let a=0,o=n.length;a<o;a++){let o=n[r[a]];if(o.active!==!1){if(i.index!==null){if(o.indexStart!==t){let{indexStart:n,vertexStart:r,reservedIndexCount:a}=o,s=i.index,c=s.array,l=e-r;for(let e=n;e<n+a;e++)c[e]=c[e]+l;s.array.copyWithin(t,n,n+a),s.addUpdateRange(t,a),s.needsUpdate=!0,o.indexStart=t}t+=o.reservedIndexCount}if(o.vertexStart!==e){let{vertexStart:t,reservedVertexCount:n}=o,r=i.attributes;for(let i in r){let a=r[i],{array:o,itemSize:s}=a;o.copyWithin(e*s,t*s,(t+n)*s),a.addUpdateRange(e*s,n*s),a.needsUpdate=!0}o.vertexStart=e}e+=o.reservedVertexCount,o.start=i.index?o.indexStart:o.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let e=new ba,t=n.index,i=n.attributes.position;for(let n=r.start,a=r.start+r.count;n<a;n++){let r=n;t&&(r=t.getX(r)),e.expandByPoint(mu.fromBufferAttribute(i,r))}r.boundingBox=e}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let t=new yo;this.getBoundingBoxAt(e,fu),fu.getCenter(t.center);let i=n.index,a=n.attributes.position,o=0;for(let e=r.start,n=r.start+r.count;e<n;e++){let n=e;i&&(n=i.getX(n)),mu.fromBufferAttribute(a,n),o=Math.max(o,t.center.distanceToSquared(mu))}t.radius=Math.sqrt(o),r.boundingSphere=t}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t||(this._instanceInfo[e].visible=t,this._visibilityChanged=!0),this}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(iu);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),i=new Int32Array(e);Su(this._multiDrawCounts,r),Su(this._multiDrawStarts,i),this._multiDrawCounts=r,this._multiDrawStarts=i;let a=new Int32Array(e),o=new Int32Array(e),s=new Int32Array(e);Su(this._mergedDrawCounts,a),Su(this._mergedDrawStarts,o),Su(this._mergedDrawInstanceCounts,s),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=s,this._maxInstanceCount=e;let c=this._indirectTexture,l=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),Su(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),l.dispose(),this._initMatricesTexture(),Su(l.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),Su(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(e=>e.active);if(Math.max(...n.map(e=>e.vertexStart+e.reservedVertexCount))>e)throw Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(e=>e.indexStart+e.reservedIndexCount))>t)throw Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new ns,this._initializeGeometry(r));let i=this.geometry;r.index&&Su(r.index.array,i.index.array);for(let e in r.attributes)Su(r.attributes[e].array,i.attributes[e].array);this._visibilityChanged=!0}raycast(e,t){let n=this._instanceInfo,r=this._geometryInfo,i=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),pu.copy(this.boundingSphere),pu.applyMatrix4(i),e.ray.intersectsSphere(pu)!==!1){yu.material=this.material,yu.geometry.index=a.index,yu.geometry.attributes=a.attributes,yu.geometry.boundingBox===null&&(yu.geometry.boundingBox=new ba),yu.geometry.boundingSphere===null&&(yu.geometry.boundingSphere=new yo);for(let a=0,o=n.length;a<o;a++){if(!n[a].visible||!n[a].active)continue;let o=n[a].geometryIndex,s=r[o];yu.geometry.setDrawRange(s.start,s.count),this.getMatrixAt(a,yu.matrixWorld).premultiply(i),this.getBoundingBoxAt(o,yu.geometry.boundingBox),this.getBoundingSphereAt(o,yu.geometry.boundingSphere),yu.raycast(e,bu);for(let e=0,n=bu.length;e<n;e++){let n=bu[e];n.object=this,n.batchId=a,t.push(n)}bu.length=0}yu.material=null,yu.geometry.index=null,yu.geometry.attributes={},yu.geometry.setDrawRange(0,1/0)}}copy(e,t){return super.copy(e,t),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this.customSort=e.customSort,this._geometryInfo=e._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox===null?null:e.boundingBox.clone(),boundingSphere:e.boundingSphere===null?null:e.boundingSphere.clone()})),this._instanceInfo=e._instanceInfo.map(e=>({...e})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._multiDrawCount=e._multiDrawCount,this._mergedDrawCount=e._mergedDrawCount,this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture===null?this._colorsTexture=null:(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let e of this._indirectTextures)e!==void 0&&e.dispose();this._indirectTextures=[]}_updateDrawParameters(e,t,n,r=`multiDraw`,i=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=t.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,s=1;n.wireframe&&(s=2,o=t.attributes.position.count>65535?4:2);let c=this._instanceInfo,l=this._multiDrawStarts,u=this._multiDrawCounts,d=this._mergedDrawStarts,f=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,m=this._geometryInfo,h=this.perObjectFrustumCulled,g=i.image.data,_=e.isArrayCamera?du:uu;h&&(e.isArrayCamera?_.setFromArrayCamera(e):(cu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),_.setFromProjectionMatrix(cu,e.coordinateSystem,e.reversedDepth)));let v=0,y=0;if(this.sortObjects){cu.copy(this.matrixWorld).invert(),hu.setFromMatrixPosition(e.matrixWorld).applyMatrix4(cu),gu.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(cu);for(let e=0,t=c.length;e<t;e++)if(c[e].visible&&c[e].active){let t=c[e].geometryIndex;this.getMatrixAt(e,cu),this.getBoundingSphereAt(t,pu).applyMatrix4(cu);let n=!1;if(h&&(n=!_.intersectsSphere(pu)),!n){let n=m[t],r=_u.subVectors(pu.center,hu).dot(gu);vu.push(n.start,n.count,r,e)}}let t=vu.list,i=this.customSort;i===null?t.sort(n.transparent?ou:au):i.call(this,t,e);for(let e=0,n=t.length;e<n;e++){let n=t[e],i=n.start*o*s,a=n.count*s;r===`merged`?y>0&&d[y-1]===i&&f[y-1]===a?p[y-1]++:(d[y]=i,f[y]=a,p[y]=1,y++):(l[v]=i,u[v]=a),g[v]=n.index,v++}vu.reset()}else for(let e=0,t=c.length;e<t;e++)if(c[e].visible&&c[e].active){let t=c[e].geometryIndex,n=!1;if(h&&(this.getMatrixAt(e,cu),this.getBoundingSphereAt(t,pu).applyMatrix4(cu),n=!_.intersectsSphere(pu)),!n){let n=m[t],i=n.start*o*s,a=n.count*s;r===`merged`?y>0&&d[y-1]===i&&f[y-1]===a?p[y-1]++:(d[y]=i,f[y]=a,p[y]=1,y++):(l[v]=i,u[v]=a),g[v]=e,v++}}i.needsUpdate=!0,this._multiDrawCount=v,this._mergedDrawCount=y,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(e,t,n,r,i){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,r,i)}onBeforeShadow(e,t,n,r,i,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(r,i,a)}},wu=class extends fs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new B(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Tu=new z,Eu=new z,ed=new xr,td=new oc,nd=new yo,rd=new z,id=new z,ad=class extends Ci{constructor(e=new ns,t=new wu){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Tu.fromBufferAttribute(t,e-1),Eu.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Tu.distanceTo(Eu);e.setAttribute(`lineDistance`,new V(n,1))}else on(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nd.copy(n.boundingSphere),nd.applyMatrix4(r),nd.radius+=i,e.ray.intersectsSphere(nd)===!1)return;ed.copy(r).invert(),td.copy(e.ray).applyMatrix4(ed);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=od(this,e,td,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=od(this,e,td,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=od(this,e,td,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=od(this,e,td,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function od(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Tu.fromBufferAttribute(s,i),Eu.fromBufferAttribute(s,a),n.distanceSqToSegment(Tu,Eu,rd,id)>r)return;rd.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(rd);if(!(c<t.near||c>t.far))return{distance:c,point:id.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var sd=new z,cd=new z,ld=class extends ad{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)sd.fromBufferAttribute(t,e),cd.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+sd.distanceTo(cd);e.setAttribute(`lineDistance`,new V(n,1))}else on(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ud=class extends ad{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},dd=class extends fs{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new B(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fd=new xr,pd=new oc,md=new yo,hd=new z,gd=class extends Ci{constructor(e=new ns,t=new dd){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),md.copy(n.boundingSphere),md.applyMatrix4(r),md.radius+=i,e.ray.intersectsSphere(md)===!1)return;fd.copy(r).invert(),pd.copy(e.ray).applyMatrix4(fd);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);hd.fromBufferAttribute(l,n),_d(hd,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)hd.fromBufferAttribute(l,a),_d(hd,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function _d(e,t,n,r,i,a,o){let s=pd.distanceSqToPoint(e);if(s<n){let n=new z;pd.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var vd=class extends hr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yd=class extends hr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},bd=class extends hr{constructor(e,t,n=_,r,i,a,s=o,c=o,l,u=O,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xd=class extends bd{constructor(e,t=_,n=301,r,i,a=o,s=o,c,l=O){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Sd=class extends hr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Cd=class e extends ns{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new V(c,3)),this.setAttribute(`normal`,new V(l,3)),this.setAttribute(`uv`,new V(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},wd=class e extends ns{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new z,l=new R;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new V(a,3)),this.setAttribute(`normal`,new V(o,3)),this.setAttribute(`uv`,new V(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Td=class e extends ns{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new z,_=new z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new V(u,3)),this.setAttribute(`normal`,new V(d,3)),this.setAttribute(`uv`,new V(f,2));function _(n){let i=p,a=new R,m=new z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ed=class e extends Td{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ef=class e extends ns{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new z,r=new z,i=new z;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new z;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new z;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new V(i,3)),this.setAttribute(`normal`,new V(i.slice(),3)),this.setAttribute(`uv`,new V(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new z,t=new z,n=new z,r=new z,o=new R,s=new R,c=new R;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},tf=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){on(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new R:new z);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,r=[],i=[],a=[],o=new z,s=new xr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new z)}i[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(_n(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(_n(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},nf=class extends tf{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new R){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rf=class extends nf{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function af(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var of=new z,sf=new z,cf=new af,lf=new af,uf=new af,df=class extends tf{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new z){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(sf.subVectors(r[0],r[1]).add(r[0]),c=sf);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(of.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=of),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),cf.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),lf.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),uf.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(cf.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),lf.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),uf.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(cf.calc(s),lf.calc(s),uf.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ff(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function pf(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function mf(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var hf=class extends tf{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(mf(e,r.x,i.x,a.x,o.x),mf(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gf=class extends tf{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(mf(e,r.x,i.x,a.x,o.x),mf(e,r.y,i.y,a.y,o.y),mf(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_f=class extends tf{constructor(e=new R,t=new R){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vf=class extends tf{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yf=class extends tf{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(pf(e,r.x,i.x,a.x),pf(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bf=class extends tf{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(pf(e,r.x,i.x,a.x),pf(e,r.y,i.y,a.y),pf(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xf=class extends tf{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new R){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(ff(o,s.x,c.x,l.x,u.x),ff(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this}},Sf=Object.freeze({__proto__:null,ArcCurve:rf,CatmullRomCurve3:df,CubicBezierCurve:hf,CubicBezierCurve3:gf,EllipseCurve:nf,LineCurve:_f,LineCurve3:vf,QuadraticBezierCurve:yf,QuadraticBezierCurve3:bf,SplineCurve:xf}),Cf=class extends tf{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Sf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Sf[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},wf=class extends Cf{constructor(e){super(),this.type=`Path`,this.currentPoint=new R,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _f(this.currentPoint.clone(),new R(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new yf(this.currentPoint.clone(),new R(e,t),new R(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new hf(this.currentPoint.clone(),new R(e,t),new R(n,r),new R(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new xf([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new nf(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Tf=class extends wf{constructor(e){super(e),this.uuid=gn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new wf().fromJSON(n))}return this}};function Ef(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ep(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=sp(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return np(a,o,n,s,c,l,0),o}function ep(e,t,n,r,i){let a;if(i===im(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=tm(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=tm(i/r|0,e[i],e[i+1],a);return a&&bp(a,a.next)&&(nm(a),a=a.next),a}function tp(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(bp(n,n.next)||yp(n.prev,n,n.next)===0)){if(nm(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function np(e,t,n,r,i,a,o){if(!e)return;!o&&a&&fp(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?ip(e,r,i,a):rp(e))t.push(c.i,e.i,l.i),nm(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=ap(tp(e),t),np(e,t,n,r,i,a,2)):o===2&&op(e,t,n,r,i,a):np(tp(e),t,n,r,i,a,1);break}}}function rp(e){let t=e.prev,n=e,r=e.next;if(yp(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&_p(i,s,a,c,o,l,m.x,m.y)&&yp(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ip(e,t,n,r){let i=e.prev,a=e,o=e.next;if(yp(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=mp(p,m,t,n,r),v=mp(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&_p(s,u,c,d,l,f,y.x,y.y)&&yp(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&_p(s,u,c,d,l,f,b.x,b.y)&&yp(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&_p(s,u,c,d,l,f,y.x,y.y)&&yp(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&_p(s,u,c,d,l,f,b.x,b.y)&&yp(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ap(e,t){let n=e;do{let r=n.prev,i=n.next.next;!bp(r,i)&&xp(r,n,n.next,i)&&Tp(r,i)&&Tp(i,r)&&(t.push(r.i,n.i,i.i),nm(n),nm(n.next),n=e=i),n=n.next}while(n!==e);return tp(n)}function op(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&vp(o,e)){let s=em(o,e);o=tp(o,o.next),s=tp(s,s.next),np(o,t,n,r,i,a,0),np(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function sp(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ep(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(hp(o))}i.sort(cp);for(let e=0;e<i.length;e++)n=lp(i[e],n);return n}function cp(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function lp(e,t){let n=up(e,t);if(!n)return t;let r=em(n,e);return tp(r,r.next),tp(n,n.next)}function up(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(bp(e,n))return n;do{if(bp(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&gp(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Tp(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&dp(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function dp(e,t){return yp(e.prev,e,t.prev)<0&&yp(t.next,e,e.next)<0}function fp(e,t,n,r){let i=e;do i.z===0&&(i.z=mp(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,pp(i)}function pp(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function mp(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function hp(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function gp(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function _p(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&gp(e,t,n,r,i,a,o,s)}function vp(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!wp(e,t)&&(Tp(e,t)&&Tp(t,e)&&Ep(e,t)&&(yp(e.prev,e,t.prev)||yp(e,t.prev,t))||bp(e,t)&&yp(e.prev,e,e.next)>0&&yp(t.prev,t,t.next)>0)}function yp(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function bp(e,t){return e.x===t.x&&e.y===t.y}function xp(e,t,n,r){let i=Cp(yp(e,t,n)),a=Cp(yp(e,t,r)),o=Cp(yp(n,r,e)),s=Cp(yp(n,r,t));return!!(i!==a&&o!==s||i===0&&Sp(e,n,t)||a===0&&Sp(e,r,t)||o===0&&Sp(n,e,r)||s===0&&Sp(n,t,r))}function Sp(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Cp(e){return e>0?1:e<0?-1:0}function wp(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&xp(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Tp(e,t){return yp(e.prev,e,e.next)<0?yp(e,t,e.next)>=0&&yp(e,e.prev,t)>=0:yp(e,t,e.prev)<0||yp(e,e.next,t)<0}function Ep(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function em(e,t){let n=rm(e.i,e.x,e.y),r=rm(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function tm(e,t,n,r){let i=rm(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function nm(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function rm(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function im(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var am=class{static triangulate(e,t,n=2){return Ef(e,t,n)}},om=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];sm(e),cm(n,e);let a=e.length;t.forEach(sm);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,cm(n,t[e]);let o=am.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function sm(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function cm(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var lm=class e extends ns{constructor(e=new Tf([new R(.5,.5),new R(-.5,.5),new R(-.5,-.5),new R(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new V(r,3)),this.setAttribute(`uv`,new V(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?um:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new z,b=new z,x=new z}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;om.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];om.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||sn(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new R(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new R(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let ee;if(p===0)ee=om.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ee=om.triangulateShape(e,t)}let F=ee.length,te=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],te):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],te):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<F;e++){let n=ee[e];ie(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<F;e++){let n=ee[e];ie(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<F;e++){let t=ee[e];ie(t[2],t[1],t[0])}for(let e=0;e<F;e++){let t=ee[e];ie(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ne(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ne(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ne(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ae(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function ie(e,t,i){oe(e),oe(t),oe(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);se(o[0]),se(o[1]),se(o[2])}function ae(e,t,i,a){oe(e),oe(t),oe(a),oe(t),oe(i),oe(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);se(s[0]),se(s[1]),se(s[3]),se(s[1]),se(s[2]),se(s[3])}function oe(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function se(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return dm(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Sf[i.type]().fromJSON(i)),new e(r,t.options)}},um={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new R(a,o),new R(s,c),new R(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new R(o,1-c),new R(l,1-d),new R(f,1-m),new R(h,1-_)]:[new R(s,1-c),new R(u,1-d),new R(p,1-m),new R(g,1-_)]}};function dm(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var fm=class e extends ef{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},pm=class e extends ns{constructor(e=[new R(0,-.5),new R(.5,0),new R(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=_n(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new z,d=new R,f=new z,p=new z,m=new z,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new V(a,3)),this.setAttribute(`uv`,new V(o,2)),this.setAttribute(`normal`,new V(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},mm=class e extends ef{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},hm=class e extends ns{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new V(p,3)),this.setAttribute(`normal`,new V(m,3)),this.setAttribute(`uv`,new V(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},gm=class e extends ns{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new z,p=new R;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new V(s,3)),this.setAttribute(`normal`,new V(c,3)),this.setAttribute(`uv`,new V(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},_m=class e extends ns{constructor(e=new Tf([new R(0,.5),new R(-.5,-.5),new R(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new V(r,3)),this.setAttribute(`normal`,new V(i,3)),this.setAttribute(`uv`,new V(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;om.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];om.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=om.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return vm(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function vm(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var ym=class e extends ns{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new z,d=new z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new V(p,3)),this.setAttribute(`normal`,new V(m,3)),this.setAttribute(`uv`,new V(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},bm=class e extends ef{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},xm=class e extends ns{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new z,f=new z,p=new z;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new V(c,3)),this.setAttribute(`normal`,new V(l,3)),this.setAttribute(`uv`,new V(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Sm=class e extends ns{constructor(e=new bf(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,s=new z,c=new R,l=new z,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new V(u,3)),this.setAttribute(`normal`,new V(d,3)),this.setAttribute(`uv`,new V(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Sf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Cm(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Tm(i))i.isRenderTargetTexture?(on(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Tm(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function wm(e){let t={};for(let n=0;n<e.length;n++){let r=Cm(e[n]);for(let e in r)t[e]=r[e]}return t}function Tm(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Em(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function eh(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ar.workingColorSpace}var th={clone:Cm,merge:wm},nh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ih=class extends fs{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nh,this.fragmentShader=rh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cm(e.uniforms),this.uniformsGroups=Em(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new B().setHex(r.value);break;case`v2`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new gr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new tr().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new xr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ah=class extends ih{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},oh=class extends fs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new B(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new B(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sh=class extends oh{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new R(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new B(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new B(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new B(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return _n(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return cn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){cn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ch=class extends fs{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new B(0xffffff),this.specular=new B(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new B(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lh=class extends fs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new B(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new B(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},uh=class extends fs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=mt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dh=class extends fs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fh(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ph(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function mh(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function hh(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function gh(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var _h=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},vh=class extends _h{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ut,endingEnd:ut}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dt:i=e,o=2*t-n;break;case ft:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dt:a=e,s=2*n-t;break;case ft:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},yh=class extends _h{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},bh=class extends _h{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},xh=class extends _h{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=wh(n,t,g,y,r);i[p]=Sh(x,o,_,b,m)}return i}};function Sh(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ch(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function wh(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Sh(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ch(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Th=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=fh(t,this.TimeBufferType),this.values=fh(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fh(e.times,Array),values:fh(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ph(e.settings)&&(n.settings={inTangents:fh(e.settings.inTangents,Array),outTangents:fh(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case st:t=this.InterpolantFactoryMethodDiscrete;break;case ct:t=this.InterpolantFactoryMethodLinear;break;case lt:t=this.InterpolantFactoryMethodSmooth;break;case L:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return on(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return st;case this.InterpolantFactoryMethodLinear:return ct;case this.InterpolantFactoryMethodSmooth:return lt;case this.InterpolantFactoryMethodBezier:return L}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ph(this.settings)&&(Eh(this.settings.inTangents,e),Eh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ph(this.settings)&&(eg(this.settings.inTangents,e),eg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(sn(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(sn(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){sn(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){sn(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Et(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){sn(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===lt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ph(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Eh(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function eg(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Th.prototype.ValueTypeName=``,Th.prototype.TimeBufferType=Float32Array,Th.prototype.ValueBufferType=Float32Array,Th.prototype.DefaultInterpolation=ct;var tg=class extends Th{constructor(e,t,n){super(e,t,n)}};tg.prototype.ValueTypeName=`bool`,tg.prototype.ValueBufferType=Array,tg.prototype.DefaultInterpolation=st,tg.prototype.InterpolantFactoryMethodLinear=void 0,tg.prototype.InterpolantFactoryMethodSmooth=void 0;var ng=class extends Th{constructor(e,t,n,r){super(e,t,n,r)}};ng.prototype.ValueTypeName=`color`;var rg=class extends Th{constructor(e,t,n,r){super(e,t,n,r)}};rg.prototype.ValueTypeName=`number`;var ig=class extends _h{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Tn.slerpFlat(i,0,a,c-o,a,c,s);return i}},ag=class extends Th{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ig(this.times,this.values,this.getValueSize(),e)}};ag.prototype.ValueTypeName=`quaternion`,ag.prototype.InterpolantFactoryMethodSmooth=void 0;var og=class extends Th{constructor(e,t,n){super(e,t,n)}};og.prototype.ValueTypeName=`string`,og.prototype.ValueBufferType=Array,og.prototype.DefaultInterpolation=st,og.prototype.InterpolantFactoryMethodLinear=void 0,og.prototype.InterpolantFactoryMethodSmooth=void 0;var sg=class extends Th{constructor(e,t,n,r){super(e,t,n,r)}};sg.prototype.ValueTypeName=`vector`;var cg=class{constructor(e=``,t=-1,n=[],r=pt){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=gn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(ug(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(Th.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=mh(o);o=hh(o,1,c),s=hh(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new rg(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function lg(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return rg;case`vector`:case`vector2`:case`vector3`:case`vector4`:return sg;case`color`:return ng;case`quaternion`:return ag;case`bool`:case`boolean`:return tg;case`string`:return og}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function ug(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=lg(e.type),n;if(e.times===void 0){let t=[],n=[];gh(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),ph(e.settings)&&(n.settings={inTangents:fh(e.settings.inTangents,Float32Array),outTangents:fh(e.settings.outTangents,Float32Array)}),n}var dg={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(fg(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!fg(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function fg(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var pg=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},mg=class{constructor(e){this.manager=e===void 0?pg:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};mg.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var hg={},gg=class extends Error{constructor(e,t){super(e),this.response=t}},_g=class extends mg{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=dg.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(hg[e]!==void 0){hg[e].push({onLoad:t,onProgress:n,onError:r});return}hg[e]=[],hg[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&on(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=hg[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new gg(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{dg.add(`file:${e}`,t);let n=hg[e];delete hg[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=hg[e];if(n===void 0)throw this.manager.itemError(e),t;delete hg[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},vg=new WeakMap,yg=class extends mg{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=dg.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=vg.get(a);e===void 0&&(e=[],vg.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=en(`img`);function s(){l(),t&&t(this);let n=vg.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}vg.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),dg.remove(`image:${e}`);let n=vg.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}vg.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),dg.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},bg=class extends mg{constructor(e){super(e)}load(e,t,n,r){let i=new hr,a=new yg(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},xg=class extends Ci{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new B(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Sg=class extends xg{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Ci.DEFAULT_UP),this.updateMatrix(),this.groundColor=new B(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Cg=new xr,wg=new z,Tg=new z,Eg=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R(512,512),this.mapType=f,this.map=null,this.mapPass=null,this.matrix=new xr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tu,this._frameExtents=new R(1,1),this._viewportCount=1,this._viewports=[new gr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;wg.setFromMatrixPosition(e.matrixWorld),t.position.copy(wg),Tg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Cg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Cg,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Cg)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},e_=new z,t_=new Tn,n_=new z,r_=class extends Ci{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new xr,this.projectionMatrix=new xr,this.projectionMatrixInverse=new xr,this.coordinateSystem=St,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(e_,t_,n_),n_.x===1&&n_.y===1&&n_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(e_,t_,n_.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(e_,t_,n_),n_.x===1&&n_.y===1&&n_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(e_,t_,n_.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},i_=new z,a_=new R,o_=new R,s_=class extends r_{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hn*2*Math.atan(Math.tan(mn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){i_.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(i_.x,i_.y).multiplyScalar(-e/i_.z),i_.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(i_.x,i_.y).multiplyScalar(-e/i_.z)}getViewSize(e,t){return this.getViewBounds(e,a_,o_),t.subVectors(o_,a_)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},c_=class extends Eg{constructor(){super(new s_(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=hn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},l_=class extends xg{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Ci.DEFAULT_UP),this.updateMatrix(),this.target=new Ci,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new c_}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},u_=class extends Eg{constructor(){super(new s_(90,1,.5,500)),this.isPointLightShadow=!0}},d_=class extends xg{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new u_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},f_=class extends r_{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},p_=class extends Eg{constructor(){super(new f_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},m_=class extends xg{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Ci.DEFAULT_UP),this.updateMatrix(),this.target=new Ci,this.shadow=new p_}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},h_=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},g_=class extends ns{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},__=class extends rs{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},v_=new WeakMap,y_=class extends mg{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&on(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&on(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=dg.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{v_.has(a)===!0?(r&&r(v_.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return dg.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),v_.set(s,t),dg.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});dg.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},b_=-90,x_=1,S_=class extends Ci{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new s_(b_,x_,e,t);r.layers=this.layers,this.add(r);let i=new s_(b_,x_,e,t);i.layers=this.layers,this.add(i);let a=new s_(b_,x_,e,t);a.layers=this.layers,this.add(a);let o=new s_(b_,x_,e,t);o.layers=this.layers,this.add(o);let s=new s_(b_,x_,e,t);s.layers=this.layers,this.add(s);let c=new s_(b_,x_,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},C_=class extends s_{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},w_=RegExp(`[\\[\\]\\.:\\/]`,`g`),T_=`[^\\[\\]\\.:\\/]`,E_=`((?:WC+[\\/:])*)`.replace(`WC`,T_),e1=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,T_),t1=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,T_),n1=RegExp(`^`+E_+`([^\\[\\]:\\/]+)?`+e1+t1+`$`),r1=[`material`,`materials`,`bones`,`map`],i1=[`__proto__`,`constructor`,`prototype`],a1=class{constructor(e,t,n){let r=n||o1.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},o1=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(w_,``)}static parseTrackName(e){let t=n1.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);r1.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){on(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(i1.includes(r)||i1.includes(n.objectIndex)||i1.includes(i)||i1.includes(a)){sn(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){sn(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){sn(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){sn(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){sn(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){sn(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){sn(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){sn(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){sn(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){sn(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){sn(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){sn(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};o1.Composite=a1,o1.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},o1.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},o1.prototype.GetterByBindingType=[o1.prototype._getValue_direct,o1.prototype._getValue_array,o1.prototype._getValue_arrayElement,o1.prototype._getValue_toArray],o1.prototype.SetterByBindingTypeAndVersioning=[[o1.prototype._setValue_direct,o1.prototype._setValue_direct_setNeedsUpdate,o1.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[o1.prototype._setValue_array,o1.prototype._setValue_array_setNeedsUpdate,o1.prototype._setValue_array_setMatrixWorldNeedsUpdate],[o1.prototype._setValue_arrayElement,o1.prototype._setValue_arrayElement_setNeedsUpdate,o1.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[o1.prototype._setValue_fromArray,o1.prototype._setValue_fromArray_setNeedsUpdate,o1.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function s1(e,t,n,r){let i=c1(r);switch(n){case T:return e*t;case A:case j:return e*t/i.components*i.byteLength;case M:case N:return e*t*2/i.components*i.byteLength;case E:return e*t*3/i.components*i.byteLength;case D:case P:return e*t*4/i.components*i.byteLength;case ee:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case te:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ie:case oe:return Math.max(e,16)*Math.max(t,8)/4;case re:case ae:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case fe:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case tt:case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ot:case I:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function c1(e){switch(e){case f:case p:return{byteLength:1,components:1};case h:case m:case y:return{byteLength:2,components:1};case b:case x:return{byteLength:2,components:4};case _:case g:case v:return{byteLength:4,components:1};case C:case w:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?on(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function l1(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function u1(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var d1={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},f1=class extends vr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new vd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Cd(5,5,5),i=new ih({name:`CubemapFromEquirect`,uniforms:Cm(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Tc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=l),new S_(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},p1=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new S_(1,10,null),this._boxMesh=new Tc(new Cd(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=_1(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=g1(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_1(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=g1(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function m1(e,t,n){return new f1(e,{minFilter:d,generateMipmaps:t,type:y,colorSpace:gt,depthBuffer:n})}function h1(e,t,n){return new ih({name:e,uniforms:t,vertexShader:d1.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function g1(e){return h1(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function _1(e){return h1(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var v1=256,y1=256,b1=512,x1=class{constructor(e){this._cubeMapGenerator=new p1(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(bn(6/i),16),v1),o=Math.min(2*a,y1),s=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=m1(a,!1,!1),n.texture.minFilter=l);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=S1());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(bn(n),y1),b1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=m1(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function S1(){return h1(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var H={common:{diffuse:{value:new B(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new tr},alphaMap:{value:null},alphaMapTransform:{value:new tr},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tr}},envmap:{envMap:{value:null},envMapRotation:{value:new tr},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tr}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tr}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tr},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tr},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tr},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tr}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tr}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tr}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new B(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new B(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tr},alphaTest:{value:0},uvTransform:{value:new tr}},sprite:{diffuse:{value:new B(0xffffff)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tr},alphaMap:{value:null},alphaMapTransform:{value:new tr},alphaTest:{value:0}}},C1={basic:{uniforms:wm([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.fog]),vertexShader:d1.meshbasic_vert,fragmentShader:d1.meshbasic_frag},lambert:{uniforms:wm([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new B(0)},envMapIntensity:{value:1}}]),vertexShader:d1.meshlambert_vert,fragmentShader:d1.meshlambert_frag},phong:{uniforms:wm([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new B(0)},specular:{value:new B(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:d1.meshphong_vert,fragmentShader:d1.meshphong_frag},standard:{uniforms:wm([H.common,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.roughnessmap,H.metalnessmap,H.fog,H.lights,{emissive:{value:new B(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:d1.meshphysical_vert,fragmentShader:d1.meshphysical_frag},toon:{uniforms:wm([H.common,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.gradientmap,H.fog,H.lights,{emissive:{value:new B(0)}}]),vertexShader:d1.meshtoon_vert,fragmentShader:d1.meshtoon_frag},matcap:{uniforms:wm([H.common,H.bumpmap,H.normalmap,H.displacementmap,H.fog,{matcap:{value:null}}]),vertexShader:d1.meshmatcap_vert,fragmentShader:d1.meshmatcap_frag},points:{uniforms:wm([H.points,H.fog]),vertexShader:d1.points_vert,fragmentShader:d1.points_frag},dashed:{uniforms:wm([H.common,H.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:d1.linedashed_vert,fragmentShader:d1.linedashed_frag},depth:{uniforms:wm([H.common,H.displacementmap]),vertexShader:d1.depth_vert,fragmentShader:d1.depth_frag},normal:{uniforms:wm([H.common,H.bumpmap,H.normalmap,H.displacementmap,{opacity:{value:1}}]),vertexShader:d1.meshnormal_vert,fragmentShader:d1.meshnormal_frag},sprite:{uniforms:wm([H.sprite,H.fog]),vertexShader:d1.sprite_vert,fragmentShader:d1.sprite_frag},background:{uniforms:{uvTransform:{value:new tr},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:d1.background_vert,fragmentShader:d1.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tr}},vertexShader:d1.backgroundCube_vert,fragmentShader:d1.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:d1.cube_vert,fragmentShader:d1.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:d1.equirect_vert,fragmentShader:d1.equirect_frag},distance:{uniforms:wm([H.common,H.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:d1.distance_vert,fragmentShader:d1.distance_frag},shadow:{uniforms:wm([H.lights,H.fog,{color:{value:new B(0)},opacity:{value:1}}]),vertexShader:d1.shadow_vert,fragmentShader:d1.shadow_frag}};C1.physical={uniforms:wm([C1.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tr},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tr},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tr},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tr},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tr},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tr},sheen:{value:0},sheenColor:{value:new B(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tr},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tr},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tr},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tr},attenuationDistance:{value:0},attenuationColor:{value:new B(0)},specularColor:{value:new B(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tr},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tr},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tr}}]),vertexShader:d1.meshphysical_vert,fragmentShader:d1.meshphysical_frag};var w1={r:0,b:0,g:0},T1=new xr,E1=new tr;E1.set(-1,0,0,0,1,0,0,0,1);function e0(e,t,n,r,i,a){let o=new B(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new x1(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(w1,eh(e)),n.buffers.color.setClear(w1.r,w1.g,w1.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Tc(new Cd(1,1,1),new ih({name:`BackgroundCubeMaterial`,uniforms:Cm(C1.backgroundCube.uniforms),vertexShader:C1.backgroundCube.vertexShader,fragmentShader:C1.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(T1.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(E1),l.material.toneMapped=ar.getTransfer(i.colorSpace)!==vt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Tc(new hm(2,2),new ih({name:`BackgroundMaterial`,uniforms:Cm(C1.background.uniforms),vertexShader:C1.background.vertexShader,fragmentShader:C1.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ar.getTransfer(i.colorSpace)!==vt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function t0(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function n0(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function r0(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(on(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&on(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&on(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function i0(e){let t=this,n=null,r=0,i=!1,a=!1,o=new us,s=new tr,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var a0=256,o0=3,s0=20,c0=256,l0=16,u0=3,d0=new z,f0=new B,p0=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new p1(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=d0}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(f0));let h=new S_(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(a0,bn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?a0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=m1(e,!1,!1),n=Math.log2(e)-o0;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=m1(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=m0(),this._integrationMaterial=h0());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/l0);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-u0)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(c0*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=g0());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function m0(){return h1(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${c0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function h0(){return h1(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:l0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function g0(){return h1(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${s0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function _0(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new f1(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new p0(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new p0(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function v0(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&cn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function y0(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ho:mo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function b0(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function x0(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:sn(`WebGLInfo: Unknown draw mode:`,r)}}}}function S0(e,t,n){let r=new WeakMap,i=new gr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new yr(h,p,m,u);g.type=v,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new R(p,m)},r.set(o,d);function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function C0(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var w0={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function T0(e,t,n,r,i,a){let o=new vr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ns;u.setAttribute(`position`,new V([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new V([0,2,0,0,2,0],2));let d=new ah({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Tc(u,d),p=new f_(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,b=[],x=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new vr(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}),c=new vr(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new bd(t,n),a===!0&&(l.format=k,l.type=S)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<b.length;t++){let a=b[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ar.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=w0[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var E0=new hr,ev=new bd(1,1),tv=new xd(1),nv=new yr,rv=new br,iv=new vd,av=[],ov=[],sv=new Float32Array(16),cv=new Float32Array(9),lv=new Float32Array(4);function uv(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=av[i];if(a===void 0&&(a=new Float32Array(i),av[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function dv(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function fv(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function pv(e,t){let n=ov[t];n===void 0&&(n=new Int32Array(t),ov[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function mv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function hv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dv(n,t))return;e.uniform2fv(this.addr,t),fv(n,t)}}function gv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(dv(n,t))return;e.uniform3fv(this.addr,t),fv(n,t)}}function _v(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dv(n,t))return;e.uniform4fv(this.addr,t),fv(n,t)}}function vv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dv(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),fv(n,t)}else{if(dv(n,r))return;lv.set(r),e.uniformMatrix2fv(this.addr,!1,lv),fv(n,r)}}function yv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dv(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),fv(n,t)}else{if(dv(n,r))return;cv.set(r),e.uniformMatrix3fv(this.addr,!1,cv),fv(n,r)}}function bv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dv(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),fv(n,t)}else{if(dv(n,r))return;sv.set(r),e.uniformMatrix4fv(this.addr,!1,sv),fv(n,r)}}function xv(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Sv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dv(n,t))return;e.uniform2iv(this.addr,t),fv(n,t)}}function Cv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(dv(n,t))return;e.uniform3iv(this.addr,t),fv(n,t)}}function wv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dv(n,t))return;e.uniform4iv(this.addr,t),fv(n,t)}}function Tv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Ev(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dv(n,t))return;e.uniform2uiv(this.addr,t),fv(n,t)}}function ey(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(dv(n,t))return;e.uniform3uiv(this.addr,t),fv(n,t)}}function ty(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dv(n,t))return;e.uniform4uiv(this.addr,t),fv(n,t)}}function ny(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ry(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ny(ev):E0,n.setTexture2D(t||a,i)}function iy(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||rv,i)}function ay(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ny(tv):iv,n.setTextureCube(t||a,i)}function oy(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||nv,i)}function sy(e){switch(e){case 5126:return mv;case 35664:return hv;case 35665:return gv;case 35666:return _v;case 35674:return vv;case 35675:return yv;case 35676:return bv;case 5124:case 35670:return xv;case 35667:case 35671:return Sv;case 35668:case 35672:return Cv;case 35669:case 35673:return wv;case 5125:return Tv;case 36294:return Ev;case 36295:return ey;case 36296:return ty;case 35678:case 36198:case 36298:case 36306:case 35682:return ry;case 35679:case 36299:case 36307:return iy;case 35680:case 36300:case 36308:case 36293:return ay;case 36289:case 36303:case 36311:case 36292:return oy}}function cy(e,t){e.uniform1fv(this.addr,t)}function ly(e,t){let n=uv(t,this.size,2);e.uniform2fv(this.addr,n)}function uy(e,t){let n=uv(t,this.size,3);e.uniform3fv(this.addr,n)}function dy(e,t){let n=uv(t,this.size,4);e.uniform4fv(this.addr,n)}function fy(e,t){let n=uv(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function py(e,t){let n=uv(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function my(e,t){let n=uv(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function hy(e,t){e.uniform1iv(this.addr,t)}function gy(e,t){e.uniform2iv(this.addr,t)}function _y(e,t){e.uniform3iv(this.addr,t)}function vy(e,t){e.uniform4iv(this.addr,t)}function yy(e,t){e.uniform1uiv(this.addr,t)}function by(e,t){e.uniform2uiv(this.addr,t)}function xy(e,t){e.uniform3uiv(this.addr,t)}function Sy(e,t){e.uniform4uiv(this.addr,t)}function Cy(e,t,n){let r=this.cache,i=t.length,a=pv(n,i),o;dv(r,a)||(e.uniform1iv(this.addr,a),fv(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ny(ev):E0;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function wy(e,t,n){let r=this.cache,i=t.length,a=pv(n,i);dv(r,a)||(e.uniform1iv(this.addr,a),fv(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||rv,a[e])}function Ty(e,t,n){let r=this.cache,i=t.length,a=pv(n,i),o;dv(r,a)||(e.uniform1iv(this.addr,a),fv(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ny(tv):iv;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Ey(e,t,n){let r=this.cache,i=t.length,a=pv(n,i);dv(r,a)||(e.uniform1iv(this.addr,a),fv(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||nv,a[e])}function e2(e){switch(e){case 5126:return cy;case 35664:return ly;case 35665:return uy;case 35666:return dy;case 35674:return fy;case 35675:return py;case 35676:return my;case 5124:case 35670:return hy;case 35667:case 35671:return gy;case 35668:case 35672:return _y;case 35669:case 35673:return vy;case 5125:return yy;case 36294:return by;case 36295:return xy;case 36296:return Sy;case 35678:case 36198:case 36298:case 36306:case 35682:return Cy;case 35679:case 36299:case 36307:return wy;case 35680:case 36300:case 36308:case 36293:return Ty;case 36289:case 36303:case 36311:case 36292:return Ey}}var t2=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sy(t.type)}},n2=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=e2(t.type)}},r2=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},i2=/(\w+)(\])?(\[|\.)?/g;function a2(e,t){e.seq.push(t),e.map[t.id]=t}function o2(e,t,n){let r=e.name,i=r.length;for(i2.lastIndex=0;;){let a=i2.exec(r),o=i2.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){a2(n,l===void 0?new t2(s,e,t):new n2(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new r2(s),a2(n,e)),n=e}}}var s2=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);o2(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function c2(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var l2=37297,u2=0;function d2(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var f2=new tr;function p2(e){ar._getMatrix(f2,ar.workingColorSpace,e);let t=`mat3( ${f2.elements.map(e=>e.toFixed(4))} )`;switch(ar.getTransfer(e)){case _t:return[t,`LinearTransferOETF`];case vt:return[t,`sRGBTransferOETF`];default:return on(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function m2(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+d2(e.getShaderSource(t),r)}return i}var h2={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},g2=new z;function _2(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function v2(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function y2(e){return e!==``}function b2(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function x2(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var S2=/^[ \t]*#include +<([\w\d./]+)>/gm;function C2(e){return e.replace(S2,w2)}function w2(e,t){let n=d1[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return C2(n)}var T2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function E2(e){return e.replace(T2,e4)}function e4(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function t4(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var n4={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},r4={302:`ENVMAP_MODE_REFRACTION`},i4={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function a4(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return n4[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:r4[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:i4[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(y2).join(`
`),p=_2(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(y2).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(y2).join(`
`)).length>0&&(g+=`
`)):(h=[t4(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(y2).join(`
`),g=[t4(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:d1.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=h2[t];return n===void 0?(on(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,d1.colorspace_pars_fragment,function(e,t){let n=p2(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ar.getLuminanceCoefficients(g2),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${g2.x.toFixed(4)}, ${g2.y.toFixed(4)}, ${g2.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(y2).join(`
`)),o=C2(o),o=b2(o,n),o=x2(o,n),s=C2(s),s=b2(s,n),s=x2(s,n),o=E2(o),s=E2(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=c2(i,i.VERTEX_SHADER,v),x=c2(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=m2(i,b,`vertex`),n=m2(i,x,`fragment`);sn(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):on(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new s2(i,m),w=v2(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,l2)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=u2++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var o4=0,s4=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new c4(e),t.set(e,n)),n}},c4=class{constructor(e){this.id=o4++,this.code=e,this.usedTimes=0}};function l4(e,t,n,r,i,a){let o=new ai,s=new s4,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&on(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=C1[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ee=!!i.map,F=!!i.matcap,te=!!x,ne=te&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,et=_e&&!!i.sheenRoughnessMap,tt=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=ve&&!!i.transmissionMap,at=ve&&!!i.thicknessMap,ot=!!i.gradientMap,I=!!i.alphaMap,st=i.alphaTest>0,ct=!!i.alphaHash,lt=!!i.extensions,L=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(L=e.toneMapping);let ut=ne?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,dt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ar.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:F,envMap:te,envMapMode:te&&x.mapping,envMapPMREM:ne,envMapMaxLod:ne?ut.length-1:null,envMapSize:ne?ut[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:tt,specularColorMap:nt,specularIntensityMap:rt,transmission:ve,transmissionMap:it,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:I,alphaTest:st,alphaHash:ct,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:nt&&p(i.specularColorMap.channel),specularIntensityMapUv:rt&&p(i.specularIntensityMap.channel),transmissionMapUv:it&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:I&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ee||I),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:L,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&ar.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&ar.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:lt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(lt&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=C1[t];n=th.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new a4(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function u4(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function d4(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function f4(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function p4(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||d4),r.length>1&&r.sort(t||f4),i.length>1&&i.sort(t||f4)}}}function m4(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new p4,e.set(t,[i])):n>=r.length?(i=new p4,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function h4(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new B};break;case`SpotLight`:n={position:new z,direction:new z,color:new B,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new B,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new B,groundColor:new B};break;case`RectAreaLight`:n={color:new B,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}function g4(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var _4=0;function v4(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function y4(e){let t=new h4,n=g4(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,a=new xr,o=new xr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(v4);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=H.LTC_FLOAT_1,r.rectAreaLTC2=H.LTC_FLOAT_2):(r.rectAreaLTC1=H.LTC_HALF_1,r.rectAreaLTC2=H.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=_4++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function b4(e){let t=new y4(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function x4(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new b4(e),t.set(n,[a])):r>=i.length?(a=new b4(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var S4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C4=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,w4=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],T4=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],E4=new xr,e3=new z,t3=new z;function n3(e,t,n){let r=new tu,i=new R,a=new R,s=new gr,c=new uh,u=new dh,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new ih({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:S4,fragmentShader:C4}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new ns;g.setAttribute(`position`,new po(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Tc(g,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,c){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(on(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){on(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let g=p.getFrameExtents();i.multiply(g),a.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(a.x=Math.floor(f/g.x),i.x=a.x*g.x,p.mapSize.x=a.x),i.y>f&&(a.y=Math.floor(f/g.y),i.y=a.y*g.y,p.mapSize.y=a.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){on(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new vr(i.x,i.y,{format:M,type:y,minFilter:l,magFilter:l,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new bd(i.x,i.y,v),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=O,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o}else d.isPointLight?(p.map=new f1(i.x),p.map.depthTexture=new xd(i.x,_)):(p.map=new vr(i.x,i.y),p.map.depthTexture=new bd(i.x,i.y,_)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=O,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=l,p.map.depthTexture.magFilter=l):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,c);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:c.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),e3.setFromMatrixPosition(d.matrixWorld),e.position.copy(e3),t3.copy(e.position),t3.add(w4[t]),e.up.copy(T4[t]),e.lookAt(t3),e.updateMatrixWorld(),n.makeTranslation(-e3.x,-e3.y,-e3.z),E4.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(E4,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,c,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,c),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new vr(i.x,i.y,{format:M,type:y}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function r3(e,t){let n=new function(){let t=!1,n=new gr,r=null,i=new gr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=un[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new B(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),te=new gr().fromArray(ee),ne=new gr().fromArray(F);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),ae(e.CULL_FACE),le(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:sn(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:sn(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:sn(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:sn(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:oe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){sn(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){sn(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){sn(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){sn(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){sn(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){sn(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){sn(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){sn(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){sn(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){sn(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new B(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function i3(e,t,n,f,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new R,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):en(`canvas`)}function D(e,t,n){let r=1,i=nt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),on(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&on(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function A(t){e.generateMipmap(t)}function j(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];on(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||on(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?_t:ar.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function N(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,on(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function P(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function te(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,te),F(e),ae(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ie(e){e.removeEventListener(`dispose`,ne),F(e),se(e)}function ae(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&oe(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function oe(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function se(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&re(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let ce=0;function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(t,r){let i=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&i.__version!==t.version){let e=t.image;if(e===null)on(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)on(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(i,t,r);return}}else t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,i.__webglTexture,e.TEXTURE0+r)}function de(t,r){let i=f.get(t);t.version>0&&i.__version!==t.version?be(i,t,r):n.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture,e.TEXTURE0+r)}let fe={[r]:e.REPEAT,[i]:e.CLAMP_TO_EDGE,[a]:e.MIRRORED_REPEAT},pe={[o]:e.NEAREST,[s]:e.NEAREST_MIPMAP_NEAREST,[c]:e.NEAREST_MIPMAP_LINEAR,[l]:e.LINEAR,[u]:e.LINEAR_MIPMAP_NEAREST,[d]:e.LINEAR_MIPMAP_LINEAR},me={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function he(n,r){let i=r.magFilter,a=r.minFilter;if(r.type===1015&&r.format!==1026&&r.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((i!==1003||a!==1003&&a!==1004)&&cn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),i=o,a=a!==1003&&a!==1006&&r.mipmaps.length>0?s:o),e.texParameteri(n,e.TEXTURE_WRAP_S,fe[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,fe[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,fe[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,pe[i]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,pe[a]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,me[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||f.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,p.getMaxAnisotropy())),f.get(r).__currentAnisotropy=r.anisotropy}}}function ge(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te),ee(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=le(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&oe(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=_e(n.start,r.width,4),c=_e(t.start,r.width,4);n.start<=i+1&&a===c&&_e(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ye(t,r,i){let a=e.TEXTURE_2D;(r.isDataArrayTexture||r.isCompressedArrayTexture)&&(a=e.TEXTURE_2D_ARRAY),r.isData3DTexture&&(a=e.TEXTURE_3D);let o=ge(t,r),s=r.source;n.bindTexture(a,t.__webglTexture,e.TEXTURE0+i);let c=f.get(s);if(s.version!==c.__version||o===!0){if(n.activeTexture(e.TEXTURE0+i),!(typeof ImageBitmap<`u`&&r.image instanceof ImageBitmap)){let t=ar.getPrimaries(ar.workingColorSpace),i=r.colorSpace===``?null:ar.getPrimaries(r.colorSpace),a=r.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment);let l=D(r.image,!1,p.maxTextureSize);l=tt(r,l);let u=m.convert(r.format,r.colorSpace),d=m.convert(r.type),f=M(r.internalFormat,u,d,r.normalized,r.colorSpace,r.isVideoTexture);he(a,r);let h,g=r.mipmaps,_=r.isVideoTexture!==!0,v=c.__version===void 0||o===!0,y=s.dataReady,x=P(r,l);if(r.isDepthTexture)f=N(r.format===k,r.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,f,l.width,l.height):n.texImage2D(e.TEXTURE_2D,0,f,l.width,l.height,0,u,d,null));else if(r.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,d,h.data):n.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,u,d,h.data);r.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,f,l.width,l.height),y&&ve(r,l,u,d)):n.texImage2D(e.TEXTURE_2D,0,f,l.width,l.height,0,u,d,l.data)}else if(r.isCompressedTexture){if(r.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,l.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],r.format!==1023){if(u!==null){if(_){if(y){if(r.layerUpdates.size>0){let i=s1(h.width,h.height,r.format,r.type);for(let a of r.layerUpdates){let r=h.data.subarray(a*i/h.data.BYTES_PER_ELEMENT,(a+1)*i/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,u,r)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,l.depth,u,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,l.depth,0,h.data,0,0)}else on(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,l.depth,u,d,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,l.depth,0,u,d,h.data);r.layerUpdates.size>0&&r.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],r.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,d,h.data):n.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,u,d,h.data):u===null?on(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,h.data)}}else if(r.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,l.width,l.height,l.depth),y){if(r.layerUpdates.size>0){let t=s1(l.width,l.height,r.format,r.type);for(let i of r.layerUpdates){let r=l.data.subarray(i*t/l.data.BYTES_PER_ELEMENT,(i+1)*t/l.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,l.width,l.height,1,u,d,r)}r.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,l.width,l.height,l.depth,u,d,l.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,f,l.width,l.height,l.depth,0,u,d,l.data)}else if(r.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,f,l.width,l.height,l.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,l.width,l.height,l.depth,u,d,l.data)):n.texImage3D(e.TEXTURE_3D,0,f,l.width,l.height,l.depth,0,u,d,l.data);else if(r.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,f,l.width,l.height);else{let t=l.width,r=l.height;for(let i=0;i<x;i++)n.texImage2D(e.TEXTURE_2D,i,f,t,r,0,u,d,null),t>>=1,r>>=1}}}else if(r.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),l.hasAttribute(`drawable`)||l.setAttribute(`drawable`,``),l.parentNode!==i){i.appendChild(l),b.add(r),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(l)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let o=Math.ceil(a.width),s=Math.ceil(a.height);if(o===0||s===0)return;(v||t.__width!==o||t.__height!==s)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,o,s,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=o,t.__height=s),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,l,{width:o,height:s}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=nt(g[0]);n.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,u,d,h):n.texImage2D(e.TEXTURE_2D,t,f,u,d,h);r.generateMipmaps=!1}else if(_){if(v){let t=nt(l);n.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,u,d,l)}else n.texImage2D(e.TEXTURE_2D,0,f,u,d,l);O(r)&&r.mipmapsAutoUpdate===!0&&A(a),c.__version=s.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function be(t,r,i){if(r.image.length!==6)return;let a=ge(t,r),o=r.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+i);let s=f.get(o);if(o.version!==s.__version||a===!0){n.activeTexture(e.TEXTURE0+i);let t=ar.getPrimaries(ar.workingColorSpace),c=r.colorSpace===``?null:ar.getPrimaries(r.colorSpace),l=r.colorSpace===``||t===c?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=r.isCompressedTexture||r.image[0].isCompressedTexture,d=r.image[0]&&r.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!u&&!d?f[e]=D(r.image[e],!0,p.maxCubemapSize):f[e]=d?r.image[e].image:r.image[e],f[e]=tt(r,f[e]);let h=f[0],g=m.convert(r.format,r.colorSpace),_=m.convert(r.type),v=M(r.internalFormat,g,_,r.normalized,r.colorSpace),y=r.isVideoTexture!==!0,b=s.__version===void 0||a===!0,x=o.dataReady,S=P(r,h),C;if(he(e.TEXTURE_CUBE_MAP,r),r.isDepthTexture){if(v=N(r.format===k,r.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let i=0;i<C.length;i++){let a=C[i];r.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,g,_,a.data):g===null?on(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,a.data)}}}else{if(C=r.mipmaps,y&&b){C.length>0&&S++;let t=nt(f[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(d){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(r)&&r.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),s.__version=o.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function xe(t,r,i,a,o,s){let c=m.convert(i.format,i.colorSpace),l=m.convert(i.type),u=M(i.internalFormat,c,l,i.normalized,i.colorSpace),d=f.get(r),p=f.get(i);if(p.__renderTarget=r,!d.__hasExternalTextures){let t=Math.max(1,r.width>>s),i=Math.max(1,r.height>>s);o===e.TEXTURE_3D||o===e.TEXTURE_2D_ARRAY?n.texImage3D(o,s,u,t,i,r.depth,0,c,l,null):n.texImage2D(o,s,u,t,i,0,c,l,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),et(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,a,o,p.__webglTexture,0,Ee(r)):(o===e.TEXTURE_2D||o>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&o<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,a,o,p.__webglTexture,s),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=N(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;et(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=M(a.internalFormat,o,s,a.normalized,a.colorSpace);et(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ce(t,r,i){let a=r.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(r.depthTexture&&r.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let o=f.get(r.depthTexture);o.__renderTarget=r;let s=a?r.depthTexture.image[0]:r.depthTexture.image;o.__webglTexture&&s.width===r.width&&s.height===r.height||(s.width=r.width,s.height=r.height,r.depthTexture.needsUpdate=!0),a?de(r.depthTexture,0):ue(r.depthTexture,0);let c=o.__webglTexture,l=Ee(r),u=a?e.TEXTURE_CUBE_MAP_POSITIVE_X+i:e.TEXTURE_2D,d=r.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(r.depthTexture.format===1026)et(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,d,u,c,0,l):e.framebufferTexture2D(e.FRAMEBUFFER,d,u,c,0);else if(r.depthTexture.format===1027)et(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,d,u,c,0,l):e.framebufferTexture2D(e.FRAMEBUFFER,d,u,c,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function we(t){let r=f.get(t),i=t.isWebGLCubeRenderTarget===!0;if(r.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(r.__depthDisposeCallback&&r.__depthDisposeCallback(),e){let t=()=>{delete r.__boundDepthTexture,delete r.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),r.__depthDisposeCallback=t}r.__boundDepthTexture=e}if(t.depthTexture&&!r.__autoAllocateDepthBuffer){if(i)for(let e=0;e<6;e++)Ce(r.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ce(r.__webglFramebuffer[0],t,0):Ce(r.__webglFramebuffer,t,0)}else if(i){r.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[i]),r.__webglDepthbuffer[i]===void 0)r.__webglDepthbuffer[i]=e.createRenderbuffer(),Se(r.__webglDepthbuffer[i],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=r.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer===void 0)r.__webglDepthbuffer=e.createRenderbuffer(),Se(r.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=r.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,i)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Te=[];function Ee(e){return Math.min(p.maxSamples,e.samples)}function et(e){let n=f.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function tt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ar.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&on(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):sn(`WebGLTextures: Unsupported texture color space:`,n)),t}function nt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ce;return e>=p.maxTextures&&on(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),ce+=1,e},this.resetTextureUnits=function(){ce=0},this.getTextureUnits=function(){return ce},this.setTextureUnits=function(e){ce=e},this.setTexture2D=ue,this.setTexture2DArray=function(t,r){let i=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?ye(i,t,r):(t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,i.__webglTexture,e.TEXTURE0+r))},this.setTexture3D=function(t,r){let i=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?ye(i,t,r):n.bindTexture(e.TEXTURE_3D,i.__webglTexture,e.TEXTURE0+r)},this.setTextureCube=de,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&xe(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&we(t)},this.setupRenderTarget=function(t){let r=t.texture,i=f.get(t),a=f.get(r);t.addEventListener(`dispose`,ne),ee(t);let o=t.textures,s=t.isWebGLCubeRenderTarget===!0,c=o.length>1;if(c||(a.__webglTexture===void 0&&(a.__webglTexture=e.createTexture()),a.__version=r.version,h.memory.textures++),s){i.__webglFramebuffer=[];for(let t=0;t<6;t++)if(r.mipmaps.length>0){i.__webglFramebuffer[t]=[];for(let n=0;n<r.mipmaps.length;n++)i.__webglFramebuffer[t][n]=e.createFramebuffer()}else i.__webglFramebuffer[t]=e.createFramebuffer()}else{if(r.mipmaps.length>0){i.__webglFramebuffer=[];for(let t=0;t<r.mipmaps.length;t++)i.__webglFramebuffer[t]=e.createFramebuffer()}else i.__webglFramebuffer=e.createFramebuffer();if(c)for(let t=0,n=o.length;t<n;t++){let n=f.get(o[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&et(t)===!1){i.__webglMultisampledFramebuffer=e.createFramebuffer(),i.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,i.__webglMultisampledFramebuffer);for(let n=0;n<o.length;n++){let r=o[n];i.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,i.__webglColorRenderbuffer[n]);let a=m.convert(r.format,r.colorSpace),s=m.convert(r.type),c=M(r.internalFormat,a,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=Ee(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,i.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(i.__webglDepthRenderbuffer=e.createRenderbuffer(),Se(i.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(s){n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture),he(e.TEXTURE_CUBE_MAP,r);for(let n=0;n<6;n++)if(r.mipmaps.length>0)for(let a=0;a<r.mipmaps.length;a++)xe(i.__webglFramebuffer[n][a],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,a);else xe(i.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(r)?A(e.TEXTURE_CUBE_MAP):r.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}else if(c){for(let r=0,a=o.length;r<a;r++){let a=o[r],s=f.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),he(c,a),xe(i.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+r,c,0),O(a)&&A(c)}n.unbindTexture()}else{let o=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(o=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(o,a.__webglTexture),he(o,r),r.mipmaps.length>0)for(let n=0;n<r.mipmaps.length;n++)xe(i.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,o,n);else xe(i.__webglFramebuffer,t,r,e.COLOR_ATTACHMENT0,o,0);O(r)?A(o):r.mipmaps.length>0&&e.texParameteri(o,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&we(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let r=0,i=t.length;r<i;r++){let i=t[r];if(O(i)&&i.mipmapsAutoUpdate===!0){let t=j(e),r=f.get(i).__webglTexture;n.bindTexture(t,r),A(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(et(t)===!1){let r=t.textures,i=t.width,a=t.height,o=e.COLOR_BUFFER_BIT,s=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,c=f.get(t),l=r.length>1;if(l)for(let t=0;t<r.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,c.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,c.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglFramebuffer);for(let n=0;n<r.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(o|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(o|=e.STENCIL_BUFFER_BIT)),l){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,c.__webglColorRenderbuffer[n]);let t=f.get(r[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,i,a,0,0,i,a,o,e.NEAREST),_===!0&&(Te.length=0,Te.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Te.push(s),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Te))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),l)for(let t=0;t<r.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,c.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,c.__webglColorRenderbuffer[t]);let i=f.get(r[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,i,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=et,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}C.clear(),b.clear()}}function a3(e,t){return{convert:function(n,r=``){let i,a=ar.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var o3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s3=`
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

}`,c3=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Sd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ih({vertexShader:o3,fragmentShader:s3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tc(new hm(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},l3=class extends dn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new c3,v={},y=t.getContextAttributes(),b=null,x=null,C=[],w=[],T=new R,E=null,A=null,j=new s_;j.viewport=new gr;let M=new s_;M.viewport=new gr;let N=[j,M],P=new C_,ee=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Ei,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Ei,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Ei,C[e]=t),t.getHandSpace()};function te(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,ne),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ee=null,F=null,g.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,d=null,u=null,r=null,x=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&on(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&on(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?p:d},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,ne),r.addEventListener(`inputsourceschange`,re),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?k:O,a=y.stencil?S:_);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new vr(d.textureWidth,d.textureHeight,{format:D,type:f,depthTexture:new bd(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new vr(p.framebufferWidth,p.framebufferHeight,{format:D,type:f,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(ee!==P.near||F!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),ee=P.near,F=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;ie(P,i);for(let e=0;e<a.length;e++)ie(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ae(e,P,i)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=hn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(d!==null||p!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let oe=null,se=new l1;se.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=N[n];o===void 0&&(o=new s_,o.layers.enable(n),o.viewport=new gr,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Sd,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},u3=new xr,d3=new tr;d3.set(-1,0,0,0,1,0,0,0,1);function f3(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(u3.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(d3),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,eh(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function p3(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?on(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):on(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var m3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),h3=null;function g3(){return h3===null&&(h3=new fl(m3,16,16,M,y),h3.name=`DFG_LUT`,h3.minFilter=l,h3.magFilter=l,h3.wrapS=i,h3.wrapT=i,h3.generateMipmaps=!1,h3.needsUpdate=!0),h3}var _3=class{constructor(e={}){let{canvas:t=tn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:m=f}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);g=n.getContextAttributes().alpha}else g=a;let v=m,C=new Set([P,N,j]),w=new Set([f,_,h,S,b,x]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,k=null,A=[],M=[],ee=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,te=!1,ne=null,re=null,ie=null,ae=null;this._outputColorSpace=ht;let oe=0,se=0,ce=null,le=-1,ue=null,de=new gr,fe=new gr,pe=null,me=new B(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new gr(0,0,ge,_e),Se=new gr(0,0,ge,_e),Ce=!1,we=new tu,Te=new ru,Ee=!1,et=!1,tt=new xr,nt=new z,rt=new gr,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ot(){return ce===null?ve:1}let I=n;function st(e,n){return t.getContext(e,n)}let ct,lt,L,ut,dt,ft,pt,mt,gt,_t,vt,yt,bt,xt,Ct,wt,Tt,Et,en,nn,an,cn,un;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,pn,!1),t.addEventListener(`webglcontextrestored`,mn,!1),t.addEventListener(`webglcontextcreationerror`,hn,!1),I===null){let t=`webgl2`;if((I=st(t,e))===null)throw st(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dn()}catch(e){throw t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),sn(`WebGLRenderer: `+e.message),e}function dn(){ct=new v0(I),ct.init(),an=new a3(I,ct),lt=new r0(I,ct,e,an),L=new r3(I,ct),lt.reversedDepthBuffer&&p&&L.buffers.depth.setReversed(!0),re=I.createFramebuffer(),ie=I.createFramebuffer(),ae=I.createFramebuffer(),ut=new x0(I),dt=new u4,ft=new i3(I,ct,L,dt,lt,an,ut),pt=new _0(F),mt=new u1(I),cn=new t0(I,mt),gt=new y0(I,mt,ut,cn),_t=new C0(I,gt,mt,cn,ut),Et=new S0(I,lt,ft),Ct=new i0(dt),vt=new l4(F,pt,ct,lt,cn,Ct),yt=new f3(F,dt),bt=new m4,xt=new x4(ct),Tt=new e0(F,pt,L,_t,g,s),wt=new n3(F,_t,lt),un=new p3(I,ut,lt,L),en=new n0(I,ct,ut),nn=new b0(I,ct,ut),ut.programs=vt.programs,F.capabilities=lt,F.extensions=ct,F.properties=dt,F.renderLists=bt,F.shadowMap=wt,F.state=L,F.info=ut}v!==1009&&(ee=new T0(v,t.width,t.height,o,r,i));let fn=new l3(F,I);this.xr=fn,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&e!==ve&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){fn.isPresenting?on(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ee!==null&&ee.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ee!==null&&ee.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(v===1009)sn(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){on(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ee.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),L.viewport(de.copy(xe).multiplyScalar(ot()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),L.scissor(fe.copy(Se).multiplyScalar(ot()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){L.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ce!==null){let t=ce.texture.format;e=C.has(t)}if(e){let e=ce.texture.type,t=w.has(e),n=Tt.getClearColor(),r=Tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,I.clearBufferuiv(I.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,I.clearBufferiv(I.COLOR,0,E))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ne=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),ee!==null&&ee.dispose(),Tt.dispose(),bt.dispose(),xt.dispose(),ft.dispose(),dt.dispose(),pt.dispose(),_t.dispose(),gt.dispose(),cn.dispose(),un.dispose(),vt.dispose(),fn.dispose(),fn.removeEventListener(`sessionstart`,yn),fn.removeEventListener(`sessionend`,bn),xn.stop()};function pn(e){e.preventDefault(),rn(`WebGLRenderer: Context Lost.`),te=!0}function mn(){rn(`WebGLRenderer: Context Restored.`),te=!1;let e=ut.autoReset,t=wt.enabled,n=wt.autoUpdate,r=wt.needsUpdate,i=wt.type;dn(),ut.autoReset=e,wt.enabled=t,wt.autoUpdate=n,wt.needsUpdate=r,wt.type=i}function hn(e){sn(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gn(e){let t=e.target;t.removeEventListener(`dispose`,gn),function(e){(function(e){let t=dt.get(e).programs;t!==void 0&&(t.forEach(function(e){vt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&vt.releaseShaderCache(e)})(e),dt.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=it);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ir(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=gt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;cn.setup(i,r,s,n,c);let h,g=en;if(c!==null&&(h=mt.get(c),(g=nn).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*ot()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*ot()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(ct.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?mt.get(c).bytesPerElement:1,o=dt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function _n(e,t,n,r){ne!==null&&e.isNodeMaterial&&ne.setObject(r,e),Ee===!0&&Ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,er(e,t,r),e.side=0,e.needsUpdate=!0,er(e,t,r),e.side=2):er(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ne!==null&&ne.renderStart(e,t,n),k=xt.get(n),k.init(t),M.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),ne!==null&&ne.updateLights(k.state.lightsArray),et=this.localClippingEnabled,(Ee=Ct.init(this.clippingPlanes,et))===!0&&Ct.setGlobalState(this.clippingPlanes,t),ne!==null&&wt.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_n(o,n,t,e),r.add(o)}else _n(i,n,t,e),r.add(i)}}),k=M.pop(),ne!==null&&ne.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=dt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ct.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vn=null;function yn(){xn.stop()}function bn(){xn.start()}let xn=new l1;xn.setAnimationLoop(function(e){vn&&vn(e)}),typeof self<`u`&&xn.setContext(self),this.setAnimationLoop=function(e){vn=e,fn.setAnimationLoop(e),e===null?xn.stop():xn.start()},fn.addEventListener(`sessionstart`,yn),fn.addEventListener(`sessionend`,bn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){sn(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;ne!==null&&ne.renderStart(e,t);let n=fn.enabled===!0&&fn.isPresenting===!0,r=ee!==null&&(ce===null||n)&&ee.begin(F,ce);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),fn.enabled===!0&&fn.isPresenting===!0&&(ee===null||ee.isCompositing()===!1)&&(fn.cameraAutoUpdate===!0&&fn.updateCamera(t),t=fn.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,ce),k=xt.get(e,M.length),k.init(t),k.state.textureUnits=ft.getTextureUnits(),M.push(k),tt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(tt,St,t.reversedDepth),et=this.localClippingEnabled,Ee=Ct.init(this.clippingPlanes,et),O=bt.get(e,A.length),O.init(),A.push(O),this.info.render.frame++,fn.enabled===!0&&fn.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&Sn(e,t,-1/0,F.sortObjects)}Sn(e,t,0,F.sortObjects),O.finish(),ne!==null&&ne.updateLights(k.state.lightsArray),F.sortObjects===!0&&O.sort(ye,be),(at=fn.enabled===!1||fn.isPresenting===!1||fn.hasDepthSensing()===!1)&&Tt.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&Ct.beginShadows();let i=k.state.shadowsArray;if(wt.render(i,e,t),Ee===!0&&Ct.endShadows(),(r&&ee.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wn(n,r,e,i[t]);at&&Tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Cn(O,e,n,n.viewport)}}else r.length>0&&wn(n,r,e,t),at&&Tt.render(e),Cn(O,e,t)}ce!==null&&se===0&&(ft.updateMultisampleRenderTarget(ce),ft.updateRenderTargetMipmap(ce)),r&&ee.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),cn.resetDefaultState(),le=-1,ue=null,M.pop(),M.length>0?(k=M[M.length-1],ft.setTextureUnits(k.state.textureUnits),Ee===!0&&Ct.setGlobalState(F.clippingPlanes,k.state.camera)):k=null,A.pop(),O=A.length>0?A[A.length-1]:null,ne!==null&&ne.renderEnd()};function Sn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&rt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(tt);let i=_t.update(e),a=e.material;a.visible&&O.push(e,i,a,n,rt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=_t.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),rt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),rt.copy(e.boundingSphere.center)),rt.applyMatrix4(e.matrixWorld).applyMatrix4(tt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,rt.z,s,t)}}else a.visible&&O.push(e,i,a,n,rt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Sn(i[e],t,n,r)}function Cn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Ee===!0&&Ct.setGlobalState(F.clippingPlanes,n),r&&L.viewport(de.copy(r)),i.length>0&&R(i,t,n),a.length>0&&R(a,t,n),o.length>0&&R(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function wn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=ct.has(`EXT_color_buffer_half_float`)||ct.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new vr(1,1,{generateMipmaps:!0,type:e?y:f,minFilter:d,samples:Math.max(4,lt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ar.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),c=F.getActiveCubeFace(),l=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(me),(he=F.getClearAlpha())<1&&F.setClearColor(0xffffff,.5),F.clear(),at&&Tt.render(n);let u=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Ee===!0&&Ct.setGlobalState(F.clippingPlanes,r),R(e,n,r),ft.updateMultisampleRenderTarget(a),ft.updateRenderTargetMipmap(a),ct.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ft.updateMultisampleRenderTarget(a),ft.updateRenderTargetMipmap(a))}F.setRenderTarget(s,c,l),F.setClearColor(me,he),p!==void 0&&(r.viewport=p),F.toneMapping=u}function R(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tn(o,t,n,s,l,c)}}function Tn(e,t,n,r,i,a){ne!==null&&i.isNodeMaterial&&ne.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function En(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function er(e,t,n){t.isScene!==!0&&(t=it);let r=dt.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=vt.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=vt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=pt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return rr(e,s),d}else s.uniforms=vt.getUniforms(e),ne!==null&&e.isNodeMaterial&&ne.build(e,n,s),e.onBeforeCompile(s,F),d=vt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ct.uniform),rr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=En(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function tr(e,t,n,r,i){let a=dt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=er(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function nr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=s2.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function rr(e,t){let n=dt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ir(e,t,n,r,i){t.isScene!==!0&&(t=it),ft.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ce===null?F.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:ar.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=pt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(h=F.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=dt.get(r),y=k.state.lights;if(Ee===!0&&(et===!0||e!==ue)){let t=e===ue&&r.id===le;Ct.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ct.numPlanes||v.numIntersection!==Ct.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===En(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?tr(r,t,i,s,h):er(r,t,i),ne&&r.isNodeMaterial&&ne.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(L.useProgram(S.program)&&(T=w=C=!0),r.id!==le&&(le=r.id,w=!0),C||ue!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(I,`projectionMatrix`,e.projectionMatrix),E.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(I,nt.setFromMatrixPosition(e.matrixWorld)),lt.logarithmicDepthBuffer&&E.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(I,`sunShadowMap`,y.state.sunShadowMap,ft),y.state.directionalShadowMap.length>0&&E.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,ft),y.state.spotShadowMap.length>0&&E.setValue(I,`spotShadowMap`,y.state.spotShadowMap,ft),y.state.pointShadowMap.length>0&&E.setValue(I,`pointShadowMap`,y.state.pointShadowMap,ft)),i.isSkinnedMesh){E.setOptional(I,i,`bindMatrix`),E.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(I,`boneTexture`,e.boneTexture,ft))}i.isBatchedMesh&&(E.setOptional(I,i,`batchingTexture`),E.setValue(I,`batchingTexture`,i._matricesTexture,ft),E.setOptional(I,i,`batchingIdTexture`),E.setValue(I,`batchingIdTexture`,i._indirectTexture,ft),E.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(I,`batchingColorTexture`,i._colorsTexture,ft));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Et.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=g3()),w){if(E.setValue(I,`toneMappingExposure`,F.toneMappingExposure),v.needsLights&&or(O,T),a&&r.fog===!0&&yt.refreshFogUniforms(O,a),yt.refreshMaterialUniforms(O,r,ve,_e,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}s2.upload(I,nr(v),O,ft)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(s2.upload(I,nr(v),O,ft),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(I,`center`,i.center),E.setValue(I,`modelViewMatrix`,i.modelViewMatrix),E.setValue(I,`normalMatrix`,i.normalMatrix),E.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];un.update(n,S),un.bind(n,S)}}return S}function or(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(e,t,n){let r=dt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),dt.get(e.texture).__webglTexture=t,dt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=dt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ce=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=dt.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,L.viewport(de),L.scissor(fe),L.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)ft.setupRenderTarget(e);else if(o.__hasExternalTextures)ft.rebindTextures(e,dt.get(e.texture).__webglTexture,dt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&dt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ft.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=dt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ft.useMultisampledRTT(e)===!1?dt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).round(),fe.copy(Se).multiplyScalar(ve).round(),pe=Ce;if(n!==0&&(r=re),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(de),L.scissor(fe),L.setScissorTest(pe),i){let r=dt.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=dt.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=dt.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}le=-1};function sr(e){let t=dt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=lt.textureFormatReadable(e.format),t.__typeReadable=lt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){sn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=dt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=sr(o);if(u.__formatReadable===!1){sn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){sn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,an.convert(c),an.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=dt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=sr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,an.convert(u),an.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await ln(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ft.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=an.convert(t.format),_=an.convert(t.type),v;t.isData3DTexture?(ft.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ft.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(ft.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=dt.get(e),r=dt.get(t),h=dt.get(n.__renderTarget),g=dt.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,dt.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,dt.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||dt.has(e)){let n=dt.get(e),r=dt.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,ie),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){dt.get(e).__webglFramebuffer===void 0&&ft.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ft.setTextureCube(e,0):e.isData3DTexture?ft.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ft.setTexture2DArray(e,0):ft.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){oe=0,se=0,ce=null,L.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return St}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ar._getDrawingBufferColorSpace(e),t.unpackColorSpace=ar._getUnpackColorSpace()}},v3=new z;function y3(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;v3.copy(t),v3[r]=0,v3.normalize();let l=.5*o/(o+s),u=1-v3.angleTo(e)/c;return Math.sign(v3[n])===1?u*l:s/(o+s)+l+l*(1-u)}var b3=class e extends Cd{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new z,c=new z,l=new z(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new z,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=y3(m,c,`z`,`y`,i,n),f[a+1]=1-y3(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-y3(m,c,`z`,`y`,i,n),f[a+1]=1-y3(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-y3(m,c,`x`,`z`,i,e),f[a+1]=y3(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-y3(m,c,`x`,`z`,i,e),f[a+1]=1-y3(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-y3(m,c,`x`,`y`,i,e),f[a+1]=1-y3(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=y3(m,c,`x`,`y`,i,e),f[a+1]=1-y3(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function x3(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ns;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=S3(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=S3(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function S3(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?v:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new po(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function C3(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function w3(e){function t(e,t,n,i=1,a=1){let o=document.createElement(`canvas`);o.width=e,o.height=t,n(o.getContext(`2d`),e,t);let s=new yd(o);return s.colorSpace=ht,s.wrapS=s.wrapT=r,s.repeat.set(i,a),s.anisotropy=4,s}function n(t,n,r,i){let a=t.getImageData(0,0,n,r);for(let t=0;t<a.data.length;t+=4){let n=(e()-.5)*i;for(let e=0;e<3;e++)a.data[t+e]+=n}t.putImageData(a,0,0)}function i(e,t,n){e.fillStyle=t,e.beginPath();for(let t=0;t<n.length;t+=2)e.lineTo(n[t],n[t+1]);e.closePath(),e.fill()}function a(t,r,i,a,o){let s=i/a,c=r/o;t.fillStyle=`#422526`,t.fillRect(0,0,r,i);for(let n=0;n<a;n++){let i=n*s,a=o>1?-c*e():0;for(let n=a;n<r;n+=c){let r=46+e()*12;t.fillStyle=`hsl(`+(21+e()*8)+`,44%,`+r+`%)`,t.fillRect(n,i,c-1.5,s-1.6),t.fillStyle=`#ffe29977`,t.fillRect(n,i,c,1);let a=e()*c,o=(e()-.5)*9;for(let r=0;r<s*.9;r++){let r=e()*c,l=Math.min(r+c*e(),c);t.beginPath();let u=6+e()*(s-14);for(let e=r;e<l;e+=5){let r=1.25*Math.sin(e*.043+u*.06),c=o*Math.exp(-((e-a)**2)/750)*Math.sin(u/s*Math.PI);t.lineTo(n+e,i+u+r+c)}t.strokeStyle=e()<.5?`#5f2d211f`:`#fcd89724`,t.lineWidth=e()*2+.4,t.stroke()}}}n(t,r,i,11)}return{floor:t(1536,1280,(...e)=>a(...e,30,4)),wood:t(768,432,(...e)=>a(...e,5,1)),rug:t(1152,840,function(e,t,r){let a=`#b73b42`,o=`#7d2637`,s=`#ffe1a4`,c=`#164353`,l=`#42817a`,u=`#e99d5d`,d=(t,n,r,a)=>i(e,a,[t-r,n,t,n-r,t+r,n,t,n+r]);function f(t,n,r,a,o){e.save(),e.translate(t,n);for(let t=0;t<8;t++)e.rotate(Math.PI/4),i(e,a,[-r*.22,r*.55,0,r,r*.22,r*.55,0,r*.24]);d(0,0,r*.34,o),e.restore()}for(let[n,i]of[[0,o],[6,s],[10,a],[24,u],[29,c],[84,s],[88,o],[103,u],[107,a]])e.fillStyle=i,e.fillRect(n,n,t-n*2,r-n*2);for(let e of[16,95,r-16,r-95])for(let n=16;n<t;n+=16)d(n,e,4,s);for(let e of[16,95,t-16,t-95])for(let t=16;t<r;t+=16)d(e,t,4,s);function p(e,t,n){let r=n%2;f(e,t,r?16:24,r?l:u,s),d(e,t,6,r?u:a)}for(let e=0;e<=20;e++)for(let n of[56,r-56])p(56+(t-112)*e/20,n,e);for(let e=1;e<14;e++)for(let n of[56,t-56])p(n,56+(r-112)*e/14,e);e.save(),e.beginPath(),e.rect(107,107,t-214,r-214),e.clip();for(let e=-4;e<=4;e++)for(let n=-5;n<=5;n++){let i=t/2+n*104,l=r/2+e*96;d(i,l,43,o),d(i,l,37,a),f(i,l,24,u,c),f(i+52,l+48,21,o,s)}for(let e of[107,t-107])for(let t of[107,r-107])d(e,t,181,s),d(e,t,172,l),d(e,t,155,c),f(e,t,120,u,a);e.translate(t*.5,r*.5),e.scale(1.38,1);for(let[t,n]of[[265,o],[255,s],[242,l],[224,c],[160,u],[152,o]]){let r=[];for(let e=0;e<32;e++){let n=e%2?t*.81:t;r.push(Math.cos(e*Math.PI/16)*n,Math.sin(e*Math.PI/16)*n)}i(e,n,r)}for(let t=0;t<16;t++)e.rotate(Math.PI/8),f(0,173,21,s,a);f(0,0,131,u,s),f(0,0,77,c,l),e.restore();for(let n=0;n<r;n+=3)e.fillStyle=`#ffd8ab20`,e.fillRect(0,n,t,1);n(e,t,r,29)}),paper:t(256,256,function(e,t,r){e.fillStyle=`#315455`,e.fillRect(0,0,t,r);for(let n=0;n<t;n+=16)e.fillStyle=`#16283248`,e.fillRect(n,0,4,r),e.fillStyle=`#d7e3bc14`,e.fillRect(n+4,0,1,r);for(let[t,n]of[[64,64],[192,192]])for(let r of[-1,1]){e.save(),e.translate(t,n),e.scale(r,1),e.strokeStyle=`#b5c89666`,e.lineWidth=2,e.beginPath(),e.moveTo(0,58),e.bezierCurveTo(32,32,63,-29,26,-18),e.bezierCurveTo(14,-12,32,14,34,-8),e.stroke();for(let t=0;t<4;t++)e.fillStyle=`#87a67c6b`,e.beginPath(),e.ellipse(8,18-t*18,5,16,.55,0,Math.PI*2),e.fill();e.restore()}n(e,t,r,7)},11,4),moonlight:t(512,512,function(e,t,n){e.transform(1,0,.37,1,16,16);let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`rgba(127,211,255,.52)`),r.addColorStop(.55,`rgba(103,173,255,.35)`),r.addColorStop(1,`rgba(79,142,255,0)`),e.fillStyle=r;for(let r=0;r<4;r++)for(let i=0;i<3;i++)e.filter=`blur(`+(3.5+i*3)+`px)`,e.fillRect(r*t*.142,i*n*.31,t*.132,n*.289)}),landscape:t(512,320,function(t,r,a){let o=t.createLinearGradient(0,0,0,a*.8);o.addColorStop(0,`#345264`),o.addColorStop(.64,`#f0a071`),o.addColorStop(1,`#ffe4a3`),t.fillStyle=o,t.fillRect(0,0,r,a);let s=.67*r,c=.245*a,l=t.createRadialGradient(s,c,0,s,c,.3*a);l.addColorStop(0,`#e1faffdd`),l.addColorStop(1,`#a4d5ff00`),t.fillStyle=l,t.fillRect(0,0,r,a),t.fillStyle=`#fffce1`,t.beginPath(),t.arc(s,c,a*.067,0,Math.PI*2),t.fill();for(let n=0;n<270;n++)t.fillStyle=e()<.5?`#ffffff`:`#9dddff99`,t.fillRect(e()*r,e()*a*.56,e()*2+1,2);function u(e,n,r,a,o){for(let s=0;s<6;s++){let c=n-r*(1-s*.116),l=r*(.062+s*.027);i(t,a,[e-l,c+r*.31,e,c,e+l,c+r*.31]),i(t,o,[e-l,c+r*.31,e,c,e+l*.75,c+r*.225,e+l*.13,c+r*.14])}}for(let t=0;t<140;t++){let n=t*r/140;u(n,a*.75,a*(.18+e()*.16+Math.sin(n/r*Math.PI*3)*.07),`#243971`,`#639bd6`)}t.fillStyle=`#adc7e9`,t.fillRect(0,a*.7,r,a*.3);for(let[e,n]of[[.33,.68],[.79,.72],[.54,.75]]){t.save(),t.translate(r*e,a*n),t.scale(a*.002,a*.002),t.fillStyle=`#252c53`,t.fillRect(-28,-58,7,30),t.fillRect(-38,-31,75,31),i(t,`#22284b`,[-43,-29,-12,-64,21,-64,44,-29]),i(t,`#d7eeff`,[-15,-64,21,-64,45,-29,12,-29]);for(let e=-29;e<=29;e+=14)t.fillStyle=`#ffc17a`,t.fillRect(e,-21,8,12);t.restore()}for(let[e,t]of[[.08,.75],[.2,.53],[.89,.59],[.98,.67],[.42,.24],[.69,.27]])u(e*r,a*.94,t*a,`#142857`,`#7fa9de`);n(t,r,a,27)}),plaid:t(256,256,function(e,t,r){e.fillStyle=`#b02a34`,e.fillRect(0,0,t,r);for(let n=0;n<2;n++){for(let[t,n,i]of[[0,90,`#103b39aa`],[12,6,`#16161aa8`],[72,6,`#16161aa8`],[40,6,`#ffdea6b0`],[155,4,`#ffca91c0`],[175,6,`#202647bf`]])e.fillStyle=i,e.fillRect(t,0,n,r);e.translate(t,0),e.rotate(Math.PI/2)}n(e,t,r,30)},3,3),glow:t(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);for(let[e,n]of[[0,1],[.14,.55],[.36,.2],[.68,.04],[1,0]])t.addColorStop(e,`rgba(255,255,255,`+n+`)`);e.fillStyle=t,e.fillRect(0,0,128,128)}),shade:t(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,`rgba(0,0,0,.91)`),t.addColorStop(.58,`rgba(0,0,0,.62)`),t.addColorStop(1,`rgba(0,0,0,0)`),e.fillStyle=t,e.fillRect(0,0,128,128)})}}function T3(e,t,n){let r=n?[n].flat():[];return function(n,i,a,o,s,c,l){let u=i-s/2,d=i+s/2,f=a-c/2;function p(i,a,d,m,h=0){if(a-i<1e-4||m-d<1e-4)return;let g=r[h];if(g){let e=Math.max(i,g.x-g.width/2),t=Math.min(a,g.x+g.width/2);if(e>=t||d>=g.top||m<=g.bottom)return p(i,a,d,m,h+1);p(i,e,d,m,h+1),p(t,a,d,m,h+1),p(e,t,d,g.bottom,h+1),p(e,t,g.top,m,h+1);return}let _=(i+a)/2,v=(d+m)/2;if(l){t(e,n,_,v,o,a-i,m-d,l);return}let y=new hm(a-i,m-d),{uv:b,position:x}=y.attributes;for(let e=0;e<b.count;e++)b.setXY(e,(_+x.getX(e)-u)/s,(v+x.getY(e)-f)/c);let S=new Tc(y,n);S.position.set(_,v,o),e.add(S)}p(u,d,f,a+c/2)}}var E3,e6=new hm;function t6(e,t,n,r,i,a){if(!E3){let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,256,146);for(let[e,t]of[[0,`#83bcff4a`],[.26,`#86ceff20`],[.27,`#c6f2ff4a`],[.34,`#c6f2ff49`],[.35,`#9bdaff18`],[.39,`#9bdaff18`],[.4,`#e1faff42`],[.42,`#e1faff41`],[.43,`#a8cdff16`],[1,`#87cbff38`]])n.addColorStop(e,t);t.fillStyle=n,t.fillRect(0,0,256,256);let r=new yd(e);r.colorSpace=ht,E3=new sc({map:r,transparent:!0,depthWrite:!1,side:2,toneMapped:!1}),E3.forceSinglePass=!0}let o=new Tc(e6,E3);o.position.set(t,n,r),o.scale.set(i,a,1),e.add(o)}function n6(){let e=1203,t=()=>(e=Math.imul(1664525,e)+0x3c6ef35f>>>0)/4294967296,n=w3(t),r=new wi,i=new wi,a=Math.PI,o=new Map,s=[],c=(e,t)=>new oh({color:e,roughness:.8,...t}),l=(e,t)=>new sc({color:e,toneMapped:!1,...t}),u=c(0xe4b565,{metalness:.43,roughness:.31}),d=[1132087,2318666,1194292,2781778],f=6762017,p=4464678,m=0x995639,h=0xe7d2ab,g=0xb72330,_=c(0xffffff,{map:n.plaid}),v=l(0xffffff,{map:n.glow,transparent:!0,blending:2,depthWrite:!1,vertexColors:!0}),y=l(0,{map:n.shade,transparent:!0,depthWrite:!1,opacity:.72}),b=new Map;function x(e,t,n,r,i=0){let a=new wi;return a.position.set(t,n,r),a.rotation.y=i,e.add(a),a}function S(e,t,n,r,i,a){n.isMaterial||(o.has(n)||o.set(n,c(n)),n=o.get(n));let s=new Tc(t,n);return s.position.set(r,i,a),e.add(s),s}function C(e,t){return b.has(e)||b.set(e,t()),b.get(e)}function w(e,t,n,r,i,a,o,s,c=0){let l=S(e,c?new b3(a,o,s,2,c):C(`box`,()=>new Cd),t,n,r,i);return c||l.scale.set(a,o,s),l}function T(e,t,n,r,i,a,o){let s=S(e,C(`sheet`,()=>new hm),t,n,r,i);return s.scale.set(a,o,1),s}function E(e,t,n,r,i,a,o=a,s=a){let c=S(e,C(`ball`,()=>new ym(1,10,7)),t,n,r,i);return c.scale.set(a,o,s),c}function D(e,t,n,r,i,a,o,s=a){return S(e,new Td(s,a,o,16),t,n,r,i)}function O(e,t,n,r,i,a){return S(e,new pm(a.map(([e,t])=>new R(e,t)),16),t,n,r,i)}function k(e,t,n,r,i,a,o=a){let s=T(e,v,n,r,i,a,o);return s.userData.tint=new B(t),s}function A(e,t,n,r,o=.002){T(i,y,e,o,t,n,r).rotation.x=-a/2}function j(e,t,n,r,i,a,o){let s=new d_(t,n,r,1.8);return s.position.set(i,a,o),e.add(s),s}let M=x(i,0,0,-4),N=x(i,-5,0,0,a/2),P=c(0xffffff,{map:n.floor,roughness:.58,bumpMap:n.floor,bumpScale:.012});w(i,p,0,-.15,0,10.36,.28,8.36,.035),w(i,u,0,-.09,0,10.37,.024,8.37),w(i,m,0,-.034,0,10.25,.06,8.25),T(i,P,0,0,0,10,8).rotation.x=-a/2,w(i,f,0,.011,4.044,10.17,.03,.105),w(i,f,5.044,.011,0,.105,.03,8.17);let ee=c(0xffffff,{map:n.paper}),F=[0xffc767,0xff5249,7077315,0xffd989,7514623],te=F.map(e=>l(e)),ne=C(`needle`,()=>new mm(1));function re(e,n,r,i,a,o){let s=S(e,ne,d[Math.floor(t()*d.length)],n,r,i);s.scale.set(o,.044,.061),s.rotation.set(t(),t()-.5,a)}function ie(e,t,n,r,i){let a=i%te.length;E(e,te[a],t,n,r,.037,.048,.037),k(e,F[a],t,n,r+.035,.44)}function ae(e,n,r){let i=T3(e,w,e===M&&{x:-2.35,width:2.8,bottom:.8,top:3.25});i(p,0,1.95,-.1,n+.14,3.9,.2),i(ee,0,2.38,.001,n,2.92),i(f,0,.49,.024,n,.98,.054);for(let e=0;e<n;e++){let t=e-n/2+.5;i(p,t,.51,.054,.89,.73,.02),i(m,t,.51,.066,.84,.68,.02),i(f,t,.51,.08,.77,.61,.024),i(p,t-.49,.51,.084,.085,.8,.05)}for(let[e,t,r,a]of[[.06,.12,.17,p],[.14,.04,.14,m],[.91,.1,.13,p],[.98,.034,.15,u],[1.02,.054,.18,m],[3.58,.045,.095,m],[3.64,.08,.13,p],[3.73,.1,.18,f],[3.83,.12,.24,p],[3.9,.036,.265,m]])i(a,0,e,r/2,n+.045,t,r);w(e,p,n/2-.06,1.955,.026,.13,3.91,.21),w(e,p,-n/2+.06,1.955,.026,.13,3.91,.21);let o=r*10,s=e=>3.77-.37*Math.abs(Math.sin(e*a*r));for(let r=0;r<o*6;r++){let i=r/(o*6),a=(i-.5)*n,c=s(i);re(e,a,c+t()*.1,.23,t()*1.7-.85,.09+t()*.09),r%6==3&&ie(e,a,c-.03,.32,Math.floor(r/6))}}ae(M,10,3),ae(N,8,3),A(-4.81,0,.61,7.99),A(0,-3.81,9.99,.61);let oe=x(r,0,0,0),se=x(oe,-2.35,.8,-3.774),ce=x(oe,-2.35,.8,-3.744);(function(){let e=x(M,-2.35,.8,.18);for(let t of[-1.4,1.4])w(e,h,t,1.225,-.13,.15,2.57,.5),w(e,m,t,1.225,.13,.06,2.57,.04);for(let t of[0,2.45])w(e,h,0,t,-.12,2.91,.105,.52);w(e,h,0,-.035,.13,3.05,.094,.36);for(let t of[-.68,.68])w(e,0xb9c7bd,t,1.225,.046,.039,2.45,.05);w(se,0xb9c7bd,0,1.225,0,.077,2.45,.05);for(let t of[.805,1.62]){w(se,0xb9c7bd,0,t,0,1.36,.041,.046);for(let n of[-1.02,1.02])w(e,0xb9c7bd,n,t,.046,.68,.041,.046)}for(let t of[-1.02,1.02])t6(e,t,1.225,.025,.68,2.43);t6(se,0,1.225,-.021,1.36,2.43);let o=[];for(let e=0;e<4;e++){let n=e%2,r=e<2?1:-1,i=(e,t)=>n?[r*(.66-t),.05+2.35*e,0]:[-.66+e*1.32,1.225+r*(1.17-t),0],a=n?13:9;for(let e=0;e<a;e++)o.push(...i(e/a,0),...i((e+1)/a,0),...i((e+.25+t()*.45)/a,.05+.26*t()))}let s=new ns;s.setAttribute(`position`,new V(o,3)),S(ce,s,l(0xd0f6ff,{side:2,transparent:!0,opacity:.77}),0,0,0),j(r,7715583,6,5,-2.35,2.16,-3.38);let c=l(0xffffff,{map:n.moonlight,transparent:!0,blending:2,depthWrite:!1});T(i,c,-1.52,.012,-1.19,4.73,3.91).rotation.x=-a/2})(),function(e,t,r,i,a){w(e,p,t,r,.048,2.11,1.41,.088),w(e,u,t,r,.096,2.06,1.3599999999999999,.042),w(e,f,t,r,.117,1.99,1.29,.026),w(e,u,t,r,.136,1.932,1.232,.015),T(e,c(0xffffff,{map:n.landscape,emissiveMap:n.landscape,emissive:5325112}),t,r,.15,i,a)}(N,-1.47,2.27,1.88,1.18);function le(e,n,r,i){let o=x(e,n,r,.12);S(o,new xm(i,.099,7,36),d[0],0,0,0);for(let e=0;e<100;e++){let n=e/100*2*a,r=i+(t()-.5)*.117,s=Math.sin(n)*r,c=Math.cos(n)*r;re(o,s,c,.075,-n+(t()-.5)*1.6,.105+t()*.062),e%6==0&&E(o,e%12==0?g:u,s,c,.155,.052),e%10==2&&ie(o,s,c,.174,e+3)}for(let e of[-1,1])E(o,g,e*.109,-i,.199,.135,.087,.063).rotation.z=e*.33,w(o,g,e*.082,-i-.127,.19,.085,.24,.046).rotation.z=e*.43;E(o,0xe73932,0,-i,.224,.069)}le(N,1.75,2.72,.376),le(M,.94,2.76,.39),function(){let e=x(N,1.75,0,0);w(e,3679530,0,.79,.124,2.16,1.58,.22);for(let n=0;n<9;n++)for(let r=0;r<6;r++){let i=(r-2.5)*.316+n%2*.158;w(e,t()>.5?6570041:6303784,i,.2+n*.141,.23,.302,.128,.03)}w(e,5255734,0,.078,.396,2.22,.15,.78),w(e,7819596,0,.155,.396,2.27,.063,.8);for(let t of[-1,1]){let n=t*.86;w(e,h,n,.82,.285,.427,1.42,.53);for(let[t,r,i,a,o]of[[.27,.184,.465,.615,0xbfa283],[.39,.047,.45,.6,h],[1.18,.06,.43,.59,h],[1.29,.155,.443,.615,0xbfa283]])w(e,o,n,t,a/2,i,r,a);for(let t=-1;t<=1;t++)w(e,0xbc9b76,n+t*.095,.79,.552,.039,.717,.024);E(e,u,n,1.29,.629,.053,.053,.018)}w(e,h,0,1.43,.28,2.155,.155,.566),w(e,0xbfa283,0,1.531,.304,2.198,.055,.61),w(e,f,0,1.608,.34,2.31,.102,.68,.026),w(e,u,0,1.594,.681,2.23,.019,.012);for(let n=0;n<88;n++){let r=(n/87-.5)*2.12,i=1.645-.06*Math.cos(r*7);re(e,r,i+t()*.067,.648,t()*1.84-.92,.108),n%9==1&&E(e,n%2?g:u,r,i,.714,.043)}for(let t=-1;t<=1;t++){let n=x(e,t*.55+.08,1.49,.714);n.rotation.z=-.16;let r=t===0?2457960:g;w(n,r,0,-.183,0,.183,.365,.106,.053),w(n,r,-.055,-.317,0,.299,.147,.147,.067),w(n,0xffefd7,0,-.04,.015,.227,.108,.13,.038),E(n,0xffefd7,-.166,-.317,0,.079,.077,.075),E(n,u,0,.02,0,.026)}for(let t of[-.94,-.77,.77,.94]){let n=Math.abs(t)>.9?1.98:1.885;D(e,u,t,1.708,.37,.075,.09,.036),D(e,0xffecd4,t,(1.746+n)/2,.37,.045,n-1.746),E(e,l(0xffda73),t,n+.048,.37,.024,.056,.024),k(e,0xff9a32,t,n+.05,.445,.55)}for(let t=0;t<4;t++)D(e,3350564,0,.254+t%2*.109,.452+Math.floor(t/2)*.129,.068,1.06).rotation.set(0,t%2?.2:-.2,a/2+t*.035);let n=l(0xff7134);for(let r=0;r<35;r++)E(e,n,(t()-.5)*1.09,.212,.367+t()*.31,.027,.02,.031);let i=new wl(new pm([[.061,0],[.104,.16],[.056,.375],[.016,.626],[0,.748]].map(([e,t])=>new R(e,t)),9),l(0xffffff),45);i.instanceMatrix.setUsage(xt),r.add(i);for(let[e,t]of[0xff7512,0xffaf26,0xffed91].entries())for(let n=0;n<15;n++)i.setColorAt(n*3+e,new B(t));let o=new Ci,c=Array.from({length:15},(e,n)=>{let r=(n/14-.5)*.937;return{x:r,z:.388+t()*.119,h:(.47+t()*.43)*(1-Math.abs(r)*.84)}});k(e,0xff6919,0,.693,.685,2.25,1.76),k(e,0xff9419,0,.36,.698,1.57,.744);let d=j(r,0xff852b,6,5,-4.02,.82,-1.75);s.push(e=>{d.intensity=6+.51*Math.sin(10*e)+.25*Math.sin(23*e),c.forEach(({x:t,z:n,h:r},a)=>{let s=r*(1+.18*Math.sin(e*11+a*6)+.19*Math.sin(e*16+a*11));o.rotation.x=.23*Math.sin(e*6+a);for(let e=0;e<3;e++)o.position.set(-5+n+e*.067,.32,-1.75-t),o.scale.set(1-e*.24,s*(1-e*.29),1-e*.21),o.updateMatrix(),i.setMatrixAt(a*3+e,o.matrix)}),i.instanceMatrix.needsUpdate=!0}),A(-4.47,-1.75,1.42,3.04)}(),function(){let e=x(i,-3.82,0,1.45,a/2);e.userData.caster=!0;let t=9974338,n=0xdd7359;for(let t of[-1.4,1.4])for(let n of[-.54,.54])D(e,p,t,.103,n,.083,.192,.119),D(e,u,t,.068,n,.081,.021);w(e,t,0,.273,0,3.21,.281,1.458,.102),w(e,n,0,.236,.723,2.973,.018,.018),w(e,7743286,0,.687,-.568,3.171,1.081,.397,.184);for(let r of[-1.422,1.422])w(e,t,r,.533,.01,.398,.729,1.484,.162),D(e,t,r,.837,.012,.203,1.364).rotation.x=a/2,E(e,t,r,.837,.685,.201,.2,.086),S(e,C(`ring`,()=>new xm(.164,.009,5,24)),n,r,.837,.735),E(e,u,r,.837,.769,.032,.032,.009);for(let r of[-.814,0,.814]){w(e,0xb63c43,r,.478,.172,.812,.22,1.166,.101),w(e,n,r,.502,.748,.731,.013,.012);let i=x(e,r,.886,-.266);i.rotation.x=-.19,w(i,t,0,0,0,.81,.764,.352,.143);for(let e of[-.16,.16])for(let t of[-.15,.15])E(i,7674155,e,t,.174,.029,.03,.01)}for(let[t,n,r]of[[-.885,_,.11],[.812,0xe6be82,-.19],[.59,_,.22]])w(e,n,t,.835,t===.59?.285:.088,.555,.537,.24,.119).rotation.set(-.31,-r,r);A(-3.805,1.45,2.29,4.62),A(-3.804,1.456,1.89,3.85)}(),function(){let e=x(i,-4.29,0,3.484);O(e,u,0,0,0,[[.25,0],[.25,.04],[.15,.071],[.051,.15],[.022,.19],[.022,1.39],[.071,1.47],[.071,1.53]]),D(e,c(0xf5c777,{emissive:0xffaf52,emissiveIntensity:1.55,side:2}),0,1.637,0,.377,.472,.235);for(let[t,n]of[[1.41,.379],[1.87,.242]])D(e,u,0,t,0,n,.032);for(let t=0;t<16;t++){let n=x(e,0,0,0,t/16*2*a);w(n,0xf5cd82,0,1.64,.307,.009,.467,.009).rotation.x=-.286}E(e,u,0,1.907,0,.041);let t=k(e,0xff9933,.133,1.57,.344,1.95);t.rotation.y=.54,j(r,0xffaf50,2.59,3.99,-4.035,1.395,3.168),A(-4.29,3.48,.88,.88)}();let ue=c(0xffffff,{map:n.rug,roughness:1});T(i,ue,0,.008,.481,5.97,4.36).rotation.x=-a/2;for(let e of[-1,1])for(let n=0;n<172;n++)T(i,h,e*3.007,.007,-1.69+n*.0253,.06+t()*.035,.015).rotation.set(-a/2,0,(t()-.5)*.24);{let e=x(i,0,0,-.55);e.userData.caster=!0;for(let t of[-1.014,1.014])for(let n of[-.49,.49]){O(e,f,t,0,n,[[.073,0],[.073,.047],[.048,.084],[.039,.195],[.062,.31],[.068,.357],[.041,.404],[.09,.49],[.09,.665]]);for(let r of[.062,.354,.489])D(e,u,t,r,n,r===.062?.063:.082,.023);A(t,n-.55,.42,.42,.011)}w(e,f,0,.603,0,2.218,.168,1.164,.036),w(e,u,0,.55,0,2.226,.016,1.169),w(e,p,0,.696,0,2.395,.078,1.316,.026),w(e,m,0,.741,0,2.45,.078,1.38,.037);let t=c(0xe4ac87,{map:n.wood,roughness:.43});T(e,t,0,.781,0,2.359,1.293).rotation.x=-a/2;for(let t of[-1,1])w(e,u,0,.782,t*.585,2.235,.002,.013),w(e,u,t*1.11,.782,0,.013,.002,1.18);A(0,-.55,3.63,2.46,.01)}let de=c(0xffffff,{vertexColors:!0}),fe=new Set(o.values()),pe=[new Map,new Map,new Map];i.updateMatrixWorld(!0),i.traverse(e=>{if(!e.isMesh)return;let t=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();t.applyMatrix4(e.matrixWorld);let n=e.material;if(fe.has(n)||n===v){let{r,g:i,b:a}=e.userData.tint||n.color,o=new Float32Array(t.attributes.position.count*3);for(let e=0;e<o.length;e+=3)o[e]=r,o[e+1]=i,o[e+2]=a;t.setAttribute(`color`,new po(o,3)),n!==v&&(n=de)}let r=e;for(;r.parent&&r!==M&&!r.userData.caster;)r=r.parent;let i=pe[r===M?2:+!!r.userData.caster];i.has(n)||i.set(n,[]),i.get(n).push(t)}),pe.forEach((e,t)=>{for(let[n,i]of e){let e=new Tc(x3(i),n);e.castShadow=t===1,e.receiveShadow=n.isMeshStandardMaterial,n===v&&(e.renderOrder=1),(t===2?oe:r).add(e)}});function me(e,t={}){se.visible=!t.glass,ce.visible=!!t.glass;for(let t of s)t(e)}return me(0),{root:r,update:me,gardenWall:oe}}var U=Math.PI*2,W=(e,t,n)=>new z(e,t,n),G=(e,t)=>new oh({color:e,...t}),K=G(0xffc56b,{metalness:.48,roughness:.27}),q=G(0xcf8b43,{metalness:.4,roughness:.36}),r6=G(7422251),i6=G(2431257),a6=G(0xffefd7,{roughness:.25}),J=G(0xc02336,{roughness:.28}),o6=G(1337432,{roughness:.25});function s6(e){return()=>(e=Math.imul(1664525,e)+0x3c6ef35f>>>0)/4294967296}function Y(e,t=0,n=0,r=0){let i=new wi;return i.position.set(t,n,r),e.add(i),i}function X(e,t,n,r=0,i=0,a=0){let o=new Tc(t,n);return e.add(o),o.position.set(r,i,a),o}var c6=new Cd,l6=new ym(1,12,8),u6=new ym(1,7,5),d6=new Td(1,1,1,16);function Z(e,t,n,r,i,a,o,s){let c=X(e,c6,t,n,r,i);return c.scale.set(a,o,s),c}function Q(e,t,n,r,i,a,o=a,s=a){let c=X(e,l6,t,n,r,i);return c.scale.set(a,o,s),c}function $(e,t,n,r,i,a,o){let s=X(e,d6,t,n,r,i);return s.scale.set(a,o,a),s}function f6(e,t,n,r,i=20){return X(e,new Sm(new df(n),i,r,6),t)}function p6(e,t,n,r,i,a,o=a,s=a){let c=X(e,Math.max(a,o,s)<.055?u6:l6,t,n,r,i);return c.scale.set(a,o,s),c}function m6(e){let t=new Map;e.updateWorldMatrix(!0,!0);let n=e.matrixWorld.clone().invert();e.traverse(e=>{if(!e.isMesh||e.isInstancedMesh||e.material.transparent)return;let n=[e.material.id,e.geometry.id,e.castShadow].join(`/`);t.has(n)||t.set(n,[]),t.get(n).push(e)});for(let r of t.values()){if(r.length<2)continue;let{geometry:t,material:i,castShadow:a}=r[0],o=new wl(t,i,r.length);o.castShadow=a,r.forEach((e,t)=>{o.setMatrixAt(t,e.matrixWorld.premultiply(n)),e.removeFromParent()}),e.add(o)}}var h6={matte:G(0xffffff,{vertexColors:!0,roughness:.85}),gloss:G(0xffffff,{vertexColors:!0,roughness:.27}),metal:G(0xffffff,{vertexColors:!0,metalness:.45,roughness:.31}),warm:G(0xffffff,{vertexColors:!0,roughness:.4,emissive:4860928}),light:new sc({vertexColors:!0,toneMapped:!1})},g6=e=>e.isMeshBasicMaterial?`light`:e.metalness>.1?`metal`:e.roughness<.5?`gloss`:`matte`;function _6(e,t){let n=new Map;e.updateWorldMatrix(!0,!0);let r=e.matrixWorld.clone().invert();e.traverse(e=>{let r=e.material;if(!e.isMesh||e.isInstancedMesh||r.transparent||r.map)return;let i=t||(e.castShadow?`gloss+`:g6(r));n.has(i)||n.set(i,[]),n.get(i).push(e)});for(let[i,a]of n){let n=new Tc(x3(a.map(e=>{let t=e.geometry,n=new ns,i=t.attributes.position.count;n.setAttribute(`position`,t.attributes.position.clone()),n.setAttribute(`normal`,t.attributes.normal.clone());let{r:a,g:o,b:s}=e.material.color,c=new Float32Array(i*3);for(let e=0;e<i*3;e+=3)c.set([a,o,s],e);return n.setAttribute(`color`,new po(c,3)),n.setIndex(t.index?t.index.clone():Array.from({length:i},(e,t)=>t)),e.removeFromParent(),n.applyMatrix4(e.matrixWorld.premultiply(r))})),h6[i.replace(`+`,``)]);n.castShadow=t?a.some(e=>e.castShadow):i.endsWith(`+`),e.add(n)}}var v6=e=>1.1*Math.max(.005,(3.14-e)/2.45)**.85,y6=(e,t,n)=>W(t*Math.sin(e),n,t*Math.cos(e));function b6(e,t){let n=[],r=[],i=[];function a(e,t,i){n.push(...e.toArray()),r.push(t.r*i,t.g*i,t.b*i)}let o=[2117693,2253386,1792068,2715733,1593666].map(e=>new B(e));function s(e,r,s,c,l,u){let d=o[Math.floor(t()*o.length)],f=t()*.85-.425,p=y6(r,s,c),m=y6(r+U/4,l,f*l);for(let t=0;t<=6;++t){let r=t/6,o=e.clone().addScaledVector(p,r);o.y-=Math.sin(r*Math.PI)*.027;let s=t===6?.02:(t%2?1:.53)*(1-.6*r),c=o.clone().addScaledVector(p,t%2?.18:.01);c.y-=s*.045;let l=n.length/3;a(o,d,u*(.6+.8*r)),a(c.clone().addScaledVector(m,s),d,u*(.45+.62*r)),a(c.clone().addScaledVector(m,-s),d,u*(.41+.68*r)),t&&i.push(l-3,l,l-2,l-2,l,l+1,l-3,l-1,l,l-1,l+2,l)}}for(let e=0;e<13;++e){let n=.63+e*.193,r=20-e;for(let i=0;i<r;++i){let a=U*(i+t()*.25)/r+e*2.4,o=v6(n)*(.89+.12*t()),c=.27*o,l=n+t()*.12,u=.48+.52*o,d=e=>y6(a,e*o,l+c*(1-e)-Math.sin(Math.PI*e)*.09+.055*e*e);s(d(.02),a,o*.87,-c,.18*u,.48);for(let e=0;e<5;++e){let n=.19+.158*e,r=Math.min(o*(.65-n*.47),.37*u),i=d(n),c=.41+n*.83;for(let e of[-1,1])s(i,a+e*(1.22-n*.62),r,.04+t()*.095,.107*u,c);e%2||s(i,a,r,.018+t()*.074,.1*u,c)}}}let c=new ns;c.setAttribute(`position`,new V(n,3)),c.setAttribute(`color`,new V(r,3)),c.setIndex(i),c.computeVertexNormals();let l=X(e,c,G(0xffffff,{side:2,vertexColors:!0,roughness:.91}));l.castShadow=!0,$(e,r6,0,1.57,0,.076,3.14)}function x6(e,t){let n=[],r=[],i=[],a=[];t.forEach(({p:e,size:t,tint:o},s)=>{for(let[a,c]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.push(...e.toArray()),r.push(a,c,t,s*2.4),i.push(...new B(o).toArray());let c=s*4;a.push(c,c+1,c+2,c,c+2,c+3)});let o=new ns;o.setAttribute(`position`,new V(n,3)),o.setAttribute(`corner`,new V(r,4)),o.setAttribute(`tint`,new V(i,3)),o.setIndex(a);let s=new ih({transparent:!0,depthWrite:!1,blending:2,toneMapped:!1,uniforms:{time:{value:0}},vertexShader:`
      attribute vec4 corner;
      attribute vec3 tint;
      uniform float time;
      varying vec2 offset;
      varying vec3 light;
      void main() {
        offset = corner.xy;
        light = tint * (0.82 + 0.18 * sin(time * 2.1 + corner.w));
        vec4 mv = modelViewMatrix * vec4(position, 1.);
        mv.xy += corner.xy * corner.z;
        mv.z += 0.04;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec2 offset;
      varying vec3 light;
      void main() {
        float d = dot(offset, offset);
        float glow = 0.28 * exp(-4.5*d) + 0.63 * exp(-38.*d);
        gl_FragColor = vec4(light, glow);
        #include <colorspace_fragment>
      }`});return X(e,o,s),s.uniforms.time}function S6(e){let t=Y(e,0,3.31,0);t.rotation.y=.48;let n=[];for(let e=0;e<10;++e)for(let t of[1,-1]){n.push(0,0,t*.086);for(let t of[e,e+1]){let e=t*Math.PI/5,r=t%2?.098:.212;n.push(r*Math.sin(e),r*Math.cos(e),0)}}let r=new ns;r.setAttribute(`position`,new V(n,3)),r.computeVertexNormals(),X(t,r,G(0xffed91,{emissive:0xff9a22,emissiveIntensity:1.4,side:2})),$(e,K,0,3.13,0,.032,.15)}function C6(e,t){let n=[],r=[],i=new sc({color:0xfff1bf,toneMapped:!1}),a=new ym(.025,6,4),o=new sc({color:0xfffaf0,toneMapped:!1}),s=0;for(let c=0;c<=370;++c){let l=c*.128,u=.71+2.37*c/370+.046*Math.sin(l*4),d=y6(l,v6(u)+.025,u);c!==370&&r.length&&d.distanceTo(r.at(-1))<.105||(r.push(d),X(e,a,s%3?i:o,...d.toArray()),n.push({p:d,size:.156+.046*t(),tint:s++%3?0xff9030:0xffcd6b}))}f6(e,G(6772017),r,.007,490);let c=G(0xea122d,{metalness:.2,roughness:.16,emissive:3932936}),l=G(0xffb33e,{metalness:.46,roughness:.15,emissive:4135684}),u=G(0xfff6de,{roughness:.2}),d=new sc({color:0xffedbd}),f=new xm(1,.075,5,16);for(let n=0;n<60;++n){let r=.63+(n/59)**1.55*2.24,i=y6(n*2.399+t()*.23,v6(r)+.03,r),a=(.063+t()*.047)*(1.18-r*.135);if(Q(e,[c,l,c,u,l][n%5],i.x,i.y,i.z,a),$(e,q,i.x,i.y+a,i.z,.022,.036),Q(e,d,i.x+.21*a,i.y+.76*a,i.z+.6*a,a*.119),n%3==0){let t=X(e,f,K,i.x,i.y,i.z);t.rotation.x=1.51,t.scale.setScalar(a)}}return S6(e),n.push({p:W(0,3.32,0),size:.52,tint:0xffab3d}),x6(e,n)}function w6(e){let t=Y(e,3.53,0,-2.32);$(t,J,0,.023,0,.87,.04),$(t,a6,0,.014,0,.93,.026);let n=new xm(1,.17,5,15);function r(e,r,i,a,o,s,c,l){let u=Y(t,e,.03,r);u.rotation.y=l,Z(u,s,0,a/2,0,i,a,o).castShadow=!0,Z(u,s,0,a-.039,0,i+.019,.077,o+.019),Z(u,c,0,a/2,0,.07,a+.01,o+.026),Z(u,c,0,a/2,0,i+.026,a+.013,.07);for(let e of[-1,1]){let t=X(u,n,c,e*.067,a+.046,0);t.rotation.z=e*.52,t.scale.set(.078,.04,.074)}Q(u,c,0,a+.025,0,.039)}r(-.77,.39,.51,.43,.48,o6,K,-.23),r(-.46,.83,.4,.26,.4,a6,J,.36),r(.68,.68,.61,.31,.52,J,K,.17),r(.92,.17,.32,.44,.33,a6,o6,-.26),r(.19,.9,.3,.22,.33,K,J,-.15),m6(t)}function T6(e){let t=s6(31225),n=Y(e,3.53,0,-2.32);b6(n,t);let r=C6(n,t);m6(n),w6(e);let i=new d_(0xff992f,4.5,3.7,1.7);return i.position.set(-.42,1.35,.9),n.add(i),(e,t)=>{r.value=e;let a=Math.min(1,t/.82),o=Math.sin((t-.82)*Math.PI/.18)*.085,s=1.825*a*a-(t>.82?o:0);n.rotation.x=s,n.rotation.z=Math.sin(t*U*3)*.07*(1-t),n.position.y=Math.max(0,1.12*Math.sin(s)-.39*Math.cos(s)),i.intensity=(4.5+.31*Math.sin(e*1.8))*(1-t*.74)}}function E6(e){let t=document.createElement(`canvas`);t.width=512,t.height=288;let n=t.getContext(`2d`),r=s6(1984);function i(e,...t){n.beginPath();for(let[e,r]of t)n.lineTo(e,r);n.fillStyle=e,n.fill()}function a(e,t,r,i){n.fillStyle=e,n.beginPath(),n.arc(t,r,i,0,U),n.fill()}let o=n.createLinearGradient(0,0,0,288);if(o.addColorStop(0,e===`on`?`#182b7b`:`#28344c`),o.addColorStop(1,e===`on`?`#fb94c8`:`#070714`),n.fillStyle=o,n.fillRect(0,0,512,288),e===`on`){a(`#fffbbe`,345,70,43);for(let e=0;e<10;e++){let t=e*62-50,n=70+83*r();i(`#59598d`,[t-140,235],[t,n],[t+110,235]),i(`#b5bdff`,[t-42,n+49],[t,n],[t+34,n+51],[t,n+30])}i(`#deedff`,[0,171],[270,222],[512,155],[512,288],[0,288]);for(let e=0;e<26;e++){let e=r()*512,t=40+r()*91,n=219-Math.abs(e-260)*.13;for(let r=0;r<3;r++){let a=(.17+r*.05)*t,o=n-t+r*.23*t;i(`#123667`,[e,o],[e-a,o+t*.55],[e+a,o+t*.55]),i(`#a5d6ff`,[e,o],[e-a*.72,o+t*.4],[e+a*.74,o+t*.4])}}n.fillStyle=`#9b3836`,n.fillRect(196,156,129,75),n.fillRect(286,111,18,57),i(`#dd5b40`,[181,158],[260,101],[339,158]),i(`#fff4ea`,[173,153],[260,91],[344,153],[331,162],[260,112],[188,162]),n.fillStyle=`#532549`,n.fillRect(247,175,27,56),n.fillStyle=`#fff08a`;for(let e of[206,284])n.fillRect(e,174,29,30);for(let e=0;e<15;++e)a([`#fff989`,`#ff5159`,`#49ffba`][e%3],190+e*10,158,3);for(let e=0;e<175;++e)a(`#ffffffcd`,512*r(),288*r(),.8+r()*2.2)}else if(i(`#96b5e314`,[0,0],[215,0],[68,288],[0,288]),i(`#96b5e310`,[232,0],[266,0],[121,288],[87,288]),e===`broken`){for(let e=0;e<24;e++){let t=281+r()*180;n.fillStyle=[`#fa3773`,`#68f8f2`,`#9682ff`,`#ffffff`][e%4],n.fillRect(t,134+Math.sin(e)*28,1+r()*4,168)}for(let e=0;e<15;e++){let t=e*U/15,a=150+125*r(),o=[[281,134]];for(let e=1;e<=6;++e){let n=e*a/6,i=t+.2*r();o.push([281+n*Math.cos(i),134+n*Math.sin(i)])}i(`#04041575`,...o),n.strokeStyle=`#c9faff`,n.lineWidth=1+r()*3,n.stroke(),i(`#9bcdf765`,[281,134],o[1],o[2])}a(`#e6f4ff`,281,134,15)}n.fillStyle=`#14133325`;for(let e=0;e<288;e+=4)n.fillRect(0,e,512,1);let s=new yd(t);return s.colorSpace=ht,s}function eb(e){let t=G(5385764),n=G(0x9f6540);Z(e,r6,0,.58,0,2.06,.08,.78).castShadow=!0,Z(e,n,0,.54,0,2.02,.024,.76),Z(e,t,0,.11,0,2,.09,.75),Z(e,i6,0,.33,-.1,1.94,.39,.5);for(let n of[-1,1]){for(let t of[-.29,.29])$(e,i6,.87*n,.051,t,.061,.102);Z(e,t,.69*n,.34,0,.54,.39,.71),Z(e,r6,.69*n,.34,.36,.51,.35,.038);for(let r=0;r<12;++r)Z(e,t,(.47+r*.04)*n,.34,.38,.019,.3,.01);Q(e,q,.52*n,.35,.407,.031)}Z(e,r6,0,.34,.21,.85,.031,.28),Z(e,i6,0,.433,.28,.76,.11,.14),Z(e,q,-.1,.44,.355,.41,.008,.01),$(e,q,.29,.435,.352,.023,.017).rotation.x=U/4;for(let t=0;t<7;++t)Z(e,[o6,a6,J,r6][t%4],-.36+.059*t,.24,.25,.055,.164,.19),Z(e,K,-.36+.059*t,.28,.35,.048,.009,.006)}function tb(e){let t=Y(e,.95,0,-3.45);eb(t);let n=G(1512476,{roughness:.34}),r=G(6708310,{metalness:.6,roughness:.29});Z(t,n,0,.65,0,.87,.057,.39),Z(t,r,0,.733,0,.29,.155,.13),X(t,new b3(1.91,1.125,.149,2,.043),n,0,1.31,0).castShadow=!0,Z(t,r,0,.782,.074,1.8,.015,.006);let i=X(t,new hm(1.807,1.012),new sc({toneMapped:!1}),0,1.318,.076),a=Q(t,new sc,.81,.78,.08,.012),o=new d_(7983103,0,3.5,1.8);o.position.set(0,1.2,.53),t.add(o),m6(t);let s=new Map;return(e,t)=>{s.has(t)||s.set(t,E6(t)),i.material.map=s.get(t),a.material.color.setHex(t===`off`?0xff322f:t===`on`?6619063:1048576),o.intensity=t===`on`?4.1+.21*Math.sin(e*5):0;let n=t===`broken`?.74+Math.sin(e*31)*.17:1;i.material.color.setScalar(n)}}function nb(e){let t=Y(e,-2.35,3.46,-3.54);$(t,i6,0,0,0,.035,3.97).rotation.z=Math.PI/2;for(let e of[-1,1]){Q(t,q,e*1.98,0,0,.114,.081,.081),$(t,q,e*1.88,0,-.224,.027,.454).rotation.x=Math.PI/2;for(let n=0;n<=6;++n){let r=$(t,q,e*1.43+(n-3)*.125,0,0,.049,.039);r.rotation.z=Math.PI/2}}m6(t);function n(t,n){let r=Y(e,t,0,-3.54),i=G(0xffffff,{side:2,vertexColors:!0,roughness:.84}),a=new B(0xb32238),o=new B(0xffbb60),s=new ns,c=[],l=[],u=[];for(let e=0;e<=54;++e){let t=e/54,r=Math.exp(-(((t-.406)*6.7)**2));for(let i=0;i<=60;++i){let s=i/60,d=.96-t*.18-r*.52,f=U*(s*6+Math.sin(t*6+s*5)*.083),p=(s-.5)*d+n*(r*.135-t*.031),m=.034+t*3.407+Math.sin(s*19)*.027*(1-t),h=.175*Math.exp(-(((t-.225)*9.4)**2)),g=Math.cos(f)*(.094-.05*r)+.026*Math.cos(U*t)-r*.019+h;c.push(p,m,g);let _=e===2||e===52||i===2||i===58,v=.68+.29*Math.cos(f),y=_?o:a;l.push(y.r*v,y.g*v,y.b*v);let b=e*61+i;e&&i&&u.push(b-60-2,b-60-1,b,b-60-2,b,b-1)}}s.setIndex(u),s.setAttribute(`position`,new V(c,3)),s.setAttribute(`color`,new V(l,3)),s.computeVertexNormals();let d=X(r,s,i);d.castShadow=!0;let f=Y(r,n*.135,1.42,-.017);Q(f,q,0,0,0,.229,.074,.11);for(let e of[-.04,.04])Q(f,K,0,e,0,.223,.028,.113);f6(f,K,[W(0,0,.1),W(-n*.147,-.092,.15),W(-n*.15,-.239,.17)],.019),X(f,new Td(.026,.061,.14,10),q,-n*.15,-.297,.17),Q(f,K,-n*.15,-.213,.17,.041);let p=0;return e=>{if(e===p)return;p=e;let t=e*e*4.63,r=s.attributes.position;for(let i=0;i<r.count;++i){let a=c[3*i],o=c[3*i+1],s=c[3*i+2],l=Math.max(0,t-(n*a+.5)*e*.9),u=Math.min(o,l),d=Math.min(1,Math.max(0,(l-o)*3.3)),f=o*10.4+a*2.7;r.setXYZ(i,a+.092*u*Math.sin(a*4.3),o-u+d*(.136+.066*Math.sin(f)+s*.32),s+.12*u+.24*Math.sin(e*Math.PI)+d*(.077+.078*Math.cos(f)))}r.needsUpdate=!0,s.computeVertexNormals(),f.position.y=Math.max(.18,1.42-t+.4*e),f.position.z=-.017+.24*Math.sin(e*Math.PI)+.36*e,f.rotation.x=-e*Math.PI/2}}let r=n(-3.78,-1),i=n(-.92,1);return e=>{r(e.left),i(e.right)}}function rb(e){let t=[];function n(n,r,i,a,o,s){let c=Y(e,o,.78,s);return c.name=r,t.push({id:n,mesh:c,name:r,color:i,radius:a}),c}function r(e,t,n){let r=X(e,new pm(n.map(([e,t])=>new R(e,t)),24),t);r.castShadow=!0,r.receiveShadow=!0}function i(e,t,n,r,i=.006){X(e,new xm(n,i,5,28),t,0,r,0).rotation.x=Math.PI/2}function a(e,t){let a=n(e<0?`plate-left`:`plate-right`,`Plate`,0xfff9dd,.21,e,t);r(a,a6,[[0,0],[.104,0],[.12,.01],[.21,.04],[.21,.05],[.19,.048],[.12,.023],[0,.023]]),i(a,K,.206,.049),i(a,o6,.153,.036,.009)}a(-.85,-.25),a(.88,-.85);function o(e,t,a,o){let s=n(o<0?`red-mug`:`green-mug`,`Mug`,a.color.getHex(),.13,e,t);r(s,a,[[0,0],[.072,0],[.095,.025],[.103,.195],[.09,.195],[.08,.029],[0,.029]]),f6(s,a,[W(.089,.154,0),W(.153,.166,0),W(.159,.09,0),W(.082,.045,0)],.017),$(s,i6,0,.165,0,.089,.009),i(s,a6,.097,.195,.009),i(s,K,.099,.063,.005),s.rotation.y=o<0?Math.PI:0}o(-.94,-.9,J,-1),o(.92,-.12,o6,1);let s=n(`teapot`,`Teapot`,0xffeac8,.18,-.22,-.78);r(s,a6,[[0,0],[.087,0],[.133,.03],[.161,.091],[.152,.167],[.091,.23],[0,.23]]),i(s,J,.1,.221,.012),Q(s,a6,0,.23,0,.103,.042,.103),Q(s,K,0,.285,0,.029),f6(s,a6,[W(-.11,.173,0),W(-.208,.225,0),W(-.226,.125,0),W(-.125,.055,0)],.022),f6(s,a6,[W(.116,.083,0),W(.184,.117,0),W(.22,.225,0),W(.256,.235,0)],.035),i(s,o6,.16,.117,.012);let c=n(`bowl`,`Bowl`,0xcb3035,.16,.32,-.18);r(c,J,[[0,0],[.077,0],[.131,.046],[.158,.137],[.148,.137],[.122,.053],[.068,.022],[0,.022]]),i(c,a6,.154,.14,.01);let l=n(`glass`,`Glass`,0x9fe0ff,.11,.33,-.95),u=G(0xa6ecff,{roughness:.13,transparent:!0,opacity:.67,side:2});return $(l,u,0,.008,0,.082,.016),$(l,u,0,.095,0,.012,.175),r(l,u,[[0,.165],[.057,.175],[.094,.228],[.085,.347]]),i(l,a6,.085,.347,.004),t}function ib(e){let t=new wi,n=T6(t),r=nb(e??t),i=tb(t),a=rb(t);function o(e,t){n(e,t.tree),r(t),i(e,t.tv)}return o(0,{tree:0,left:0,right:0,tv:`off`}),{root:t,update:o,items:a}}function ab(e){let t=new Map,n=new Map,r=e.clone();return ob(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function ob(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)ob(e.children[r],t.children[r],n)}var sb=class extends mg{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new mb(e)}),this.register(function(e){return new hb(e)}),this.register(function(e){return new gb(e)}),this.register(function(e){return new Tb(e)}),this.register(function(e){return new Eb(e)}),this.register(function(e){return new e8(e)}),this.register(function(e){return new vb(e)}),this.register(function(e){return new yb(e)}),this.register(function(e){return new bb(e)}),this.register(function(e){return new xb(e)}),this.register(function(e){return new pb(e)}),this.register(function(e){return new Sb(e)}),this.register(function(e){return new _b(e)}),this.register(function(e){return new wb(e)}),this.register(function(e){return new Cb(e)}),this.register(function(e){return new db(e)}),this.register(function(e){return new t8(e,ub.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new t8(e,ub.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new n8(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=h_.extractUrlBase(e);a=h_.resolveURL(t,this.path)}else a=h_.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new _g(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===r8){try{a[ub.KHR_BINARY_GLTF]=new o8(e)}catch(e){r&&r(e);return}i=JSON.parse(a[ub.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new ax(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case ub.KHR_MATERIALS_UNLIT:a[t]=new fb;break;case ub.KHR_DRACO_MESH_COMPRESSION:a[t]=new s8(i,this.dracoLoader);break;case ub.KHR_TEXTURE_TRANSFORM:a[t]=new c8;break;case ub.KHR_MESH_QUANTIZATION:a[t]=new l8;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function cb(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function lb(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var ub={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},db=class{constructor(e){this.parser=e,this.name=ub.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new B(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],gt);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new m_(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new d_(s),o.distance=c;break;case`spot`:o=new l_(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),w8(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},fb=class{constructor(){this.name=ub.KHR_MATERIALS_UNLIT}getMaterialType(){return sc}extendParams(e,t,n){let r=[];e.color=new B(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],gt),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,ht))}return Promise.all(r)}},pb=class{constructor(e){this.parser=e,this.name=ub.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=lb(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},mb=class{constructor(e){this.parser=e,this.name=ub.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return lb(this.parser,e,this.name)===null?null:sh}extendMaterialParams(e,t){let n=lb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new R(e,e)}return Promise.all(r)}},hb=class{constructor(e){this.parser=e,this.name=ub.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return lb(this.parser,e,this.name)===null?null:sh}extendMaterialParams(e,t){let n=lb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},gb=class{constructor(e){this.parser=e,this.name=ub.KHR_MATERIALS_DISPERSION}getMaterialType(e){return lb(this.parser,e,this.name)===null?null:sh}extendMaterialParams(e,t){let n=lb(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},_b=class{constructor(e){this.parser=e,this.name=ub.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return lb(this.parser,e,this.name)===null?null:sh}extendMaterialParams(e,t){let n=lb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},vb=class{constructor(e){this.parser=e,this.name=ub.KHR_MATERIALS_SHEEN}getMaterialType(e){return lb(this.parser,e,this.name)===null?null:sh}extendMaterialParams(e,t){let n=lb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new B(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],gt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,ht)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},yb=class{constructor(e){this.parser=e,this.name=ub.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return lb(this.parser,e,this.name)===null?null:sh}extendMaterialParams(e,t){let n=lb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},bb=class{constructor(e){this.parser=e,this.name=ub.KHR_MATERIALS_VOLUME}getMaterialType(e){return lb(this.parser,e,this.name)===null?null:sh}extendMaterialParams(e,t){let n=lb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new B().setRGB(i[0],i[1],i[2],gt),Promise.all(r)}},xb=class{constructor(e){this.parser=e,this.name=ub.KHR_MATERIALS_IOR}getMaterialType(e){return lb(this.parser,e,this.name)===null?null:sh}extendMaterialParams(e,t){let n=lb(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Sb=class{constructor(e){this.parser=e,this.name=ub.KHR_MATERIALS_SPECULAR}getMaterialType(e){return lb(this.parser,e,this.name)===null?null:sh}extendMaterialParams(e,t){let n=lb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new B().setRGB(i[0],i[1],i[2],gt),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,ht)),Promise.all(r)}},Cb=class{constructor(e){this.parser=e,this.name=ub.EXT_MATERIALS_BUMP}getMaterialType(e){return lb(this.parser,e,this.name)===null?null:sh}extendMaterialParams(e,t){let n=lb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},wb=class{constructor(e){this.parser=e,this.name=ub.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return lb(this.parser,e,this.name)===null?null:sh}extendMaterialParams(e,t){let n=lb(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},Tb=class{constructor(e){this.parser=e,this.name=ub.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Eb=class{constructor(e){this.parser=e,this.name=ub.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},e8=class{constructor(e){this.parser=e,this.name=ub.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},t8=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},n8=class{constructor(e){this.name=ub.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==p8.TRIANGLES&&e.mode!==p8.TRIANGLE_STRIP&&e.mode!==p8.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new xr,n=new z,a=new Tn,s=new z(1,1,1),c=new wl(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new gl(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new ns,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new gl(t.array,t.itemSize,t.normalized))}Ci.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},r8=`glTF`,i8=12,a8={JSON:0x4e4f534a,BIN:5130562},o8=class{constructor(e){this.name=ub.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,i8),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==r8)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-i8,i=new DataView(e,i8),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===a8.JSON){let r=new Uint8Array(e,i8+a,t);this.content=n.decode(r)}else if(r===a8.BIN){let n=i8+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},s8=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=ub.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=v8[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=v8[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=m8[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,gt,n)})})}},c8=class{constructor(){this.name=ub.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},l8=class{constructor(){this.name=ub.KHR_MESH_QUANTIZATION}},u8=class extends _h{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},d8=new Tn,f8=class extends u8{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return d8.fromArray(i).normalize().toArray(i),i}},p8={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},m8={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},h8={9728:o,9729:l,9984:s,9985:u,9986:c,9987:d},g8={33071:i,33648:a,10497:r},_8={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},v8={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},y8={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},b8={CUBICSPLINE:void 0,LINEAR:ct,STEP:st},x8={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function S8(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new oh({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function C8(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function w8(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function T8(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function E8(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function ex(e){let t,n=e.extensions&&e.extensions[ub.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+tx(n.attributes):e.indices+`:`+tx(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+tx(e.targets[n]);return t}function tx(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function nx(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function rx(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var ix=new xr,ax=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new cb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new bg(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new y_(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new _g(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return C8(i,a,r),w8(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ub.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(h_.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=_8[r.type],t=m8[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new po(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=_8[r.type],o=m8[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new rs(f,u/s),t.cache.add(n,c)),p=new os(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new po(f,a,d);if(r.sparse!==void 0){let t=_8.SCALAR,n=m8[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new po(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=h8[n.magFilter]||1006,t.minFilter=h8[n.minFilter]||1008,t.wrapS=g8[n.wrapS]||1e3,t.wrapT=g8[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new hr(e);t.needsUpdate=!0,n(t)}),t.load(h_.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),w8(e,a),e.userData.mimeType=a.mimeType||rx(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[ub.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[ub.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[ub.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new dd,fs.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new wu,fs.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return oh}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[ub.KHR_MATERIALS_UNLIT]){let e=r[ub.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new B(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],gt),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,ht)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||x8.OPAQUE;if(l===x8.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===x8.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==sc&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new R(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==sc&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==sc){let e=i.emissiveFactor;o.emissive=new B().setRGB(e[0],e[1],e[2],gt)}return i.emissiveTexture!==void 0&&a!==sc&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,ht)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),w8(n,i),t.associations.set(n,{materials:e}),i.extensions&&C8(r,n,i),n})}createUniqueName(e){let t=o1.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[ub.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return sx(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=ex(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[ub.KHR_DRACO_MESH_COMPRESSION]?i(o):sx(new ns,o,t),o.mode===p8.TRIANGLE_STRIP?e=e.then(e=>C3(e,1)):o.mode===p8.TRIANGLE_FAN&&(e=e.then(e=>C3(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?S8(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===p8.TRIANGLES||u.mode===p8.TRIANGLE_STRIP||u.mode===p8.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new ul(l,f):new Tc(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===p8.LINES)d=new ld(l,f);else if(u.mode===p8.LINE_STRIP)d=new ad(l,f);else if(u.mode===p8.LINE_LOOP)d=new ud(l,f);else if(u.mode===p8.POINTS)d=new gd(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&E8(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),w8(d,i),u.extensions&&C8(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&C8(r,c[0],i),c[0];let l=new wi;i.extensions&&C8(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new s_(wn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new f_(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),w8(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new xr;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new hl(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new cg(i,void 0,l);return w8(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,ix)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new z().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new dl:t.length>1?new wi:t.length===1?t[0]:new Ci)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),w8(o,i),i.extensions&&C8(n,o,i),i.matrix!==void 0){let e=new xr;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new wi;n.name&&(i.name=r.createUniqueName(n.name)),w8(i,n),n.extensions&&C8(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(ab(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof fs||e instanceof hr)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(y8[i.path]===y8.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),y8[i.path]){case y8.weights:c=rg;break;case y8.rotation:c=ag;break;case y8.translation:case y8.scale:c=sg;break;default:c=n.itemSize===1?rg:sg}let u=r.interpolation===void 0?ct:b8[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+y8[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=nx(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof ag?f8:u8)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ox(e,t,n){let r=t.attributes,i=new ba;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new z(t[0],t[1],t[2]),new z(a[0],a[1],a[2])),e.normalized){let t=nx(m8[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new z,t=new z;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=nx(m8[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new yo;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function sx(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=v8[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return ar.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ar.workingColorSpace}" not supported.`),w8(e,t),ox(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:T8(e,t.targets,n)})}var cx=new URL(`A-Velvet-DRmTFObd.glb`,import.meta.url).href;function lx(e=512,t=74){let n=20261222,i=()=>(n=n*16807%0x7fffffff)/0x7fffffff,a=new Uint8Array(e*e*4),o=e/t,s=e-1,c=Float32Array.from({length:169},i),u=e=>e*e*(3-2*e);for(let t=0;t<e;t++){let n=t/e*13,r=Math.floor(n),i=u(n-r),o=r*13,s=(r+1)%13*13;for(let n=0;n<e;n++){let r=n/e*13,l=Math.floor(r),d=u(r-l),f=(l+1)%13,p=c[o+l]+(c[o+f]-c[o+l])*d,m=c[s+l]+(c[s+f]-c[s+l])*d;a[(t*e+n)*4+3]=255*(p+(m-p)*i)}}for(let n=0;n<t;n++)for(let r=0;r<t;r++){let t=(r+i())*o,c=(n+i())*o,l=.5+.5*i(),u=o*(.72+.33*i()),d=i()*255,f=i()*255;for(let n=Math.ceil(c-u);n<=c+u;n++)for(let r=Math.ceil(t-u);r<=t+u;r++){let i=((r-t)*(r-t)+(n-c)*(n-c))/(u*u);if(i>=1)continue;let o=Math.sqrt(i),p=((n&s)*e+(r&s))*4,m=255*l*(1-o*Math.sqrt(o));m>a[p]&&(a[p]=m,a[p+1]=d,a[p+2]=f)}}let f=new fl(a,e,e);return f.wrapS=f.wrapT=r,f.minFilter=d,f.magFilter=l,f.generateMipmaps=!0,f.needsUpdate=!0,f}var ux=`
#ifndef FUR_HAIR
  attribute vec4 coat;
  attribute vec4 groom;
  attribute vec4 strand;
  varying vec4 vCoat;
  varying vec2 vStrand;
  varying vec2 vSmear;
#endif
varying float vHigh;
varying vec3 vFlow;
uniform vec3 drag;
uniform float puff;
uniform float layers;
uniform float hairPixel;
#ifdef FUR_HAIR
  attribute float width;
  attribute vec4 tint;
  varying vec4 vTint;
#endif
`,dx=`
  attribute float bone;
  #if defined(FUR_BLEND) && !defined(FUR_HAIR)
    attribute vec4 join;
  #endif
  uniform mat4 bones[BONES];
  uniform vec3 tailBend[TAIL_RINGS];
  // Bend the straight tail along its rings. Each ring holds height, depth and angle.
  void bendTail(inout vec3 p,inout vec3 n,inout vec3 t){
    float s=clamp(-p.z/.021,0.,float(TAIL_RINGS-1));
    int i=int(min(s,float(TAIL_RINGS-2)));
    float f=s-float(i);
    vec3 r=mix(tailBend[i],tailBend[i+1],f);
    float over=max(0.,-p.z-float(TAIL_RINGS-1)*.021);
    mat3 turn=mat3(1.,0.,0., 0.,cos(r.z),sin(r.z), 0.,-sin(r.z),cos(r.z));
    p=vec3(0.,r.xy)+turn*vec3(p.xy,-over);
    n=turn*n;t=turn*t;
  }
  void place(inout vec3 p,inout vec3 n,inout vec3 t){
    // The tail adds 100 to its bone number.
    mat4 m=bones[int(mod(bone,100.)+.5)];
    #if defined(FUR_BLEND) && !defined(FUR_HAIR)
      m=m*(1.-join.y-join.w)+bones[int(join.x+.5)]*join.y+bones[int(join.z+.5)]*join.w;
    #endif
    if(bone>99.)bendTail(p,n,t);
    p=(m*vec4(p,1.)).xyz;
    n=normalize(mat3(m)*n);
    t=mat3(m)*t;
  }
`,fx=`
  vec3 spot=position;
  #ifdef FUR_SKIN
    vec3 objectNormal=normal;
    vec3 flow=groom.xyz;
    vCoat=coat;vStrand=strand.xy;vSmear=vec2(0.);vHigh=0.;
    place(spot,objectNormal,flow);
  #endif
  #ifdef FUR_SHELL
    vec3 objectNormal=normal;
    // Draw the outer shells first, so that they hide the inner ones cheaply.
    float high=(layers-float(gl_InstanceID))/layers;
    float lean=length(groom.xyz);
    float full=groom.w*(1.+puff*max(0.,coat.w));
    float rise=1.-lean*(.6-.28*puff*clamp(coat.w,0.,1.));
    spot+=full*(normal*rise*high+groom.xyz*pow(high,1.45));
    vec3 flow=normal*rise+groom.xyz*1.45*pow(high,.45);
    vCoat=coat;vStrand=strand.xy;vHigh=high;
    // How far a strand travels over the map between two shells.
    vSmear=strand.zw*1.45*pow(high,.45)/layers;
    place(spot,objectNormal,flow);
    spot+=drag*full*high*high;
  #endif
  #ifdef FUR_HAIR
    vec3 flow=normal;
    vec3 objectNormal=vec3(0.,1.,0.);
    place(spot,objectNormal,flow);
    spot+=drag*max(0.,tint.a);
    vHigh=1.;
  #endif
  vFlow=normalMatrix*flow;
`,px=`
  vec3 transformed=spot;
  #ifdef FUR_HAIR
  {
    // Widen each hair to about one pixel, and fade it by the same ratio.
    vec3 eye=(modelViewMatrix*vec4(spot,1.)).xyz;
    vec3 across=normalize(cross(normalize(vFlow),normalize(eye)));
    float want=abs(width),wide=max(want,hairPixel*.62);
    float stray=step(0.,tint.a);
    vTint=vec4(tint.rgb,mix(max(.22,min(1.,want/wide)),min(1.,want/wide),stray));
    transformed+=(inverse(mat3(modelViewMatrix))*across)*wide*sign(width);
    vNormal=normalize(-eye);
  }
  #endif
`,mx=`
#ifdef FUR_HAIR
  varying vec4 vTint;
#else
  uniform sampler2D strands;
  varying vec4 vCoat;
  varying vec2 vStrand;
  varying vec2 vSmear;
#endif
varying float vHigh;
varying vec3 vFlow;
// The three tones of a coat, each from root to tip, and its odd hairs.
uniform vec3 dark[2];
uniform vec3 warm[3];
uniform vec3 light[2];
uniform vec3 fleck[2];
uniform vec3 bareSkin;
uniform float agouti;
uniform float soften;
uniform float melt;
uniform float mottle;
float gloss;
float distant;
float pale;
float shadeRoot;
vec3 strandDir;
`,hx=`
#ifdef FUR_HAIR
  diffuseColor=vTint;
  gloss=.5;shadeRoot=1.;distant=0.;pale=0.;
  strandDir=normalize(vFlow);
#else
  vec4 lock=texture2D(strands,vStrand*.31+.17);
  vec4 bold=texture2D(strands,vStrand*.43);
  // Upper shells wander sideways a little, which parts the coat into locks.
  vec2 root=vStrand+(vec2(lock.a,bold.a)-.5)*.055*vHigh;
  vec4 hair=texture2D(strands,root);
  #ifdef FUR_SHELL
    // Fill the gap to the next shell, so that strands read as lines, not dots.
    vec4 next=texture2D(strands,root+vSmear*.5);
    if(next.r>hair.r)hair=next;
  #endif
  // When strands get thinner than a pixel, show locks of them. Smooth those out
  // as well at play distance, so that nothing shimmers.
  float grain=max(length(dFdx(vStrand)),length(dFdy(vStrand)))*74.;
  hair=mix(hair,bold,smoothstep(.55,1.05,grain));
  float blur=clamp(grain*.69-.5,0.,1.);
  distant=blur;
  float tuft=lock.a;
  float tall=hair.r*mix(.78+.44*tuft,1.,blur);
  #ifdef FUR_SHELL
    float edge=max(fwidth(tall),.02);
    float cover=clamp((tall-vHigh*mix(1.,1.35,blur))/edge+.5,0.,1.);
    if(cover<.04)discard;
    diffuseColor.a=cover;
  #endif
  float jitter=(hair.g-.5)*.02+(tuft-.5)*.03*mottle;
  float fine=mix(.0035,.013,blur)*soften+melt;
  jitter*=soften;
  float ginger=smoothstep(-fine,fine,vCoat.x+jitter);
  float white=smoothstep(-fine,fine,vCoat.y+jitter*.9);
  pale=white;
  float tip=mix(vHigh,.62,blur);
  float vary=hair.b;
  // Single ginger or silver hairs run through the black.
  float share=abs(vCoat.z);
  float odd=mix(smoothstep(1.-share-.05,1.-share+.05,vary),share,blur)*step(.001,share);
  vec3 black=mix(dark[0],dark[1],tip*(.55+.9*hair.g));
  // From afar, broad locks and a warmer tone keep the black from turning to vinyl.
  black*=1.+blur*(.3+(1.1*(tuft-.5)+.9*(bold.a-.5))*mottle);
  black=mix(black,(vCoat.z>0.?fleck[0]:fleck[1])*(.35+.65*tip),odd*smoothstep(.12,.55,tip));
  vec3 copper=mix(warm[0],mix(warm[1],warm[2],vary),smoothstep(.05,.8,tip));
  // Tabby hairs carry a dark band near the tip.
  copper=mix(copper,dark[1],agouti*mix(smoothstep(.35,.7,hair.g)*smoothstep(.45,.8,tip),.3+.5*(tuft-.5),blur));
  vec3 ivory=mix(light[0],light[1],smoothstep(0.,.6,tip))*(.9+.12*vary);
  diffuseColor.rgb=mix(mix(black,copper,ginger),ivory,white);
  float skin=smoothstep(0.,-.5,vCoat.w);
  diffuseColor.rgb=mix(diffuseColor.rgb,bareSkin,skin);
  // Light reaches the tips and leaves the roots dark.
  shadeRoot=mix(mix(.42,.5,white)+.62*pow(vHigh,.8),.86,blur);
  gloss=mix(1.,.3,max(ginger*.8,white))*(.35+.95*mix(hair.g,.5,blur))*mix(smoothstep(.0,.6,vHigh),.6,blur);
  strandDir=normalize(vFlow+vec3(hair.g-.5,vary-.5,tuft-.5)*.55*length(vFlow)*(1.-blur*.7));
#endif
`,gx=`
varying vec3 vViewPosition;
struct FurMaterial{vec3 diffuseColor;float specularStrength;};
#define LambertMaterial FurMaterial
void RE_Direct_Fur(const in IncidentLight directLight,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in FurMaterial material,inout ReflectedLight reflectedLight){
  vec3 L=directLight.direction,V=geometryViewDir;
  float facing=dot(geometryNormal,L);
  float wrap=clamp((facing+.3)/1.3,0.,1.);
  reflectedLight.directDiffuse+=wrap*directLight.color*BRDF_Lambert(material.diffuseColor)*shadeRoot;
  // Moonlight is strongly blue. Keep the highlights closer to neutral.
  float level=dot(directLight.color,vec3(.3,.5,.2));
  vec3 glow=mix(directLight.color,vec3(1.06,1.,.95)*level,.6);
  // Light slides along a hair as a band across it.
  vec3 H=normalize(L+V);
  float th=dot(strandDir,H);
  float band=sqrt(max(0.,1.-th*th));
  float b8=band*band;b8*=b8;b8*=b8;
  float wide=b8*b8,thin=wide*wide*wide*wide;
  vec3 sheen=vec3(.027)*wide+(vec3(.036)+material.diffuseColor*.25)*thin;
  // Hair tips glow when the light sits behind them.
  float behind=pow(clamp(dot(-L,V)*.5+.5,0.,1.),3.)*pow(1.-clamp(dot(geometryNormal,V),0.,1.),2.5);
  reflectedLight.directDiffuse+=glow*gloss*(sheen*clamp((facing+.45)/1.2,0.,1.)+behind*(.02+material.diffuseColor*.25));
}
void RE_IndirectDiffuse_Fur(const in vec3 irradiance,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in FurMaterial material,inout ReflectedLight reflectedLight){
  reflectedLight.indirectDiffuse+=irradiance*BRDF_Lambert(material.diffuseColor)*shadeRoot;
}
#define RE_Direct RE_Direct_Fur
#define RE_IndirectDiffuse RE_IndirectDiffuse_Fur
`,_x=`
  // Light from the floor reaches her white throat under the chin.
  float under=pale*clamp(-inverseTransformDirection(normal,viewMatrix).y,0.,1.);
  float graze=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),mix(3.,1.9,distant));
  #ifdef FUR_HAIR
    graze=0.;
  #endif
  outgoingLight+=vec3(.105,.112,.13)*graze*shadeRoot*(.5+gloss)*(1.+.1*distant)+diffuseColor.rgb*(.16+.2*under)*shadeRoot;
  gl_FragColor=vec4(outgoingLight,diffuseColor.a);
`;function vx({inner:e,outer:t,glow:n,pupil:r}){let i={irisIn:{value:new B(...e)},irisOut:{value:new B(...t)},irisGlow:{value:new B(...n)},pupil:{value:new R(...r)}},a=new sc({vertexColors:!0,side:2,toneMapped:!1});return a.customProgramCacheKey=()=>`fur-iris`,a.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 ball;varying float vBall;varying vec2 vEye;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vBall=ball.x;vEye=ball.yz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vBall;varying vec2 vEye;uniform vec3 irisIn,irisOut,irisGlow;uniform vec2 pupil;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        if(vBall>.5){
          float r=length(vEye/vec2(.158,.135)),a=atan(vEye.y,vEye.x);
          float p=length(vEye/pupil),soft=fwidth(p);
          float fibre=.5+.5*sin(a*41.+3.*sin(a*7.))*sin(a*23.+r*6.);
          vec3 c=mix(irisIn,irisOut,smoothstep(.45,.85,r));
          c*=.86+.22*fibre*smoothstep(1.,1.6,p);
          c*=1.-.8*smoothstep(.86,1.04,r);
          // The upper lid shades the ball, and light gathers low in the iris.
          c*=.55+.45*smoothstep(.115,.045,vEye.y+.55*vEye.x*vEye.x);
          c+=irisGlow*smoothstep(.02,-.1,vEye.y)*smoothstep(1.,.6,r);
          diffuseColor.rgb=mix(vec3(.003),c,smoothstep(1.-soft,1.+soft,p));
        }`)},a}var yx=.215,bx,xx=30;function Sx(e,t,n){let r=e.attributes.position.array,i=e.attributes.groom.array,a=e.index.array,o=new Int32Array(r.length/3*6).fill(-1),s=[],c=[],l=[],u=t*n/yx;for(let e=0;e<a.length;e+=3){let t=a[e]*3,d=a[e+1]*3,f=a[e+2]*3,p=r[d]-r[t],m=r[d+1]-r[t+1],h=r[d+2]-r[t+2],g=r[f]-r[t],_=r[f+1]-r[t+1],v=r[f+2]-r[t+2],y=m*v-h*_,b=h*g-p*v,x=p*_-m*g;if(y*y+b*b+x*x<1e-16)continue;let S=Math.abs(y),C=Math.abs(b),w=Math.abs(x),T=S>C?S>w?0:2:C>w?1:2,E=T*2+ +([y,b,x][T]<0),D=T===0?2:0,O=T===1?2:1;for(let t=0;t<3;t++){let d=a[e+t],f=d*6+E;if(o[f]<0){o[f]=s.length,s.push(d);let e=i[d*4+3]*n/yx;c.push(r[d*3+D]*u+E*.37,r[d*3+O]*u+E*.61,i[d*4+D]*e,i[d*4+O]*e)}l.push(o[f])}}let d=new ns;for(let[t,{itemSize:n,array:r}]of Object.entries(e.attributes)){let e=new Float32Array(s.length*n);for(let t=0;t<s.length;t++)for(let i=0;i<n;i++)e[t*n+i]=r[s[t]*n+i];d.setAttribute(t,new po(e,n))}return d.setAttribute(`strand`,new V(c,4)),d.setIndex(l),d}function Cx(e,t,n=1,r=1,i=e.attributes.position){let a=i,o=e.attributes.normal,s=new Float32Array(a.count*4),c=new Float32Array(a.count*4),l=new z,u=new z,d=new z;for(let e=0;e<a.count;e++){l.fromBufferAttribute(a,e),u.fromBufferAttribute(o,e);let{ginger:n=-1,white:r=-1,tick:i=0,puff:f=0,length:p=.03,comb:m=[0,0,-1],lean:h=.9}=t(l.x,l.y,l.z,u,e);d.fromArray(m),d.addScaledVector(u,-d.dot(u));let g=d.length();d.multiplyScalar(h*Math.min(1,g*3)/Math.max(g,1e-5)),s.set([n,r,i,f],e*4),c.set([d.x,d.y,d.z,p],e*4)}return e.setAttribute(`coat`,new po(s,4)),e.setAttribute(`groom`,new po(c,4)),Sx(e,n,r)}function wx(e,t,n,r,i){let a=new Map,o=new Uint32Array(n.length),s=[];for(let r=0;r<n.length;r++){let s=t[r*3],c=t[r*3+1],l=t[r*3+2],u=Math.abs(s),d=Math.abs(c),f=Math.abs(l),p=u>d&&u>f?s>0?0:1:d>f?c>0?2:3:l>0?4:5,m=n[r]*6+p;for(let t=0;t<3;t++)m=m*512+Math.round(e[r*3+t]/i)+256;a.has(m)||a.set(m,r),o[r]=a.get(m)}for(let e=0;e<r.length;e+=3){let t=o[r[e]],n=o[r[e+1]],i=o[r[e+2]];t!==n&&n!==i&&i!==t&&s.push(t,n,i)}return s}function Tx({detail:e=`high`,colors:t,layers:n=1,blend:r=!1}){let i=e!==`low`;bx??=lx(),bx.anisotropy=i?8:2;let a={strands:{value:bx},bones:{value:[]},tailBend:{value:Array.from({length:xx},()=>new z)},drag:{value:new z},puff:{value:0},layers:{value:1},hairPixel:{value:.001},agouti:{value:t.agouti},soften:{value:t.soften},melt:{value:t.melt||0},mottle:{value:t.mottle??1}};for(let e of[`dark`,`warm`,`light`,`fleck`])a[e]={value:t[e].map(e=>new z(...e))};a.bareSkin={value:new z(...t.skin)};let o=Object.fromEntries(Object.entries(t.stray).map(([e,t])=>[e,new B(...t)])),s=[],c=[];function l(e,t){let n=new lh(t);return n.defines={[`FUR_`+e]:1,TAIL_RINGS:xx,...r&&{FUR_BLEND:1}},n.customProgramCacheKey=()=>`fur-`+e+`-`+s.length+(r?`-blend`:``),n.onBeforeCompile=e=>{Object.assign(e.uniforms,a),e.vertexShader=`#define BONES `+Math.max(1,s.length)+`
`+e.vertexShader.replace(`#include <common>`,`#include <common>`+ux+dx).replace(`#include <beginnormal_vertex>`,fx).replace(`#include <begin_vertex>`,px),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>`+mx).replace(`#include <color_fragment>`,hx).replace(`#include <lights_lambert_pars_fragment>`,gx).replace(`#include <opaque_fragment>`,_x)},n}function u(e,t){return e.defines={...e.defines,TAIL_RINGS:xx,...r&&{FUR_BLEND:1}},e.customProgramCacheKey=()=>`bent-`+e.type+`-`+s.length+(r?`-blend`:``),e.onBeforeCompile=e=>{Object.assign(e.uniforms,{bones:a.bones,tailBend:a.tailBend}),e.vertexShader=`#define BONES `+Math.max(1,s.length)+`
`+e.vertexShader.replace(`#include <common>`,`#include <common>`+dx).replace(`#include <begin_vertex>`,`vec3 transformed=position,bentNormal=vec3(0.,1.,0.),bentFlow=bentNormal;place(transformed,bentNormal,bentFlow);`),t?.(e)},e}function d(e,t=1,n=!1,r=new xr().makeScale(1/t,1/t,1/t)){return s.push({node:e,back:r,scale:t,tail:n}),a.bones.value.push(new xr),s.length-1}function f(){let e=0;for(let{geo:t}of c)e+=t.attributes.position.count;let t=new Float32Array(e*3),n=new Float32Array(e*3),a=new Float32Array(e*4),o=new Float32Array(e*4),s=new Float32Array(e*4),d=new Float32Array(e),f=new Float32Array(e),p=r&&new Float32Array(e*4),m=[],h=[],g=0;for(let{geo:e,scale:r,id:i,tail:l,skinned:u}of c){let c=e.attributes,_=c.position.count;for(let e=0;e<_*3;e++)t[g*3+e]=c.position.array[e]*r;if(n.set(c.normal.array,g*3),a.set(c.strand.array,g*4),o.set(c.coat.array,g*4),s.set(c.groom.array,g*4),d.fill(l?i+100:i,g,g+_),f.set(d.subarray(g,g+_),g),u)for(let e=0;e<_;e++){f[g+e]=u[c.bind.getX(e)];let[,t,n,r,i]=c.bind.array.subarray(e*5);p.set([u[t],r,u[n],i],(g+e)*4)}let v=e.index.array;for(let e=0;e<v.length;e+=3){let t=v[e],n=v[e+1],r=v[e+2];h.push(t+g,n+g,r+g),c.groom.getW(t)+c.groom.getW(n)+c.groom.getW(r)>.002&&m.push(t+g,n+g,r+g)}g+=_}let _=i||r?m:wx(t,n,d,m,.0095),v=wx(t,n,d,m,i?.017:.021),y=new g_;y.setAttribute(`position`,new po(t,3)),y.setAttribute(`normal`,new po(n,3)),y.setAttribute(`strand`,new po(a,4)),y.setAttribute(`coat`,new po(o,4)),y.setAttribute(`groom`,new po(s,4)),y.setAttribute(`bone`,new po(f,1)),r&&y.setAttribute(`join`,new po(p,4)),y.setIndex([..._,...v]),y.instanceCount=1;let b=l(`SHELL`,{alphaToCoverage:!0});Object.assign(b,{blending:5,blendSrc:201,blendDst:200,blendSrcAlpha:201,blendDstAlpha:201});let x=new Tc(y,b);x.userData.ranges=[_.length,v.length];let S=new ns;for(let[e,t]of Object.entries(y.attributes))S.setAttribute(e,t);S.setIndex(h);let C=new Tc(S,l(`SKIN`,{}));return C.name=`skin`,C.castShadow=!0,C.customDepthMaterial=u(new uh),C.userData.bend=u,{coat:x,skin:C}}function p(e){let t=[],n=[],r=[],i=[],a=[],o=[];for(let{points:s,width:c,tint:l,own:u,limp:d=0,steps:f=s.length-1}of e){let e=a.length;for(let p=0;p<=f;p++){let m=s[p],h=s[Math.min(p+1,f)],g=s[Math.max(0,p-1)],_=new z().subVectors(h,g).normalize(),v=p/f;for(let e of[-1,1])t.push(m.x,m.y,m.z),n.push(_.x,_.y,_.z),r.push(e*c*(1-v*.96)**.7*Math.min(1,.45+v*4)),i.push(l.r,l.g,l.b,d?v*d:-1),a.push(u);if(p<f){let t=e+p*2;o.push(t,t+1,t+2,t+2,t+1,t+3)}}}let s=new ns;return s.setAttribute(`position`,new V(t,3)),s.setAttribute(`normal`,new V(n,3)),s.setAttribute(`width`,new V(r,1)),s.setAttribute(`tint`,new V(i,4)),s.setAttribute(`bone`,new V(a,1)),s.setIndex(o),s}function m(e){let t=7,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff,r=[],i=[],a=0,s=[0,1,2].map(()=>new z),l=new z,u=new z;for(let e of c){if(e.tail)continue;let{geo:t,scale:n}=e,r=t.index.array;for(let o=0;o<r.length;o+=3){s.forEach((e,i)=>e.fromBufferAttribute(t.attributes.position,r[o+i]).multiplyScalar(n));let c=t.attributes.groom.getW(r[o]);c<.012||(a+=l.subVectors(s[1],s[0]).cross(u.subVectors(s[2],s[0])).length()*Math.min(1,c*30),i.push([a,e,o]))}}for(let t=0;t<e;t++){let e=n()*a,t=0,s=i.length-1;for(;t<s;){let n=t+s>>1;i[n][0]<e?t=n+1:s=n}let[,{geo:c,scale:l,id:u,skinned:d},f]=i[t],p=c.index.array,m=n(),h=n()*(1-m),g=[1-m-h,m,h],_=(e,t)=>{let n=Array(t).fill(0),r=c.attributes[e];for(let e=0;e<3;e++)for(let i=0;i<t;i++)n[i]+=g[e]*r.getComponent(p[f+e],i);return n},v=new z(..._(`position`,3)).multiplyScalar(l),y=new z(..._(`normal`,3)).normalize(),[b,x,S,C]=_(`groom`,4),[w,T,E]=_(`coat`,4),D=new z(b,x,S).add(new z(n()-.5,n()-.5,n()-.5).multiplyScalar(.45)),O=C*(1+n()*.45),k=[0,.3,.65,1].map(e=>v.clone().addScaledVector(y,O*e*(.62-.22*e)).addScaledVector(D,O*e**1.4)),A=n()<Math.abs(E)*1.5+.08,j=T>0?o.light:w>0?o.warm:A?E<0?o.silver:o.fleck:o.dark;r.push({points:k,width:9e-4+n()*6e-4,tint:j,own:d?d[c.attributes.bind.getX(p[f])]:u,limp:C*.5})}return r}return{add:function(e,t,n=1,r=!1,i=null){c.push({geo:e,scale:n,id:i?i[0]:d(t,n,r),tail:r,skinned:i})},bone:d,build:function(e,t){let{coat:r,skin:o}=f(),c=p([...t.list,...m(Math.round((i?1700:260)*n**1.6))]),u=t.list.slice(0,t.far).reduce((e,t)=>e+(t.points.length-1)*6,0),d=new Tc(c,l(`HAIR`,{side:2,transparent:!0,depthWrite:!1,forceSinglePass:!0})),h=new xr,g=new z,_=new R,[v,y]=r.userData.ranges,b=-1;function x(t){b!==t.info.render.frame&&(b=t.info.render.frame,h.copy(e.matrixWorld).invert(),s.forEach(({node:e,back:t},n)=>a.bones.value[n].multiplyMatrices(h,e.matrixWorld).multiply(t)))}o.onBeforeShadow=o.onBeforeRender=x,r.onBeforeRender=d.onBeforeRender=function(t,o,s){x(t),t.getDrawingBufferSize(_);let c=s.isPerspectiveCamera?g.setFromMatrixPosition(e.matrixWorld).applyMatrix4(s.matrixWorldInverse).z*-1:20,l=_.y*.5*s.projectionMatrix.elements[5]/Math.max(.2,c),f=Math.round(n*(i?Math.min(36,Math.max(7,Math.round(4+l*.045))):Math.min(14,Math.max(5,Math.round(3+l*.018)))));a.layers.value=f,a.hairPixel.value=1/l,r.geometry.instanceCount=f;let p=l>(i?230:260);r.geometry.setDrawRange(p?0:v,p?v:y),d.geometry.setDrawRange(0,l>200?1/0:u)};for(let t of[o,r,d])t.geometry.boundingSphere=new yo(new z(0,.4,0),1.15),e.add(t);return d.renderOrder=2,{skin:o,coat:r,hairs:d}},tail:a.tailBend.value,drag:a.drag.value,setPuff:e=>{a.puff.value=e}}}var Ex=t({ear:()=>_5,face:()=>g5,haunch:()=>v5,outside:()=>p5,paw:()=>b5,shin:()=>y5,tail:()=>x5,torso:()=>m5,whiskers:()=>S5}),{hypot:e5,min:t5,max:n5,abs:r5,sin:i5,exp:a5,sqrt:o5}=Math,{clamp:s5,smoothstep:c5}=wn;function l5(e,t,n,r,i=r){let a=0,o=0;for(let r=0;r<e.length;r++)a+=(e[r]-t[r])*(n[r]-t[r]),o+=(n[r]-t[r])**2;let s=s5(a/o,0,1),c=0;for(let r=0;r<e.length;r++)c+=(e[r]-t[r]-s*(n[r]-t[r]))**2;return r+(i-r)*s-o5(c)}var u5=(e,t,n)=>n-e5(...e.map((e,n)=>e-t[n])),d5=(e,t,n)=>i5(e*61+2*i5(t*43))*i5(n*57-t*38)*.5+i5(e*143+n*97)*i5(t*131-n*61)*.5;function f5(e,t,n){let r=[e*.68,t*.72];return t5(n5(l5(r,[0,.12],[.006,.046],.062,.055),l5(r,[.014,.04],[.042,0],.04,.018),l5(r,[.042,0],[.042,-.03],.018,.016),l5(r,[.042,-.03],[.016,-.064],.016,.028),l5(r,[.016,-.064],[.002,-.12],.03,.03))/.7,n.z*.07)}var p5=(e,t,n,r)=>c5(e5(e,t-.163,n-r),.12,.165);function m5(e,t,n,r){let i=d5(e,t,n)*.007,a=-1,o=-1;n>.2+n5(0,t)*.5&&(o=f5(e,t,r)+i*.5,a=n5(l5([e,t],[-.05,.034],[-.095,.05],.016,.007),l5([e,t,n],[-.118,.15,.24],[-.112,.09,.29],.012,.007))),a=e<0?n5(a,l5([n,t],[.1,-.075],[-.05,.004],.014,.006),l5([n,t],[.08,-.13],[-.15,-.068],.017,.008),l5([n,t],[-.31,.03],[-.33,-.09],.02,.026)):n5(a,l5([n,t],[0,-.025],[-.03,-.15],.005,.017),l5([n,t],[-.075,-.055],[-.115,-.15],.009,.022),l5([n,t],[-.085,.012],[-.135,0],.009,.004),l5([n,t],[-.305,.02],[-.32,-.09],.016,.024)),o=n5(o,t5(-.118-t,.052-r5(e),n+.24,.06-n),t5(-.328-n,0-t,t+.13)+.002);let s=c5(t,-.03,.1),c=c5(-t,.03,.13),l=.035+.07*s*c5(-n,-.2,.1)+.38*c*c5(.12-r5(n+.05),0,.08)+(e<0?.05:0),u=c5(n,.2,.31)*(1-c5(t,.1,.2)),d=c*(1-u),f=c5(-n,.25,.34);return{ginger:a+i,white:o,tick:l,puff:.4+s*.9,length:.034+.022*u+.02*d+.016*f,comb:[e*(.6+2*u),-(.18+1.25*u+.55*d+.5*f),-1+1.05*u+.5*f],lean:.95-.12*u-.06*d-.16*a5(-((o/.014)**2))}}var h5=[[-.68,-.02,-.02],[-.62,-.27,.13],[-.46,-.43,.34],[-.24,-.5,.47]];function g5(e,t,n,r){let i=.5928,a=[e,t,n],o=e<0,s=d5(e*.46,t*.46,n*.46)*.02,c=-1,l=-1;n>.3&&(c=n5(t5(l5([e,t],[-.235,-.165],[-.125,-.355],.095,.066),-.07-e),l5([e,t],[-.17,-.1],[-.15,-.18],.035,.05),l5([e,t],[-.27,-.165],[-.43,-.15],.045,.008)),l=n5(u5([e*1.1,t],[-.103,-.39],.039),u5([e,t*1.1],[.135,-.545],.035)));for(let r=0;r<3;r++)c=n5(c,l5(a,h5[r],h5[r+1],[.058,.046,.044][r],[.046,.044,.036][r])),r===1&&(c=n5(c,l5([-e,t,n],h5[r],h5[r+1],.012,.022)));let u=t5(-.475-t-r5(e)*.12,.62-n,n+.3);l=n5(l,u);let d=n5(0,1-e5((r5(e)-.47)/.2,(t-.2)/.14)),f=n5(0,1-e5((r5(e)-.62)/.2,(t-.05)/.25)),p=c5(t,.25,.5),m=c5(r5(e),.4,.66)*c5(-t,-.05,.25),h=e5((r5(e)-.331)/.215,(t-.003)/.175),g=e5(e/.12,(t+.315)/.1),_=c5(n,.35,.75),v=n>.3?t5(c5(h,.8,1.04),n>.6?c5(g,.68,.86):1):1,y=n>.6?.6+.4*c5(e5(e/.24,(t+.4)/.09),.6,1.5):1,b=c5(-n,0,.4),x=.75*c5(-n,-.1,.55),S=c5(n,.58,.72)*c5(-t,.3,.4);return{ginger:(c+s)*i,white:(l+s*.6)*i,puff:.5*b,tick:S>.3?-.12*S:p>.35&&d<.1?-.09*p:.03+.4*d+(o?.42:.2)*f+(o?.16:.05)*m,length:v*y*(.021-.011*_+.013*m+.012*c5(-t,.3,.5)*(1-_)+.008*b+.002*x),comb:[e*1.15,t+.27+(t>.1?.1:0)-(t<-.35?.5:0),n-.93-p*.4].map((t,n)=>t+([e*.4,-1,-.25][n]-t)*x),lean:.9-.25*m*(1-x)}}var _5=(e,t)=>(n,r,i,a,o)=>{let[s,c]=t[o],l=c>Math.PI?-i5(c):0,u=c5(l,.1,.5)*(.55+.45*c5(s,.1,.4));return{ginger:-1,white:-1,tick:l?0:.05,length:l>.3?0:.011-.003*s,comb:[e*.15,1,-.1],lean:.88,puff:-.5*u}},v5=(e,t)=>(n,r,i,a)=>{let o=n*e,s=d5(n+e,r,i)*.006,c=-1,l=-1;return t&&e>0&&(c=t5(.082-e5((r+.078)*.92,(i-.004)*.85),o+.03)),t&&e<0&&(c=u5([o,r,i],[-.045,-.1,.02],.03)),t||(c=n5(l5([o,r,i],[.03,-.03,-.085],[.02,-.15,-.045],.021,.026),e<0?l5([r,i],[-.07,.07],[-.13,.03],.014,.018):-1),l=t5(l5([r,i],[-.06,-.1],[-.17,-.075],.024,.03),.028-o)),{ginger:c+s,white:l+s,tick:t?.06:.09+.2*c5(-r,.05,.15),puff:.3,length:(t?.027+.006*c5(-i,0,.05):.034)*(1-(t?.36:.5)*c5(-r,t?.05:.08,t?.13:.165)),comb:[n*1.2,-1,-(t?.3:.55)*(1-c5(-r,.06,.13))],lean:.92}},y5=(e,t)=>(n,r,i,a)=>{let o=n*e,s=d5(n-e,r,i)*.006,c=-1,l;return t?(l=e>0?t5(-r-.066+i*.75,.035+i*1.3+o*.2):-r-.104+i*.2,e>0&&(c=t5(.045-e5(+r,(i-.004)*.5),i+.03))):(l=-r-(e>0?.093:.11)+i*.35,c=e>0?l5([r,i],[-.01,-.045],[-.09,-.04],.018,.012):l5([r,i],[-.05,.03],[-.09,.035],.012,.01)),{ginger:c+s,white:l+s*.8,tick:.06,puff:0,length:.018+.003*c5(-r,.01,.05)-.006*c5(-r,.1,.145)+.004*c5(-i,0,.03),comb:[n*1.5,-1,-.25*c5(-r,0,.06)],lean:.9}},b5=(e,t)=>(n,r,i,a)=>{let o=t?-1:u5([n*e,r,i],[.03,.02,-.03],.022),s=n5(...[-1,0,1].map(e=>a5(-(((n-e*.0195)/.0026)**2))))*c5(i,.036,.052);return{ginger:-1,white:n5(-1,.03-n5(0,o+.03)*2)+d5(n,r,i)*.004,tick:0,puff:-.3*s,length:r<-.022?0:(.0125-.0065*c5(i,-.01,.045))*(1-s),comb:[n,-.35,1],lean:.95}},x5=e=>(t,n,r,i)=>{let a=-r/e;return{ginger:(.05-a)*.2-n5(0,n)*.3+d5(t,n,r)*.004,white:-1,tick:.05+.3*a5(-(((a-.62)/.05)**2))*(t>0?1:.3),puff:1.6,length:.034*(1-.15*a)+.012*a5(-a*12),comb:[t*2,n*2,-1],lean:.88}};function S5(e,t,n,r,i,a){let o=31,s=()=>(o=o*16807%0x7fffffff)/0x7fffffff,c=[],l=new B(.95,.93,.88),u=new B(...a.color);function d(e,t,r,i,a,o,s,l=7){let u=[];for(let e=0;e<=l;e++){let o=e/l;u.push(new z(...t).addScaledVector(r,a*o).addScaledVector(i,a*o*o).multiplyScalar(n))}c.push({points:u,width:o,tint:s,own:e})}for(let t of[-1,1])for(let n=0;n<12;n++){let i=n%3,a=Math.floor(n/3),o=[t*(.135+.035*a),-.325-.035*i-.008*a,.775-.03*a],c=new z(t*(.88+.1*s()),.12-.17*i+.1*(s()-.5),.34-.13*a).normalize(),u=new z(t*-.06,-.24-.16*s()-.04*i,-.22);d(e,r(o),c,u,.86+.5*s(),95e-5,l)}let f=c.length;for(let t of[-1,1])for(let n=0;n<3;n++)d(e,r([t*(.28+.045*n),.215+.012*n,.585-.03*n]),new z(t*(.05+.2*n),.9,.32).normalize(),new z(t*.22,-.14,-.34),.27+.12*s(),6e-4,l,5);return t.forEach((e,t)=>{let n=t?1:-1;for(let t=0;t<a.count;t++){let t=s();d(e,i(n,.16+.5*t*t,Math.PI*(1.03+.12*s())),new z(n*(.75-.3*t),.55+.5*s(),.42).normalize(),new z(n*.06,.12,-.3),(.3-.12*t)*a.length*(.7+.5*s()),a.width,u,3)}}),{list:c,far:f}}var C5=t({ear:()=>p7,face:()=>f7,haunch:()=>m7,paw:()=>g7,shin:()=>h7,tail:()=>_7,torso:()=>d7}),{abs:w5,max:T5,min:E5,sin:e7,exp:t7,hypot:n7,PI:r7}=Math,{clamp:i7,smoothstep:a7,lerp:o7}=wn,s7=(e,t,n)=>e7(e*61+2*e7(t*43))*e7(n*57-t*38)*.5+e7(e*143+n*97)*e7(t*131-n*61)*.5,c7=(e,t,n)=>1+.16*e7(e*52+t*37+2*e7(n*31))*e7(n*63-t*29),l7=(e,t,n)=>w5((e/t%1+1)%1-.5)*t*-1+t*.5-n;function u7(e,t,n,r,i=r){let a=0,o=0,s=0;for(let r=0;r<e.length;r++)a+=(e[r]-t[r])*(n[r]-t[r]),o+=(n[r]-t[r])**2;let c=i7(a/o,0,1);for(let r=0;r<e.length;r++)s+=(e[r]-t[r]-c*(n[r]-t[r]))**2;return r+(i-r)*c-Math.sqrt(s)}function d7(e,t,n,r){let i=m5(e,t,n,r),a=s7(e,t,n),o=a7(t,-.02,.11),s=a7(-t,0,.12),c=a7(n,.19,.31)*(1-a7(t,.12,.22)),l=l7(n+.35*T5(0,-t)+.025*e7(t*19+n*7),.092,.023*(1-.75*s-c));l=E5(l,w5(e)-.034*a7(t,.03,.1)*(1-a7(n,.24,.34))),n>.1&&t>.1&&(l=E5(l,w5(w5(e)-.052)-.009)),l=o7(l,.03,i7(c*1.3+s*.8,0,1));let u=E5(.046-n7(e*.95,(t-.095)*.9),r.z*.05,n-.2);return l=E5(l,T5(w5(t-.06-w5(e)*.55+.01*e7(e*40))-.009,.02-n*.1+w5(e)*.1)),{...i,ginger:l+a*.009,white:u+a*.007,tick:.32-.1*o,puff:.35+o*.6,length:(i.length*(2.6+.5*s)+.03*c+.05*s+.034*a7(-n,.2,.32))*c7(e,t,n)*p5(e,t,n,.329),comb:[i.comb[0]*(1+.4*s),i.comb[1]-.85*(1-o)-.3*c,i.comb[2]],lean:i.lean-.07-.08*c-.02*s}}function f7(e,t,n,r){let i=g5(e,t,n,r),a=s7(e*.46,t*.46,n*.46)*.02,o=w5(e),s=a7(n,.2,.5),c=.2,l=e=>{c=E5(c,-e)},u=[e,t,n];if(l(u7([o,t],[0,.13],[0,.62],.0125,.0375)),l(u7([o,t],[.08,.17],[.125,.62],.021,.0325)),l(u7([o,t],[.195,.185],[.255,.6],.0275,.0375)),l(u7([o,t],[.345,.23],[.385,.55],.018,.034)),n<.1&&l(u7([o,t],[0,.62],[.25,.62],.08)),l(u7(u,[e<0?-.5:.5,-.02,.53],[e<0?-.72:.72,-.1,.16],.0375,.03)),l(u7(u,[e<0?-.4:.4,-.25,.58],[e<0?-.7:.7,-.3,.14],.0225,.0325)),l(u7([o,t],[.165,-.06],[.118,-.25],.0425,.015)),l(u7([o,t],[.105,.12],[.1,-.02],.012,.018)),n>.6)for(let e of[-.345,-.385])l(.012-n7(T5(0,w5(o-.185)-.045),t-e));let d=T5(n>.45?E5(.225-n7(e*.82,(t+.475)*1.05),-.315-t+o*.18):-1,E5(-.44-t-o*.1,.75-n,n)),f=.05-w5(n7((o-.331)/1.25,t-.003)-.165);n>.35&&(c=T5(c,E5(f,.03)));let p=a7(o,.42,.66)*a7(-t,-.08,.2)*a7(n,-.35,.1),m=a7(-t,.28,.5)*(1-s);return{...i,ginger:(c+a)*2.052,white:(d+a*.7)*.912,tick:.12,puff:n>.6&&n7(e/.17,(t+.31)/.12)<1?-.4*(1-a7(i.length,.001,.006)):i.puff,length:i.length*(1.2+1.1*(1-s))+.044*p+.03*m,comb:i.comb.map((t,n)=>t+[e*1.1,-.7,-.3][n]*p),lean:i.lean-.02*(1-s)}}var p7=(e,t)=>{let n=_5(e,t);return(e,r,i,a,o)=>{let[s,c]=t[o],l=c>r7?-e7(c):0,u=n(e,r,i,a,o);if(!l)return{...u,ginger:.03-.07*a7(s,.45,.85),tick:.4,length:u.length*1.3};let d=1-a7(l,.45,.95)*.75;return{...u,ginger:.1,white:.1,tick:0,puff:-.5*(1-d)-.12*l,length:.024*d*(1-.5*s)}}},m7=(e,t)=>{let n=v5(e,t);return(r,i,a,o)=>{let s=n(r,i,a,o),c=s7(r+e,i,a)*.008,l=r*e,u=l7(i+.35*a*(t?1:-1)+.012*e7(a*40),.058,.0135);return u=o7(u,.03,a7(-l,-.01,.04)),{...s,ginger:u+c,white:-1,tick:.3,length:s.length*(t?2:2.3)+(t?.012:.05*a7(-a,0,.07)),lean:.95}}},h7=(e,t)=>{let n=y5(e,t);return(t,r,i,a)=>{let o=n(t,r,i,a),s=s7(t-e,r,i)*.007,c=l7(r+.2*i,.046,.0115*a7(i,-.05,.02));return{...o,ginger:c+s,white:-1,tick:.25,length:o.length*1.5+.026*a7(-i,0,.04)*a7(r,-.12,-.05)}}},g7=(e,t)=>{let n=b5(e,t);return(e,t,r,i)=>{let a=n(e,t,r,i);return{...a,ginger:.004+s7(e,t,r)*.012+(r-.02)*.2,white:-1,tick:.3,length:a.length*1.35}}},_7=e=>{let t=x5(e);return(n,r,i,a)=>{let o=t(n,r,i,a),s=-i/e,c=l7(i,.105,.03);return c=E5(c,.84-s),{...o,ginger:c+s7(n,r,i)*.009,white:-1,tick:.25,puff:.8,length:.044+.082*a7(s,0,.25)*(1-.35*a7(s,.75,1)),comb:[n*15,r*15-.1,-1],lean:.8}}},{sin:v7,cos:y7,PI:b7}=Math;function x7(e,t=0,n=0,r=0){let i=new wi;return i.position.set(t,n,r),e.add(i),i}var S7=(e,t,n,r)=>n.add(e,t,r),C7=class{vertices=[];indices=[];ring(e,t){for(let n=0;n<t;n++){let r=e+n,i=e+(n+1)%t;this.indices.push(r,i,r+t,r+t,i,i+t)}}loft(e,t=24,n=3,r=!1){let i=(e.length-1)*n;for(let a=0;a<=i;a++){let i=Math.min(e.length-2,Math.floor(a/n)),o=a/n-i,[s,c,l,u,d]=e[i].map((t,n)=>{let r=e[i+1][n],a=(r-(e[i-1]?.[n]??t))/2,s=((e[i+2]?.[n]??r)-t)/2;return t+a*o+(3*(r-t)-2*a-s)*o*o+(2*(t-r)+a+s)*o*o*o});a&&this.ring(this.vertices.length/3-t,t);for(let e=0;e<t;e++){let n=2*b7*e/t,i=r?l-d*y7(n):s,a=r?s:l+d*y7(n);this.vertices.push(c+u*v7(n),i,a)}}}oval(e,t,n,r,i,a,o=16){let s=[];for(let c=0;c<=o/2;c++){let l=b7*c/(o/2);s.push([t-i*y7(l),e,n,r*v7(l),a*v7(l)])}this.loft(s,o,1)}geometry(e,t){let n=new ns;return n.setIndex(this.indices),n.setAttribute(`position`,new V(this.vertices,3)),n.computeVertexNormals(),Cx(n,e,1,t)}build(e,t,n,r=1){return S7(this.geometry(n,r),e,t)}},{sin:w7,cos:T7,abs:E7,exp:e9,min:t9,max:n9,PI:r9}=Math,{clamp:i9,smoothstep:a9}=wn,o9=.228,s9=[[[.125,-.375,.76],[.125,.1,.16],[.03,-.004,.055]],[[-.125,-.375,.76],[.125,.1,.16],[-.03,-.004,.055]],[[0,-.52,.62],[.15,.1,.17],[0,-.045,.075]],[[.6,-.22,.22],[.2,.2,.3],[.045,-.02,.02]],[[-.6,-.22,.22],[.2,.2,.3],[-.045,-.02,.02]]];function c9([e,t,n]){let r=[e,t,n];for(let[i,a,o]of s9){let s=e9(-(((e-i[0])/a[0])**2+((t-i[1])/a[1])**2+((n-i[2])/a[2])**2));for(let e=0;e<3;e++)r[e]+=o[e]*s}return r[2]-=.03*e9(-((e/.028)**2+((t+.4)/.05)**2))*a9(n,.6,.75),n<-.3&&(r[2]=-.3+(r[2]+.3)*.76),r}function l9(e,t){let n=e.attributes.position;for(let e=0;e<n.count;e++)n.setXYZ(e,...t([n.getX(e),n.getY(e),n.getZ(e)]));return e.computeVertexNormals(),e}function u9(e){let t=e.attributes.position,n=new Map,r=[],i=[],a=[];for(let e=0;e<t.count;e++){let o=[t.getX(e),t.getY(e),t.getZ(e)],s=o.reduce((e,t)=>e*65536+Math.round(t*2e4)+32768,0);n.has(s)||(n.set(s,n.size),i.push(o),a.push(a.length)),r.push(n.get(s))}let o=e=>{for(;a[e]!==e;)e=a[e]=a[a[e]];return e},s=Array.from(e.index.array,e=>r[e]),c=new Map;for(let e=0;e<s.length;e+=3)a[o(s[e])]=o(s[e+1]),a[o(s[e+1])]=o(s[e+2]);for(let e=0;e<s.length;e+=3){let t=o(s[e]);c.has(t)||c.set(t,[]),c.get(t).push(s[e],s[e+1],s[e+2])}return{id:r,points:i,list:[...c.values()].sort((e,t)=>t.length-e.length)}}function d9(e,t){let n=new Map,r=[],i=t.map(t=>(n.has(t)||(n.set(t,n.size),r.push(...e[t])),n.get(t))),a=new ns;return a.setAttribute(`position`,new V(r,3)),a.setIndex(i),a.computeVertexNormals(),a}function f9(e,t,n,r){let{points:i,list:[a,...o]}=u9(e),[s,...c]=o.filter(e=>e.every(e=>E7(i[e][0])<.24&&i[e][2]>.68)),l=d9(i,[s,...c].flat()),u=l.attributes.position,d=new Float32Array(u.count*3),f=new Set(s),p=new B(n),m=new B(328451);return[...new Set([s,...c].flat())].forEach((e,n)=>{let[r,a,o]=i[e];if(f.has(e)||a>-.337){let t=i9((-.27-a)/.09,0,1),i=!f.has(e);r*=(1.02-.42*t)*(i?.9:1),o=.832+(o-.8)*.72+(i?.004:0),(i?m:p).toArray(d,n*3)}else o+=.012,m.toArray(d,n*3);u.setXYZ(n,...t([r,a,o]))}),l.setAttribute(`color`,new po(d,3)),l.computeVertexNormals(),{skin:p9(d9(i,a),r),bare:l}}function p9(e,t){let n=[...e.attributes.position.array],r=e.index.array,i=[],a=new Map,o=(e,t)=>{let r=e<t?e*1e6+t:t*1e6+e;return a.has(r)||(a.set(r,n.length/3),n.push((n[e*3]+n[t*3])/2,(n[e*3+1]+n[t*3+1])/2,(n[e*3+2]+n[t*3+2])/2)),a.get(r)};for(let e=0;e<r.length;e+=3){let[a,s,c]=[r[e],r[e+1],r[e+2]];if(!t(n[a*3],n[a*3+1],n[a*3+2])){i.push(a,s,c);continue}let l=o(a,s),u=o(s,c),d=o(c,a);i.push(a,l,d,l,s,u,d,u,c,l,u,d)}return e.setAttribute(`position`,new V(n,3)),e.setIndex(i),e.computeVertexNormals(),e}function m9(e,t){let{points:n,list:[r,...i]}=u9(e),a=i.filter(e=>e.length>1500||e.some(e=>E7(n[e][1])>.045)),o=e.attributes.color,s=e.attributes.position,c=new Map;for(let e=0;e<s.count;e++){let t=[0,1,2].map(t=>Math.round(s.getComponent(e,t)*2e4)).join();c.set(t,[o.getX(e),o.getY(e),o.getZ(e)])}let l=d9(n,[r,...a].flat()),u=l.attributes.position,d=new Set(r),f=[...new Set([r,...a].flat())],p=e=>e.reduce((e,t)=>e+n[t][1],0)/e.length,m=a.filter(e=>e.length>1500).sort((e,t)=>p(t)-p(e)).map(e=>new Set(e)),h=[];return f.forEach((e,r)=>{let[i,a,o]=n[e],[s,c]=m.map(t=>t.has(e)),l=!d.has(e)&&!s&&!c,f=1-Math.min(1,((E7(i)-.331)/.16)**2),p=[i,a+(s?-.012*f:c?-.006*f:0),o-(l?.024:.014)];h.push(+d.has(e),E7(p[0])-.331,p[1]-.003),u.setXYZ(r,...t(p))}),l.setAttribute(`ball`,new V(h,3)),l.setAttribute(`color`,new V(f.flatMap(e=>c.get(n[e].map(e=>Math.round(e*2e4)).join())),3)),l}function h9(e,t,n,r){let i=n9(0,1-n**1.35)**.7,a=.355*e.wide*i*(1+.12*e9(-n*9)),o=.26*e.wide*i**.75,s=E7(w7(r)),c=r>r9,l=a*T7(r)*(c?.93:1),u=-(c?n9(0,o-.05)*s-.012*(1-s):o*s),{turn:d,lean:f}=e,p=l*T7(d)+u*w7(d)-.02+.03*n*n,m=-.16+.87*e.tall*n+.13*(1-n)*n9(0,T7(r));return[t*(p*T7(f)+m*w7(f)),m*T7(f)-p*w7(f),-l*w7(d)+u*T7(d)+.05-.06*n+.07*n*n]}function g9(e,t,n){let r=[],i=[],a=[];for(let n=0;n<=16;n++)for(let o=0;o<28;o++){let s=n/16,c=2*r9*o/28;if(r.push(...h9(t,e,s,c)),a.push([s,c]),n<16){let t=n*28+o,r=n*28+(o+1)%28;e>0?i.push(t,r,t+28,t+28,r,r+28):i.push(r,t,t+28,r,t+28,r+28)}}let o=new ns;return o.setAttribute(`position`,new V(r,3)),o.setIndex(i),o.computeVertexNormals(),Cx(o,n(e,a),o9,1.6)}function _9(e,t){let n=new Float32Array(879),r=[],i=[],a=new B,o=new B(0xc2463f),s=new B(0xff8f80),c=new B(1837065),l=e=>1-(1-e/16)**1.8;for(let e=0;e<=16;e++)for(let t=0;t<16;t++){let n=2*r9*t/16,c=e9(-((T7(n)/.2)**2))*n9(0,w7(n))*a9(1-l(e),.05,.35);if(a.copy(o).lerp(s,a9(l(e),.35,.8)*(1-.45*c)),r.push(a.r,a.g,a.b),e<16){let n=e*16+t,r=e*16+(t+1)%16;i.push(n,n+16,r,r,n+16,r+16)}}for(let e=0;e<=20;e++)r.push(c.r,c.g,c.b),e<20&&i.push(292,272+e,272+(e+1)%20);let u=new ns,d=new po(n,3);d.setUsage(xt),u.setAttribute(`position`,d),u.setAttribute(`color`,new V(r,3)),u.setIndex(i);let f=new Tc(u,e),[,p,m]=t([0,-.412,.775]),h=-1;function g(e){if(f.visible=e>.01,!f.visible||E7(e-h)<.002)return;h=e;let t=.034,r=1.3,i=-.02+.128*e;for(let e=0;e<=16;e++){let a=l(e),o=i-.16*(1-a),s=i9(o/t,0,r),c=n9(0,o-t*r),u=p-t*(1-T7(s))-c*w7(s),d=m+(o<0?o:t*w7(s)+c*T7(s)),f=Math.sqrt(n9(0,1-(n9(0,a-.62)/.38)**2));for(let t=0;t<16;t++){let r=2*r9*t/16,i=.0135*f*w7(r)*(1-.45*e9(-((T7(r)/.22)**2))*n9(0,w7(r)));n.set([.047*f*T7(r),u+i*T7(s),d+i*w7(s)],(e*16+t)*3)}}for(let t=0;t<=20;t++){let r=2*r9*t/20,i=+(t<20),a=.072*i*T7(r),o=.017*e*i*w7(r);n.set([a,p+.006+o,m+.004-a*a*2.2],(272+t)*3)}d.needsUpdate=!0,u.computeVertexNormals(),u.computeBoundingSphere()}return g(1),g(0),{mesh:f,pose:g}}function v9(e,t,n,r){let{warp:i,ear:a}=r,o=e=>i(c9(e)),s=x7(e,0,.163+r.build.chin,.302*r.build.length);s.scale.setScalar(o9);let c=[],l=[],u=new oh({vertexColors:!0,roughness:.55}),d=vx(r.eyes);for(let e of[...n.children]){let n=e.name.endsWith(`L`)?-1:1;if(e.name.startsWith(`Eye`)){let t=x7(s,...i([n*.331,.003,.59])),r=new Tc(m9(e.geometry,i),d);r.position.copy(t.position).negate(),t.add(r),c.push(t)}else if(e.name.startsWith(`Ear`)){let e=x7(s,n*a.at[0],a.at[1],a.at[2]);S7(g9(n,a,r.paint.ear),e,t,o9),l.push(e)}else{let{skin:n,bare:i}=f9(e.geometry,o,r.nose,r.fine),a=n.attributes.position.clone();S7(Cx(l9(n,o),r.paint.face,o9,1.45,a),s,t,o9),s.add(new Tc(i,u))}}let f=_9(u,o);return s.add(f.mesh),{head:s,ears:l,eyes:c,shape:o,earPoint:(e,t,n)=>h9(a,e,t,n),blep:f.pose}}var{sqrt:y9,min:b9,max:x9,abs:S9,sin:C9,cos:w9,floor:T9,round:E9}=Math,eS=(e,t,n)=>y9(e*e+t*t+n*n),tS=class{shapes=[];ball(e,t,n=.1,r=0,i=!1){for(let a of e[0]?[1,-1]:[1])this.shapes.push([i?2:0,n,e[0]*a,e[1],e[2],...t,C9(r),w9(r)]);return this}limb(e,t,n,r,i=.1){let a=(t[0]-e[0])**2+(t[1]-e[1])**2+(t[2]-e[2])**2;for(let o of e[0]||t[0]?[1,-1]:[1])this.shapes.push([1,i,e[0]*o,e[1],e[2],(t[0]-e[0])*o,t[1]-e[1],t[2]-e[2],a,n,r-n]);return this}at=(e,t,n)=>{let r=1e3;for(let i of this.shapes){let a,o,s=i[1],c=e-i[2],l=t-i[3],u=n-i[4];if(i[0]===1){let e=b9(1,x9(0,(c*i[5]+l*i[6]+u*i[7])/i[8]));a=eS(c-e*i[5],l-e*i[6],u-e*i[7])-i[9]-i[10]*e}else{let e=l*i[9]+u*i[8],t=u*i[9]-l*i[8],n=c/i[5],r=e/i[6],o=t/i[7],s=eS(n,r,o);a=s<1e-6?-b9(i[5],i[6],i[7]):s*(s-1)/eS(n/i[5],r/i[6],o/i[7])}i[0]===2?(o=x9(0,s-S9(r+a))/s,r=x9(r,-a)+o*o*s*.25):(o=x9(0,s-S9(r-a))/s,r=b9(r,a)-o*o*s*.25)}return r}};function nS(e,t,n,r,i,a){a[0]=e(t+i,n,r)-e(t-i,n,r),a[1]=e(t,n+i,r)-e(t,n-i,r),a[2]=e(t,n,r+i)-e(t,n,r-i);let o=eS(...a)||1;return a[0]/=o,a[1]/=o,a[2]/=o,o/(2*i)}function rS(e,t,n,r,i=3){let a=[0,0,0];for(let o=n*3;o<t.length;o+=3)for(let n=0;n<i;n++){let n=nS(e,t[o],t[o+1],t[o+2],r*.2,a),i=x9(-r,b9(r,e(t[o],t[o+1],t[o+2])/x9(.3,n)));for(let e=0;e<3;e++)t[o+e]-=a[e]*i}}function iS(e,t,[n,r],[i,a],o,s=[]){let c=E9(t/o)+1,l=T9((r-n)/o)+2,u=T9((a-i)/o)+2,d=2*c+1,f=new Float32Array(d*l*u),p=(e,t,n)=>(n*l+t)*d+e;for(let t=0;t<u;t++)for(let r=0;r<l;r++)for(let a=0;a<=c;a++)f[p(c+a,r,t)]=f[p(c-a,r,t)]=e(a*o,n+r*o,i+t*o);let m=new Int32Array(f.length).fill(-1),h=[],g=[],_=[1,d,d*l];for(let e=0;e<u-1;e++)for(let t=0;t<l-1;t++)for(let r=0;r<d-1;r++){let a=p(r,t,e),s=[0,0,0],l=0;for(let e=0;e<8;e++)for(let t=0;t<3;t++)if(!(e>>t&1)){let n=a+(e&1)*_[0]+(e>>1&1)*_[1]+(e>>2&1)*_[2],r=f[n],i=f[n+_[t]];if(r<0==i<0)continue;for(let n=0;n<3;n++)s[n]+=n===t?r/(r-i):e>>n&1;l++}l&&(m[a]=h.length/3,h.push((r-c+s[0]/l)*o,n+(t+s[1]/l)*o,i+(e+s[2]/l)*o))}for(let e=1;e<u-1;e++)for(let t=1;t<l-1;t++)for(let n=1;n<d-1;n++)for(let r=0;r<3;r++){let i=p(n,t,e),a=f[i]<0;if(a===f[i+_[r]]<0)continue;let o=_[(r+1)%3],s=_[(r+2)%3],c=[m[i-o-s],m[i-s],m[i],m[i-o]];a?g.push(c[0],c[1],c[2],c[0],c[2],c[3]):g.push(c[0],c[2],c[1],c[0],c[3],c[2])}rS(e,h,0,o);let v=g;s.forEach((t,n)=>{let r=h.length/3;v=aS(h,v,t),rS(e,h,r,o/2**(n+1),2)});let y=new ns,b=new Float32Array(h.length),x=[0,0,0];for(let t=0;t<h.length;t+=3)nS(e,h[t],h[t+1],h[t+2],o*.12,x),b.set(x,t);return y.setAttribute(`position`,new V(h,3)),y.setAttribute(`normal`,new po(b,3)),y.setIndex(v),y}function aS(e,t,n){let r=new Map,i=[],a=(e,t)=>e<t?e*1e6+t:t*1e6+e,o=t=>n(e[t*3],e[t*3+1],e[t*3+2]);for(let n=0;n<t.length;n+=3){let i=[t[n],t[n+1],t[n+2]];if(i.some(o))for(let t=0;t<3;t++){let n=i[t],o=i[(t+1)%3],s=a(n,o);if(!r.has(s)){r.set(s,e.length/3);for(let t=0;t<3;t++)e.push((e[n*3+t]+e[o*3+t])/2)}}}for(let e=0;e<t.length;e+=3){let n=[t[e],t[e+1],t[e+2]],o=n.map((e,t)=>r.get(a(e,n[(t+1)%3]))),s=o.filter(e=>e!==void 0).length;if(s===3)i.push(n[0],o[0],o[2],o[0],n[1],o[1],o[2],o[1],n[2],o[0],o[1],o[2]);else if(!s)i.push(...n);else{for(;o[0]===void 0||s===2&&o[1]===void 0;)n=[n[1],n[2],n[0]],o=[o[1],o[2],o[0]];i.push(n[0],o[0],n[2]),s===1?i.push(o[0],n[1],n[2]):i.push(o[0],n[1],o[1],o[0],o[1],n[2])}}return i}function oS(e,t,n,r=1.2,i=0){let a=r;for(let o=r;o>i;o-=.03){if(e(t,n,o)<0){let r=o;for(let i=0;i<12;i++){let i=(a+r)/2;e(t,n,i)<0?r=i:a=i}return a}a=o}return i}var sS=t({body:()=>wS,ear:()=>CS,face:()=>SS,tail:()=>TS}),{abs:cS,max:lS,min:uS,sin:dS,exp:fS,hypot:pS,PI:mS}=Math,{clamp:hS,smoothstep:gS,lerp:_S}=wn,vS=(e,t,n)=>dS(e*61+2*dS(t*43))*dS(n*57-t*38)*.5+dS(e*143+n*97)*dS(t*131-n*61)*.5,yS=(e,t,n)=>fS(-(((e-t)/n)**2)),bS=e=>(hS(e,-.2,1.2)-.5)*.13;function xS(e,t,n,r,i){let a=r[0]-n[0],o=r[1]-n[1],s=hS(((e-n[0])*a+(t-n[1])*o)/(a*a+o*o),0,1);return fS(-((pS(e-n[0]-s*a,t-n[1]-s*o)/i)**2))}function SS(e,t,n,r){let i=cS(e),a=gS(n,.05,.35),o=vS(e*.4,t*.4,n*.4),s=pS(i-.335,t)-.022,c=pS(e/.1,(t+.315)/.085),l=gS(-n,-.05,.45),u=gS(t,.3,.62),d=.27*u*(1-gS(i,.2,.5))+.62*l*gS(t,-.45,.1);d+=a*(.33*xS(e,t,[0,.18],[0,.64],.075)+.13*xS(i,t,[.17,.24],[.21,.5],.03)+.1*xS(i,t,[.1,.03],[.085,.14],.045)),d+=a*(.3*xS(i,t,[.185,-.09],[.165,-.19],.035)+.1*xS(i,t,[.56,-.03],[.7,-.1],.03)),d+=a*.9*yS(s,.168,.012)+.16*gS(i,.6,.74)*a;let f=a*(.22*yS(s,.245,.07)*(t>0?1:.7)+.22*xS(i,t,[.22,.22],[.45,.26],.07)),p=a*gS(-t,.3,.4)*(1-gS(i,.27,.45)),m=.62*p*gS(i,.12,.2)*(.5+.5*dS((t-.2*i)*135)),h=gS(-t,.4,.54)*(1-gS(i,.3,.62))*gS(n,-.35,0),g=.28*a*yS(i,.5,.16)*yS(t,-.3,.16),_=.2*a*yS(e,0,.07)*yS(t,-.17,.09),v=lS(p*.95-m,h*1.1,f+g+_)-a*.5*xS(i,t,[.12,-.505],[.3,-.44],.022),y=n>.15?gS(s,.164,.205)*gS(c,.62,1.05):1,b=n>.3?1-.75*lS(yS(i,0,.022)*gS(-t,.33,.37)*gS(t,-.47,-.44),xS(i,t,[0,-.437],[.092,-.48],.024)):1,x=_S(.026,.0115,a)+.01*gS(i,.45,.7)*a+.004*gS(t,.35,.6)*a+.006*h,S=[e*1.2,t+.22+(t>.1?.1:0)-(t<-.36?.55:0),n-.72-u*.4],C=.8*gS(-n,-.05,.5);return{ginger:bS(1.02-d+o*.05),white:bS(v-.06+o*.05),tick:.1+.12*u,puff:c<.95&&n>.3?-.3:.4*l,length:x*y*b,comb:S.map((t,n)=>t+([e*.4,-1,-.35][n]-t)*C),lean:.86}}var CS=(e,t)=>(n,r,i,a,o)=>{let[s,c]=t[o],l=c>mS?-dS(c):0;if(!l)return{ginger:bS(.8-.2*gS(s,.6,1)),white:-1,tick:.15,puff:0,length:.0125-.004*lS(0,s),comb:[e*.2,1,-.1],lean:.86};let u=gS(c,mS,mS*1.55),d=1-gS(c,mS*1.02,mS*1.45);return{ginger:bS(1),white:bS(.12+.45*u),tick:0,puff:-.3*d-.12*gS(l,.1,.4),length:.013*(1-.75*d)*(1-.3*lS(0,s)),comb:[e*.8,.5,.35],lean:.8}};function wS(e,t,n,r,{limb:i,front:a,foot:o,side:s,cleft:c,outside:l}){let u=vS(e,t,n),d=cS(e),f=(e-s*.082)*s,p=gS(-t,-.09,.13),m=gS(n,.13,.3),h=.17+.52*p+.44*m*(1-.55*gS(t,.12,.24));h+=.12*gS(-n,.24,.34)*p;let g=gS(r.z,.05,.6)*gS(n,.19,.29),_=yS(t-d*.6,-.005,.034),v=g*(1-gS(d,.045+.03*gS(t,0,.05),.125))*(1-.7*_),y=gS(-r.y,.35,.85)*gS(-t,.03,.1),b=lS(v*1.05,y),x=.55+.45*gS(-t,.02,.16);h=_S(h,x,i*gS(-t,-.02,.08));let S=gS(-r.x*s,.05,.75)*gS(-f,-.02,.02);b=lS(b,i*(.62*S+.22*gS(-t,.1,.24)+(a?.12*gS(r.z,0,.8):.12*gS(-r.z,.2,.9)))),h=_S(h,.35,c),b=_S(b,lS(.8*b,.34+.12*gS(r.z,-.2,.7)),o)*(1-.8*c);let C=g*(1-gS(t,.1,.2)),w=i*gS(-t,-.03,.08),T=(_S(.027+.006*C+.005*y,.0165,w*gS(-t,.02,.14))*(1-o)+o*.0085)*(1-c)*l,E=[e*(.6+1.6*C),-(.22+1.1*C+.5*p),-1+1*C+.45*gS(-n,.24,.34)],D=o>.5?[f*s*.8,-.35,1]:[f*s*1.2,-1,-.18];return{ginger:bS(h+u*.07),white:bS(b-.04+u*.06),tick:.24*(1-o*.6),puff:.35+.6*(1-p),length:t<-.29?0:T,comb:E.map((e,t)=>_S(e,D[t],w)),lean:.86}}var TS=e=>(t,n,r)=>{let i=-r/e;return{ginger:bS(.36-.55*gS(i,.66,.84)-n*6+.05*dS(i*34)+vS(t,n,r)*.07),white:-1,tick:.2,puff:1,length:.031*(1-.1*i),comb:[t*2,n*2,-1],lean:.82}},{sin:ES,cos:eC,abs:tC,exp:nC,min:rC,max:iC,hypot:aC,PI:oC,pow:sC}=Math,{smoothstep:cC,lerp:lC}=wn,uC=.197,dC={x:.335,y:0,r:.182},fC=-.455,pC=new tS().ball([0,.13,-.1],[.74,.6,.62]).ball([.33,.24,.02],[.42,.4,.44],.2).ball([.4,-.16,.13],[.385,.385,.43],.22).ball([0,.24,.22],[.48,.4,.35],.22).ball([0,-.32,.12],[.5,.26,.46],.2).ball([0,-.17,.46],[.17,.17,.23],.2).ball([0,-.55,.46],[.17,.095,.2],.12).ball([.155,-.41,.51],[.185,.13,.2],.08);function mC(e,t,n){let r=pC.at(e,t,n);if(n<.15)return r;let i=aC(tC(e)-dC.x,t-dC.y);return r-.022*nC(-(((i-dC.r-.045)/.045)**2))+.035*(1-cC(i,.06,dC.r+.01))}function hC(e,t,n){let r=new ns;r.setAttribute(`position`,new V(e,3));for(let[e,t]of Object.entries(n))r.setAttribute(e,new V(t,3));return r.setIndex(t),r.computeVertexNormals(),r}var gC=e=>.078*(1-e*e);function _C(e){let t=[],n=[],r=[],{r:i}=dC;return[...[0,.25,.5,.7,.85,.95,1].map(e=>[e,gC(e),1]),[1,.004,0],[1.03,.018,0],[1.065,.01,0],[1.09,-.03,0]].forEach(([a,o,s],c)=>{for(let l=0;l<56;l++){let u=2*oC*l/56,d=eC(u),f=s?0:.13*sC(iC(0,-d*e*.86-ES(u)*.5),14),p=i*(a+f);if(t.push(p*d,p*ES(u),o),n.push(s,a*d,a*ES(u)),c){let e=t.length/3-1,n=e-56,i=l?-1:55;r.push(n,e,n+i,n+i,e,e+i)}}}),hC(t,r,{ball:n})}function vC({ring:e,edge:t,rim:n}){let r={ring:{value:new B(...e)},edge:{value:new B(...t)},rim:{value:new B(...n)}},i=new sc({side:2,toneMapped:!1});return i.customProgramCacheKey=()=>`bard-eye`,i.onBeforeCompile=e=>{Object.assign(e.uniforms,r),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 ball;varying vec3 vBall;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vBall=ball;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vBall;uniform vec3 ring,edge,rim;`).replace(`#include <color_fragment>`,`
        vec2 e=vBall.yz;float r=length(e),a=atan(e.y,e.x),w=fwidth(r)+.012;
        float p=length(e/vec2(.75,.77));
        float fibre=.5+.5*sin(a*37.+3.*sin(a*5.))*sin(a*19.+r*9.);
        vec3 c=mix(ring,edge,smoothstep(.74,.95,r))*(.88+.2*fibre);
        c*=.62+.5*smoothstep(.75,-.7,e.y);
        c=mix(vec3(.004,.005,.006)+vec3(.018,.024,.03)*smoothstep(.1,-.55,e.y),c,smoothstep(1.-w*1.7,1.+w*1.7,p));
        c=mix(c,rim,smoothstep(.90,.985,r));
        float g=smoothstep(.150,.105,length((e-vec2(-.20,.33))*vec2(1.,.86)));
        g=max(g,.8*smoothstep(.062,.03,length(e-vec2(.23,.40))));
        g=max(g,.16*smoothstep(.12,.0,abs(length(e-vec2(0.,.06))-.52))*smoothstep(-.25,-.5,e.y));
        diffuseColor.rgb=vBall.x>.5?mix(c,vec3(1.),g):rim;`)},i}function yC(e,t){let n=new z,r=[0,0,0],i=0;for(let e=0;e<12;e++){let a=t*(dC.x+(dC.r+.04)*eC(e*oC/6)),o=dC.y+(dC.r+.04)*ES(e*oC/6),s=oS(pC.at,a,o);nS(pC.at,a,o,s,.02,r),n.add(new z(...r)),i+=s/12}n.normalize().lerp(new z(0,.02,1),.5).normalize(),e.quaternion.setFromUnitVectors(new z(0,0,1),n),e.position.set(t*dC.x,dC.y,i+.012)}function bC(e,t){let n=new Float32Array(1104),r=[],i=[];for(let e of[0,1])for(let n=0;n<=7;n++)for(let a=0;a<=22;a++){if(r.push(...t.map(e=>e*(n===7?.07:1-.45*(n/7)**2))),a===22||n===7)continue;let o=(e*8+n)*23+a,s=o+22+1;i.push(...e?[o,o+1,s,o+1,s+1,s]:[o,s,o+1,o+1,s,s+1])}let a=hC(n,i,{color:r}),o=a.attributes.position;o.setUsage(xt),a.attributes.normal.setUsage(xt);let s=new Tc(a,new lh({vertexColors:!0,emissive:new B(...t).multiplyScalar(.12),side:2}));e.add(s);let c=-1;return e=>{let t=rC(1,e);if(s.visible=t<.97,!s.visible||tC(t-c)<.002)return;c=t;let n=dC.r*1.05;for(let e=0;e<o.count;e++){let r=e%23,i=(e-r)/23,a=i>7,s=i%8/7,c=-eC(oC*r/22),l=Math.sqrt(iC(0,1-c*c)),u=a?-1:1,d=lC((a?-.28:-.35)*l,u*l,t),f=lC(u*l,d,s);o.setXYZ(e,n*c,n*f,gC(aC(c,f))+(a?.01:.026)+.01*ES(oC*s)*(1-t))}o.needsUpdate=!0,a.computeVertexNormals(),a.computeBoundingSphere()}}function xC(e,t){let n=e.attributes.position,r=new Float32Array(n.count*3);for(let e=0;e<n.count;e++)t(n.getX(e),n.getY(e),n.getZ(e)).toArray(r,e*3);return e.setAttribute(`color`,new po(r,3)),e}function SC(e){let t=-.315,n=oS(pC.at,0,t),r=new tS().ball([.04,-.28300000000000003,n-.012],[.048,.03,.05],.05).ball([0,-.293,n+.006],[.052,.036,.046],.05).ball([0,-.343,n-.004],[.03,.036,.042],.05).ball([.05,-.309,n+.03],[.017,.011,.022],.012,0,!0),i=new B(e),a=new B(2756364),o=new B;return xC(iS(r.at,.12,[-.405,-.225],[n-.08,n+.07],.0085),(e,n)=>o.copy(i).lerp(a,.9*nC(-(((tC(e)-.052)/.018)**2+((n-t-.004)/.012)**2))))}var CC=[[0,-.375],[0,fC],[.026,-.463],[.06,-.47300000000000003],[.092,-.491]];function wC(e){let t=[],n=[],r=[],i=new B(e),a=new df(CC.map(([e,t])=>new z(e,t,0)),!1,`centripetal`);for(let e of[-1,1])for(let o=0;o<=22;o++){let s=o/22,c=a.getPoint(s),l=a.getTangent(s),u=.0075*(1-.7*s*s);for(let r of[-1,1]){let a=e*(c.x-l.y*u*r),o=c.y+l.x*u*r;t.push(a,o,oS(pC.at,a,o)+.017),n.push(i.r,i.g,i.b)}if(o<22){let e=t.length/3-2;r.push(e,e+2,e+1,e+1,e+2,e+3)}}return hC(t,r,{color:n})}var TC={at:[.6,.48,.02],up:[.6,.8],tall:.5,half:.32};function EC(e,t,n){let{up:r,tall:i,half:a}=TC,o=iC(0,t),s=a*sC(iC(0,1-sC(o,2.1)),.62)*(1-.16*o)+.03*iC(0,-t),c=.2*sC(s/a,.8),l=tC(ES(n)),u=n>oC,d=-s*eC(n)*(u?.95:1)-.045*o,f=i*t,p=-(u?iC(0,c-.045)*l-.012*(1-l):c*l)-.05*o*o,m=.42,h=d*eC(m)+p*ES(m),g=-d*ES(m)+p*eC(m);return[e*(h*r[1]+f*r[0]),f*r[1]-h*r[0],g]}function ew(e,t){let n=t?34:24,r=t?16:11,i=[],a=[],o=[];for(let t=0;t<=r;t++)for(let s=0;s<n;s++){let c=-.3+1.3*sC(t/r,.85),l=2*oC*s/n;if(i.push(...EC(e,c,l)),o.push([c,l]),t<r){let r=t*n+s,i=t*n+(s+1)%n;e>0?a.push(r,r+n,i,r+n,i+n,i):a.push(i,r+n,r,i,i+n,r+n)}}return Cx(hC(i,a,{}),CS(e,o),uC,2.3)}function tw(e,t){let n=31,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff,i=[],a=new B(.97,.93,.85),o=new B(.9,.74,.55);function s(e,t,n,r,a,o,s,c=7){let l=[],u=new z(...n).normalize(),d=new z(...r);for(let e=0;e<=c;e++){let n=e/c;l.push(new z(...t).addScaledVector(u,a*n).addScaledVector(d,a*n*n).multiplyScalar(uC))}i.push({points:l,width:o,tint:s,own:e})}for(let t of[-1,1])for(let n=0;n<13;n++){let i=n%3,o=(n-i)/3,c=.15+.036*o+.012*i,l=-.355-.042*i-.004*o;s(e,[t*c,l,oS(pC.at,c,l)-.01],[t*(.95+.1*r()),-.06-.2*i+.1*(r()-.5),.3-.11*o],[t*-.05,-.2-.16*r()-.05*i,-.24],.8+.42*r(),.001,a)}let c=i.length;for(let t of[-1,1])for(let n=0;n<3;n++){let i=.27+.05*n,o=.25+.01*n;s(e,[t*i,o,oS(pC.at,i,o)-.01],[t*(.05+.2*n),.9,.32],[t*.2,-.12,-.34],.26+.12*r(),6e-4,a,5)}return t.forEach((e,t)=>{let n=t?1:-1;for(let t=0;t<95;t++){let t=r(),i=r();s(e,EC(n,-.02+.62*t*t+.05*i,oC*(1.94-.42*i)),[n*(.95-.15*t),.3+.45*r(),.42],[n*.05,.1,-.42],(.36-.27*t)*(.7+.6*r()),7e-4,o,3)}}),{list:i,far:c}}function nw(e,t,n,r){let i=x7(e,...n.build.head);i.scale.setScalar(uC);let a=(e,t,n)=>n>.12&&tC(e)<.78&&t<.7;S7(Cx(iS(mC,.92,[-.8,.88],[-.86,.86],r?.056:.075,r?[a,(e,t,n)=>n>.4&&tC(e)<.34&&t<-.2]:[a]),SS,uC,1.9),i,t,uC);let o=vC(n.eyes),s=new oh({vertexColors:!0,roughness:.5,emissive:3019534,side:2}),c=[],l=[-1,1].map(e=>{let t=x7(i),r=new Tc(_C(e),o);yC(t,e),t.add(r);let a={scale:{y:1}},s=bC(t,n.lids);return c.push(()=>{s(a.scale.y),r.scale.setScalar(iC(1,a.scale.y))}),a}),u=[-1,1].map(e=>{let n=x7(i,e*TC.at[0],TC.at[1],TC.at[2]);return S7(ew(e,r),n,t,uC),n});i.add(new Tc(SC(n.nose),s));let d=new Tc(wC(n.lips),s);i.add(d);let f=oS(pC.at,0,fC),p=([e,t,n])=>[e,-.48100000000000004+(t+.412)*.9,f+.012+(n-.775)],m=_9(s,p);return i.add(m.mesh),{head:i,ears:u,eyes:l,shape:p,blink:()=>c.forEach(e=>e()),blep:m.pose,hairs:()=>tw(t.bone(i,uC),u.map(e=>t.bone(e,uC)))}}var{abs:rw,max:iw,min:aw,exp:ow,hypot:sw}=Math,{smoothstep:cw}=wn,lw=-.297,uw=1.13,dw=new tS().ball([0,.016,.095],[.134,.16,.18]).ball([0,.004,-.06],[.144,.158,.2],.12).ball([0,.03,-.192],[.132,.146,.12],.1).ball([0,.065,-.07],[.105,.128,.17],.1).ball([0,.1,.16],[.09,.085,.12],.1).ball([0,-.015,.198],[.108,.12,.095],.1).limb([0,.065,.16],[0,.172,.285],.124,.118,.1),fw={at:(e,t,n)=>dw.at(e,t,n/uw)};function pw(e,t){let n=new tS,r=e=>[rw(e.x),e.y,e.z],[i,a,o]=e.map(r),[s,c,l]=t.map(r),u=[o[0],o[1]+.045,o[2]-.004],d=[l[0],-.192,l[2]-.012];n.ball([i[0]+.004,0,i[2]-.014],[.052,.105,.074],.1,.25).limb(i,a,.058,.049,.06).limb(a,u,.048,.037,.05).limb(u,o,.037,.036,.03).ball([s[0]+.002,-.022,s[2]+.014],[.06,.122,.102],.1,-.2).limb(s,c,.066,.052,.06).limb(c,d,.055,.037,.06).limb(d,l,.037,.037,.05);for(let[e,t,r]of[o,l]){n.ball([e,t-.003,r+.01],[.043,.034,.05],.03);for(let i of[-1.5,-.5,.5,1.5])n.ball([e+i*.0205,t-.009,r+.05-.0085*rw(i)],[.0165,.0215,.025],.006)}return n}function mw(e,t,n=24){for(let r=0;r<n;r++){let n=new Float32Array(t.length),r=new Float32Array(t.length);for(let i=0;i<e.length;i+=3)for(let a=0;a<3;a++)n[e[i+a]]+=t[e[i+(a+1)%3]],r[e[i+a]]++;t=t.map((e,t)=>(e+n[t]/r[t])/2)}return t}function hw(e,t,n,r,i){let a=n.map(e=>e.nodes.map(e=>e.position)),[o,s]=[a[0],a[1]],c=pw(o,s),l=iS((e,t,n)=>{let r=fw.at(e,t,n),i=c.at(e,t,n),a=iw(0,.055-rw(r-i))/.055,o=aw(r,i)-a*a*.055*.25,s=lw-t,l=iw(0,.012-rw(o-s))/.012;return iw(o,s)+l*l*.012*.25},.24,[-.34,.3],[-.42,.52],i?.0145:.018,[(e,t,n)=>t<-.232]),u=[e,...n.flatMap(e=>e.nodes),r];for(let e of u)e.updateMatrix();let d=u.map((e,t)=>t?e.matrix.clone().invert():new xr),f=l.attributes.position,p=f.count,m=new Float32Array(p*5),h=[],g=mw(l.index.array,Float32Array.from({length:p},(e,t)=>{let n=f.getX(t),r=f.getY(t),i=f.getZ(t);return cw(fw.at(n,r,i)-c.at(n,r,i),-.1,.11)*cw(rw(n),0,.035)}));for(let e=0;e<p;e++){let t=f.getX(e),i=f.getY(e),o=f.getZ(e),s=t<0?-1:1,c=o>-.02,l=n.findIndex(e=>e.side===s&&e.front===c),[d,p,_]=a[l],v=g[e]*cw(rw(t),0,.035),y=new z().subVectors(p,d).normalize(),b=new z().subVectors(_,p).normalize(),x=y.add(b).normalize(),S=cw((t-p.x)*x.x+(i-p.y)*x.y+(o-p.z)*x.z,-.035,.035),C=cw(_.y+.03-i,-.014,.014),w=.9*cw((i-.1)*.6+(o/uw-.27)*.8,-.02,.1),[[T,E],[D,O],[k,A]]=[[0,(1-v)*(1-w)],[1+l*3,v*(1-S)],[2+l*3,v*S*(1-C)],[3+l*3,v*C],[u.length-1,(1-v)*w]].sort((e,t)=>t[1]-e[1]),j=E+O+A;m.set([T,D,k,O/j,A/j],e*5);let M=(rw(t)-rw(_.x))/.0205,N=C*cw(o,_.z+.048,_.z+.062)*iw(...[-1,0,1].map(e=>ow(-(((M-e)/.2)**2))));h.push({limb:v,front:c,foot:C,side:s,cleft:N,outside:cw(sw(t,i-r.position.y,o-r.position.z),.095,.135)})}l.setAttribute(`bind`,new po(m,5));let _=Cx(l,(e,t,n,r,i)=>wS(e,t,n/uw,r,h[i]),1,1.6);t.add(_,e,1,!1,u.map((e,n)=>t.bone(e,1,!1,d[n])))}var{exp:gw,min:_w,sqrt:vw}=Math,yw={paint:sS,model({body:e,fur:t,look:n,legs:r,detail:i}){let a=nw(e,t,n,i);return a.head.rotation.x=-.24,hw(e,t,r,a.head,i),{...a,flex:a.blink}},colors:{dark:[[.105,.043,.01],[.285,.132,.031]],warm:[[.56,.2,.024],[.94,.34,.036],[1,.455,.076]],light:[[.58,.4,.22],[.9,.73,.5]],fleck:[[.42,.22,.07],[.7,.5,.28]],skin:[.7,.4,.32],agouti:.12,soften:.9,melt:.055,mottle:.15,stray:{light:[.87,.8,.66],warm:[.88,.48,.15],silver:[.7,.5,.28],fleck:[.46,.26,.085],dark:[.34,.18,.06]}},eyes:{ring:[.47,.46,.18],edge:[.22,.23,.09],rim:[.012,.008,.006]},lids:[.8,.36,.075],nose:0xb35c4a,lips:8013366,tailWidth:e=>(.044-.008*e+.022*gw(-e*12))*_w(1,vw(9*(1-e))),build:{bristle:.9,crown:.055,size:1,length:1.02,low:.014,head:[0,.19,.354],tail:.8,brush:1}},{exp:bw,sign:xw}=Math,Sw=[{id:`molly`,name:`Molly`,title:`The Original`,about:`Queen of 3 AM. Bleps without warning.`,accent:`#ff9a2e`,icon:`./cat.svg`,stats:{Fluff:3,Stare:4,Blep:5}},{id:`alisa`,name:`Alisa`,title:`The Fluffstorm`,about:`Leaves fur in rooms nobody entered.`,accent:`#35d0a0`,icon:`./cat-alisa.svg`,stats:{Fluff:5,Stare:3,Blep:2}},{id:`bard`,name:`Bard`,title:`The Golden Loaf`,about:`Saw everything. Regrets nothing.`,accent:`#ff4a3a`,icon:`./cat-bard.svg`,stats:{Fluff:3,Stare:5,Blep:1}}],Cw=`3am-cat.cat`,ww=e=>Sw.some(t=>t.id===e);function Tw(e=()=>window.localStorage){try{let t=e().getItem(Cw);return ww(t)?t:null}catch{return null}}function Ew(e,t=()=>window.localStorage){try{t().setItem(Cw,e)}catch{}}var eT=e=>e,tT=(e,t,n)=>{let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)},nT=(e,t,n)=>bw(-(((e-t)/n)**2));function rT([e,t,n],r,i,a=0,o=0){let s=xw(e),c=t-.003,l=e-s*.331,u=bw(-(Math.hypot(l/.27,c/.25)**3))*Math.min(1,Math.max(0,(n-.1)/.3));return e-=u*l*o*tT(Math.abs(l),.07,.18)*nT(c,0,.11),[e+u*(l*r+s*a),t+u*c*i,n+u*i*.03]}var iT={molly:{paint:Ex,colors:{dark:[[.0065,.005,.0048],[.03,.022,.019]],warm:[[.2,.078,.027],[.45,.18,.062],[.62,.29,.115]],light:[[.52,.47,.42],[.86,.83,.78]],fleck:[[.16,.085,.041],[.12,.112,.106]],skin:[.342,.12825,.0836],agouti:0,soften:1,stray:{light:[.8,.77,.72],warm:[.62,.3,.13],silver:[.42,.4,.38],fleck:[.42,.22,.1],dark:[.05,.042,.038]}},eyes:{inner:[.45,.48,.23],outer:[.37,.46,.28],glow:[.16,.19,.08],pupil:[.058,.099]},nose:2759707,fine:(e,t,n)=>n>=.4&&e>=-.6&&e<=.36&&t<=.08,fringe:{color:[.44,.37,.32],count:34,length:1,width:5e-4},warp:eT,ear:{at:[.46,.26,.05],wide:1,tall:1,lean:.36,turn:.45},build:{bristle:.7,size:1,length:1.09,stretch:1.09,low:0,chin:0,trunk:[1,1],neck:1,leg:1,tail:1,brush:1}},alisa:{paint:C5,colors:{dark:[[.012,.009,.007],[.042,.031,.022]],warm:[[.1,.06,.034],[.36,.205,.095],[.56,.36,.185]],light:[[.5,.46,.41],[.84,.81,.76]],fleck:[[.16,.105,.06],[.2,.18,.15]],skin:[.42,.23,.18],agouti:.55,soften:1.9,stray:{light:[.8,.77,.72],warm:[.46,.33,.21],silver:[.42,.38,.33],fleck:[.36,.25,.16],dark:[.07,.052,.04]}},eyes:{inner:[.43,.47,.24],outer:[.33,.41,.23],glow:[.14,.17,.08],pupil:[.106,.107]},nose:0xc4705e,layers:1.7,fine:(e,t,n)=>n>-.12&&t>-.55&&(n>.3||t>.15),fringe:{color:[.78,.71,.62],count:90,length:1.35,width:6e-4},warp:e=>{let[t,n,r]=rT(e,-.02,.18,-.01,.16),i=tT(r,.5,.75)*tT(-n,.12,.3);return t*=1+.1*nT(n,-.12,.28)+.16*i-.05*tT(n,.2,.5),n=n>.18?.18+(n-.18)*.84:n,r+=.055*tT(r,.45,.8)-.03*nT(n,.02,.12)*nT(t,0,.16)*tT(r,.4,.6),[t,n,r]},ear:{at:[.44,.22,.04],wide:1.1,tall:1.02,lean:.44,turn:.36},build:{bristle:.32,size:1.05,length:1.18,stretch:1.083,low:.012,chin:0,trunk:[1.1,1.05],neck:1.26,leg:1.12,tail:1.04,brush:1.15}},bard:yw},aT=e=>{let t=Math.sin(e*127.1+31.7)*43758.5453;return t-Math.floor(t)},oT=e=>(e=Math.min(1,Math.max(0,e)))*e*(3-2*e);function sT(e,t=0){let n=3.6+1.8*aT(t*7.3);for(let r=1;r<=e;r++)n+=12+8*aT(t*7.3+r);return n}function cT(e,t=0){let n=sT(0,t);for(let r=0;e>n;r++){let i=3+2*aT(t*7.3+r+.5);if(e<n+i)return Math.min(oT((e-n)/.45),oT((n+i-e)/.28));n+=12+8*aT(t*7.3+r+1)}return 0}var lT=e=>e.speed<.08&&!e.airborne&&!e.climb&&!e.swipe&&!e.dig&&!e.hiss;function uT(){let e=null,t=0,n=0;return{update(r,i){i.time===0&&(e=null,t=n=0);let a=0;return i.blep===void 0?lT(i)?(e===null&&(e=i.time,n++),a=cT(i.time-e,n)):e=null:(a=t=i.blep,e=null),t=a>=t?a:Math.max(a,t-r*8)}}}var dT=e=>Math.min(1,Math.max(0,e)),fT=e=>e*e*(3-2*e),pT=(e,t,n)=>e+(t-e)*n,mT={x:-2.43,y:.4,z:-1.35,hinge:-.275},hT={x:-2.1,z:mT.z,range:1},gT={hop:.46,creak:2.5,fall:2.98,leap:2.94,slam:3.2,land:3.4,hiss:3.34,calm:4.35},_T=4.8,vT=[1.02,1.24,1.46,1.68,1.9,2.12,2.34],yT={x:mT.x+.22,y:mT.y,z:mT.z},bT={x:mT.x+1.06,z:mT.z},xT=-Math.PI/2,ST=1.05;function CT(e,t){let{hop:n,leap:r,land:i}=gT;if(t<r){let r=fT(dT(t/n)),i=Math.atan2(Math.sin(xT-e.yaw),Math.cos(xT-e.yaw));return{x:pT(e.x,yT.x,r),z:pT(e.z,yT.z,r),y:pT(e.y,yT.y,r)+.24*Math.sin(r*Math.PI),yaw:e.yaw+i*fT(dT(t/n*1.5))}}let a=dT((t-r)/(i-r)),o=fT(dT((t-i-.06)/.3))*.12;return{x:pT(yT.x,bT.x,a)+o,z:bT.z,y:yT.y*(1-a)+1.35*a*(1-a),yaw:xT+ST*fT(dT((t-r-.12)/.5))}}var wT=1.63;function TT(e,t=0){if(!e)return wT*(1-fT(dT(t/.9)));let{creak:n,fall:r,slam:i}=gT;if(e<n)return wT;if(e<r){let t=(e-n)/(r-n);return wT-.13*t-.12*Math.sin(t*Math.PI*3)**2}let a=(e-r)/(i-r);if(a<1)return 1.5*(1-a**2.2);let o=e-i;return o<.16?.13*Math.sin(o/.16*Math.PI):o<.26?.04*Math.sin((o-.16)/.1*Math.PI):0}var{sin:ET,cos:eE,min:tE,max:nE}=Math,{hop:rE,creak:iE,leap:aE,land:oE,hiss:sE,calm:cE}=gT,lE=vT[0],uE=vT.at(-1),dE=lE-.16,fE={hold:[[0,0],[.1,1],[cE,1],[_T,0]],y:[[0,.321],[.1,.25],[.24,.34],[rE,.27],[dE,.23],[iE,.23],[iE+.2,.29],[aE,.26],[aE+.12,.34],[oE,.27],[oE+.18,.375],[cE-.1,.365],[_T,.321]],z:[[0,0],[rE,-.01],[dE,0],[iE,0],[iE+.16,-.1],[aE,-.1],[aE+.14,0],[_T,0]],tilt:[[0,0],[.1,.12],[.22,-.42],[rE,.12],[dE,.74],[iE,.74],[iE+.2,.12],[aE,.02],[aE+.14,-.5],[oE,-.1],[oE+.18,.19],[cE,.17],[_T,0]],nod:[[0,0],[rE,.2],[dE,.62],[iE,.62],[iE+.2,-.28],[aE,-.3],[oE,-.1],[oE+.2,-.12],[cE,-.1],[_T,0]],front:[[0,.2],[rE,.1],[iE,.1],[aE,.1],[aE+.12,.27],[oE,.19],[oE+.18,.13],[cE,.13],[_T,.2]],back:[[0,-.25],[rE,-.005],[aE,-.005],[aE+.12,-.1],[oE,-.2],[oE+.18,-.13],[cE,-.13],[_T,-.25]],frontUp:[[0,0],[.08,0],[.24,.1],[rE-.04,0],[aE,0],[aE+.1,.2],[oE,.03],[oE+.08,0],[_T,0]],backUp:[[0,0],[.14,0],[.3,.07],[rE,0],[aE+.04,0],[aE+.2,.08],[oE,0],[_T,0]],ears:[[0,0],[rE,0],[dE,-.5],[iE,-.5],[iE+.14,.15],[aE,.1],[aE+.2,-.78],[cE,-.74],[_T,0]],lids:[[0,0],[dE,0],[lE,.45],[iE,.45],[iE+.1,-.12],[cE,-.05],[_T,0]],raise:[[0,0],[rE,.5],[dE,.85],[iE,.85],[aE,.7],[aE+.2,1],[cE,1],[_T,0]],puff:[[0,0],[iE,0],[aE,.2],[oE,1.5],[cE,1.4],[_T,.1]],arch:[[0,0],[oE,0],[oE+.2,1.5],[cE,1.4],[_T,0]],tongue:[[0,0],[iE,0],[iE+.12,.75],[aE,.75],[aE+.14,0],[_T,0]],gape:[[0,0],[aE+.06,0],[sE,1],[cE-.25,1],[cE,0],[_T,0]]},pE=e=>e*e*(3-2*e);function mE(e,t){let n=1;for(;n<e.length-1&&t>e[n][0];)n++;let[r,i]=e[n-1],[a,o]=e[n];return i+(o-i)*pE(tE(1,nE(0,(t-r)/(a-r))))}function hE({low:e=0,length:t=1,size:n=1,bristle:r=1,crown:i=0}={}){let a=nE(0,t*n-1)*.42+i,o={hold:0,puff:0,raise:0,tongue:0,gape:0,arch:0},s=0,c=0;return{now:o,update(n=0){if(n){s=n*_T;for(let e in fE)o[e]=mE(fE[e],s);o.y-=e,o.z-=a*tE(1,s/rE)*(1-tE(1,nE(0,(s-aE)/(oE-aE)))),o.puff*=r,o.front*=t,o.back*=t,c=0;for(let e of vT)c=nE(c,1-tE(1,Math.abs(s-e)/.1));s>lE-.2&&s<uE+.12&&(o.tongue=.25+.75*pE(c))}else for(let e in o)o[e]=0},body(e,t){if(!o.hold)return e.scale.setScalar(1),t;let{hold:n,y:r,z:i,tilt:a,arch:l}=o,u=o.gape*.0035*ET(s*70),d=e.position,f=e.rotation;return d.set(d.x*(1-n)+u,d.y+(r-d.y-.005*pE(c))*n,d.z+(i-d.z)*n),e.scale.set(1+.03*l,1+.1*l,1-.13*l),f.set(f.x+(a-f.x)*n,f.y*(1-n),f.z*(1-n)),t+(a-t)*n},paw(e,t,n,r){let{hold:i,tilt:a,arch:s}=o,c=(e?o.front:o.back)-o.z,l=.036+(e?o.frontUp:o.backUp)-o.y,u=eE(a),d=ET(a),f=(c*u-l*d)/(1-.13*s),p=-(l*u+c*d)/(1+.1*s);return[n+(f-t-n)*i,r+(nE(.05,p)-r)*i]},head(e,t,n){if(!o.hold)return;let{hold:r,nod:i,gape:a}=o;e.rotation.set(e.rotation.x*(1-r)+(-.31+i+.07*pE(c)+a*.02*ET(s*55))*r,e.rotation.y*(1-r)-.3*a*r,e.rotation.z*(1-r));for(let e of t)e.rotation.x+=(o.ears-e.rotation.x)*r;for(let e of n)e.scale.y+=(1-o.lids-e.scale.y)*r}}}var{sin:gE,max:_E}=Math;function vE(e){let t=[];function n(e,n,r,i,a,o,s=o,c=o){let l=new B(n);e.scale(o,s,c).translate(r,i,a),e.setAttribute(`color`,new V(Array.from({length:e.attributes.position.count},()=>[l.r,l.g,l.b]).flat(),3)),t.push(e)}let r=()=>new ym(1,14,10),i=()=>new Ed(1,1,6);n(r(),3804176,0,-.085,-.015,.135,.115,.075),n(r(),0xd9685f,0,-.135,.025,.08,.05,.055);for(let e of[-1,1])n(i().rotateX(Math.PI),0xfff6e4,e*.072,-.045,.045,.017,.085,.017),n(i(),0xfff6e4,e*.055,-.15,.05,.013,.05,.013);let a=new Tc(x3(t),new oh({vertexColors:!0,roughness:.5})),[,o,s]=e([0,-.4,.775]);return a.position.set(0,o,s),a.visible=!1,a}function yE({bristle:e=1}={}){let t={amount:0,puff:0},n=1-e,r=.008+.09*n,i,a,o=0,s=0,c=0,l=0;return{now:t,update(i=0,a=0,u=0,d=0){t.amount=i,t.puff=1.45*e*i*(1-.3*u);let f=i*(1-u);o=1.5*f*(1-.4*d),s=r*f*(1-d*.6),c=(.215-.11*n)*f,l=i*gE(a*70)},body(e,n){return t.amount?(e.position.x+=.003*l,e.position.y+=s,e.scale.set(1+.03*o,1+.1*o,1-.13*o),e.rotation.x+=c,n+c):n},paw(e,n,r,i){if(!t.amount)return[r,i];let a=n+r+(e?-.034:.04)*o;return[a/(1-.13*o)-n,(i+s-c*(a-n))/(1+.1*o)]},teeth(e,t){i=vE(t),a=i.position.z,e.add(i)},head(e,n,r,o=0){let{amount:s}=t,u=_E(o,s);if(i.visible=u>.02,i.position.z=a-.3*_E(0,a-.68)*s,i.scale.set(.9+.3*u,_E(.02,u)*1.25,1.15),!s)return;let d=e.rotation;d.set(d.x+(-.36-c-d.x)*s+.02*l,d.y*(1-s),d.z*(1-s));for(let e of n)e.rotation.x+=(-.76-e.rotation.x)*s;for(let e of r)e.scale.y+=(1.06-e.scale.y)*s}}}var{sin:bE,cos:xE,PI:SE,sqrt:CE,abs:wE,atan2:TE}=Math,{clamp:EE,lerp:eD,damp:tD,smoothstep:nD}=wn,rD=(e,t,n=t)=>e.map(([e,r,i,a,o])=>[e,r,i,a*t,o*n]),iD=(e,t,n)=>e.map(e=>e.map((e,r)=>r===n?e*t:e));function aD(e,t,{paint:n,build:r}){let i=new C7;i.loft(iD(rD([[-.352,0,.002,0,0],[-.326,0,.006,.084,.09],[-.255,0,.003,.14,.139],[-.165,0,-.003,.137,.146],[-.062,0,-.006,.121,.149],[.046,0,-.002,.135,.164],[.13,0,.009,.147,.177],[.21,0,.025,.134,.178],[.286,0,.04,.092,.135],[.33,0,.042,.054,.084],[.35,0,.051,0,0]],...r.trunk),r.length,0),54,6,!0),i.loft(iD(rD([[-.095,0,.22,0,0],[-.048,0,.235,.09,.092],[.047,0,.243,.122,.124],[.138,0,.262,.125,.124],[.188,0,.276,.096,.1],[.222,0,.286,.05,.055],[.235,0,.286,0,0]],r.neck),r.length,2),36,4);let a=r.stretch||1;i.build(e,t,(e,t,r,...i)=>n.torso(e,t,r/a,...i))}function oD(e,t,{paint:n,build:r},i,a){let o=i*(a?.079:.083),s=(a?.184:-.213)*r.length,c=a?.133:.166,l=a?.16:.151,u=x7(e,o,0,s),d=x7(e,o),f=x7(e,o);if(n.haunch){let e=new C7;e.loft(rD([[-c-.03,0,0,0,0],[-c,0,0,.043,.046],[-c*.82,0,.002,a?.053:.049,a?.059:.055],[-c*.55,0,.008,.062,a?.069:.09],[0,0,0,a?.063:.068,a?.071:.095],[.06,0,0,.041,.046],[.076,0,0,0,0]],r.leg),24,4),e.build(u,t,n.haunch(i,a));let o=new C7;o.loft(rD([[-l-.022,0,0,0,0],[-l,0,.002,.037,.036],[-l*.73,0,0,.034,.035],[-l*.25,0,0,.042,.042],[0,0,0,.048,.052],[.03,0,0,.044,.048],[.055,0,0,0,0]],r.leg),20,4),o.build(d,t,n.shin(i,a),1.2);let s=new C7;s.oval(0,.002,.004,.041,.033,.05);for(let e of[-1.5,-.5,.5,1.5]){let t=wE(e)>1?.9:1;s.oval(e*.0195,-.006,.049-.0095*wE(e),.0162*t,.0235*t,.027,16)}for(let e=1;e<s.vertices.length;e+=3)s.vertices[e]=Math.max(s.vertices[e],-.026);s.build(f,t,n.paw(i,a),2.2)}return p.nodes=[u,d,f],Object.assign(p,{side:i,front:a}),p;function p(e,t,n,p,m,h,g,_,v,y,b,x=0){let S=e+(i<0?eD(SE,.55,x):0)+(a?0:eD(SE*.84,SE*1.04,x)),C=i<0&&a?g:0,w=a?v.dig(i):v.kick(i),T=bE(S)*t+m*(a?.174:-.151)+C*.24-_*s*.12+(a?.022:-.038)+w.reach,E=Math.max(0,xE(S))*n+m*(a?.073:.102)+C*.185+w.up,D=Math.max(.07,.285-r.low+p-v.drop-E-_*s-v.now.tilt*T-h*.026);y.now.hold&&([T,D]=y.paw(a,s,T,D)),[T,D]=b.paw(a,s,T,D);let O=Math.max(.001,Math.hypot(T,D)),k=(c*c-l*l+O*O)/(2*O),A=(a?-1:1)*CE(Math.max(0,c*c-k*k)),j=(k*T+A*D)/O,M=(A*T-k*D)/O;u.rotation.x=TE(-j,-M),u.scale.y=Math.hypot(M,j)/c,d.position.set(o,M,s+j),d.rotation.x=TE(j-T,D+M),d.scale.y=Math.hypot(D+M,T-j)/l,f.position.set(o,-D,s+T),f.rotation.x=-_+m*(a?-.46:.92)-h*.44+C*.63+w.turn}}function sD(e,t,{paint:n,build:r,tailWidth:i}){let a=x7(e,0,.044,-.264*r.length);a.scale.setScalar(r.tail);let o=.021,s=new C7;for(let e=0;e<=29;e++){let t=e/29,n=i?i(t):(.045-t*.017+.02*Math.exp(-t*14))*Math.min(1,CE(12*(1-t)))*r.brush;e&&s.ring((e-1)*14,14);for(let t=0;t<14;t++){let r=2*SE*t/14;s.vertices.push(n*bE(r),n*xE(r),-e*o)}}let c=s.geometry(n.tail(29*o));return t.add(c,a,1,!0),function(e,n,r,i,s,c){a.rotation.y=(.3*bE(e*2.15)-.42*s)*(1-c*.8),a.rotation.z=(.36*xE(e*2.15)+.34)*(1-c*.8);let l=0,u=0;for(let a=0;a<=29;a++){let s=a/29,d=eD(eD(.22+Math.min(s*2.6,1)*(1.03-n*.91-i*.42)+(1.42-1.07*n)*Math.max(0,s-.69)*4+bE(e*3-5*s)*.37,.61+s*.58,r),.8+Math.min(s*3,1)*.62+Math.max(0,s-.7)*2.4+bE(e*9-4*s)*.05,c);a&&(u-=xE(d)*o,l+=bE(d)*o),t.tail[a].set(l,u,d)}}}function cD(){let e=(e,t,n,r,i)=>nD(e,t,n)*(1-nD(e,r,i)),t={reach:0,up:0,turn:0},n={drop:0,tilt:0,nod:0,raise:0,ears:0,lids:0,squat:0},r=0,i=0,a=0;return{now:n,get drop(){return n.drop},reset(){for(let e in n)n[e]=0;r=0},update(t,o){let s=e(t,0,.03,.04,.09),c=e(t,.07,.14,.21,.27),l=e(t,.22,.27,.45,.5),u=e(t,.5,.57,.71,.76),d=e(t,.74,.78,.87,.9),f=nD(t,.88,.94),p=f*bE(t*150)*.012,m={drop:.05*s+.05*c+.03*l+.085*u+.012*d+.1*f,tilt:.17*c+.16*l-.38*u+.15*d+.06*f+p,nod:.6*c+.42*l+.2*u+.2*d-.12*f,raise:.25*c+.3*l+u+.75*d,ears:-.12*u-.75*f,lids:.55*u,squat:u};for(let e in m)n[e]=tD(n[e],m[e],24,o);r=tD(r,l,24,o),i=3*SE*EE((t-.24)/.24,0,1),a=t},dig(e){if(r<.001)return t;let n=i+(e<0?0:SE);return{reach:r*(.05+.085*xE(n)),up:r*.075*Math.max(0,-bE(n)),turn:r*(.25-.5*xE(n))}},kick(e){let t=EE((a-(e<0?.755:.825))/.075,0,1),r=n.squat*.075,i=bE(SE*t);return{reach:r-i*.21,up:i*.075,turn:i*1.1}}}}var lD;async function uD({detail:e=`high`,kind:t=`molly`}={}){let n=iT[t],r=hE(n.build),i=yE(n.build);n.model||(lD??=new sb().loadAsync(cx));let a=n.model?null:(await lD).scene,o=new wi;o.scale.setScalar(n.build.size);let s=x7(o),c=Tx({detail:e,colors:n.colors,layers:n.layers,blend:!!n.model}),l=cD();n.model||aD(s,c,n);let u=n.model?null:v9(s,c,a,n),d=[-1,1].flatMap(e=>[oD(s,c,n,e,!0),oD(s,c,n,e,!1)]);if(n.model){for(let e of d)e(0,0,0,0,0,0,0,0,l,r,i);u=n.model({body:s,fur:c,look:n,legs:d,detail:e!==`low`})}let{head:f,ears:p,eyes:m,shape:h,earPoint:g,blep:_,flex:v}=u,y=uT();i.teeth(f,h);let b=sD(s,c,n);c.build(o,u.hairs?u.hairs():S5(c.bone(f,o9),p.map(e=>c.bone(e,o9)),o9,h,g,n.fringe));let x=new z,S=new z,C=0,w=0,T=0,E=0,D=0,O=0,k=0;function A(e,t,n,r){let i=Math.min(e,.1);for(;i>1e-5;){let e=Math.min(i,1/90),a=[.05*bE(t*1.7),EE(-r*.14,-.5,.5)+.12*w*xE(C*2),-EE(n,0,4)*.1];[`x`,`y`,`z`].forEach((t,n)=>{S[t]+=((a[n]-x[t])*260-S[t]*17)*e,x[t]+=S[t]*e}),i-=e}c.drag.copy(x)}function j(e,t){let{time:a,speed:o,airborne:u,vy:h,dig:g=0}=t;a===0&&(C=w=T=E=D=O=k=0,x.set(0,0,0),S.set(0,0,0),l.reset());let j=bE(SE*t.swipe),M=EE(o/3.6,0,1);l.update(g,e),r.update(t.drink);let{drop:N,nod:P,raise:ee,ears:F,lids:te}=l.now;E=tD(E,+t.climb,17,e),w=tD(w,M,16,e),k=tD(k,t.climb?0:nD(o,4.1,5.1),9,e),T=tD(T,u&&!t.climb?1:0,18,e),D=tD(D,EE(-h*.064,-.36,.3)*T,20,e),O=tD(O,Math.max(M**2*.5,T*.75),7,e),i.update(t.hiss,a,T,w),c.setPuff(Math.max(O,i.now.puff)+r.now.puff),C+=e*eD(5+w*21+k*1.5,17,E),A(e,a,o,u?h:0);let ne=k*(1-T)*(1-E),re=eD((.147*w+.052*k)*(1-T),.134,E),ie=.003*bE(a*2.8)+.013*w*xE(C*2)*(1-k)+ne*(.02*bE(C*2+.9)-.034),ae=ne*.17*xE(C+.3),oe=D+l.now.tilt+.06*w*(1-T)*(1-E)*(1-k)*bE(C*2+.6)-ae;s.position.set(.011*w*(1-k)*bE(C),.321-n.build.low+ie-N+.15*E,0),s.rotation.set(oe-1.22*E,.09*j,.033*w*(1-k)*bE(C)),oe=i.body(s,r.body(s,oe));for(let e of d)e(C,re,re*.55,ie,T,E,j,oe,l,r,i,k);f.rotation.set(-.31+.25*w+.048*bE(a*2.3)+.95*E+.18*T+P+ae*.75,.245*bE(a*1.46)*(1-w)*(1-.7*ee)-.29*j,.09*bE(a*2.1)*(1-w));let se=Math.min(1,wE((a+.6)%3.76-2)*12);for(let e of m)e.scale.y=.04+.96*se*(1-te);for(let e=0;e<2;e++)p[e].rotation.x=.18*w+.3*k*(1-T)+.45*T+.21*Math.max(0,bE(a*4.2+e))**28+F;r.head(f,p,m),i.head(f,p,m,r.now.gape),_(y.update(e,t.drink?{...t,blep:r.now.tongue}:t)),b(a,w,E,T,j,Math.max(ee,r.now.raise,i.now.amount)),v?.()}return j(0,{time:0,speed:0,vy:0,airborne:!1,climb:!1,swipe:0,dig:0}),{root:o,update:j,dispose:function(){o.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()})}}}var dD=t({solids:()=>fD,targets:()=>pD}),fD=[{x:-.25,z:-.48,w:3.26,d:1.8,h:.91},{x:-4.41,z:-2.13,w:1.18,d:3.74,h:.96},{x:-4.32,z:.67,w:1.36,d:1.82,h:2.78},{x:-.59,z:-3.42,w:6.46,d:1.16,h:.96},{x:.4,z:-3.77,w:.72,d:.46,h:1.68},{x:3.03,z:1.48,w:.88,d:.88,h:.69},{x:-.39,z:-.65,w:1.03,d:.78,h:2.04,key:`main`},{x:2.2,z:-3.38,w:.58,d:.55,h:1.58,key:`cake`},{x:-2.61,z:-3.38,w:.67,d:.61,h:1.44,key:`fruit`},{x:-4.12,z:-.85,w:.45,d:.48,h:1.59,key:`jar`},{x:3.03,z:1.48,w:.34,d:.34,h:1.24,key:`milk`}],pD={main:{x:-.39,y:1.41,z:-.65,label:`Smash gingerbread house`,value:400,color:0xdf8938,range:1.04},cake:{x:2.2,y:1.25,z:-3.38,label:`Squash cake`,value:150,color:0xffe6bf,range:1.18},fruit:{x:-2.61,y:1.2,z:-3.38,label:`Scatter oranges`,value:75,color:0xff9533,range:1.14},jar:{x:-4.12,y:1.27,z:-.85,label:`Crack cookie jar`,value:125,color:0xf64838,range:1.1},milk:{x:3.03,y:.96,z:1.48,label:`Spill milk`,value:100,color:0xe6f7ff,range:1.02}},mD={living:{x:0,z:0,yaw:0},garden:{x:-6.45,z:-8,yaw:0},bedroom:{x:3.55,z:-8,yaw:0},kitchen:{x:10,z:0,yaw:0},study:{x:12.55,z:-13,yaw:-Math.PI/2},bathroom:{x:18,z:-1,yaw:0}};function hD(e,t,n){let r=mD[e],i=Math.cos(r.yaw),a=Math.sin(r.yaw);return{x:r.x+t*i+n*a,z:r.z+n*i-t*a}}var gD={length:4,halfWidth:1.25,z:-1.2},_D=gD.halfWidth-.26,vD={x:4.74,z:3.74},yD={x:2.74,z:2.74},bD=e=>e===`bathroom`?yD:vD,xD=e=>-bD(e).x,SD=(e,t)=>e===`study`&&Math.abs(t-gD.z)<=_D?4.74+gD.length:bD(e).x,CD=(e,t)=>e===`study`&&t>4.74?gD.z-_D:-bD(e).z,wD=(e,t)=>e===`study`&&t>4.74?gD.z+_D:bD(e).z,TD=e=>({x:4.74,z:e,dx:1,dz:0}),ED=e=>({x:e,z:3.74,dx:0,dz:1}),eO={x:-2.35,z:-3.74,dx:0,dz:-1,window:!0},tO={living:[],garden:[],kitchen:[],study:[],bedroom:[],bathroom:[]};function nO(e,t,n,r){tO[e].push({...t,to:n,arrival:r,primary:!0}),tO[n].push({...r,to:e,arrival:t,primary:!1})}nO(`living`,TD(2.7),`kitchen`,{x:-4.74,z:2.7,dx:-1,dz:0}),nO(`living`,eO,`garden`,ED(4.1)),nO(`kitchen`,{x:3.75,z:-3.74,dx:0,dz:-1},`study`,{...TD(gD.z),x:4.74+gD.length}),nO(`study`,ED(3.6),`bedroom`,TD(-1.4)),nO(`garden`,TD(-1.635),`bedroom`,{x:-4.74,z:-1.635,dx:-1,dz:0}),nO(`kitchen`,TD(0),`bathroom`,{x:-2.74,z:1,dx:-1,dz:0});function rO(e,t,n,r){return tO[e].find(e=>{let i=(t.x-e.x)*e.dx+(t.z-e.z)*e.dz,a=(t.z-e.z)*e.dx-(t.x-e.x)*e.dz,o=e.window||e.arrival.window?.58:.72;return i>=-.025&&Math.abs(a)<o&&n*e.dx+r*e.dz>.24})}var iO=G(1457208),aO=G(0xffcd79),oO=G(9315122),sO=G(0xc3713b,{metalness:.41,roughness:.27}),cO=G(0xfde5b7,{roughness:.34}),lO=G(0xfffaf1),uO=G(0xc6722e),dO=G(9388829),fO=G(0xb46734),pO=G(0xff890e),mO=G(2106931,{roughness:.25}),hO=e=>new sc({color:e,toneMapped:!1}),gO=hO(0xffdf8b),_O=Math.PI/2,vO=new hm;function yO(e,t,n,r,i,a,o,s,c){return X(e,new b3(a,o,s,2,c),t,n,r,i)}function bO(e,t,n,r,i,a,o){let s=X(e,vO,t,n,r,i);return s.scale.set(a,o,1),s}function xO(e,t,n,i){let a=document.createElement(`canvas`);a.width=a.height=e,i(a.getContext(`2d`),e);let o=new yd(a);return o.wrapS=o.wrapT=r,o.repeat.set(t,n),o.colorSpace=ht,o.anisotropy=4,o}function SO(e){let t=xO(256,9,7,(t,n)=>{t.fillStyle=`#59473b`,t.fillRect(0,0,n,n);for(let e=0;e<n;e+=128)for(let r=0;r<n;r+=128){t.fillStyle=e===r?`#675147`:`#d4b68f`,t.fillRect(e+1,r+1,126,126),t.fillStyle=e===r?`#212f36`:`#e3cfaa`,t.fillRect(e+3,r+3,122,122),t.strokeStyle=e===r?`#b49a65`:`#987047`,t.strokeRect(e+10,r+10,108,108),t.save(),t.translate(e+64,r+64);for(let n=0;n<8;n++)t.rotate(Math.PI/4),t.fillStyle=e===r?`#485a58`:`#c6af8a`,t.beginPath(),t.ellipse(0,24,7,17,0,0,U),t.fill();t.restore()}for(let r=0;r<4500;r++)t.fillStyle=e()<.5?`#5c403219`:`#ffe6c221`,t.fillRect(e()*n,e()*n,2,2)}),n=xO(128,12,8,(e,t)=>{e.fillStyle=`#8c7361`,e.fillRect(0,0,t,t);for(let t=0;t<4;t++)for(let n=-1;n<2;n++){let r=n*64+t%2*32;e.fillStyle=`#e3ba94`,e.fillRect(r+1,t*32+1,62,30),e.fillStyle=`#fee5bf`,e.fillRect(r+1,t*32+1,61,28)}}),r=xO(64,1,1,e=>{let t=e.createRadialGradient(32,32,1,32,32,32);t.addColorStop(0,`#ffffff`),t.addColorStop(.38,`#ffffff3c`),t.addColorStop(1,`#ffffff00`),e.fillStyle=t,e.fillRect(0,0,64,64)});return{tile:G(0xffffff,{map:t,roughness:.43}),subway:G(0xffffff,{map:n,roughness:.32}),glow:new sc({map:r,color:0xff9d36,blending:2,transparent:!0,opacity:.63,depthWrite:!1}),shade:new sc({map:r,color:1051673,transparent:!0,opacity:.8,depthWrite:!1})}}function CO(e,t,n,r,i,a,o=o6){Z(e,o,t,n,r,i-.016,a,.055),Z(e,iO,t,n,r+.03,i-.127,a-.128,.018),Z(e,o,t,n,r+.045,i-.17,a-.17,.018),Z(e,q,t,n+a*.32,r+.092,.247,.043,.044);for(let i of[-1,1])Z(e,K,t+.095*i,n+a*.32,r+.07,.04,.034,.048)}function wO(e,t){let n=Y(e,0,0,-4),r=Y(e,-5,0,0);r.rotation.y=_O,Z(e,r6,0,-.174,0,10.36,.305,8.36),Z(e,K,0,-.115,0,10.37,.026,8.37),Z(e,i6,0,-.031,0,10.14,.056,8.14),bO(e,t.tile,0,0,0,10,8).rotation.x=-_O;let i=[gO,hO(0xff584d),gO,hO(6750129),hO(6667007)],a=new wl(vO,t.glow,74),o=0;e.add(a);function s(e,r,s){let[c,l]=tO.kitchen,u={x:e===n?l.x:-c.z,width:1.92,bottom:-.01,top:e===n?2.3:1.93},d=T3(e,Z,e===n?[u,{x:.414,width:2.71,bottom:1.272,top:3.328}]:u);d(iO,0,1.94,-.11,r+.19,3.88,.21),d(t.subway,0,1.91,.001,r,3.8);for(let[t,n,i,a]of[[3.52,.111,.141,iO],[3.62,.092,.189,K],[3.772,.242,.24,o6],[3.913,.078,.304,r6]])Z(e,a,0,t,.048,r+.151,n,i);for(let t of[-1,1])Z(e,o6,t*(r/2-.035),1.85,.035,.16,3.7,.18);let f=[];for(let t=0;t<=s;t++){let n=(t/s-.5)*(r-.22),c=3.81-.363*Math.abs(Math.sin(t/s*3*Math.PI));f.push(W(n,c,.693)),Q(e,i[t%5],n,c-.053,.693,.036,.057,.036);let l=new xr().makeScale(.385,.385,1);l.setPosition(n,c-.057,.722),e.updateMatrix(),a.setMatrixAt(o++,l.premultiply(e.matrix))}f6(e,i6,f,.011,s*2)}s(n,10,39),s(r,8,33);function c(e,t,n,r){Z(e,iO,t,.44,.574,n,.88,1.023),Z(e,r6,t,.875,.576,n,.094,1.143),Z(e,cO,t,.929,.586,n,.062,1.171);for(let i=0;i<r;i++)CO(e,t+n*((i+.5)/r-.5),.484,1.069,n/r,.746)}c(n,-.59,6.46,8),c(r,1.08,1.66,2),c(r,3.646,.708,1);function l(e,t,n,r){Z(e,iO,t,2.836,.292,n,1.342,.531);for(let i=0;i<r;i++)CO(e,t+n*((i+.5)/r-.5),2.837,.551,n/r,1.285);Z(e,r6,t,2.126,.31,n+.082,.079,.631),Z(e,gO,t,2.072,.544,n-.119,.019,.053)}l(n,-2.678,3.366,4),l(n,2.24,.82,1),l(r,1.05,1.53,2),t6(n,.414,2.3,.086,2.71,2.056);for(let e of[-.941,1.769])Z(n,cO,e,2.3,-.02,.067,2.119,.4);for(let e of[-.039,.86])Z(n,cO,e,2.3,.129,.054,2.119,.094);for(let e of[1.272,3.328])Z(n,cO,.414,e,-.02,2.793,.063,.4);Z(n,cO,.414,2.299,.131,2.793,.063,.099),Z(n,r6,.414,1.23,.17,2.877,.086,.34),yO(n,a6,.4,.856,1.151,1.736,.344,.251,.084),Z(n,mO,.4,.967,.767,1.447,.02,.567),Z(n,o6,.4,.981,.769,1.355,.014,.483),f6(n,K,[W(.4,.96,.313),W(.4,1.493,.312),W(.4,1.531,.673),W(.4,1.369,.761)],.039);for(let e of[.151,.649])$(n,q,e,1.039,.309,.062,.157),Z(n,K,e,1.132,.309,.157,.04,.045);let u=Y(r,-.67,0,0);Z(u,oO,0,.96,.712,1.77,.014,1.24),yO(u,oO,0,1.38,.644,1.828,2.701,1.264,.14),yO(u,J,0,.961,1.226,1.805,1.741,.223,.094),yO(u,J,0,2.278,1.226,1.805,.847,.223,.091);for(let e of[1.61,2.056])yO(u,a6,-.483,e,1.398,.571,.078,.11,.031);for(let[e,t,n,r]of[[.23,1.57,.26,aO],[.446,1.153,-.164,a6],[-.194,.97,.2,a6]]){let i=Y(u,e,t,1.34);i.rotation.z=n,Z(i,r,0,0,0,.33,.31,.015),Q(i,o6,0,.117,.027,.039);for(let e=0;e<3;e++)Z(i,r6,-e*.016,.03-e*.051,.011,.217-e*.031,.013,.006)}Q(u,K,.399,2.439,1.348,.217,.092,.028);let d=Y(r,2.604,0,0);Z(d,mO,0,.484,.559,1.357,.951,1.119),Z(d,q,0,.463,1.122,1.186,.635,.066),Z(d,i6,0,.441,1.166,1.076,.468,.04),Z(d,hO(0xff7c27),0,.318,1.191,.894,.034,.016),Z(d,K,0,.698,1.211,1.108,.047,.088);for(let e=-2;e<=2;e++)Q(d,a6,e*.234,.867,1.128,.065,.065,.066);for(let e of[-.312,.312])for(let t of[.337,.834])$(d,i6,e,.972,t,.206,.031),$(d,q,e,.989,t,.14,.012),$(d,mO,e,.997,t,.118,.016);Z(d,sO,0,3.109,.296,.784,1.13,.591),X(d,new Td(.589,1.113,.659,4,1,!1,Math.PI/4),sO,0,2.708,.411).scale.z=.636,Z(d,q,0,2.368,.528,1.678,.112,1.054),Z(d,gO,0,2.297,.538,1.4,.035,.81),Q(d,sO,.29,1.159,.499,.243,.176,.236),$(d,K,.29,1.301,.499,.143,.044),Q(d,i6,.29,1.355,.499,.049),f6(d,i6,[W(.126,1.253,.499),W(.146,1.542,.499),W(.45,1.542,.499),W(.46,1.235,.499)],.025),f6(d,sO,[W(.447,1.155,.499),W(.603,1.231,.499),W(.664,1.315,.499)],.041);for(let[e,t,n]of[[q,.411,.163],[a6,.343,.215]])$(u,e,0,3.166,n,t,.07).rotation.x=_O;for(let e=0;e<12;e++)Q(u,i6,.286*Math.sin(e/12*U),3.166+.286*Math.cos(e/12*U),.254,.019);Z(u,i6,0,3.278,.257,.027,.245,.019),Z(u,i6,.094,3.166,.257,.19,.037,.019);for(let e of[-3.592,1.54]){for(let t=0;t<4;t++)$(n,t%2?a6:K,e,.976+t*.038,.598,.203,.033);$(n,J,e,1.209,.598,.12,.19),$(n,i6,e,1.307,.598,.104,.007),Q(n,J,e+.117,1.219,.598,.084,.07,.029)}$(r,cO,1.421,1.122,.392,.161,.319);for(let e=-2;e<=2;e++){let t=Y(r,1.421,1.118,.392+e*.039);t.rotation.z=e*.231,$(t,r6,0,.238,0,.017,.468),Q(t,e%2?sO:r6,0,.501,0,.069,.094,.026)}for(let[e,t]of[[r,.926],[n,-.928],[n,2.265]]){Z(e,J,t,.971,.976,.434,.02,.537),Z(e,J,t,.698,1.233,.434,.563,.023);for(let n of[.464,.509,.896])Z(e,a6,t,n,1.251,.436,.017,.016);for(let n of[-1,1])Z(e,aO,t+n*.163,.698,1.251,.013,.561,.017)}}function TO(e,t){let n=Y(e,-.25,0,-.48);Z(n,iO,0,.423,0,3.019,.817,1.574).castShadow=!0,Z(n,r6,0,.811,0,3.251,.112,1.781);for(let e=0;e<9;e++)Z(n,e%2?uO:fO,0,.881,(e-4)*.2,3.26,.058,.199);Z(n,q,0,.837,0,3.268,.021,1.809);for(let e=-1;e<=1;e++)CO(n,e*.943,.454,.79,.929,.644);for(let e of[-1,1]){let t=Y(n,e*1.516,0,0);t.rotation.y=e*_O,CO(t,0,.454,0,1.323,.644);for(let t of[-.744,.744])$(n,q,e*1.469,.437,t,.093,.764),$(n,o6,e*1.469,.437,t,.102,.626)}bO(n,t.shade,0,.004,0,5.63,3.6).rotation.x=-_O,$(n,a6,-.148,.926,-.171,.788,.032),$(n,J,-.148,.945,-.171,.739,.011),$(n,a6,-.148,.952,-.171,.696,.011);for(let[e,t]of[[-.989,.431],[-1.222,.347],[-1.228,.624],[1.186,-.346],[.969,-.529]]){$(n,uO,e,.941,t,.133,.052);for(let r=0;r<4;r++)Q(n,i6,e+.069*Math.sin(r*_O),.967,t+.067*Math.cos(r*_O),.021,.009,.021)}$(n,aO,1.122,1.005,.253,.086,.557).rotation.z=_O,$(n,r6,1.122,1.005,.253,.039,.873).rotation.z=_O;let r=Y(e,3.03,0,1.48);for(let e of[-.239,.239])for(let t of[-.239,.239])$(r,r6,e,.314,t,.046,.628),$(r,K,e,.169,t,.05,.044);$(r,r6,0,.619,0,.455,.101).castShadow=!0,$(r,J,0,.675,0,.449,.03),bO(r,t.shade,0,.003,0,1.878,1.878).rotation.x=-_O}function EO(e){let t=[J,o6,aO,pO];Z(e,uO,0,.262,0,1.042,.524,.761).castShadow=!0;let n=new Tf;n.moveTo(-.52,0),n.lineTo(0,.445),n.lineTo(.52,0),n.closePath(),X(e,new lm(n,{depth:.761,bevelEnabled:!1}),uO,0,.522,-.38);for(let n of[-1,1]){let i=Y(e,n*.298,.743,0);i.rotation.z=-n*.69,Z(i,dO,0,0,0,.834,.092,.962).castShadow=!0,Z(i,lO,0,.061,0,.834,.058,.967);for(let t=0;t<10;t++){let r=t*.099-.442;Q(i,lO,n*.403,.037,r,.076,.045,.061),Q(i,lO,n*.407,-.002,r,.034,.069+t%3*.039,.031),Q(e,t%2?lO:J,0,1.084,r,.064)}for(let e=0;e<4;e++)for(let n=0;n<6;n++)Q(i,t[(n+e)%4],e*.177-.268,.091,n*.16-.407,.058,.049,.058);for(let t=0;t<8;t++)Q(i,lO,t*.106-.366,.056,.478,.073,.058,.047),Q(e,t%2?J:lO,.498*n,.06+t*.066,.384,.05);let a=Y(e,.526*n,0,0);a.rotation.y=n*_O;for(let e of[-.182,.182])r(a,e,.273,0);r(e,n*.311,.286,.381)}function r(e,t,n,r){Z(e,lO,t,n,r,.218,.221,.039),Z(e,gO,t,n,r+.023,.171,.171,.016),Z(e,dO,t,n,r+.039,.014,.184,.016),Z(e,dO,t,n,r+.039,.184,.014,.016)}yO(e,dO,0,.172,.403,.236,.344,.034,.018),Z(e,lO,0,.345,.406,.285,.031,.051);for(let t of[-1,1])Z(e,lO,t*.133,.171,.402,.028,.343,.053);Q(e,aO,.068,.168,.436,.027);for(let t=0;t<12;t++)Q(e,t%3?o6:J,Math.sin(t/12*U)*.113,.609+Math.cos(t/12*U)*.113,.409,.039);Z(e,uO,.336,.996,-.17,.166,.411,.167),Z(e,lO,.336,1.201,-.17,.213,.072,.213),Z(e,dO,.336,1.241,-.17,.114,.009,.114)}function ek(e,t){if(e===`main`&&EO(t),e===`jar`){$(t,J,0,.271,0,.248,.466);for(let e of[.054,.455])$(t,K,0,e,0,.253,.034);Q(t,a6,0,.514,0,.281,.084,.281),Q(t,K,0,.621,0,.07);for(let e=0;e<8;e++){let n=Y(t);n.rotation.y=e*U/8,Q(n,uO,0,.248,.244,.082,.083,.012);for(let e=0;e<3;e++)Q(n,i6,.04*Math.sin(e*U/3),.254+.04*Math.cos(e*U/3),.256,.012)}}if(e===`cake`){$(t,q,0,.016,0,.228,.032),$(t,K,0,.115,0,.059,.21),$(t,a6,0,.222,0,.386,.033);for(let e=0;e<3;e++)$(t,oO,0,.277+e*.087,0,.308,.085),$(t,lO,0,.322+e*.087,0,.319,.035);for(let e=0;e<13;e++){let n=Y(t);n.rotation.y=e*U/13,Q(n,lO,0,.48,.301,.067,.039+e%3*.037,.047),Q(n,e%2?J:lO,0,.545,.222,.056)}Q(t,o6,0,.527,0,.149,.046,.041).rotation.y=-.7,Q(t,J,0,.59,0,.062)}if(e===`milk`){$(t,a6,0,.205,0,.187,.404),Q(t,a6,0,.401,0,.185,.069,.185),$(t,a6,0,.477,0,.126,.112),$(t,K,0,.538,0,.134,.027),$(t,hO(0xfdeacb),0,.556,0,.112,.009),f6(t,a6,[W(.146,.383,0),W(.331,.364,0),W(.318,.187,0),W(.17,.115,0)],.034);for(let e of[.114,.284])$(t,J,0,e,0,.191,.031)}if(e===`fruit`){X(t,new Td(.378,.221,.189,24),o6,0,.11,0),$(t,K,0,.203,0,.383,.024);for(let e=0;e<9;e++){let n=e/6*U,r=e<6?.219:.111,i=Math.sin(n)*r,a=Math.cos(n)*r,o=e<6?.254:.407;Q(t,pO,i,o,a,.116),Q(t,o6,i+.023,o+.109,a,.071,.02,.031).rotation.y=n}}m6(t)}function tk(){let e=s6(151219),t=new wi,n=SO(e),r=Y(t);wO(r,n),TO(r,n),m6(r),r.traverse(e=>{e.isMesh&&e.material.isMeshStandardMaterial&&(e.receiveShadow=!0)});function i(e,n,r,i,a,o){let s=new d_(e,n,o,1.8);return s.position.set(r,i,a),t.add(s),s}i(0xffa548,4.8,-3.716,1.905,-1.842,4.58),i(0xffb680,2.91,-3.119,2.211,1.627,4.06),i(8112127,4.3,.526,2.1,-3.351,4.6),i(0xffb358,3.44,3.512,1.941,-2.974,4.58);let a=i(0xffbe64,3.24,.386,2.24,.322,3.88),o=[];for(let[n,r]of Object.entries(pD)){let i=n===`main`?.958:n===`milk`?.69:.96,a=Y(t,r.x,i,r.z),s=Y(a);ek(n,s);let c=Y(a);if(n===`milk`)for(let t=0;t<6;t++)Q(c,a6,e()*.32-.16,.009,e()*.32-.16,.192,.012,.173);let l=n===`main`?44:14,u={main:[uO,dO,lO,J],jar:[J,a6,uO],fruit:[pO,o6,pO],cake:[lO,oO,J],milk:[a6,a6,J]}[n];for(let t=0;t<l;t++){let r=e()*U,i=e()*(n===`main`?.696:.331),a=u[t%u.length],o=Math.sin(r)*i,s=Math.cos(r)*i;a===pO?Q(c,a,o,.091,s,.092):Z(c,a,o,.023+e()*.045,s,.044+e()*.139,.044,.077+e()*.052).rotation.set(.311*e(),e()*U,e()*.426)}m6(c),o.push({key:n,whole:s,mess:c})}function s(e,t={}){a.intensity=3.24-(t.main||0)*1.99+.07*Math.sin(e*3.1);for(let{key:e,whole:n,mess:r}of o){let i=t[e]||0;n.visible=i<1,n.rotation.z=i*.37,n.scale.set(1+.119*i,Math.max(.001,1-i*i),1),r.visible=i>.12,r.scale.setScalar(Math.min(1,i*1.6))}}return s(0),{root:t,update:s,fixed:r}}var nk=t({solids:()=>rk,targets:()=>ik}),rk=[{x:0,z:-.85,w:3.34,d:1.55,h:.94},{x:2.43,z:.49,w:1.08,d:.86,h:.63},{x:0,z:-3.46,w:2.64,d:.74,h:.89},{x:-2.73,z:2.35,w:.94,d:.94,h:.73},{x:-3.48,z:.57,w:1.42,d:1.66,h:.61},{x:-4.68,z:0,w:.64,d:8,h:3.84},...[-1,1].map(e=>({x:e*3.16,z:-3.67,w:3.42,d:.66,h:3.84}))],ik={main:{x:.44,y:1.43,z:-.95,label:`Smash snow globe`,value:400,color:0x9feaff,range:1.07},lamp:{x:-1.22,y:1.53,z:-.97,label:`Smash lamp`,value:125,color:7993e3,range:.93},ink:{x:2.43,y:.79,z:.49,label:`Spill ink`,value:100,color:8351231,range:.9},clock:{x:0,y:1.31,z:-3.46,label:`Topple clock`,value:180,color:0xffbd66,range:1.03},tea:{x:-2.73,y:.89,z:2.35,label:`Break teapot`,value:120,color:0xf16a61,range:.92}};function ak(e,t=768){let n=document.createElement(`canvas`);n.width=n.height=t;let r=n.getContext(`2d`);r.scale(t/1e3,t/1e3),e(r);let i=new yd(n);return i.colorSpace=ht,i.anisotropy=4,i}function ok(e,t,n,r,i=8){e.beginPath();for(let a=0;a<2*i;a++){let o=U*a/(2*i),s=a%2?r*.35:r;e.lineTo(t+s*Math.cos(o),n+s*Math.sin(o))}e.closePath(),e.fill()}function sk(e,t){e.fillStyle=`#92353a`,e.fillRect(0,0,1e3,1e3),e.translate(500,500);for(let t=0;t<4;t++){e.strokeStyle=`#e8a663`,e.lineWidth=5,e.strokeRect(-490,-490,980,980),e.fillStyle=`#172f45`,e.fillRect(-476,-476,952,73),e.strokeRect(-396,-396,792,792);for(let t=-441;t<441;t+=63)e.fillStyle=`#ffcc82`,ok(e,t,-439,30),e.fillStyle=`#b44237`,ok(e,t,-439,17);e.fillStyle=`#392641`,ok(e,308,308,84),e.fillStyle=`#f0bf74`,ok(e,308,308,52),e.rotate(Math.PI/2)}for(let t=0;t<32;t++)e.rotate(U/32),e.fillStyle=`#df985a`,ok(e,0,327,t%2?24:40,6),e.fillStyle=`#372039`,ok(e,0,327,16);for(let[t,n]of[[292,`#dda35c`],[274,`#1c3446`],[174,`#e1ab6c`],[138,`#873038`]])e.fillStyle=n,ok(e,0,0,t,16);e.fillStyle=`#fad19c22`;for(let n=0;n<27e3;n++)e.fillRect(t()*1e3-500,t()*1e3-500,4,1)}function ck(e){e.fillStyle=`#ffeaca`,e.fillRect(0,0,1e3,1e3),e.translate(500,500),e.fillStyle=`#401f23`,e.font=`bold 110px Georgia`,e.textAlign=`center`;for(let t=1;t<=12;t++)e.fillText(String(t),369*Math.sin(t*U/12),36-369*Math.cos(t*U/12));e.fillRect(-18,-340,36,365),e.fillRect(-15,-22,265,44)}function lk(){let e=new wi,t=Y(e),n=s6(48621),r=G(0xffffff,{map:ak(e=>{for(let t=0;t<20;t++){e.fillStyle=[`#995638`,`#753a2c`,`#85432a`,`#72402e`][t%4],e.fillRect(0,t*50,1e3,50),e.fillStyle=`#321a16`,e.fillRect(n()*1e3,t*50,2,50),e.fillRect(0,t*50,1e3,2);for(let r=0;r<320;r++)e.fillStyle=r%2?`#401a1411`:`#ffd87b10`,e.fillRect(n()*1e3,t*50+n()*50,n()*110,1)}})}),i=G(6763307),a=G(0x9d2834),o=G(1986891),s=new sc({color:new B(4,2.1,.64)}),c=G(4491099),l=[9844533,2180695,7616826,0xd39847,1928020,4994645,0xa75130].map(e=>G(e)),u=(e,t,n,r,i,a,o)=>{let s=new d_(i,a,o);return s.position.set(t,n,r),e.add(s),s};function d(e,n,r,i,a,o){X(t,new hm(a,o),e,n,r,i).rotation.x=-Math.PI/2}d(r,0,0,0,10,8),Z(t,i6,0,-.116,0,10,.23,8),d(G(0xffffff,{map:ak(e=>sk(e,n))}),0,.009,.65,6.6,5.25),T3(t,Z,{x:0,width:2.8,bottom:.88,top:3.58})(o,0,1.94,-4.06,10,3.88,.12),Z(t,o,-5.06,1.94,0,.12,3.88,8),t6(t,0,2.23,-3.95,2.8,2.7);for(let e of[-1.4,1.4])Z(t,i6,e,2.23,-3.98,.081,2.78,.291);for(let e of[.88,3.58])Z(t,i6,0,e,-3.98,2.92,.075,.291);for(let e of[-.48,.48])Z(t,i6,e,2.23,-3.89,.062,2.78,.09);for(let e of[1.8,2.72])Z(t,i6,0,e,-3.89,2.92,.055,.09);u(e,.15,2.4,-3.07,7188223,5,4.6);function f(r,a,o,d){let f=Y(t,r,0,a);f.rotation.y=o,Z(f,i6,0,1.9,-.26,d,3.8,.12);for(let e=0;e<6;e++){let t=.78+e*.553;if(Z(f,i,0,t,0,d,.085,.65),Z(f,q,0,t,.327,d,.011,.014),e===5)break;for(let e=-d/2+.11;e<d/2-.23;){let r=.083+n()*.106,i=.245+n()*.215,a=Y(f,e+r/2,t+.043,.042+n()*.045);Z(a,l[Math.floor(n()*l.length)],0,i/2,0,r,i,.335);for(let e of[.12,.74,.84])Z(a,q,0,i*e,.17,r*.85,.012,.007);e+=r+.013}}Z(f,i,0,.36,0,d,.72,.55);for(let e=0;e<4;e++){let t=d*(e-1.5)/4;Z(f,i6,t,.395,.282,d/4-.045,.569,.041),Z(f,i,t,.395,.31,d/4-.115,.503,.046),Q(f,K,t,.543,.357,.036)}for(let e of[-d/2+.055,0,d/2-.055]){Z(f,i,e,1.92,.302,.126,3.82,.149),Z(f,q,e,1.92,.381,.021,3.82,.014);for(let t of[.75,3.51])Z(f,q,e,t,.334,.168,.104,.175)}Z(f,i,0,3.713,0,d,.272,.725),Z(f,q,0,3.821,.34,d,.048,.12);for(let e of[-d/2,d/2]){let t=Math.sign(e);for(let n=0;n<=22;n++){let r=n/22,i=e*(1-r),a=3.592-.341*Math.sin(r*Math.PI);Q(f,c,i,a,.45,.106,.12,.099).rotation.z=t*.7,n%2==0&&Q(f,s,i,a,.559,.034),n%5==1&&Q(f,J,i,a-.109,.508,.077)}}$(f,q,0,2.75,.48,.034,.76),Q(f,s,0,2.92,.55,.124,.246,.124);for(let e of[2.713,3.135])$(f,K,0,e,.55,.138,.047);u(e,r+.94*Math.sin(o),2.85,a+.94*Math.cos(o),0xff9641,3.55,3.25)}for(let e of[-1,1])f(e*3.16,-3.67,0,3.42),f(-4.68,1.84*e+.32,Math.PI/2,3.68);function p(e){let{x:n,z:r,w:a,d:o,h:s}=rk[e],c=Y(t,n,0,r);Z(c,i,0,s-.053,0,a,.106,o).castShadow=!0,Z(c,q,0,s-.097,0,a+.006,.021,o+.006);for(let e of[-1,1]){let t=e*(a/2-.174);for(let e of[-1,1]){$(c,i6,t,s*.45,e*(o/2-.128),.065,s*.9);for(let n of[.076,s-.26])$(c,q,t,n,e*(o/2-.128),.089,.061)}Z(c,i,e*a*.232,s-.181,0,a*.45,.156,o*.92),Q(c,K,e*a*.232,s-.18,o*.475,.041)}}p(0),p(2),Z(t,o,0,.946,-.85,2.95,.012,1.28);for(let e of[-1,1])Z(t,K,0,.954,-.85+e*.598,2.89,.006,.009);for(let e=0;e<6;e++){let r=Y(t,2.43,.0525+e*.105,.49);r.rotation.y=n()*.34-.17,Z(r,a6,0,0,0,1,.081,.724);for(let t of[-1,1])Z(r,l[e],0,t*.044,0,1.06,.017,.768);Z(r,l[e],-.505,0,0,.05,.101,.768)}let m=Y(t,-3.48,0,.57);m.rotation.y=1.34,Z(m,i6,0,.26,0,1.49,.355,1.26),Q(m,a,0,.44,0,.849,.17,.705),Q(m,a,0,.832,-.519,.83,.683,.246);for(let e of[-1,1])Q(m,a,e*.686,.565,0,.171,.231,.73);for(let e=-2;e<=2;e++)Q(m,K,e*.217,1.061,-.283-e*e*.011,.029);$(t,i,-2.73,.694,2.35,.47,.072),$(t,K,-2.73,.65,2.35,.47,.023),$(t,i6,-2.73,.342,2.35,.101,.67),$(t,i,-2.73,.059,2.35,.323,.119),m6(t);let h={},g={main:.954,lamp:.954,ink:.63,clock:.89,tea:.73};for(let[t,n]of Object.entries(ik))h[t]=Y(e,n.x,g[t],n.z);let{main:_,lamp:v,ink:y,clock:b,tea:x}=h;$(_,i6,0,.081,0,.345,.162),$(_,K,0,.121,0,.355,.05),Q(_,a6,0,.186,0,.308,.085,.308),Z(_,i,.054,.336,0,.196,.183,.156);for(let e of[-1,1])Z(_,a6,.054+e*.066,.472,0,.203,.033,.212).rotation.z=-e*.746;Z(_,s,.054,.34,.082,.08,.102,.018);for(let[e,t,n]of[[-.149,.021,.254],[.17,-.09,.186],[-.088,-.133,.325]])for(let r=0;r<3;r++)X(_,new Ed((.35-.055*r)*n,n*.63,9),r===2?a6:o6,e,.29+r*n*.248,t);X(_,new ym(.411,36,28),new ch({color:0x9be5ff,transparent:!0,opacity:.22,shininess:54,depthWrite:!1}),0,.483,0);let S=new sc({color:0xd9fcff});f6(_,S,[W(-.19,.816,.148),W(-.214,.767,.211),W(-.237,.717,.247)],.019);let C=Y(_,0,.49,0);for(let e=0;e<64;e++){let e=n()*.547-.206,t=n()*U,r=n()*Math.sqrt(.148-e*e);Q(C,S,Math.cos(t)*r,e,Math.sin(t)*r,.009)}m6(C);let w=u(_,0,.755,.28,6348543,1.25,2.4);$(v,q,0,.037,0,.204,.074),$(v,K,0,.359,0,.037,.657),Q(v,s,0,.598,.055,.239,.103,.15),Q(v,G(2336097,{emissive:419125}),0,.665,.053,.323,.142,.195),u(v,0,.461,.192,0xffb646,2.5,2.79),Z(y,G(3355543),0,.1,0,.249,.2,.201),$(y,q,0,.211,0,.085,.039),f6(y,i6,[W(0,.204,0),W(.125,.474,0),W(.37,.765,0)],.011),Q(y,a6,.232,.623,0,.091,.277,.029).rotation.z=-.736;let T=Y(e,ik.ink.x,.639,ik.ink.z);Q(T,G(1839684),0,0,0,.326,.012,.278),Z(b,i,0,.25,0,.679,.5,.31),Q(b,i,0,.49,0,.341,.341,.154),Z(b,K,0,.037,0,.849,.076,.422),$(b,q,0,.45,.157,.298,.061).rotation.x=Math.PI/2,X(b,new wd(.261,36),G(0xffffff,{map:ak(ck,384)}),0,.45,.192),Q(x,J,0,.166,0,.223,.171,.203),$(x,K,0,.283,0,.15,.036),Q(x,J,0,.335,0,.057),f6(x,J,[W(-.14,.111,0),W(-.262,.191,0),W(-.364,.318,0)],.048),f6(x,K,[W(.147,.256,0),W(.327,.224,0),W(.141,.065,0)],.026);for(let e of Object.values(h))m6(e);function E(e,t){for(let[e,n]of Object.entries(h)){let r=t[e]||0;n.visible=r<1,n.rotation.z=-r*1.72,n.scale.setScalar(1-r*r)}C.rotation.y=e*.74,w.intensity=1.25+.29*Math.sin(e*3),T.scale.setScalar(t.ink||0)}return E(0,{}),{root:e,update:E,fixed:t}}var uk=t({solids:()=>fk,targets:()=>dk}),dk={main:{x:0,y:1.55,z:-.94,label:`Topple snowman`,value:300,color:0xd9f5ff,range:1.62},cherub:{x:-2.77,y:1.1,z:-1.67,label:`Break angel`,value:150,color:0xffe6a8,range:1.31},seraph:{x:2.9,y:1.1,z:-1.8,label:`Break angel`,value:150,color:0xffe6a8,range:1.31},lantern:{x:-3.56,y:1.01,z:1.72,label:`Smash lantern`,value:100,color:0xffb23c,range:1.21},gift:{x:2.34,y:.89,z:1.26,label:`Rip present`,value:100,color:0xd82a39,range:1.21}},fk=[{x:0,z:-.94,w:1.31,d:1.31,h:2.75,key:`main`},...[`cherub`,`seraph`].map(e=>({x:dk[e].x,z:dk[e].z,w:.78,d:.78,h:1.98,key:e})),{x:-3.56,z:1.1,w:.87,d:2.21,h:.63},{x:-3.94,z:1.1,w:.16,d:2.21,h:1.05},{x:2.1,z:1.73,w:.93,d:1.98,h:.61},{x:-4.3,z:-3.18,w:1.37,d:1.47,h:3.9},{x:4.19,z:-3.15,w:1.48,d:1.56,h:3.75}],pk=G(0xe4f6ff),mk=G(1266759),hk=G(0xffffff),gk=G(2634824,{metalness:.27}),_k=G(0xa2192d,{emissive:4588558}),vk=e=>new sc({color:e,toneMapped:!1}),yk=vk(0xffdda0),bk=vk(0xfffbdf),xk=vk(0xff4048),Sk=new ym(1,24,16),Ck=G(0xfffce0,{emissive:0xffc674,emissiveIntensity:.59,roughness:.27}),wk=G(0xffb538,{emissive:0xff7812,emissiveIntensity:.38,metalness:.32}),Tk=new xm(1,.052,6,36);function Ek(e,t){let n=document.createElement(`canvas`);n.width=n.height=e,t(n.getContext(`2d`),e);let r=new yd(n);return r.colorSpace=ht,r}function eA(e,t,n,r,i,a,o=a,s=a){let c=X(e,Sk,t,n,r,i);return c.scale.set(a,o,s),c}function tA(e,t,n,r,i,a){let o=X(e,Tk,t,n,r,i);return o.rotation.x=Math.PI/2,o.scale.setScalar(a),o}function nA(e,t,n,r,i,a,o=0xffa43e){let s=new d_(o,i,a,1.8);return s.position.set(t,n,r),e.add(s),s}function rA(e,t){let n=Ek(1024,(e,n)=>{e.fillStyle=`#cee3ff`,e.fillRect(0,0,n,n);for(let r=0;r<6400;r++)e.fillStyle=r%2?`#ffffff10`:`#859cda0e`,e.beginPath(),e.ellipse(t()*n,t()*n,t()*35,t()*5,-.4,0,U),e.fill();for(let r=0;r<58e3;r++)e.fillStyle=r%3?`#7b86bf40`:`#ffffffae`,e.fillRect(t()*n,t()*n,1+t()*2,1.4);for(let t=0;t<18;t++){e.save(),e.translate(155+20*t,1075-t*21+Math.sin(.36*t)*36+(-1)**t*7),e.rotate(.8+.24*Math.cos(t*.36));for(let[t,n,r]of[[0,0,5],[-5,-4,2],[-2,-8,2],[2,-8,2],[5,-4,2]])e.fillStyle=`#5368957a`,e.beginPath(),e.arc(t,n,r,0,U),e.fill();e.restore()}});n.anisotropy=4;let r=X(e,new hm(10,8),G(0xffffff,{map:n,bumpMap:n,bumpScale:.036}));r.rotation.x=-Math.PI/2,r.receiveShadow=!0,Z(e,G(4285090),0,-.34,0,10.22,.62,8.22),Z(e,pk,0,-.115,0,10.25,.211,8.25);for(let n=0;n<56;n++){let r=n%2==0;Q(e,pk,r?t()*10-5:-4.98,0,r?-3.96:t()*8-4,.32+t()*.45,.09+t()*.24,.36+t()*.28)}}function iA(e,t,n){let r=[],i=[],a=t?[[.01,.92],[.45,.64],[.83,.37],[.93,.26],[.86,.19]]:[[.01,1],[.55,.47],[1,.09],[.89,.025],[.01,.04]];for(let t=0;t<a.length;t++){let[o,s]=a[t];for(let a=0;a<n;a++){let c=a*U/n,l=a%2?1:.72,u=.82+.18*l+.045*Math.sin(c*5)+.043*e();if(r.push(Math.cos(c)*o*u,s-o*(l-.72)*.44+e()*.025,Math.sin(c)*o*u),t){let e=t*n+a,r=t*n+(a+1)%n;i.push(e-n,r-n,e,e,r-n,r)}}}let o=new ns;return o.setAttribute(`position`,new V(r,3)),o.setIndex(i),o.computeVertexNormals(),o}function aA(e,t,n,r){let i=iA(t,!1,46),a=iA(t,!0,46),o=iA(t,!1,22),s=iA(t,!0,22),c=new ym(.032,6,4);function l(l,u,d,f=!1){let p=Y(e,l,0,u);p.scale.setScalar(d),$(p,r6,0,.22,0,.032,.44);for(let r=0;r<7;r++){let m=.286-r*.034,h=.103+r*.121,g=t()*U;for(let[e,t]of[[f?i:o,mk],[f?a:s,pk]]){let n=X(p,e,t,0,h,0);n.rotation.y=g,n.scale.set(m,.348-.029*r,m),f&&e===i&&(n.castShadow=!0)}if(f&&r<6)for(let t=0;t<22-r*2;t++){let i=t*U/(22-r*2)+r,a=W(l+Math.sin(i)*m*d,h*d+.087+.062*Math.cos(3*i),u+Math.cos(i)*m*d);X(e,c,t%5==0?xk:bk,...a.toArray()),n.push(...a.toArray())}}f&&(Q(e,wk,l,d*.995,u,.099),r(e,l,d,u,.91),nA(e,l-Math.sign(l)*.63,1.69,u+.75,2.4,3.8))}l(-4.3,-3.18,3.9,!0),l(4.19,-3.15,3.75,!0);for(let e=0;e<10;e++)l(-7.3+e*1.58,-7.3-t()*1.5,2.49+t()*2.9),e<7&&l(-7.76-t(),-5.73+e*1.53,2.7+t()*2.8);let u=G(3423070);for(let[t,n,r]of[[-1.6,-6.27,.1],[-6.58,.44,1.32]]){let i=Y(e,t,0,n);i.rotation.y=r,Z(i,u,0,1.21,0,3.27,2.42,2.29);for(let e=0;e<10;e++)Z(i,u,0,2.48+.115*e,0,3.28-.3*e,.129,2.25);for(let e of[-1,1]){Z(i,r6,e*.91,3,0,2.38,.14,2.74).rotation.z=-e*.651,Z(i,pk,e*.91,3.11,0,2.39,.19,2.79).rotation.z=-e*.651;for(let t of[-1,1])for(let n of[-1,1])Z(i,yk,e*.91+.151*t,1.84+.196*n,1.16,.259,.346,.04)}Z(i,r6,.96,3.32,0,.42,1.03,.51),Z(i,hk,.96,3.86,0,.48,.12,.58),Q(i,yk,0,2.76,1.15,.22,.22,.024)}let d=G(0x9a543b),f=G(7353896);for(let r of[0,1]){let i=Y(e,r?-5:0,0,r?0:-4);i.rotation.y=r?Math.PI/2:0;let a=r?-4:-5,o=r?4:5;for(let e=0;e<o*8;e++){let n=a+.125+e*.25,r=1.04+t()*.066;Z(i,e%3?d:f,n,r*.5,0,.225,r,.102),Q(i,pk,n,r,0,.129,.072,.097)}for(let e of[.34,.84])Z(i,r6,0,e,.072,o*2,.115,.086);for(let e=0;e<=o;e++){let t=a+e*2;if(Z(i,f,t,.71,0,.211,1.42,.214),Z(i,q,t,1.31,0,.24,.064,.24),Q(i,pk,t,1.43,0,.175,.094,.172),e===o)break;let s=[];for(let e=0;e<=14;e++){let a=t+e/7,o=1.27-.42*Math.sin(Math.PI*e/14);s.push(W(a,o,.177)),X(i,c,e%3==0?xk:bk,a,o-.034,.187),n.push(r?-4.813:a,o-.034,r?-a:-3.813)}f6(i,mk,s,.028,18)}}}function oA(e,t,n,r){let i=new ns;i.setAttribute(`position`,new V(r,3)),e.add(new gd(i,new dd({map:n,color:0xff994a,size:.36,transparent:!0,blending:2,depthWrite:!1,toneMapped:!1})));let a=new ns,o=new Float32Array(2670),s=new po(o,3);a.setAttribute(`position`,s);let c=new gd(a,new dd({map:n,size:.101,color:0xeeffff,transparent:!0,opacity:.96,depthWrite:!1,toneMapped:!1,blending:2}));c.frustumCulled=!1,e.add(c);for(let e=0;e<o.length;e+=3)o[e]=t()*13.5-9,o[e+2]=t()*12.9-9;let l=o.slice();return e=>{for(let t=0;t<o.length;t+=3)o[t]=l[t]+.37*Math.sin(t+e*.72),o[t+1]=6.5-(e*(.54+t%17*.034)+t*1.72)%6.5;s.needsUpdate=!0}}function sA(e,t){let{x:n,z:r}=dk.main,i=Y(t);i.rotation.y=.41,eA(i,hk,0,.57,0,.73,.664,.73).castShadow=!0,eA(i,hk,0,1.37,0,.561,.552,.562).castShadow=!0,eA(i,hk,0,2.025,0,.434,.426,.43).castShadow=!0;for(let e of[-1,1])Q(i,i6,e*.156,2.11,.391,.052),Q(i,bk,e*.156,2.127,.437,.012),Q(i,J,e*.24,1.999,.346,.061,.033,.026),f6(i,r6,[W(.41*e,1.37,0),W(.805*e,1.59,0),W(1.05*e,1.77,.015)],.035),f6(i,r6,[W(.76*e,1.563,0),W(.82*e,1.828,.025)],.024),f6(i,r6,[W(.87*e,1.644,0),W(1.102*e,1.65,0)],.021);for(let e=-3;e<=3;e++)Q(i,i6,e*.058,1.899+e*e*.008,.418-e*e*.004,.022);X(i,new Ed(.076,.326,16),G(0xff690a,{emissive:0xbe3100}),0,2.028,.55).rotation.x=1.48;for(let e of[1.035,1.268,1.513])Q(i,i6,0,e,Math.sqrt(.562**2-(1.37-e)**2),.052);let a=X(i,new xm(.396,.094,10,36),_k,0,1.744,0);a.rotation.x=Math.PI/2,tA(i,K,0,1.74,0,.489);let o=Y(i,-.283,1.749,.38);o.rotation.z=-.131,o.rotation.x=-.231,Z(o,_k,0,-.335,0,.186,.661,.07);for(let e of[-.495,-.576])Z(o,a6,0,e,0,.19,.038,.08);for(let e=0;e<6;e++)Z(o,_k,e*.031-.078,-.702,0,.024,.12,.04);let s=Y(i,0,2.377,0);$(s,i6,0,0,0,.48,.074),$(s,i6,0,.208,0,.309,.422),$(s,_k,0,.104,0,.316,.114),Q(s,pk,0,.409,0,.324,.066,.328);for(let e=0;e<3;e++)Q(s,o6,-.229-e*.046,.106+e*.044,.207,.086,.038,.041).rotation.z=e*.65;Q(s,J,-.202,.116,.263,.049);let c=nA(e,n+1.23,1.85,r+1.09,4,4.6,0xffcb94);for(let t of[-1,1])Q(e,hk,n+.334*t,.051,r,.446,.113,.491);return e=>{i.rotation.z=.06*Math.sin(e*15)+e*e*1.48,s.rotation.z=.136-e*4,s.position.y=2.377+Math.sin(e*Math.PI)*.74,i.scale.setScalar(1-e*e*e),c.intensity=4-e*2}}function cA(e,t,n){let r=Y(e);r.rotation.y=.32+t*.25,$(r,q,0,.072,0,.392,.136),$(r,pk,0,.153,0,.369,.073);let i=new Td(.129,.38,.812,48,5),a=i.attributes.position;for(let e=0;e<a.count;e++){let t=1+.101*Math.cos(12*Math.atan2(a.getX(e),a.getZ(e)));a.setXYZ(e,a.getX(e)*t,a.getY(e),a.getZ(e)*t)}i.computeVertexNormals(),X(r,i,Ck,0,.606,0).castShadow=!0,tA(r,wk,0,.246,0,.387),tA(r,wk,0,.901,0,.184),eA(r,Ck,0,1.046,0,.183,.222,.153),eA(r,Ck,0,1.352,.023,.228,.234,.224),eA(r,wk,0,1.443,-.039,.247,.213,.216);for(let e=-3;e<=3;e++)Q(r,wk,e*.062,1.53-Math.abs(e)*.021,.151-Math.abs(e)*.016,.071);for(let e of[-1,1]){Q(r,q,.085*e,1.361,.238,.019,.027,.014);for(let t=0;t<4;t++)Q(r,wk,.207*e,1.418-t*.073,-.025,.082);for(let t=0;t<8;t++){let n=Q(r,t%3==0?bk:Ck,e*(.31+t*.047),.731+t*.088,-.112-t*.019,.091,.234+.018*t,.059);n.rotation.z=e*(-.78+.086*t)}let t=Q(r,Ck,.179*e,1.01,.161,.096,.112,.206);t.rotation.y=-e*.456,Q(r,wk,e*.098,1.025,.341,.062)}return tA(r,bk,0,1.772,0,.285).rotation.x=1.797,eA(r,bk,0,1.084,.381,.097),n(r,0,1.107,.488,.91),n(r,0,1.74,.073,.96),nA(r,0,.669,.41,2.89,2.56,0xffbc5f),m6(r),e=>{r.rotation.z=t*e*.96,r.scale.set(1+.22*e,1-e*e,1)}}function lA(e){let t=Y(e,-3.56,0,1.1);for(let e of[-1,1]){for(let n of[-1,1])Z(t,r6,.316*n,.264,e*.874,.1,.521,.096);Z(t,r6,-.371,.739,e*.881,.112,.633,.124)}Z(t,r6,0,.502,0,.854,.131,2.22).castShadow=!0,Z(t,pk,0,.595,0,.875,.073,2.229),Z(t,r6,-.382,.913,0,.146,.241,2.227),Z(t,pk,-.382,1.046,0,.176,.041,2.232);let n=Y(e,2.1,0,1.73);for(let e of[-1,1]){f6(n,_k,[W(.38*e,.061,-1),W(.38*e,.052,.77),W(.38*e,.246,1.074),W(.38*e,.493,.847)],.061);for(let t of[-.766,.677])$(n,_k,.38*e,.287,t,.048,.482)}for(let e=0;e<7;e++)Z(n,r6,e*.132-.396,.503,0,.115,.118,1.976).castShadow=!0;Z(n,pk,0,.578,0,.924,.069,1.963)}function uA(e,t){let n=Y(e,0,.63,0);Z(n,gk,0,.061,0,.462,.119,.461),Z(n,yk,0,.369,0,.322,.494,.322);for(let e of[-1,1])for(let t of[-1,1])Z(n,gk,.17*e,.364,.17*t,.049,.52,.049);return Z(n,q,0,.608,0,.454,.058,.454),X(n,new Ed(.374,.259,4),gk,0,.761,0).rotation.y=Math.PI/4,tA(n,q,0,.934,0,.109).rotation.x=0,t(n,0,.374,.219,1.651),nA(n,.289,.471,.1,4,3.19),m6(n),e=>{n.rotation.z=-e*1.9,n.position.y=.63+.223*Math.sin(e*Math.PI),n.scale.setScalar(1-e*e)}}function dA(e){let t=Y(e,0,.612,0);Z(t,_k,0,.246,0,.57,.483,.618).castShadow=!0,Z(t,J,0,.464,0,.591,.085,.637),Z(t,K,0,.249,0,.128,.537,.649),Z(t,K,0,.249,0,.61,.536,.129);let n=Y(t,0,.517,0);for(let e of[-1,1]){let t=tA(n,wk,e*.118,.073,0,.137);t.rotation.set(0,0,e*.532),t.scale.set(.141,.063,.361)}return Q(n,wk,0,.056,0,.086),e=>{n.position.y=.517+e*1.78,n.rotation.x=-e*4,t.scale.set(1+e*.27,1-e*e,1)}}function fA(){let e=s6(2512),t=new wi,n=Y(t),r=Ek(64,(e,t)=>{let n=e.createRadialGradient(32,32,1,32,32,32);n.addColorStop(0,`#ffffff`),n.addColorStop(.21,`#ffffff88`),n.addColorStop(.65,`#ffffff23`),n.addColorStop(1,`#ffffff00`),e.fillStyle=n,e.fillRect(0,0,t,t)}),i=new ps({map:r,color:0xff9f33,transparent:!0,opacity:.67,toneMapped:!1,depthWrite:!1,blending:2});function a(e,t,n,r,a){let o=new ec(i);o.position.set(t,n,r),o.scale.setScalar(a),e.add(o)}let o=[];rA(n,e),aA(n,e,o,a),lA(n);let s=oA(t,e,r,o),c=Object.entries(dk).map(([e,{x:r,z:i}])=>{let o=Y(t,r,0,i),s=e===`main`?sA(n,o):e===`gift`?dA(o):e===`lantern`?uA(o,a):cA(o,e===`cherub`?1:-1,a);return t=>{let n=t[e]||0;o.visible=n<1,s(n)}});m6(n);function l(e,t={}){s(e);for(let e of c)e(t)}return l(0),{root:t,update:l}}var pA=t({solids:()=>mA,targets:()=>hA}),mA=[{x:-2.56,z:mT.z,w:.88,d:.5,h:1.3,closed:!0},{x:-1.2,z:-2.6,w:1.62,d:.78,h:.9},{x:1.32,z:-2.12,w:2.24,d:1.04,h:.66},{x:2.46,z:-.82,w:.46,d:.46,h:.5},{x:2.46,z:2.42,w:.46,d:.46,h:.62},{x:2.42,z:.62,w:.58,d:.5,h:.52},{x:-2.44,z:2.46,w:.5,d:.5,h:1.3},{x:.98,z:-1.78,w:.3,d:.3,h:1.1,key:`duck`},{x:2.46,z:-.82,w:.26,d:.26,h:.86,key:`shampoo`},{x:2.46,z:2.42,w:.4,d:.4,h:1.24,key:`plant`}],hA={paper:{x:-2.8,y:.66,z:-.4,label:`Unroll toilet paper`,value:100,color:0xfff4e2,range:.98},tumbler:{x:-.68,y:1.05,z:-2.42,label:`Break toothbrush glass`,value:75,color:0xa8ecff,range:1.02},duck:{x:.98,y:.92,z:-1.78,label:`Squash rubber duck`,value:125,color:0xffd23c,range:1.06},shampoo:{x:2.46,y:.78,z:-.82,label:`Spill shampoo`,value:75,color:6545574,range:.98},plant:{x:2.46,y:.98,z:2.42,label:`Topple poinsettia`,value:125,color:0xe4213c,range:1.02}},{sin:gA,cos:_A,abs:vA,sign:yA,max:bA,min:xA}=Math,SA=G(0xfff3e4,{roughness:.25}),CA=G(0xb5713a),wA=G(0xc9293a),TA=G(0xfff6ea),EA=G(0xffc9a0);function ej(e,{n:t=2,sides:n=36}={}){let r=[],i=[],a=[];e.forEach(([e,o,s,c],l)=>{for(let u=0;u<=n;u++){let d=u/n*U,f=_A(d),p=gA(d);if(r.push(e+s*yA(f)*vA(f)**(2/t),o,c*yA(p)*vA(p)**(2/t)),a.push(u/n,l),u&&l){let e=l*(n+1)+u,t=n+1;i.push(e-t-1,e-1,e,e-t-1,e,e-t)}}});let o=new ns;o.setAttribute(`position`,new V(r,3)),o.setAttribute(`uv`,new V(a,2)),o.setIndex(i),o.computeVertexNormals();let s=o.attributes.normal,c=n+1;for(let t=0;t<e.length;t++){let e=W().fromBufferAttribute(s,t*c).add(W().fromBufferAttribute(s,t*c+n)).normalize();s.setXYZ(t*c,e.x,e.y,e.z),s.setXYZ(t*c+n,e.x,e.y,e.z)}return o}var tj=.29,nj=.215;function rj(e){X(e,ej([[-.05,0,.235,.138],[-.05,.03,.235,.138],[-.05,.05,.215,.122],[-.05,.13,.19,.108],[-.03,.2,.205,.125],[-.012,.27,.25,.172],[0,.33,.276,.203],[0,.362,.282,.21],[0,.374,.272,.2],[-.02,.375,.2,.145],[-.025,.35,.19,.137],[-.03,.28,.17,.12],[-.035,.2,.11,.08],[-.035,.18,0,0]]),SA).castShadow=!0,X(e,ej([[0,.375,.27799999999999997,.20299999999999999],[0,.38,tj,nj],[0,.394,tj,nj],[0,.402,.27599999999999997,.20099999999999998],[-.022,.402,.196,.138],[-.022,.396,.185,.127],[-.022,.376,.183,.125]]),CA).castShadow=!0,X(e,ej([[-.445,.34,.075,.19],[-.445,.36,.092,.225],[-.445,.5,.096,.24],[-.445,.8,.1,.25],[-.445,.81,.09,.24]],{n:7,sides:28}),SA).castShadow=!0,X(e,ej([[-.445,.8,.09,.24],[-.445,.806,.108,.262],[-.445,.836,.11,.264],[-.445,.85,.096,.25],[-.445,.852,0,0]],{n:7,sides:28}),SA),Z(e,SA,-.35,.37,0,.14,.1,.3),$(e,q,-.338,.72,.17,.018,.03).rotation.z=Math.PI/2,Z(e,K,-.325,.715,.135,.018,.022,.1);for(let t of[-1,1])$(e,q,-.27,.412,t*.1,.02,.05).rotation.x=Math.PI/2,p6(e,q,-.05,.018,t*.142,.024,.022,.024);let t=G(1923649);for(let n=0;n<11;n++){let r=(n-5)*.05,i=.872+.012*gA(n*2.1);p6(e,t,-.44+.012*gA(n*1.7),i,r,.044,.03,.04).rotation.y=n,p6(e,t,-.4,i-.016,r+.02,.036,.02,.024).rotation.z=-.5,n%2&&p6(e,J,-.392+.01*gA(n*3),i+.014,r,.017)}}function ij(e){let t=-mT.hinge;X(e,ej([[t,.006,0,0],[t,.006,.26999999999999996,.195],[t,.012,.284,.209],[t,.026,.284,.209]]),SA),X(e,ej([[t,.02,tj,nj],[t,.034,.294,.219],[t,.046,.27799999999999997,.20299999999999999],[t,.052,.24,.16499999999999998],[t,.054,0,0]]),wA).castShadow=!0,p6(e,EA,t+.02,.05,0,.1,.018,.115),p6(e,TA,t+.13,.05,0,.105,.022,.15);for(let n=0;n<7;n++)p6(e,TA,t-.06+.008*vA(n-3),.056,(n-3)*.04,.032,.022,.028);for(let n=0;n<9;n++){let r=(n-4)*.33;p6(e,TA,t+.1+.12*_A(r),.054,.155*gA(r),.036,.02,.034)}for(let n of[-1,1])p6(e,G(2364956),t+.006,.067,n*.04,.014,.006,.012),p6(e,TA,t-.022,.065,n*.042,.01,.006,.024),p6(e,TA,t+.075,.07,n*.034,.017,.01,.044).rotation.y=n*.35,p6(e,G(0xf08a76),t+.045,.064,n*.072,.02,.008,.022);p6(e,G(0xe8604e),t+.042,.074,0,.022,.016,.022),Z(e,G(8002856),t+.105,.071,0,.014,.006,.05),p6(e,TA,t-.215,.058,.05,.035,.022,.035)}function aj(){let e=new wi,t=Y(e);rj(t),X(t,ej([[-.03,.318,0,0],[-.03,.318,.182,.13]]),G(8836070)),_6(t,`gloss`);let n=Y(e,mT.hinge,mT.y+.006,0);ij(n),_6(n,`matte`);let r=new sc({color:0xd9f7ff,transparent:!0,opacity:0,depthWrite:!1}),i=[0,1].map(()=>{let t=X(e,new gm(.82,1,28),r.clone(),0,.321,0);return t.rotation.x=-Math.PI/2,t.visible=!1,t}),a=new wl(new fm(1),new sc({color:0xc9f1ff}),12);a.frustumCulled=!1,a.visible=!1,e.add(a);let o=new Ci;function s({t:e=0,cooldown:t=0}={}){let r=e*_T;n.rotation.z=TT(r,t),i.forEach((t,n)=>{let i=vT.filter((e,t)=>t%2===n&&e<=r).at(-1),a=i===void 0?1:(r-i)/.5;if(t.visible=e>0&&a<1,!t.visible)return;let o=.02+.1*a;t.scale.set(o,o,1),t.position.x=-.065,t.material.opacity=.75*(1-a)});let s=vT.filter(e=>e<=r).at(-1),c=r-gT.slam,l=c>=0&&c<.42,u=l?c:s===void 0?9:r-s;if(a.visible=e>0&&(l||u<.2),a.visible){for(let e=0;e<a.count;e++){let t=e*2.4,n=l||e<4,r=l?.5+.25*gA(e*5):.16,i=l?mT.y+(1.5+.5*gA(e*3))*u-7*u*u:.325+.9*u-5*u*u;o.position.set((l?.14:-.065)+_A(t)*(r*u+(l?.12:.012)),bA(.02,i),gA(t)*(r*u+(l?.19:.012))),o.scale.setScalar(n?(l?.014:.007)*xA(1,(l?.42-u:.2-u)*8):0),o.updateMatrix(),a.setMatrixAt(e,o.matrix)}a.instanceMatrix.needsUpdate=!0}}return s(),{root:e,update:s}}var{sin:oj,cos:sj,abs:cj,min:lj,max:uj,PI:dj}=Math,fj=dj/2,pj=G(9315122),mj=G(0xffe9c9),hj=G(1923649),gj=G(3112271),_j=G(0xffb70c),vj=G(0xff8a1f),yj=G(0xffffff),bj=G(0xb98449),xj=G(4179082,{roughness:.25}),Sj=G(0xfffaf0,{side:2,emissive:4867132}),Cj=e=>new sc({color:e,toneMapped:!1}),wj=Cj(0xffdf8b),Tj=[wj,Cj(0xff584d),wj,Cj(6750129),Cj(6667007)];function Ej(e,t,n,r){e.save(),e.translate(t,n),e.beginPath();for(let t=0;t<6;t++)e.rotate(U/6),e.moveTo(0,0),e.lineTo(0,r),e.moveTo(-r*.26,r*.86),e.lineTo(0,r*.58),e.lineTo(r*.26,r*.86),e.moveTo(-r*.18,r*.5),e.lineTo(0,r*.32),e.lineTo(r*.18,r*.5);e.stroke(),e.restore()}function eM(e){let t=xO(512,4,1,(t,n)=>{t.fillStyle=`#b9a27c`,t.fillRect(0,0,n,n);let r=n/8;for(let n=0;n<8;n++)for(let i=0;i<8;i++){let a=n*r,o=i*r,s=25+e()*9;t.fillStyle=`hsl(${160+e()*12},${38+e()*12}%,${s}%)`,t.fillRect(a+1.5,o+1.5,r-3,r-3);let c=t.createLinearGradient(a,o,a+r,o+r);c.addColorStop(0,`#e8fff038`),c.addColorStop(.4,`#ffffff00`),c.addColorStop(1,`#021a1a4a`),t.fillStyle=c,t.fillRect(a+1.5,o+1.5,r-3,r-3),t.fillStyle=`#eafff44d`,t.fillRect(a+4,o+4,r-9,2)}}),n=xO(256,8,3,(e,t)=>{e.fillStyle=`#7c3f52`,e.fillRect(0,0,t,t),e.fillStyle=`#8a4a5b`;for(let n=0;n<t;n+=64)e.fillRect(n,0,30,t);e.strokeStyle=`#efc07f`,e.lineWidth=3,Ej(e,64,64,30),Ej(e,192,192,30),e.strokeStyle=`#e9a9a0`,e.lineWidth=2,Ej(e,192,64,13),Ej(e,64,192,13)}),r=xO(1024,1,1,(t,n)=>{let r=n/24;t.fillStyle=`#5f4a48`,t.fillRect(0,0,n,n);for(let n=0;n<24;n++)for(let i=0;i<24;i++){let a=n*r,o=i*r,s=r*.27,c=61+e()*7;t.fillStyle=`hsl(${30+e()*10},33%,${c}%)`,t.beginPath();for(let[e,n]of[[s,1],[r-s,1],[r-1,s],[r-1,r-s],[r-s,r-1],[s,r-1],[1,r-s],[1,s]])t.lineTo(a+e,o+n);t.fill(),t.fillStyle=`#ffffff30`,t.fillRect(a+s,o+3,r-2*s,2),t.fillStyle=(n+i)%2?`#1f5f58`:`#a3303d`,t.beginPath();for(let[e,n]of[[0,1.5-s],[s-1.5,0],[0,s-1.5],[1.5-s,0]])t.lineTo(a+e,o+n);t.fill()}for(let[e,i,a]of[[r*1.02,r*.96,`#16504c`],[r*1.02,3,`#d9a960`],[r*1.94,3,`#d9a960`]]){t.strokeStyle=a,t.lineWidth=i;let r=e+i/2;t.strokeRect(r,r,n-r*2,n-r*2)}t.fillStyle=`#e7bd78`;for(let e=0;e<22;e++)for(let[n,i]of[[e+1.5,1.5],[e+1.5,22.5],[1.5,e+1.5],[22.5,e+1.5]]){t.beginPath();for(let[e,a]of[[0,-.24],[.24,0],[0,.24],[-.24,0]])t.lineTo((n+e)*r,(i+a)*r);t.fill()}for(let e of[0,1]){let r=t.createLinearGradient(0,0,e?0:n*.17,e?n*.17:0);r.addColorStop(0,`#1a0f2299`),r.addColorStop(1,`#1a0f2200`),t.fillStyle=r,t.fillRect(0,0,n,n)}}),i=xO(64,1,1,e=>{let t=e.createRadialGradient(32,32,1,32,32,32);t.addColorStop(0,`#ffffff`),t.addColorStop(.38,`#ffffff3c`),t.addColorStop(1,`#ffffff00`),e.fillStyle=t,e.fillRect(0,0,64,64)}),a=(e,t)=>{let n=e.createLinearGradient(0,0,t*.5,t);for(let[e,t]of[[0,`#8fb4bd`],[.3,`#d6c1a2`],[.52,`#8c6a70`],[.75,`#4c7f78`],[1,`#2b5552`]])n.addColorStop(e,t);e.fillStyle=n,e.fillRect(0,0,t,t);for(let[n,r,i]of[[60,90,70],[205,84,62]]){let a=e.createRadialGradient(n,r,2,n,r,i);a.addColorStop(0,`#fff3cf`),a.addColorStop(.2,`#ffd890bb`),a.addColorStop(1,`#ffc06000`),e.fillStyle=a,e.fillRect(0,0,t,t)}e.fillStyle=`#ffffff2e`,e.transform(1,0,-.5,1,0,0),e.fillRect(170,0,26,t),e.fillRect(206,0,9,t)},o=(e,t)=>{let n=e.createLinearGradient(0,0,0,t);n.addColorStop(0,`#2f7f97`),n.addColorStop(1,`#123a58`),e.fillStyle=n,e.fillRect(0,0,t,t);for(let[t,n,r,i]of[[92,92,1,`#ff9b42`],[168,164,-.8,`#ffd36b`]])e.save(),e.translate(t,n),e.scale(r,cj(r)),e.fillStyle=i,e.beginPath(),e.ellipse(0,0,46,27,0,0,U),e.fill(),e.beginPath(),e.moveTo(-36,0),e.lineTo(-76,-27),e.lineTo(-66,0),e.lineTo(-76,27),e.fill(),e.fillStyle=`#fff3d8`,e.fillRect(-8,-26,9,52),e.beginPath(),e.arc(26,-6,8,0,U),e.fill(),e.fillStyle=`#1b1b31`,e.beginPath(),e.arc(28,-6,4.4,0,U),e.fill(),e.restore();e.strokeStyle=`#d4f3ff`,e.lineWidth=3;for(let[t,n,r]of[[160,66,9],[178,42,6],[84,166,7],[70,140,5]])e.beginPath(),e.arc(t,n,r,0,U),e.stroke()},s=xO(512,1,1,e=>{for(let[t,n]of[[a,0],[o,256]])e.save(),e.beginPath(),e.rect(n,0,256,256),e.clip(),e.translate(n,0),t(e,256),e.restore()});return{tile:G(0xffffff,{map:t,roughness:.25}),pattern:G(0xffffff,{map:n}),floor:G(0xffffff,{map:r,roughness:.38}),pictures:new sc({map:s,color:0xe4d8dc}),glow:new sc({map:i,color:0xff9d36,blending:2,transparent:!0,opacity:.63,depthWrite:!1}),shade:new sc({map:i,color:1051673,transparent:!0,opacity:.75,depthWrite:!1})}}function tM(e,t,n,r,i,a,o){for(let s=0;s<=o;s++){let c=s/o,l=t+(n-t)*c,u=r-a*4*c*(1-c);p6(e,s%2?hj:gj,l,u,i,.075,.042,.05).rotation.z=(s%3-1)*.6,p6(e,hj,l+.03,u-.028,i+.012,.05,.026,.045).rotation.z=.9-s%2*1.8,s%2&&p6(e,J,l,u+.004,i+.05,.021)}}function nM(e,t,n,r,i=1){for(let a of[-1,1])p6(e,J,t+a*.075*i,n+.012*i,r,.075*i,.045*i,.028*i).rotation.z=a*.42,Z(e,J,t+a*.045*i,n-.1*i,r,.042*i,.17*i,.016*i).rotation.z=a*.3;p6(e,K,t,n,r+.02*i,.027*i)}function rM(e,t,n,r,i,a,o){let s=n.attributes.uv;for(let e=0;e<s.count;e++)s.setXY(e,(s.getX(e)+r)/2,(s.getY(e)+1)/2);return X(e,n,t.pictures,i,a,o)}function iM(e,t){let n=Y(e,0,0,-3),r=Y(e,-3,0,0);r.rotation.y=fj,Z(e,r6,.01,-.174,.01,6.3,.303,6.3),Z(e,K,.01,-.115,.01,6.31,.026,6.31),Z(e,i6,.01,-.033,.01,6.12,.056,6.12),bO(e,t.floor,0,0,0,6,6).rotation.x=-fj;let i=new wl(new hm,t.glow,46),a=0;e.add(i);function o(e,n){let r=T3(e,Z,n);r(hj,0,1.94,-.1,6.17,3.88,.19),r(t.tile,0,.75,.001,6,1.5),r(t.pattern,0,2.65,.001,6,2.3),r(mj,0,1.53,.03,6.02,.07,.075),r(q,0,1.482,.022,6.02,.022,.05),r(mj,0,.075,.02,6.02,.15,.05);for(let[t,n,r,i]of[[3.55,.1,.12,mj],[3.64,.08,.17,K],[3.772,.22,.22,o6],[3.9,.076,.28,r6]])Z(e,i,0,t,.045,6.12,n,r);let o=[];for(let t=0;t<=22;t++){let n=(t/22-.5)*5.8,r=3.8-.34*cj(oj(t/22*2*dj));o.push(W(n,r,.6)),p6(e,Tj[t%5],n,r-.05,.6,.034,.054,.034),e.updateMatrix();let s=new xr().makeScale(.36,.36,1).setPosition(n,r-.054,.628);i.setMatrixAt(a++,s.premultiply(e.matrix))}f6(e,i6,o,.01,44)}let[s]=tO.bathroom;Z(n,mj,0,.955,-.1,6.1,.02,.18);for(let[e,t]of[[-3,-s.z-.96],[-s.z+.96,3]])Z(r,mj,(e+t)/2,.955,-.1,t-e,.02,.18);o(n,{x:1.3,width:1.5,bottom:1.62,top:3.12}),o(r,{x:-s.z,width:1.92,bottom:-.01,top:1.93}),t6(n,1.3,2.37,.06,1.5,1.5);for(let e of[-1,1])Z(n,mj,1.3+e*.75,2.37,.01,.07,1.56,.26);for(let e of[1.62,3.12])Z(n,mj,1.3,e,.01,1.57,.07,.26);Z(n,mj,1.3,2.37,.075,.045,1.5,.06),Z(n,mj,1.3,2.37,.075,1.5,.045,.06),Z(n,mj,1.3,1.6,.13,1.76,.06,.28),$(n,q,1.3,3.2,.2,.02,1.86).rotation.z=fj;for(let e of[-1,1])p6(n,K,1.3+e*.94,3.2,.2,.045);for(let e=0;e<16;e++){let t=.45+e*.1133;Z(n,e%2?mj:J,t,3.06-e%2*.025,.2+e%2*.018,.114,.27+e%2*.05,.03),p6(n,K,t,2.905-e%2*.05,.21+e%2*.018,.016)}for(let[e,t]of[[.78,.2],[.93,.13],[1.8,.16]])$(n,a6,e,1.63+t/2,.17,.042,t),p6(n,wj,e,1.665+t,.17,.015,.032,.015);for(let e of[-1,1])$(n,q,-.08+e*.25,1.02,.1,.018,1.24);for(let e=0;e<6;e++)$(n,q,-.08,.46+e*.22,.1,.013,.5).rotation.z=fj;for(let[e,t,r,i]of[[1.32,.52,J,mj],[.74,.38,mj,J]]){yO(n,r,-.08,e,.135,.4,t,.06,.02);for(let r of[.05,.09])Z(n,i,-.08,e-t/2+r,.168,.402,.02,.004)}let c=-mT.z;Z(r,r6,c,1.72,.15,.86,.045,.27);for(let e of[-1,1])Z(r,q,c+e*.34,1.65,.12,.03,.12,.2);for(let[e,t]of[[-.27,0],[-.06,0],[-.165,.185]])$(r,SA,c+e,1.84+t,.16,.098,.17).rotation.x=fj,$(r,bj,c+e,1.84+t,.162,.034,.172).rotation.x=fj;$(r,SA,c+.24,1.83,.16,.075,.18);for(let e=0;e<4;e++){let t=Y(r,c+.21+e*.022,1.9,.13+e%2*.05);t.rotation.set(0,e*1.3,(e-1.5)*.16);for(let e=0;e<6;e++)$(t,e%2?J:SA,0,.02+e*.028,0,.011,.029);for(let e=0;e<4;e++)p6(t,e%2?J:SA,.026-.026*sj(e*.95),.185+.026*oj(e*.95),0,.014)}Z(r,K,c,2.55,.03,.84,.84,.05),rM(r,t,new hm(.72,.72),1,c,2.55,.058),tM(r,c-.42,c+.42,3.03,.07,.05,10)}function aM(e,t){let n=Y(e,-1.2,0,-2.99);Z(n,pj,0,.46,.35,1.52,.72,.62).castShadow=!0;for(let e of[-1,1])for(let t of[.09,.61])$(n,q,e*.7,.05,t,.034,.1);for(let e of[-1,1])Z(n,J,e*.5,.46,.665,.44,.6,.03),Z(n,pj,e*.5,.46,.68,.32,.47,.02),p6(n,K,e*.33,.5,.705,.026);for(let e=0;e<3;e++)Z(n,J,0,.26+e*.2,.665,.5,.175,.03),p6(n,K,0,.26+e*.2,.695,.026);yO(n,mj,0,.86,.36,1.62,.07,.76,.02),Z(n,mj,0,.96,.012,1.62,.14,.03),X(n,ej([[0,.89,.13,.1],[0,.905,.19,.15],[0,.97,.255,.2],[0,1.02,.275,.215],[0,1.028,.262,.204],[0,.99,.235,.18],[0,.93,.15,.11],[0,.915,0,0]]),SA,0,0,.4),$(n,K,0,.921,.4,.026,.012),f6(n,K,[W(0,.89,.13),W(0,1.17,.13),W(0,1.23,.21),W(0,1.2,.3),W(0,1.13,.32)],.02,16);for(let e of[-1,1])$(n,q,e*.12,.92,.13,.024,.07),Z(n,K,e*.12,.965,.13,.08,.018,.022);yO(n,SA,-.52,.912,.46,.2,.025,.14,.012),yO(n,xj,-.52,.938,.46,.12,.035,.075,.016),Z(n,J,-.56,.92,.2,.2,.05,.16),Z(n,mj,-.56,.947,.2,.2,.012,.162),X(n,new xm(.55,.045,8,40),K,0,2.08,.05),rM(n,t,new wd(.535,40),0,0,2.08,.045);for(let e=0;e<=12;e++){let t=fj+(e/12-.5)*2.5;p6(n,e%2?hj:gj,.56*sj(t),2.08+.56*oj(t),.085,.088,.05,.05).rotation.z=t+fj+(e%2?.5:-.5),e%2&&p6(n,J,.57*sj(t),2.08+.57*oj(t),.135,.024)}nM(n,0,2.64,.13,1.25);for(let e of[-1,1])p6(n,q,e*.76,1.93,.03,.07,.09,.03),f6(n,q,[W(e*.76,1.9,.04),W(e*.76,1.86,.12),W(e*.76,1.93,.16)],.016,10),X(n,new Td(.075,.125,.2,18),Cj(0xffcf8a),e*.76,2.08,.16)}function oM(e,t){let n=Y(e,1.32,0,-2.12),r=2.5;X(n,ej([[0,.13,.6,.2],[0,.15,.76,.3],[0,.24,.88,.37],[0,.42,.97,.425],[0,.6,1.01,.45],[0,.635,1.02,.455]],{n:r,sides:48}),J).castShadow=!0,X(n,ej([[0,.615,1.025,.46],[0,.63,1.075,.51],[0,.66,1.085,.52],[0,.683,1.065,.5],[0,.68,1.02,.455],[0,.64,.99,.43],[0,.5,.95,.4]],{n:r,sides:48}),SA).castShadow=!0,X(n,ej([[0,.422,.985,.44],[0,.434,.989,.443],[0,.446,.989,.442]],{n:r,sides:48}),K);for(let e of[-1,1])for(let t of[-1,1]){p6(n,K,e*.6,.24,t*.3,.1,.12,.06),$(n,K,e*.62,.12,t*.32,.036,.2).rotation.set(t*.2,0,-e*.22);for(let r of[-1,0,1])p6(n,K,e*.64+r*.032,.024,t*.35,.024,.026,.045)}X(n,ej([[0,.6,0,0],[0,.6,.97,.42]],{n:r}),yj);for(let e=0;e<46;e++){let r=e*2.4,i=Math.sqrt((e+.5)/46),a=.1+t()*.075;p6(n,yj,sj(r)*i*.87,.6+t()*.03,oj(r)*i*.33,a,a*.62,a)}for(let[e,t,r]of[[.6,.02,.17],[.78,.12,.13],[.7,-.14,.12]])p6(n,yj,e,.68,t,r,r*.8,r);let i=Y(n,-.34,.7,0);Z(i,bj,0,0,0,.34,.03,1.1);for(let e of[-1,1])Z(i,r6,0,.022,e*.5,.34,.03,.03);$(i,a6,.02,.075,-.32,.052,.12),$(i,K,.02,.022,-.32,.08,.014),p6(i,wj,.02,.158,-.32,.016,.034,.016),Z(i,o6,0,.032,-.06,.22,.034,.17).rotation.y=.3,Z(i,mj,.004,.034,-.055,.21,.024,.168).rotation.y=.3,f6(n,K,[W(.45,.7,-.6),W(.45,1.08,-.6),W(.45,1.17,-.5),W(.45,1.13,-.36),W(.45,1.04,-.33)],.028,18);for(let e of[-1,1]){$(n,q,.45+e*.17,.94,-.72,.03,.18).rotation.x=fj;for(let t=0;t<2;t++)Z(n,K,.45+e*.17,.94,-.62,.12,.022,.022).rotation.z=t*fj+.4}Z(n,q,.45,.94,-.68,.36,.03,.03),yO(n,pj,-1.04,.69,.1,.2,.024,.42,.01),yO(n,pj,-1.115,.5,.1,.026,.4,.42,.01);for(let e of[.35,.4])Z(n,mj,-1.13,e,.1,.006,.02,.422);let a=Y(e,1.05,0,-.72);yO(a,mj,0,.016,0,1.5,.026,.86,.012),yO(a,J,0,.022,0,1.36,.026,.72,.012),p6(a,mj,0,.034,.07,.14,.006,.11);for(let[e,t]of[[-.17,-.05],[-.06,-.13],[.06,-.13],[.17,-.05]])p6(a,mj,e,.034,t,.046,.006,.062);for(let e=0;e<26;e++)for(let t of[-1,1])Z(a,mj,t*.77,.01,(e-12.5)*.032,.07,.012,.014)}function sM(e){let t=Y(e,-2.44,0,2.46);X(t,new Td(.2,.15,.26,18),K,0,.13,0).castShadow=!0,$(t,i6,0,.255,0,.17,.02),$(t,r6,0,.32,0,.035,.16);for(let e=0;e<4;e++){let n=.36-e*.08,r=.48+e*.2;X(t,new Td(.02,n,.32,14),e%2?hj:gj,0,r,0).castShadow=!0;for(let i=0;i<8-e;i++){let a=i*U/(8-e)+e;p6(t,Tj[(e+i)%5],n*.93*sj(a),r-.125,n*.93*oj(a),.026),p6(t,hj,n*.98*sj(a+.4),r-.15,n*.98*oj(a+.4),.07,.035,.07)}}p6(t,wj,0,1.28,0,.05,.062,.05);let n=Y(e,2.42,0,.62);for(let e=0;e<7;e++)$(n,e%2?bj:q,0,.035+e*.066,0,.225+e*.007,.064);X(n,new xm(.272,.026,6,24),bj,0,.48,0).rotation.x=fj;for(let[e,t,r,i,a]of[[-.08,.5,.04,.17,mj],[.09,.51,-.05,.16,J],[.03,.55,.1,.12,o6]])p6(n,a,e,t,r,i,.085,i*.9);yO(n,J,-.24,.4,.09,.05,.26,.16,.02);let r=Y(e,-.08,0,-2.42);r.rotation.y=.14,yO(r,J,0,.03,0,.34,.045,.3,.016),yO(r,mj,0,.055,-.09,.15,.014,.07,.005),Z(r,i6,.02,.064,-.09,.008,.004,.05)}function cM(e){for(let[t,n,r,i]of[[2.46,-.82,.5,r6],[2.46,2.42,.62,q]]){let a=Y(e,t,0,n);$(a,r6,0,r-.025,0,.23,.05).castShadow=!0,$(a,K,0,r-.058,0,.215,.016);for(let e=0;e<4;e++){let t=e*fj+.78;$(a,i,.155*sj(t),r/2-.03,.155*oj(t),.02,r-.06)}}let t=Y(e,-3,hA.paper.y,hA.paper.z);p6(t,q,.012,.03,0,.014,.1,.1);for(let e of[-1,1])f6(t,K,[W(.02,.03,e*.05),W(.1,.03,e*.11),W(.17,0,e*.1)],.011,8);$(t,bj,.17,0,0,.032,.21).rotation.x=fj,$(e,a6,-2.84,.11,-1.86,.075,.22),$(e,q,-2.84,.35,-1.86,.013,.34),p6(e,K,-2.84,.53,-1.86,.024)}var lM=(e,t,n,r=.1)=>{for(let i=0;i<6;i++)p6(e,t,n()*.26-.13,.006,n()*.26-.13,r*(.6+n()*.6),.007,r*(.6+n()*.6))},uM={tumbler:{y:.895,whole(e){let t=G(0xb9ecfb);X(e,ej([[0,0,0,0],[0,.002,.056,.056],[0,.13,.066,.066],[0,.132,.058,.058],[0,.05,.05,.05],[0,.05,0,0]],{sides:18}),t);for(let[t,n]of[[J,.34],[o6,-.3]]){let r=Y(e,0,.02,0);r.rotation.set(n*.5,0,n),$(r,t,0,.13,0,.01,.26),Z(r,t,0,.265,0,.02,.06,.016),Z(r,SA,.02,.268,0,.022,.05,.018)}},mess(e,t){let n=G(0xb9ecfb);lM(e,G(9422810),t,.08);for(let r=0;r<12;r++)Z(e,n,t()*.34-.17,.018,t()*.3-.15,.03+t()*.045,.01,.02+t()*.03).rotation.set(t()*.7,t()*U,t()*.7);for(let[t,n]of[[J,.5],[o6,-.9]])$(e,t,n*.12,.022,.04,.01,.26).rotation.set(fj,0,n)}},duck:{y:.715,whole(e){let t=Y(e);t.rotation.y=.5,t.scale.setScalar(1.2),dM(t)},mess(e){let t=Y(e);t.rotation.y=.5,t.scale.set(1.35,.16,1.4),dM(t)}},shampoo:{y:.5,whole(e){fM(e)},mess(e,t){lM(e,xj,t,.11);let n=Y(e,-.12,.075,.03);n.rotation.set(0,.5,-fj),fM(n);for(let n=0;n<7;n++)p6(e,yj,t()*.3-.15,.03,t()*.3-.15,.03+t()*.03)}},plant:{y:.62,whole(e){X(e,new Td(.14,.1,.2,18),a6,0,.1,0).castShadow=!0,$(e,K,0,.19,0,.146,.024),nM(e,0,.115,.13,.7),pM(e,.3)},mess(e,t){for(let n=0;n<16;n++)p6(e,i6,t()*.36-.18,.012,t()*.36-.18,.03+t()*.03,.016,.03+t()*.03);for(let n=0;n<6;n++)Z(e,a6,t()*.34-.17,.025,t()*.34-.17,.05+t()*.05,.012,.05+t()*.04).rotation.set(t()*.5,t()*U,t()*.5);let n=Y(e,.02,.09,.04);n.rotation.set(1.25,.4,.2),n.scale.setScalar(.82),pM(n,0)}}};function dM(e){p6(e,_j,0,.085,0,.13,.09,.1),p6(e,_j,-.12,.12,0,.05,.04,.045).rotation.z=-.6,p6(e,_j,.075,.215,0,.078,.075,.075),p6(e,vj,.155,.205,0,.045,.018,.042);for(let t of[-1,1])p6(e,i6,.125,.235,t*.043,.013),p6(e,_j,-.02,.1,t*.09,.075,.045,.025).rotation.y=t*.2;X(e,new Td(.004,.06,.11,12),J,.06,.32,0).rotation.z=.3;for(let t=0;t<8;t++)p6(e,SA,.07+.058*sj(t*U/8),.28+.012*sj(t*U/8),.058*oj(t*U/8),.022);p6(e,SA,.043,.375,0,.024)}function fM(e){$(e,xj,0,.125,0,.075,.25),p6(e,xj,0,.25,0,.075,.04,.075),$(e,SA,0,.125,0,.0765,.11),$(e,J,0,.125,0,.0775,.03),$(e,SA,0,.3,0,.026,.05),Z(e,SA,.03,.335,0,.1,.022,.04)}function pM(e,t){for(let[n,r,i,a,o]of[[7,.17,-.02,gj,.1],[7,.13,.035,J,.095],[6,.075,.075,J,.075]])for(let s=0;s<n;s++){let c=s*U/n+r*9,l=Y(e,0,t+i,0);l.rotation.y=c;let u=p6(l,a,r,.02,0,o,.013,o*.5);u.rotation.z=.32}for(let n=0;n<5;n++)p6(e,K,.022*sj(n*1.26),t+.105,.022*oj(n*1.26),.014);$(e,gj,0,t-.06,0,.016,.14)}function mM(e){let{x:t,y:n,z:r}=hA.paper,i=Y(e,t-.03,n,r);$(i,Sj,0,0,0,1,.2).rotation.x=fj;let a=[[t+.05,n],[t+.052,.5],[t+.05,.3],[t+.055,.1],[t+.09,.03],[t+.18,.014]];for(let e=1;e<=64;e++){let n=e/64;a.push([t+.18+2.05*n,.014+.075*uj(0,oj(n*34))**2*(1-n*.7)])}let o=new df(a.map(([e,t])=>W(e,t,0))),s=[],c=[],l=[];for(let e=0;e<=150;e++){let n=o.getPoint(e/150),i=uj(0,n.x-t-.15),a=r+.2*oj(i*2.9)+.05*i*i,u=.5*sj(i*2.9);for(let t of[-1,1])s.push(n.x-u*t*.085*lj(1,i*4),n.y+8e-4*e/150,a+t*.1),l.push(e/150,t);e&&c.push(e*2-2,e*2-1,e*2,e*2,e*2-1,e*2+1)}let u=new ns;u.setAttribute(`position`,new V(s,3)),u.setAttribute(`uv`,new V(l,2)),u.setIndex(c),u.computeVertexNormals(),u.setDrawRange(0,0);let d=X(e,u,Sj);return d.receiveShadow=!0,e=>{let t=e*(2-e);i.rotation.z=-t*21;let n=.092-.052*t;i.scale.set(n,n,1),u.setDrawRange(0,Math.round(4+t*146)*6)}}function hM(){let e=s6(60614),t=new wi,n=eM(e),r=Y(t);iM(r,n),aM(r,n),oM(r,e),sM(r),cM(r),_6(r),X(r,x3([[mT.x,mT.z,1.35,1.1],[-1.2,-2.5,2.3,1.5],[1.32,-2.07,3.1,1.9],[-2.44,2.46,1.1,1.1],[2.42,.62,1,1],[2.46,-.82,.95,.95],[2.46,2.42,.95,.95]].map(([e,t,n,r])=>new hm(n,r).rotateX(-fj).translate(e,.004,t))),n.shade),r.traverse(e=>{e.isMesh&&e.material.isMeshStandardMaterial&&(e.receiveShadow=!0)});let i=aj();i.root.position.set(mT.x,0,mT.z),t.add(i.root);function a(e,n,r,i,a,o){let s=new d_(e,n,o,1.8);return s.position.set(r,i,a),t.add(s),s}a(0xffc07a,4.4,-1.2,1.98,-2.35,4.9),a(8112127,3.6,1.3,2.35,-2.3,4.4);let o=a(0xff9d45,2.7,.95,1.18,-1.9,3.7);a(0xffb566,3.1,-2.3,1.75,-.75,4.2),a(0xffb25c,2.2,1.9,1.35,1.9,4.2);let s=Object.entries(uM).map(([n,{y:r,whole:i,mess:a}])=>{let{x:o,z:s}=hA[n],c=Y(t,o,r,s),l=Y(c),u=Y(c);return i(l),_6(l,n===`duck`?`warm`:`gloss`),a(u,e),_6(u,n===`duck`?`warm`:`gloss`),{key:n,intact:l,ruin:u}}),c=mM(t);function l(e,t={},n){o.intensity=2.7+.22*oj(e*7.3)*oj(e*3.1),i.update(n?.toilet),c(t.paper||0);for(let{key:e,intact:n,ruin:r}of s){let i=t[e]||0;n.visible=i<1,n.rotation.z=i*.4,n.scale.set(1+.14*i,uj(.001,1-i*i),1+.1*i),r.visible=i>.12,r.scale.setScalar(lj(1,i*1.6))}}return l(0),{root:t,update:l,fixed:r}}var{sin:gM,cos:_M,PI:vM,exp:yM,abs:bM}=Math,{lerp:xM,smoothstep:SM}=wn,CM=G(0xffe6c6),wM=G(1331528),TM=G(5779496),EM=G(2431009),eN=new ym(1,20,14);function tN(e,t,n,r,i,a,o,s,c){return X(e,new b3(a,o,s,2,c),t,n,r,i)}function nN(e,t,n,r,i,a,o,s){let c=X(e,eN,t,n,r,i);return c.scale.set(a,o,s),c}function rN(e){let t=Y(e);tN(t,TM,0,.392,-1.85,3.65,.346,3.72,.071),tN(t,q,0,.342,-1.85,3.66,.043,3.73,.019),tN(t,CM,0,.645,-1.85,3.55,.314,3.56,.102),tN(t,r6,0,1.108,-3.62,3.54,1.775,.18,.082),tN(t,q,0,1.257,-3.526,3.35,1.246,.067,.033),tN(t,wM,0,1.263,-3.469,3.295,1.186,.163,.08);for(let e=0;e<3;e++)for(let n=0;n<9-e%2;n++)Q(t,q,(n-4+e%2*.5)*.362,1.112+e*.266,-3.382,.023);for(let e of[-1,1]){for(let n of[-3.61,-.13]){let r=e*1.72,i=n<-1?2.052:.521;$(t,TM,r,i/2,n,.088,i);for(let e of[.096,i-.103,i-.057])$(t,q,r,e,n,.102,.027);Q(t,r6,r,i+.037,n,.112),Q(t,K,r,i+.152,n,.048)}let n=Y(t,e*.82,.908,-2.889);n.rotation.set(.16,-e*.058,-e*.033),tN(n,CM,0,0,0,1.453,.285,.943,.131),tN(n,a6,0,0,0,1.462,.085,.95,.042);for(let e of[-1,1])Z(n,q,.55*e,.143,0,.018,.006,.704),Z(n,wM,.59*e,.143,0,.044,.006,.702)}m6(t)}function iN(){let e=document.createElement(`canvas`);e.width=1024,e.height=768;let t=e.getContext(`2d`),n=(e,n,r)=>{t.fillStyle=r,t.fillRect(0,e,1024,n)},r=`#b42537`,i=`#ffebc5`,a=`#17574a`,o=`#ffb54b`;n(0,768,r),n(0,69,i),n(25,7,o),n(39,7,a);let s=[`100010001`,`010111010`,`001010100`,`010111010`,`111111111`,`010111010`,`001010100`,`010111010`,`100010001`],c=[`000010000`,`000111000`,`001111100`,`000111000`,`001111100`,`011111110`,`001111100`,`011111110`,`111111111`,`000010000`];for(let e=0;e<5;e++){let l=69+e*142;n(l,142,e%2?a:r),n(l+4,4,i),n(l+14,3,o),n(l+116,3,o);for(let n=0;n<8;n++){let r=e%2?c:s;t.fillStyle=i,r.forEach((e,r)=>{for(let i=0;i<e.length;i++)e[i]===`1`&&t.fillRect(20+n*128+i*10,l+23+r*9,9,8)}),t.fillStyle=o;for(let e=0;e<8;e++)t.fillRect(n*128+16*e,l+125+e%2*4,8,6)}}let l=s6(774);for(let e=0;e<58e3;e++)t.fillStyle=e%2?`#ffffff16`:`#15071619`,t.fillRect(l()*1024,l()*768,2,4);let u=new yd(e);return u.colorSpace=ht,u.anisotropy=4,u}function aN(e){let t=(e,t,n,r)=>{let i=new hm(1,1,80,54),a=i.attributes.position;for(let i=0;i<a.count;i++){let o=a.getX(i)*4.34,s=.5-a.getY(i),c=SM(o,-.76,.76),l=xM(e,t,c),u=xM(n,r,c),d=bM(o)-1.707,f=s-.844,p=Math.sign(o)*(Math.min(bM(o),1.707)+.145*Math.tanh(Math.max(0,d)*9)),m=yM(-(((bM(o)-.82)/.701)**4)),h=(1-SM(s,.04,.805))*m,g=Math.hypot(Math.max(0,d),Math.max(0,f)*2.65),_=.047*yM(-(((s-.056)/.052)**2)),v=.854+(.447+.045*u-.104*l)*h+_-g*.95+.019*gM(21*o+s*5)*(.5+s)+.013*gM(23*s+o*4)+.011*_M(o*34+s*13),y=xM(-2.405+.921*l-.036*m,-.099,Math.min(s/.844,1))+.13*Math.tanh(Math.max(0,f)*25)+.028*gM(6*o)*(1-s);a.setXYZ(i,p,v,y)}return i.computeVertexNormals(),i},n=t(0,0,0,0),r=[t(1,0,0,0),t(0,1,0,0),t(0,0,1,0),t(0,0,0,1)];for(let e of[`position`,`normal`])n.morphAttributes[e]=r.map(t=>t.attributes[e]);let i=X(e,n,G(0xffffff,{map:iN(),side:2}));return i.receiveShadow=!0,i.morphTargetInfluences}function oN(e,t,n){let r=G(t?6631457:3153191),i=G(t?8864037:5122355),a=G(t?0xf08b72:0xbd6350),o=Y(e);nN(o,n,0,0,0,.277,.323,.264).castShadow=!0,nN(o,r,0,.058,-.085,.301,.325,.269),nN(o,n,0,-.041,.253,.057,.058,.056);for(let e of[-1,1])nN(o,n,.267*e,-.031,0,.058,.084,.057),Q(o,a,.284*e,-.027,.044,.024,.044,.012),Q(o,a,.148*e,-.073,.208,.052,.023,.013).rotation.y=.585*e,t||Q(o,K,.289*e,-.108,.03,.021);if(t){nN(o,r,0,-.192,.031,.228,.161,.219);for(let e of[-1,1])nN(o,r,.179*e,-.127,.075,.078,.147,.089).rotation.z=-e*.494,nN(o,i,.062*e,-.095,.249,.075,.029,.026).rotation.z=-e*.29;for(let e=0;e<6;e++)nN(o,e%3?r:i,(e-2.5)*.069,.26+.068*_M(1+e*.57),.086,.091,.116,.15).rotation.z=.73}else{let e=s6(75);for(let t=0;t<22;t++){let n=U*t/22,a=.106+.066*e();nN(o,t%5?r:i,.302*gM(n),.052+.297*_M(n),-.139,a,a,a)}for(let e of[-1,1])nN(o,r,e*.141,.242,.097,.192,.093,.162).rotation.z=-e*.563,nN(o,J,-.189+e*.065,.358,.048,.095,.07,.051).rotation.z=e*.65;Q(o,K,-.189,.358,.077,.044)}m6(o);let s=nN(e,G(4331047),0,-.155,t?.256:.238,.052,.023,.025),c=[];for(let t of[-1,1]){let n=Y(e,t*.108,.022,.241);n.rotation.y=t*.386;let i=f6(n,r,[W(-.061,0,0),W(0,.019,.016),W(.061,0,0)],.011,10),a=f6(n,EM,[W(-.061,.012,0),W(0,-.007,.014),W(.061,.012,0)],.009,10),o=Y(n);nN(o,a6,0,0,0,.064,.061,.029),Q(o,EM,-t*.009,-.007,.025,.034,.044,.015),Q(o,a6,-t*.009+.009,.012,.038,.009),c.push({brow:i,lid:a,eye:o})}return(e,t,n)=>{let r=SM(e,.12,.43);for(let{brow:e,lid:n,eye:i}of c)n.visible=r<.1,i.visible=r>=.1,i.scale.y=.035+.965*r,e.position.y=.054+.047*r+.018*t;s.scale.set(.05-.023*n,.008+.043*t+.037*r,.026)}}function sN(e,t,n){let r=t?1:-1,i=G(t?0xffbe90:0xd68661),a=G(t?0xb22c3d:1213307),o=Y(e,r*.82,.936,-1.61),s=Y(o);tN(s,a,0,.41,0,.69,.873,.447,.174),$(s,i,0,.844,0,.141,.184);for(let e=0;e<4;e++)Q(s,a6,.017,.302+e*.112,.224,.018);for(let e of[-1,1])tN(s,CM,e*.122,.762,.19,.102,.284,.068,.027).rotation.z=-e*.632,$(s,a,e*.173,-.096,0,.164,.338);m6(s);let c=Y(o,0,1.116,.048),l=oN(c,t,i),u=Y(e);n.push(u);let d=[];for(let e of[-1,1]){let t=Y(o,e*.348,.716,0);nN(t,a,0,-.167,0,.131,.309,.134);let n=Y(t,0,-.384,0);nN(n,a,0,-.169,0,.121,.263,.118),$(n,CM,0,-.327,0,.111,.065),nN(n,i,0,-.441,0,.09,.133,.071),Q(n,i,-e*.08,-.427,.018,.041,.067,.039),d.push({s:e,arm:t,elbow:n})}return(e,n,i)=>{let{speaker:a,kind:s,elapsed:f,awake:p}=n,m=Math.max(0,f-t*.081),h=p?SM(m,.015,1.055):0,g=p||a!==t?0:gM(vM*Math.min(1,f/1.49)),_=s===`shush`?g:0,v=g*(.56+.44*gM(22*f+t)),y=.5+.5*gM(e*(1.74+t*.268)+t*2.35);i[t]=h*(1.9-.9*h),i[t+2]=y+.45*g,o.rotation.x=-1.426+1.286*h+.036*y+.095*g+.074*gM(vM*h),o.position.y=.937+.026*y+.099*h,c.rotation.set(.196-.055*h+.078*v,-r*(.169+.24*g)+.06*gM(e*1.5),r*(.103-.17*h)+.082*g*gM(f*6)),l(h,v,_);for(let{s:e,arm:t,elbow:n}of d)t.rotation.z=e*(.058+.494*h),t.rotation.x=.066-.113*h,n.rotation.x=.017-1.471*h-.022*g,n.rotation.z=-e*(.372+.356*h);u.position.copy(c.position).applyQuaternion(o.quaternion).add(o.position),u.position.y+=.469}}function cN(){let e=new wi,t=[];rN(e);let n=aN(e),r=[0,1].map(n=>sN(e,n,t)),i={speaker:-1,kind:`idle`,elapsed:0,awake:!1};function a(e,t=i){for(let i of r)i(e,t,n)}return a(0),{root:e,update:a,anchors:t}}var lN=t({solids:()=>uN,targets:()=>dN}),uN=[{x:0,z:-.795,w:3.65,d:1.61,h:.85},{x:0,z:-2.655,w:3.65,d:2.11,h:3.5},{x:-2.56,z:-3.24,w:1.18,d:1.12,h:.87},{x:2.56,z:-3.24,w:1.18,d:1.12,h:.87},{x:-2.79,z:-3.5,w:.45,d:.44,h:1.86},{x:2.5,z:-3.19,w:.54,d:.52,h:1.93,key:`lamp`},{x:-2.38,z:-3.04,w:.37,d:.25,h:1.36,key:`clock`},{x:-4.41,z:1.94,w:1.02,d:2.47,h:.94},{x:-4.26,z:1.99,w:.31,d:.31,h:1.44,key:`perfume`},{x:3.37,z:1.47,w:.95,d:.92,h:.75,key:`yarn`}],dN={clock:{x:-2.38,y:1.1,z:-3.04,label:`Smash alarm clock`,value:150,color:0xdf363a,range:1.12},lamp:{x:2.5,y:1.43,z:-3.19,label:`Topple lamp`,value:150,color:0xffc15f,range:1.16},perfume:{x:-4.26,y:1.17,z:1.99,label:`Spill perfume`,value:100,color:0xf888bc,range:1.1},pillow:{x:.42,y:1.03,z:-.66,label:`Shred pillow`,value:125,color:0xfffcf1,range:.79},yarn:{x:3.37,y:.44,z:1.47,label:`Unravel yarn`,value:100,color:6014387,range:1.17}},fN=Math.PI/2,pN=new hm,mN=e=>new sc({color:e,toneMapped:!1}),hN=mN(0xffcd82),gN=G(0xffe6be),_N=G(0x9d5436),vN=G(7742533),yN=G(0xa32a3c),bN=G(4760217),xN=G(1394995),SN=G(0xff739b,{roughness:.16,metalness:.1}),CN=G(0xfffbeb),wN=new mm,TN=mN(7864273),EN=mN(0xff6047);function eP(e,t,n,r,i,a,o){let s=X(e,pN,t,n,r,i);return s.scale.set(a,o,1),s}function tP(e,t,n,r,i,a,o,s,c){return X(e,new b3(a,o,s,2,c),t,n,r,i)}function nP(e,t,n,i=1,a=1){let o=document.createElement(`canvas`);o.width=e,o.height=t,n(o.getContext(`2d`),e,t);let s=new yd(o);return s.wrapS=s.wrapT=r,s.repeat.set(i,a),s.colorSpace=ht,s.anisotropy=4,s}function rP(e){function t(e,t,n,r,i=4){e.beginPath();for(let a=0;a<2*i;a++){let o=a*Math.PI/i,s=a%2?r*.32:r;e.lineTo(t+s*Math.cos(o),n+s*Math.sin(o))}e.fill()}let n=nP(128,128,e=>{e.fillStyle=`#25334d`,e.fillRect(0,0,128,128),e.strokeStyle=`#705e59`,e.lineWidth=1.5;for(let n of[0,64,128]){e.beginPath(),e.moveTo(n,0),e.bezierCurveTo(n-37,48,n-37,80,n,128),e.bezierCurveTo(n+37,80,n+37,48,n,0),e.stroke(),e.fillStyle=`#af8a59`,t(e,n,64,16),e.fillStyle=`#76675b`;for(let r of[31,97])t(e,n,r,5);t(e,n-32,0,14,8),t(e,n-32,128,14,8)}},10,4),r=nP(1024,768,(t,n,r)=>{t.fillStyle=`#2d1f24`,t.fillRect(0,0,n,r);for(let i=0;i<r;i+=32)for(let r=-254*e();r<n;r+=255){t.fillStyle=`hsl(`+(19+e()*7)+`,44%,`+(40+e()*9)+`%)`,t.fillRect(r,i,254,31),t.fillStyle=`#ffe0b94f`,t.fillRect(r,i,253,1);for(let n=0;n<43;n++){let a=e()*164,o=e()*28;t.fillStyle=n%2?`#ffdeac23`:`#28140e1e`,t.fillRect(r+a,i+1+o,e()*89,1)}}}),i=nP(960,576,(e,n,r)=>{for(let[t,i]of[[0,`#812638`],[8,`#efc491`],[16,`#a83346`],[26,`#edc890`],[30,`#124455`],[75,`#edd3a6`],[84,`#84344b`],[93,`#eeb680`],[99,`#b04151`]])e.fillStyle=i,e.fillRect(t,t,n-t*2,r-t*2);for(let n=0;n<19;n++)for(let r=0;r<11;r++){let i=n*48+48,a=r*48+48,o=!n||n===18||!r||r===10;e.fillStyle=o?`#ffcf98`:`#863a49`,t(e,i,a,o?20:19,8),e.fillStyle=o?`#ba4752`:`#cd7760`,t(e,i,a,o?8:7)}e.save(),e.translate(n*.5,r*.5),e.scale(1.7,1);for(let[t,n]of[[189,`#f8cb91`],[176,`#23706b`],[149,`#133b4b`],[92,`#ffb96e`],[80,`#af3646`]]){e.fillStyle=n,e.beginPath();for(let n=0;n<32;n++){let r=n%2?t*.714:t;e.lineTo(r*Math.cos(n*U/32),r*Math.sin(n*U/32))}e.fill()}e.fillStyle=`#ffd2a3`,t(e,0,0,50,8),e.restore(),e.fillStyle=`#4b151f2c`;for(let t=0;t<r;t+=3)e.fillRect(0,t,n,1)}),a=nP(640,256,function(n,r,i){let a=n.createLinearGradient(0,0,0,i);a.addColorStop(0,`#294758`),a.addColorStop(.59,`#ee9066`),a.addColorStop(1,`#ffe9c2`),n.fillStyle=a,n.fillRect(0,0,r,i),n.fillStyle=`#ffecca`;for(let a=0;a<244;a++)t(n,e()*r,e()*i,e()*3+1);n.beginPath(),n.arc(r*.59,.296*i,i*.086,0,U),n.fill();for(let t=0;t<3;t++){n.fillStyle=[`#7b84a7`,`#485781`,`#273553`][t],n.beginPath(),n.moveTo(0,i);for(let a=0;a<20;a++)n.lineTo(r*a/19,(.392+t*.142+e()*.223)*i);n.lineTo(r,i),n.fill()}for(let t=0;t<24;t++){let t=e()*r,a=i*(.25+e()*.48+Math.sin(t/r*Math.PI)*.32);for(let e=0;e<6;e++){let r=a+e*i*.061,o=i*(.037+e*.022);n.fillStyle=`#102842`,n.beginPath(),n.moveTo(t,r),n.lineTo(t-o,r+i*.173),n.lineTo(t+o,r+i*.173),n.fill(),n.strokeStyle=`#f0a76e`,n.lineWidth=3,n.stroke()}}}),o=nP(64,64,e=>{let t=e.createRadialGradient(32,32,1,32,32,32);t.addColorStop(0,`#ffffff`),t.addColorStop(.35,`#ffffff51`),t.addColorStop(1,`#ffffff00`),e.fillStyle=t,e.fillRect(0,0,64,64)});return{paper:G(0xffffff,{map:n}),rug:G(0xffffff,{map:i}),floor:G(0xffffff,{map:r,roughness:.54}),art:G(0xffffff,{map:a,emissiveMap:a,emissive:7561287}),glow:new sc({map:o,transparent:!0,blending:2,depthWrite:!1,color:0xffae50,opacity:.73}),shade:new sc({map:o,transparent:!0,depthWrite:!1,color:722199,opacity:.79})}}function iP(e,t,n,r){Z(e,r6,0,-.165,0,10.36,.298,8.36),Z(e,q,0,-.116,0,10.37,.021,8.37),Z(e,_N,0,-.031,0,10.138,.061,8.138),eP(e,t.floor,0,.002,0,10,8).rotation.x=-fN,eP(e,t.rug,0,.009,1.121,5.984,3.588).rotation.x=-fN;for(let t of[-1,1])for(let r=0;r<122;r++)eP(e,gN,t*3.017,.008,-.642+r*.029,.072+n()*.051,.019).rotation.x=-fN;let i=Y(e,0,0,-4),a=Y(r,-5,0,0);a.rotation.y=fN;function o(e,r,i){let o=new wl(pN,t.glow,i),s=0;e.add(o);let c=T3(e,Z,e===a&&{x:1.635,width:2.92,bottom:-.01,top:3.26});c(i6,0,1.95,-.111,r+.17,3.91,.222),c(t.paper,0,2.351,.004,r,3.106),c(r6,0,.42,.028,r,.845,.066);for(let e=0;e<r;e++){let t=e-r/2+.5;c(i6,t,.441,.067,.9,.601,.037),c(_N,t,.441,.088,.844,.552,.028),c(r6,t,.441,.107,.788,.496,.019)}for(let[e,t,n,i]of[[.078,.151,.146,i6],[.799,.087,.139,q],[.879,.075,.17,r6],[3.58,.098,.13,r6],[3.651,.054,.188,K],[3.76,.161,.237,i6],[3.889,.092,.271,r6]])c(i,0,e,.045,r+.091,t,n);for(let t of[-1,1])Z(e,r6,t*(r/2-.051),1.96,.008,.182,3.931,.211);let l=[hN,EN,hN,TN,hN];e.updateMatrix();for(let t=0;t<i*7;t++){let a=t/(i*7),c=(a-.5)*(r-.21),u=3.769-.323*Math.abs(Math.sin(a*3*Math.PI)),d=X(e,wN,t%2?xN:o6,c,u,.23);if(d.scale.set(.144,.051,.056),d.rotation.set(n(),n()-.5,n()*1.86-.93),t%7!=3)continue;let f=Math.floor(t/7);Q(e,l[f%5],c,u-.043,.313,.036,.048,.036);let p=new xr().makeScale(.47,.47,1);p.setPosition(c,u-.054,.341),o.setMatrixAt(s++,p),f%4==2&&($(e,K,c,u-.16,.271,.007,.256),Q(e,f%8==2?J:K,c,u-.312,.271,.083))}}o(i,10,41),o(a,8,33),Z(i,r6,0,2.691,.044,2.941,1.198,.076),Z(i,K,0,2.691,.093,2.865,1.117,.04),Z(i,gN,0,2.691,.119,2.741,1.041,.03),eP(i,t.art,0,2.691,.142,2.584,.907);let s=Y(a,1.635,.06,.133);s.scale.y=1.35,Z(s,gN,0,2.369,-.131,3.018,.068,.45),$(s,q,0,2.517,.291,.033,3.927).rotation.z=fN;for(let e of[-1,1]){Z(s,gN,e*1.46,1.176,-.133,.075,2.423,.45),Z(s,gN,e*.926,1.176,.021,.063,2.423,.085);for(let t of[0,.795,1.59])Z(s,gN,e*1.194,t,.022,.534,.061,.084);t6(s,e*1.194,1.185,0,.53,2.369),Q(s,K,e*1.961,2.517,.291,.079);for(let t=0;t<10;t++){let n=e*(1.121+t*.069);$(s,t%2?vN:yN,n,1.975,.291,.076,1.151).rotation.z=e*(.267-.031*t),$(s,t%2?vN:yN,n,.303,.329,.081,2.139).rotation.z=-e*(.148-.016*t)}Q(s,K,e*1.531,1.38,.29,.348,.066,.136)}}function aP(e,t){$(e,q,0,.052,0,.223,.097),$(e,K,0,.124,0,.12,.059),Q(e,o6,0,.323,0,.166,.228,.166),$(e,q,0,.538,0,.041,.403),X(e,new Td(.272,.376,.476,28),hN,0,.794,0);for(let[t,n]of[[.556,.381],[1.032,.276]])$(e,q,0,t,0,n,.032);for(let t=0;t<24;t++){let n=Y(e);n.rotation.y=t*U/24,Z(n,K,0,.792,.324,.012,.481,.013).rotation.x=-.214}Q(e,K,0,1.079,0,.043),eP(e,t.glow,0,.824,.382,1.955,1.955)}function oP(e,t){function n(e,n,r,i,a){for(let t of[-1,1])for(let r of[-1,1])$(e,i6,(n/2-.121)*t,.088,(i/2-.116)*r,.054,.181),$(e,q,(n/2-.121)*t,.065,(i/2-.116)*r,.06,.025);Z(e,r6,0,(r+.021)/2,0,n-.083,r-.204,i-.081).castShadow=!0,Z(e,i6,0,.17,0,n-.063,.091,i-.056),Z(e,q,0,r-.096,0,n-.031,.025,i-.034),Z(e,_N,0,r-.043,0,n,.086,i);for(let t=0;t<a;t++)for(let o=0;o<2;o++){let s=(r-.289)/2,c=.187+s*(o+.5),l=n*((t+.5)/a-.5);Z(e,_N,l,c,i/2-.037,n/a-.113,s-.034,.058),Z(e,r6,l,c,i/2-.01,n/a-.178,s-.098,.031);for(let t of[-1,1])Q(e,K,l+.231*t,c,i/2+.033,.042)}eP(e,t.shade,0,.006,0,n*1.758,i*1.665).rotation.x=-fN}for(let t of[-1,1])n(Y(e,t*2.56,0,-3.24),1.18,.87,1.12,1);aP(Y(e,-2.79,.87,-3.5),t);for(let[t,n]of[o6,J,vN].entries()){let r=Y(e,2.911,.916+t*.107,-3.538);r.rotation.y=t*.18,Z(r,n,0,0,0,.266,.104,.412),Z(r,gN,0,0,.01,.256,.068,.406)}let r=Y(e,-4.41,0,1.94);r.rotation.y=fN,n(r,2.47,.94,1.02,2);let i=G(6850977,{emissive:1320003,roughness:.13,metalness:.18});for(let[e,t,n,a]of[[r6,.887,1.1,-.454],[K,.84,1.059,-.408],[i6,.768,.986,-.382],[i,.739,.954,-.328]])Q(r,e,0,2.188,a,t,n,.067);for(let e of[-1,1]){let n=e*.884;$(r,q,n,1.001,-.123,.133,.097),$(r,K,n,1.126,-.123,.038,.292),$(r,K,n,1.257,-.123,.091,.053),$(r,a6,n,1.431,-.123,.058,.318),Q(r,hN,n,1.656,-.123,.027,.077,.027),eP(r,t.glow,n,1.637,-.054,.653,.651)}Z(r,vN,.633,1.068,.183,.556,.255,.357),Z(r,K,.633,1.14,.183,.567,.016,.372),Q(r,K,.633,1.136,.376,.046);for(let t of[-1,1]){let n=Y(e,2.441+t*.175,.032,-.36+t*.088);n.rotation.y=.245+t*.171,Q(n,r6,0,.029,0,.122,.037,.24),Q(n,yN,0,.081,.099,.126,.091,.147),Q(n,gN,0,.124,.006,.136,.039,.037)}for(let t of[-1,1]){let n=Y(e,t*3.476,2.318,-3.798);Z(n,_N,0,0,0,1.911,.081,.391);for(let e of[-.587,.587])Z(n,K,e,-.106,0,.073,.291,.083).rotation.x=.746;for(let[e,t]of[J,o6,vN].entries()){let r=Y(n,(e-1)*.471,0,.021);if(r.rotation.y=(1-e)*.205,Z(r,gN,0,.29,0,.366,.489,.048),Z(r,t,0,.289,.036,.311,.436,.025),e===1)X(r,new Ed(.124,.261,6),K,0,.29,.066).scale.z=.114;else for(let e=0;e<4;e++)Z(r,K,0,.29,.055,.024,.237,.013).rotation.z=e*Math.PI/4}}}function sP(e){e.rotation.y=.27;for(let t of[-1,1])$(e,q,t*.119,.074,0,.023,.139).rotation.z=t*.398,Q(e,J,t*.147,.44,0,.109,.068,.094).rotation.z=-t*.536,Q(e,K,t*.171,.496,0,.027);for(let[t,n,r,i]of[[J,.208,0,.183],[q,.195,.098,.03],[a6,.176,.116,.017]])$(e,t,0,.243,r,n,i).rotation.x=fN;for(let t=0;t<12;t++)Q(e,i6,.145*Math.cos(t*U/12),.243+.145*Math.sin(t*U/12),.129,.011);Z(e,i6,0,.302,.138,.013,.126,.013),Z(e,i6,.049,.244,.138,.113,.015,.013),Q(e,J,0,.244,.141,.019)}function cP(e){let t=G(0xe895c4,{roughness:.14,metalness:.19});$(e,K,0,.031,0,.151,.062),Q(e,t,0,.206,0,.202,.191,.19),$(e,K,0,.387,0,.091,.094),X(e,new mm(.115),SN,0,.501,0);for(let t of[-1,1])Q(e,J,t*.079,.349,.127,.089,.048,.04).rotation.z=t*.348;Q(e,K,0,.349,.161,.037),Q(e,a6,0,.177,.172,.094,.069,.024),Q(e,J,0,.177,.192,.032)}function lP(e){e.rotation.y=.178,tP(e,bN,0,.172,0,.886,.316,.538,.139),tP(e,gN,0,.172,0,.899,.027,.553,.012);for(let t=0;t<4;t++)Z(e,a6,0,.335,0,.024,.014,.351).rotation.y=t*Math.PI/4;Q(e,K,0,.35,0,.046,.017,.046)}function uP(e){for(let t=0;t<10;t++)$(e,t%2?_N:r6,0,.038+t*.044,0,.347+t*.013,.046);for(let t=0;t<18;t++){let n=Y(e);n.rotation.y=t/18*U,$(n,_N,0,.239,.412,.018,.403).rotation.x=.261}for(let[t,n]of[J,bN,gN,vN,K].entries()){let r=Y(e,t<4?.244*Math.sin(t*fN):0,t<4?.503:.671,t<4?.244*Math.cos(t*fN):0);r.rotation.z=t*.78,Q(r,n,0,0,0,.177);for(let e=0;e<3;e++)X(r,new xm(.176,.007,4,16),n,0,0,0).rotation.y=.147*e}for(let t of[-1,1])$(e,r6,t*.24,.753,0,.015,.622).rotation.z=-t*.395,Q(e,K,t*.359,1.04,0,.033)}function dP(){let e=new wi,t=s6(2049),n=rP(t),r=Y(e),i=Y(e);iP(r,n,t,i),m6(i),oP(r,n),m6(r),r.traverse(e=>{e.isMesh&&e.material.isMeshStandardMaterial&&(e.receiveShadow=!0)});function a(t,n,r,i,a,o){let s=new d_(t,n,o,1.85);return s.position.set(r,i,a),e.add(s),s}a(0xffaf55,3.8,-2.518,1.724,-2.941,4.52);let o=a(0xffb769,3.85,2.272,1.82,-2.774,4.97);a(7060223,5.25,-4.388,2.228,-1.62,5.312),a(0xffd5a4,2.24,.241,3.024,-.876,4.917);let s=a(0xffa456,2.56,-3.876,1.946,1.828,3.289),c=[];function l(r,i,a,o){let{x:s,z:l}=dN[r],u=Y(e,s,i,l),d=Y(u),f=Y(u);if(a(d,n),m6(d),r===`perfume`&&(Q(f,SN,0,.01,.008,.258,.012,.24),Q(f,SN,-.081,.011,.197,.193,.011,.222)),r===`yarn`)for(let e=0;e<3;e++){let t=[];for(let n=0;n<23;n++){let r=n/22*U*1.76;t.push(W(Math.sin(r)*(.412+e*.132),.026+e*.004,Math.cos(2*r+e)*(.481+e*.203)))}f6(f,o[e],t,.025,67),Q(f,o[e],(e-1)*.523,.111,(e%2-.5)*.615,.115)}else{for(let e=0;e<23;e++){let n=t()*U,i=t()*(r===`pillow`?.624:.337),a=Math.sin(n)*i,s=Math.cos(n)*i*(r===`pillow`?.55:1),c=o[e%o.length];r===`pillow`?Q(f,c,a,.04+t()*.067,s,.115,.049,.061).rotation.y=t()*U:Z(f,c,a,.043+t()*.038,s,.107,.041,.082).rotation.set(t()*.534,t()*U,t()*.522)}r===`lamp`&&($(f,q,0,.051,0,.195,.085),X(f,new Td(.119,.186,.234,8),gN,.236,.153,.151).rotation.z=1.327),r===`clock`&&$(f,a6,.111,.063,.029,.149,.021)}m6(f),c.push({key:r,intact:d,mess:f})}l(`clock`,.87,sP,[J,K,i6]),l(`lamp`,.87,aP,[gN,o6,K]),l(`perfume`,.94,cP,[SN,a6,q]),l(`pillow`,.855,lP,[CN,a6,CN,bN]),l(`yarn`,.015,uP,[J,bN,gN]);function u(e,t={}){o.intensity=3.85*Math.max(0,1-(t.lamp||0)*2.8),s.intensity=2.56+.109*Math.sin(e*8)+.06*Math.sin(e*15);for(let{key:e,intact:n,mess:r}of c){let i=t[e]||0;n.visible=i<1,n.rotation.z=-i*(e===`lamp`?1.299:.47),n.scale.set(1+.09*i,Math.max(.001,1-i*i),1),r.visible=i>.19,r.scale.setScalar(Math.min(1,i*1.49))}}return u(0),{root:e,update:u,gardenWall:i}}var fP=1/120,pP={x:0,z:-.55,w:2.45,d:1.38,h:.78},mP=[pP,{x:-3.82,z:1.45,w:1.55,d:3.25,h:.58},{x:-4.46,z:1.45,w:.36,d:3.25,h:1.12},...[-.03,2.93].map(e=>({x:-3.82,z:e,w:1.55,d:.29,h:.82})),{x:-4.66,z:-1.75,w:.68,d:2.31,h:1.659},{x:-4.29,z:3.484,w:.46,d:.46,h:2},{x:.95,z:-3.45,w:2.06,d:.78,h:.62},{x:.95,z:-3.45,w:1.9,d:.17,h:2}],hP={glass:{x:-2.35,z:-3.51,y:1.55,label:`Break window`,value:125,color:0xbbebff},left:{x:-3.78,z:-3.39,label:`Climb curtain`,h:2.55,value:150},right:{x:-.92,z:-3.39,label:`Climb curtain`,h:2.55,value:150},tree:{x:3.53,z:-2.32,label:`Climb tree`,h:2.45,value:300},tv:{x:.95,z:-3.03,label:`Turn on TV`,value:200}},gP={living:{solids:mP,targets:hP},kitchen:dD,study:nk,garden:uk,bedroom:lN,bathroom:pA},_P={living:`Living room`,kitchen:`Kitchen`,study:`Study`,garden:`Snow garden`,bedroom:`Bedroom`,bathroom:`Bathroom`},vP={living:``,kitchen:`Topple the living room tree`,study:`Smash the kitchen gingerbread house`,garden:`Break the living room window`,bedroom:`Break the snow globe and topple the snowman`,bathroom:`Topple the living room tree`},yP=[`Mmm… five more minutes…`,`Shhh… kitty…`,`Mmph… you feed her…`,`Shhh… back to sleep…`],bP=4.5,xP={story:{run:3.6,jump:6.55},zoomies:{run:5.4,jump:7.7}},SP={story:[0,9e3,13e3],zoomies:[2e3,6500,12e3]},CP=(e,t)=>SP[e].filter(e=>t>=e).length,wP={x:-.85,z:2.7,range:.8,yaw:0},TP=2.2,EP={hop:.12,turn:.24},eF=[.27,.35,.43,.79,.86],tF=wP.yaw+Math.PI/2,nF=Math.round(TP/fP),rF=Math.round(60/fP),iF=.045,aF=Math.round(_T/fP),oF=Math.round(20/fP),sF=[...vT.map(e=>[`lap`,e]),[`creak`,gT.creak],[`slam`,gT.slam],[`hiss`,gT.hiss]],cF=(e,t,n)=>Math.min(n,Math.max(t,e)),lF=(e,t,n=0)=>Math.abs(e.x-t.x)<t.w/2+n&&Math.abs(e.z-t.z)<t.d/2+n,uF=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),dF=(e,t,n)=>e+(t-e)*n,fF=e=>e*e*(3-2*e);function pF(e,{zoomies:t=!1}={}){let n={x:.25,y:0,z:1.25,yaw:.08,vx:0,vy:0,vz:0,airborne:!1,swipe:0,climb:!1,speed:0,floor:0,dig:0,drink:0},r={...n},i=e.map(e=>({...e,y:pP.h,vx:0,vy:0,vz:0,angle:0,falling:!1,broken:!1})),a={},o={},s={};for(let[e,t]of Object.entries(gP)){let n=Object.keys(t.targets);a[e]=Object.fromEntries(n.map(e=>[e,0])),o[e]=0,s[e]=n.length+(e===`living`?i.length:0)}let c=a.living;c.tv=`off`;let l=Object.values(s).reduce((e,t)=>e+t),u={speaker:-1,kind:`idle`,elapsed:0,awake:!1,line:``},d={chain:0,multiplier:1,left:0,best:1},f={cat:r,state:c,states:a,items:i,owners:u,combo:d,zoomies:t,clock:t?90:1/0,started:!t,area:`living`,time:0,score:0,count:0,counts:o,totals:s,total:l,events:[],step:function(e={}){if(f.time+=fP,u.elapsed+=fP,(M()||T()||S())&&(e={}),t&&!f.finished&&((e.x||e.z||e.jump||e.action)&&(f.started=!0),f.started)){let e=Math.ceil(f.clock);f.clock=Math.max(0,f.clock-fP);let t=Math.ceil(f.clock);t<e&&t>0&&t<=10&&f.events.push({type:`tick`}),f.clock||(f.finished=!0)}for(let[e,t]of[[f.litter,rF],[f.toilet,oF]])if(e.cooldown){let n=Math.min(t,Math.round(e.cooldown/fP))-1;e.cooldown=n>0?n*fP:0}d.left>0&&!p&&!y&&!T()&&!M()&&(d.left-=fP,d.left<=0&&Object.assign(d,{chain:0,multiplier:1,left:0})),!u.awake&&u.kind!==`idle`&&u.elapsed>2.25&&(u.speaker=-1,u.kind=`idle`,u.line=``),_-=fP,b-=fP,x-=fP,y&&(e={}),v=e.jump?.14:v-fP;for(let e of Object.values(a))for(let t of Object.keys(e))e[t]>0&&e[t]<1&&(e[t]=Math.min(1,e[t]+fP/(t===`tree`?1.36:.95)));if(r.swipe&&(r.swipe+=fP/.32,r.swipe>=1&&(r.swipe=0)),e.action&&!p&&_<=0&&F(),h?re():g?ie():p?ae(fP):ce(fP,e),f.area===`living`&&le(fP),!p&&!T()&&!y&&b<=0&&!r.airborne){let t=rO(f.area,r,e.x||0,e.z||0);t&&(A(t)?j(t.to,t):x<=0&&(x=2.2,N(`locked`,r,{area:t.to,window:!!(t.window||t.arrival.window)})))}},context:ee,travel:j,unlocked:k,passable:A,landing:oe,litter:{t:0,cooldown:0},nearLitter:C,restLitter:O,toilet:{t:0,cooldown:0},nearToilet:w},p,m,h,g,_=0,v=0,y,b=0,x=0,S=()=>t&&f.finished;function C(){return!t&&f.area===`living`&&uF(r,wP)<wP.range}function w(){return!t&&f.area===`bathroom`&&uF(r,hT)<hT.range}let T=()=>h||g,{run:E,jump:D}=t?xP.zoomies:xP.story;function O(){f.litter.cooldown=60}function k(e){return e===`living`||t?!0:c.tree?e===`bedroom`?!!(a.study.main&&a.garden.main):e===`kitchen`||e===`bathroom`||e===`study`&&!!a.kitchen.main||e===`garden`&&!!c.glass:!1}function A(e){return k(e.to)&&(!(e.window||e.arrival.window)||!!c.glass)}function j(e,i){if((i?!A(i):t||!k(e))||S()||p||T()||f.area===e||M())return!1;if(m=null,y=null,b=0,x=0,i){let{arrival:n}=i,a=hD(f.area,r.x,r.z),o=mD[e],s=Math.cos(o.yaw),c=Math.sin(o.yaw);r.x=(a.x-o.x)*s-(a.z-o.z)*c,r.z=(a.z-o.z)*s+(a.x-o.x)*c,r.yaw+=mD[f.area].yaw-o.yaw;let l=i.window||n.window,u=n.x-n.dx*.83,d=n.z-n.dz*.83,p=cF(Math.hypot(r.x-u,r.z-d)/(E*.92),t?.28:.42,.8);y={x:u,z:d,startX:r.x,startZ:r.z,duration:p,window:l,time:0},b=p}else Object.assign(r,n);return f.area=e,_=v=0,f.events.push({type:`travel`,area:e,walking:!!i}),!0}let M=()=>!t&&u.awake&&u.elapsed<4.5;function N(e,t,n){f.events.push({type:e,area:f.area,x:t.x,y:t.y??0,z:t.z,...n})}function P(e,n,r,i,a){if(!f.finished){if(d.chain=d.left>0?d.chain+1:1,d.multiplier=Math.min(5,d.chain),d.best=Math.max(d.best,d.multiplier),d.left=5,n*=d.multiplier,f.score+=n,f.count++,f.counts[f.area]++,N(`break`,e,{points:n,multiplier:d.multiplier,name:r,color:i,kind:a}),f.area===`bedroom`){let e=o.bedroom;u.awake=e===s.bedroom,u.speaker=(e-1)%2,u.kind=u.awake?`wake`:e%2?`mumble`:`shush`,u.line=u.awake?`What was that?!`:yP[e-1],u.elapsed=0,f.events.push({type:`voice`,kind:u.kind,speaker:u.speaker,variation:e})}f.count===f.total&&(f.finished=!0,t&&(f.timeBonus=Math.ceil(f.clock)*50,f.score+=f.timeBonus))}}function ee(){if(p||m||y||T()||S())return null;if(f.area!==`living`){let e,t=1/0;for(let[n,i]of Object.entries(gP[f.area].targets)){let o=uF(r,i);!a[f.area][n]&&o<i.range&&o<t&&(e={key:n,p:i,label:i.label},t=o)}return!e&&!f.toilet.cooldown&&!r.airborne&&r.y<.05&&w()?{key:`toilet`,p:hT,label:`Drink from toilet`}:e}if(r.y>.45&&lF(r,pP,.32)){let e;for(let t of i)t.broken||t.falling||uF(r,t)>.87||(!e||uF(r,t)<uF(r,e))&&(e=t);if(e)return{key:`item`,p:e,label:`Swat `+e.name.toLowerCase()}}let e,n=1/0;for(let[i,a]of Object.entries(hP)){if(i===`glass`){if(!c.tree&&!t)continue;let i=uF(r,a);i<1.26&&i<n&&(n=i,e={key:c.glass?`outside`:`glass`,p:a,label:c.glass?`Enter garden`:a.label});continue}if(i===`tv`?c.tv===`broken`:c[i]>0)continue;let o=i===`tv`?Math.hypot(Math.max(0,Math.abs(r.x-a.x)-.6),r.z-a.z):uF(r,a)-(i===`tree`?.92:0);o<n&&o<(i===`tv`?1.38:1.06)&&(n=o,e={key:i,p:a,label:i===`tv`&&c.tv===`on`?`Smash TV`:a.label})}return!e&&!f.litter.cooldown&&!r.airborne&&r.y<.05&&C()?{key:`litter`,p:wP,label:`Use litter box`}:e}function F(){let e=ee();if(r.swipe=.001,_=.34,!e){N(`swipe`,r);return}let{key:t,p:n}=e;if(t===`litter`)return ne();if(t===`toilet`)return g={from:{x:r.x,y:r.y,z:r.z,yaw:r.yaw},ticks:0,cue:0},te(),N(`drink`,r),void 0;if(r.yaw=Math.atan2(n.x-r.x,n.z-r.z),t===`outside`)j(`garden`,tO.living.find(e=>e.window));else if(f.area!==`living`||t===`glass`)a[f.area][t]=.001,P(n,n.value,n.label,n.color,t),t===`glass`&&(r.vy=5.8,r.airborne=!0,_=.85,N(`unlock`,n,{area:`garden`})),t===`main`&&f.area===`kitchen`&&N(`unlock`,n,{area:`study`}),t===`main`&&(f.area===`study`||f.area===`garden`)&&k(`bedroom`)&&N(`unlock`,n,{area:`bedroom`});else if(t===`item`){let e=Math.max(.001,uF(r,n));n.vx=(n.x-r.x)*5/e,n.vz=(n.z-r.z)*5/e,e<=.001&&(n.vz=5),N(`swipe`,n)}else t===`tv`?c.tv===`off`?(c.tv=`on`,N(`tv`,n),_=.65):(c.tv=`broken`,P({...n,y:1.31},n.value,`TV`,9159919,`tv`)):(p={key:t,p:n,start:{...r},t:0},r.climb=!0,r.vx=r.vz=r.vy=r.speed=0,r.airborne=!1,r.swipe=0,N(`climb`,r))}function te(){r.vx=r.vy=r.vz=r.speed=r.swipe=0,r.airborne=!1,v=0}function ne(){let e=Math.atan2(wP.x-r.x,wP.z-r.z),t=Math.atan2(Math.sin(tF-e),Math.cos(tF-e));Math.abs(t)<Math.PI/2&&(t-=(t<0?-1:1)*Math.PI*2),h={x:r.x,y:r.y,z:r.z,yaw:r.yaw,face:e,turn:t,ticks:0,dug:0},te(),N(`litter`,{x:wP.x,z:wP.z})}function re(){let e=h,t=Math.min(1,++e.ticks/nF);f.litter.t=r.dig=t;let n=fF(cF(t/EP.hop,0,1)),i=fF(cF((t-EP.hop)/(EP.turn-EP.hop),0,1)),a=Math.atan2(Math.sin(e.face-e.yaw),Math.cos(e.face-e.yaw));for(r.x=dF(e.x,wP.x,n),r.z=dF(e.z,wP.z,n),r.floor=iF*n,r.y=dF(e.y,iF,n)+.26*Math.sin(n*Math.PI),r.yaw=e.yaw+a*Math.min(1,n*2)+e.turn*i;e.dug<eF.length&&t>=eF[e.dug];)e.dug++,N(`dig`,{x:wP.x,y:.08,z:wP.z});t===1&&(h=null,r.yaw=tF,r.y=r.floor=r.dig=f.litter.t=0,O(),N(`zoomies`,r,{yaw:r.yaw}))}function ie(){let e=g,t=++e.ticks*fP;for(f.toilet.t=r.drink=Math.min(1,e.ticks/aF),Object.assign(r,CT(e.from,t),{floor:0});e.cue<sF.length&&t>=sF[e.cue][1];)N(sF[e.cue++][0],r);e.ticks>=aF&&(g=null,r.y=r.drink=f.toilet.t=0,f.toilet.cooldown=20)}function ae(e){p.t+=e;let{t,key:n,p:i,start:a}=p,o=n===`tree`,s=fF(cF(t/.34,0,1)),l=cF((t-.23)/1.28,0,1);r.x=dF(a.x,i.x,s),r.z=dF(a.z,i.z+(o?1.06-.72*l:0),s),r.y=dF(a.y,.12,s)+Math.sin(s*Math.PI)*.34+l*i.h,r.yaw=Math.PI,l>=1&&(c[n]=.001,P(r,i.value,o?`Christmas tree`:`Curtain`,o?0xffba39:0xdf2743,n),o&&N(`unlock`,r,{area:`kitchen`}),r.climb=!1,r.vx=o?-3.2:1.15,r.vz=o?2.36:3.1,r.vy=2.15,r.yaw=Math.atan2(r.vx,r.vz),r.airborne=!0,p=null)}function oe(){if(r.airborne||r.climb||y||T()||S())return;let{x:e,y:t,z:n}=r;if(f.area===`living`){if(e<-2.88&&n>-.34&&n<3.25&&t>=.57&&t<1.2)return{name:`Mantel`,x:-4.54,y:1.659,z:-1.55};if(t===1.659)return{name:`Sofa`,x:-3.67,y:.58,z:.86};if(!t&&e>=-2.9&&e<-1.78&&n>.28&&n<2.77)return{name:`Sofa`,x:-3.65,y:.58,z:cF(n,.63,2.4)};if(!t&&Math.abs(e)<1.36&&n>.16&&n<1.68)return{name:`Table`,x:cF(e,-.95,.95),y:pP.h,z:-.46}}if(f.area===`bedroom`&&(!t&&Math.abs(e)<2.78&&n>-1.65&&n<1.75||t===.94&&n<2.35||t===.87&&n<-2.5))return{name:`Bed`,x:cF(e,-1.37,1.37),y:.85,z:cF(n,-1.18,-.69)};if(f.area===`kitchen`&&!t&&e>-1.9&&e<1.45&&n>.43&&n<1.88)return{name:`Island`,x:cF(e,-1.5,1.09),y:.91,z:.12};if(f.area===`study`&&!t&&Math.abs(e)<1.69&&n>0&&n<1.51)return{name:`Desk`,x:cF(e,-1.44,1.44),y:.94,z:-.41}}function se(e){let{start:t,end:n,duration:i}=m;m.elapsed+=e;let a=Math.min(1,m.elapsed/i);r.x=dF(t.x,n.x,a),r.z=dF(t.z,n.z,a),r.y=dF(t.y,n.y,a)+9*i*i*a*(1-a),r.vy=(n.y-t.y)/i+9*i*(1-2*a),r.floor=a<.5?t.y:n.y,r.yaw=Math.atan2(n.x-t.x,n.z-t.z),r.speed=uF(t,n)/i,a===1&&(r.airborne=!1,r.vy=r.speed=0,m=null,N(`land`,r))}function ce(e,n){if(y){let t=y;t.time+=e;let n=Math.min(1,t.time/t.duration);r.vx=(t.x-t.startX)/t.duration,r.vz=(t.z-t.startZ)/t.duration,r.speed=Math.hypot(r.vx,r.vz);let i=Math.atan2(r.vx,r.vz)-r.yaw;r.yaw+=Math.atan2(Math.sin(i),Math.cos(i))*(1-Math.exp(-e*17)),r.x=dF(t.startX,t.x,n),r.z=dF(t.startZ,t.z,n),t.window&&(r.airborne=n<1,r.y=4.4*n*(1-n),r.vy=n<1?4.4*(1-2*n)/t.duration:0),n===1&&(y=null,t.window&&N(`land`,r));return}if(m)return se(e);let i=Math.max(1,Math.hypot(n.x||0,n.z||0)),o=(n.x||0)/i,s=(n.z||0)/i,l=1-Math.exp(-e*(r.airborne?r.y>1.3&&!t?1.5:6.5:19));if(r.vx=dF(r.vx,o*E,l),r.vz=dF(r.vz,s*E,l),o||s){let t=Math.atan2(o,s)-r.yaw;r.yaw+=Math.atan2(Math.sin(t),Math.cos(t))*(1-Math.exp(-16*e))}if(v>0&&!r.airborne){let t=oe();if(r.airborne=!0,v=0,N(`jump`,r),t&&(Math.hypot(o,s)<.18||t.name===`Mantel`&&s<-.35))return m={start:{...r},end:t,elapsed:0,duration:cF(uF(r,t)/4.3,.62,.9)},r.vx=r.vz=0,se(e);r.vy=D}let u=r.x,d=r.z,p=gP[f.area].solids,h=e=>e.key&&a[f.area][e.key]>0,g=e=>e.closed?1/0:e.h;for(let t of[`x`,`z`]){let n=r[t],i=n+e*r[`v`+t];r[t]=t===`x`?cF(i,xD(f.area),SD(f.area,r.z)):cF(i,CD(f.area,r.x),wD(f.area,r.x));for(let e of p)if(!h(e)&&r.y<g(e)-.001&&lF(r,e,.155)){r[t]=n;break}}let _=cF((c.tree-.48)/.34,0,1);if(f.area===`living`&&r.y<2.1){let{x:e,z:t}=hP.tree,n=cF(r.z-t,0,3.18*_),i=1.19-n*.3,a=r.x-e,o=r.z-t-n,s=Math.hypot(a,o);s<i&&(r.x=e+i*(s>0?a/s:-1),r.z=t+n+i*(s>0?o/s:0))}r.speed=Math.hypot(r.x-u,r.z-d)/e;let b=0;for(let e of p)!h(e)&&lF(r,e,.155)&&r.y>=g(e)-.001&&(b=Math.max(b,e.h));r.floor=b,r.vy-=18*e,r.y+=r.vy*e,r.y<=b?(r.airborne&&r.vy<-2.6&&N(`land`,r),r.y=b,r.vy=0,r.airborne=!1):r.airborne=!0}function le(e){for(let t of i)if(!t.broken){if(!t.falling){let n=uF(t,r);if(r.y>=pP.h-.02&&r.y<pP.h+.28&&n<t.radius+.25){let e=(t.radius+.25)/Math.max(n,.001),i=(t.x-r.x)/Math.max(n,.001),a=(t.z-r.z)/Math.max(n,.001);t.x=r.x+(t.x-r.x)*e,t.z=r.z+(t.z-r.z)*e;let o=Math.max(0,r.vx*i+r.vz*a);o>Math.hypot(t.vx,t.vz)&&(t.vx=o*i,t.vz=o*a)}t.vx*=Math.exp(-e*4.4),t.vz*=Math.exp(-e*4.4)}else if(t.vy-=14*e,t.angle+=e*6,t.y+=t.vy*e,t.y<.03){t.broken=!0,P(t,50,t.name,t.color,`dish`);continue}t.x+=e*t.vx,t.z+=e*t.vz,!t.falling&&!lF(t,pP)&&(t.falling=!0,t.vx*=.64,t.vz*=.64)}for(let e=0;e<i.length;e++){let t=i[e];if(!t.falling)for(let n of i.slice(e+1)){if(n.falling)continue;let e=uF(t,n),r=t.radius+n.radius-e;if(r<=0)continue;let i=e?(t.x-n.x)/e:1,a=e?(t.z-n.z)/e:0;t.x+=i*r/2,t.z+=a*r/2,n.x-=i*r/2,n.z-=a*r/2;let o=Math.max(0,(n.vx-t.vx)*i+(n.vz-t.vz)*a)*.76;t.vx+=o*i,t.vz+=o*a,n.vx-=o*i,n.vz-=o*a}}}return f}var mF=document.getElementById(`dialogue`),hF=document.querySelectorAll(`.sleepMark`),gF=document.getElementById(`bedStatus`),_F=document.getElementById(`hud`),vF=new z,yF=new z(mD.bedroom.x,1.51,mD.bedroom.z-2.36),bF=e=>!e.zoomies&&e.owners.awake&&e.owners.elapsed<4.5;function xF(e,t,n){let r=cF(n/1.26,0,1),i=r*r*(3-2*r);vF.set(.12,.39,.91).normalize().multiplyScalar(Math.max(5.1,5.25/e.aspect)).add(yF),e.position.lerp(vF,i),e.lookAt(vF.lerpVectors(t,yF,i))}function SF(e,t,n){let{owners:r,counts:i,totals:a}=e,o=e.area===`bedroom`,s=bF(e);if(_F.classList.toggle(`finale`,s),gF.hidden=!o,!o){mF.hidden=!0;for(let e of hF)e.hidden=!0;return}let c=r.awake?`Wide awake!`:`Wake them up   ·   `+i.bedroom+` / `+a.bedroom;c!==gF.textContent&&(gF.textContent=c);let l=r.awake&&r.elapsed>=1.94,u=l?1:r.speaker,d=r.awake?s&&r.elapsed>.54:r.kind!==`idle`&&r.elapsed>.19;mF.hidden=!d,t.owners.anchors.forEach((e,t)=>{e.getWorldPosition(vF).project(n);let i=(vF.x+1)*innerWidth/2,a=(1-vF.y)*innerHeight/2-5,o=vF.z<1&&i>12&&i<innerWidth-12&&a>42&&a<innerHeight-35,s=hF[t];if(s.hidden=r.awake||!o||d,s.hidden||(s.style.left=i+`px`,s.style.top=a+`px`),!d||t!==u)return;let c=l?`It’s THREE in the morning!`:r.line;mF.textContent!==c&&(mF.textContent=c);let f=mF.offsetWidth/2+10,p=i<f+165||i>innerWidth-f-145,m=o&&i>=f&&i<=innerWidth-f&&a>(p?138:64);mF.classList.toggle(`speaking`,m),mF.classList.toggle(`awake`,r.awake),mF.style.left=(m?i:innerWidth/2)+`px`,mF.style.top=(m?a:innerWidth<620?140:innerHeight<480?62:86)+`px`})}function CF(e,t,n=0){let r=document.createElement(`canvas`);r.width=512,r.height=144;let i=r.getContext(`2d`),a=t?`#d3bfab`:`#ffdd9b`;i.beginPath(),i.roundRect(6,7,500,130,50),i.fillStyle=`#1b1b31`,i.fill(),i.lineWidth=6,i.strokeStyle=a,i.stroke(),i.fillStyle=a,t?(i.beginPath(),i.arc(67,66,19,Math.PI,0),i.lineWidth=9,i.stroke(),i.fillRect(40,64,54,39)):(i.save(),i.translate(66,72),i.rotate(n),i.translate(-66,-72),i.beginPath(),i.moveTo(38,72),i.lineTo(93,72),i.moveTo(70,47),i.lineTo(95,72),i.lineTo(70,97),i.lineWidth=11,i.stroke(),i.restore()),i.font=`800 61px Nunito, sans-serif`,i.textAlign=`center`,i.fillText(e,285,94,334);let o=new yd(r);return o.colorSpace=ht,new ps({map:o,toneMapped:!1,depthTest:!1,depthWrite:!1,transparent:!0})}function wF(e,t,n){let r=Y(e,t.x,0,t.z);r.rotation.y=Math.atan2(t.dx,t.dz);let i=CF(_P[t.to],!0),a=CF(_P[t.to],!1,Math.atan2(t.dz,t.dx)-mD[n].yaw),o=new ec(i);o.renderOrder=10,r.add(o);let s=t.dz>0||t.dx<0||!t.primary;o.position.set(0,t.window?1.52:s?.34:2.12,t.window?-.11:0),o.scale.set(1.16,.326,1);let c=Y(r);t.dx&&(c.scale.y=.84);let l=new sc({color:0xffe6aa}),u=G(8397878),d;if(!t.window){Z(c,r6,0,.026,.13,2.13,.052,.44),Z(c,q,0,.064,.03,1.94,.04,.12),Z(c,u,0,.025,-.55,1.54,.034,1.14);for(let e of[-1,1]){if(Z(c,K,e*.71,.047,-.55,.026,.012,1.12),t.primary){let t=2.29;Z(c,r6,e*.957,t/2,.12,.19,t,.2);for(let t of[.12,2.229])Z(c,q,e*.957,t,.12,.234,.065,.253);Q(c,l,e*.957,2.322,.12,.088)}for(let t of[-.88,-.54])Z(c,l,e*.14,.06,t,.35,.013,.067).rotation.y=e*.52}if(t.primary){Z(c,r6,0,2.29,.12,2.23,.206,.28),Z(c,q,0,2.16,.12,2.08,.044,.23),d=Y(r,0,0,.12),d.scale.y=c.scale.y;let e=G(2310457);Z(d,e,0,1.14,0,1.79,2.21,.085);for(let t of[-1,1]){Z(d,q,t*.77,1.11,0,.025,1.98,.11),Z(d,q,0,1.11+t*.99,0,1.56,.025,.11);for(let n of[.56,1.56])Z(d,e,t*.373,n,0,.621,.78,.146)}Q(d,K,-.64,1,-.144,.084),m6(d)}m6(c)}let f;return e=>{let c=e.unlocked(n)&&e.passable(t);c!==f&&(f=c,o.material=f?a:i,d&&(d.visible=!f),l.color.setHex(f?0xffdda1:0x9a6d55),u.color.setHex(f?1533015:7939381)),t.window&&(r.visible=f),o.visible=n===e.area&&(!s||Math.hypot(e.cat.x-t.x,e.cat.z-t.z)>1.05)}}function TF(e,t){let n=tO[t].map(n=>wF(e,n,t));return e=>{for(let t of n)t(e)}}function EF(e){let t=Y(e),n=G(4796473);function r(e,r,i,a,o){let s=Y(t,e,0,r);s.rotation.y=a;let c=o&&(o.dx?o.z:o.x),l=o?[[-i/2,c-1],[c+1,i/2]]:[[-i/2,i/2]];for(let[e,t]of l){if(t<=e)continue;let r=(e+t)/2;Z(s,n,r,.225,0,t-e,.45,.17),Z(s,r6,r,.465,0,t-e,.065,.22),Z(s,q,r,.416,0,t-e,.021,.185)}}r(15,3.05,1.9,-Math.PI/2),r(18,2,6,0),r(21,-1,6,-Math.PI/2),r(10,4,10,0),r(8.55,-8,8,-Math.PI/2,tO.bedroom[0]),r(0,4,10,0),r(-8.25,-4,6.5,0),r(8.55,-15,6,Math.PI/2),r(10.525,-8,3.95,0),r(15.775,-8,1.55,0);let i=mD.study.x-gD.z,a=gD.halfWidth*2;Z(t,r6,i,-.12,-6,a,.23,gD.length);for(let e=0;e<10;e++)Z(t,r6,i,-.025,-7.8+e*.4,a,.05,.391);Z(t,G(1659730),i,.013,-6,1.47,.026,3.94);for(let e of[-1,1]){Z(t,q,i+.64*e,.028,-6,.026,.008,3.9);let n=i+e*gD.halfWidth;r(n,-6,gD.length,-Math.PI/2);for(let e=0;e<=4;e++){let r=-8+e;Z(t,r6,n,.63,r,.11,.44,.11),Z(t,q,n,.8,r,.14,.08,.14)}Z(t,r6,n,.89,-6,.15,.1,gD.length)}m6(t)}function eI(e,t){let n=new Map;e.traverse(e=>{if(!e.isMesh)return;let r=e.material;if(!n.has(r)){let e=r.clone();e.defines={...e.defines,ROOM_FIXTURES:t},n.set(r,e)}e.material=n.get(r)})}function tI(e){let t={value:new z},n={value:new R},r=new Set;return e.traverse(e=>{if(e.isMesh)for(let i of Array.isArray(e.material)?e.material:[e.material])r.has(i)||!i.isMeshStandardMaterial&&!i.isMeshBasicMaterial||(r.add(i),i.onBeforeCompile=e=>{e.uniforms.houseFocus=t,e.uniforms.houseEye=n,e.vertexShader=`varying vec3 housePos;
`+e.vertexShader.replace(`#include <project_vertex>`,`
          #include <project_vertex>
          housePos = cameraPosition + (vec4(mvPosition.xyz,0.) * viewMatrix).xyz;`),e.fragmentShader=`varying vec3 housePos; uniform vec3 houseFocus; uniform vec2 houseEye;
`+e.fragmentShader.replace(`#include <clipping_planes_fragment>`,`
            #include <clipping_planes_fragment>
            vec2 offsetXZ = housePos.xz - houseFocus.xz;
            // Peel back whole wall sections, never a cone sliced through
            // the furniture. Leave each room's base and its floor intact.
            float x=housePos.x, z=housePos.z;
            float cap=5.;
            #ifdef ROOM_FIXTURES
            #if ROOM_FIXTURES == 2
            // The bathroom wall stays low until she walks in.
            if(x < 15.04 || (x < 15.76 && z > -3.36))
              cap=min(cap,mix(.97,5.,smoothstep(14.86,16.06,houseFocus.x)*smoothstep(-.25,.25,houseEye.x)));
            #endif
            // Lower the shared walls from the living room and study sides.
            if(x < 6.5 && z > -4.28)
              cap=min(cap,mix(.97,5.,smoothstep(4.86,6.06,houseFocus.x)*smoothstep(-.25,.25,houseEye.x)));
            if(z > -4.28 && z < -2.7)
              cap=min(cap,mix(.97,5.,smoothstep(-4.42,-3.36,houseFocus.z)*smoothstep(-.25,.25,houseEye.y)));
            if(x > 15.53 && x < 16.8 && z > -18.23 && z < -7.85)
              cap=min(cap,mix(5.,.9,smoothstep(-.25,.25,houseEye.x)));
            if(x > 8.4 && x < 16.8 && z > -18.23 && z < -17.)
              cap=min(cap,mix(5.,.76,smoothstep(-.25,.25,-houseEye.y)));
            #else
            if((x > -5.3 && x < -4.5 && z > -4.3 && z < 4.2) ||
               (x > -1.75 && x < -.96 && z > -12.3 && z < -4.))
              cap=min(cap,mix(5.,.98,smoothstep(-.25,.25,-houseEye.x)));
            if((x > -5.3 && x < 5.2 && z > -4.3 && z < -3.55) ||
               (x > -1.75 && x < 8.7 && z > -12.3 && z < -11.55))
              cap=min(cap,mix(5.,.98,smoothstep(-.25,.25,-houseEye.y)));
            #endif
            if(housePos.y > cap) discard;
          `).replace(`#include <fog_fragment>`,`
            #include <fog_fragment>
            float night = smoothstep(4.9,11.8,length(offsetXZ));
            gl_FragColor.rgb = mix(gl_FragColor.rgb,vec3(.043,.069,.151),night*.91);
          `)})}),(e,r)=>{t.value.copy(e),n.value.set(Math.sin(r),Math.cos(r))}}function nI(e,t){let n=[];for(let e of Object.values(t))e.root.traverse(e=>{e.isPointLight&&(n.push({node:e,position:new z}),e.visible=!1)});let r=Array.from({length:8},()=>{let t=new d_;return e.add(t),t});return e.updateMatrixWorld(!0),e=>{for(let t of n){let{node:n,position:r}=t;r.setFromMatrixPosition(n.matrixWorld);let i=n.intensity>0;for(let e=n.parent;e;e=e.parent)e.visible||(i=!1);t.distance=i?r.distanceTo(e):1/0}n.sort((e,t)=>e.distance-t.distance),r.forEach((e,t)=>{let{node:i,position:a,distance:o}=n[t];e.position.copy(a),e.color.copy(i.color);let s=n[r.length]?.distance??1/0;e.intensity=Number.isFinite(o)?i.intensity*Math.min(1,(s-o)*1.8):0,e.distance=i.distance,e.decay=i.decay})}}function rI(e,t,n){let r=new wi;e.add(r),r.add(n.root),EF(r);for(let[e,n]of Object.entries(t)){let{x:t,z:i,yaw:a}=mD[e];n.root.position.set(t,0,i),n.root.rotation.y=a,n.fixed&&eI(n.fixed,e===`bathroom`?2:1),n.doors=TF(n.root,e),r.add(n.root)}let i=tI(r),a=nI(e,t);return{root:r,update:function(e,r,o){for(let[n,r]of Object.entries(t))r.update(e.time,e.states[n],e),r.doors(e);n.update(e.time);let s=wn.smoothstep;t.living.gardenWall.position.y=-4.15*(1-s(r.z,-4.42,-3.74)),t.bedroom.gardenWall.position.y=-4.15*(1-s(r.x,-1.84,-1.06))*(1-s(r.z,-4.7,-4)),t.bedroom.owners.update(e.time,e.owners),i(r,o),a(r)}}}var iI=[[-25,31,-27,-18],[-25,8.55,-18,-12],[-25,-11.45,-12,-4],[16.55,31,-18,-8],[8.55,12.5,-8,-4],[15,31,-8,-4],[-25,-5,-4,4],[21,31,-4,4],[15,21,2,4],[-25,31,4,21]],aI=0xdce9ff,oI=1393205,sI=668205,cI=7879728,lI=2302777,uI=0xffdb94,dI=0xcd2531,fI=0xffc15e;function pI(){let e=[0,1,0],t=[];for(let n=0;n<20;n++){let r=U*n/20,i=n%2,a=(i?1:.73)+.059*Math.cos(7*r);e.push(Math.cos(r)*a*.69,.47,Math.sin(r)*a*.69,Math.cos(r)*a,.21-i*.208,Math.sin(r)*a);let o=2*n+1,s=2*((n+1)%20)+1;t.push(0,s,o,o,s,o+1,o+1,s,s+1)}let n=new ns;return n.setAttribute(`position`,new V(e,3)),n.setIndex(t),n.computeVertexNormals(),n}function mI(e,t){let n=new bm(1),r=[];function i(e,n,i,a,o){for(let s=0;s<o;s++)r.push(e+.33+t()*(n-e-.66),t()*7,i+.24+t()*(a-i-.48),.012+t()*.023)}for(let e of iI)i(...e,105);i(8.55,12.5,-8,-4,90),i(16.55,23,-18,-8,245),i(-11,-5,-4,4,120),i(-1,8.55,-19,-12,110);let a={value:0};n.setAttribute(`seed`,new gl(new Float32Array(r),4));let o=new wl(n,new ih({transparent:!0,depthWrite:!1,uniforms:{time:a},toneMapped:!1,vertexShader:`
      attribute vec4 seed;
      uniform float time;
      varying float opacity;
      void main(){
        vec3 p = seed.xyz;
        p.y = 6.8 - mod(p.y + time * (.38 + seed.w * 11.),7.);
        p.x += .27 * sin(time * .65 + seed.z * 11.);
        p.z += .19 * sin(time * .54 + seed.x * 17.);
        opacity = (.3 + seed.w * 14.) * smoothstep(-.2,.15,p.y);
        vec4 mv = modelViewMatrix * vec4(p + position * seed.w, 1.);
        opacity *= smoothstep(5.,9.,-mv.z);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying float opacity;
      void main() {
        gl_FragColor = vec4(.76,.88,1.,opacity);
        #include <colorspace_fragment>
      }`}),r.length/4);return o.frustumCulled=!1,o.name=`Falling snow`,e.add(o),e=>{a.value=e}}function hI(){let e=new wi,t=new wi,n=s6(9425),r=new oh({roughness:.89}),i=new oh({side:2,roughness:.95}),a=new sc({toneMapped:!1}),o=new sc({toneMapped:!1,transparent:!0,opacity:.098,blending:2,depthWrite:!1}),s=new Cd,c=new fm(1,1),l=new fm(1),u=pI(),d=new Td(1,1,1,3),f=new Map,p=[];function m(e,t,n,r,i=0){let a=new Ci;return a.position.set(t,n,r),a.rotation.y=i,e.add(a),a}function h(e,t,n,r,i,a,o,s,c=s,l=s){let u=t.id+`/`+n.id;f.has(u)||f.set(u,{geo:t,mat:n,instances:[]});let d=m(e,i,a,o);return d.scale.set(s,c,l),f.get(u).instances.push({n:d,color:r}),d}let g=(e,t,...n)=>h(e,s,r,t,...n),_=(e,...t)=>h(e,c,r,aI,...t),v=(e,t,...n)=>h(e,l,r,t,...n),y=(e,t,...n)=>h(e,l,a,t,...n),b=(e,t,...n)=>h(e,s,a,t,...n),x=(e,t,...n)=>h(e,c,o,t,...n),S=(e,n,r=0)=>m(t,e,-.2,n,r);function C(e,t,n,r,i=!1){let a=e.localToWorld(new z(t,0,n));p.push({at:a,radius:r,warm:i})}function w(e,t,r,a,o=!1){let s=m(e,t,0,r,n()*U);g(s,cI,0,a*.22,0,a*.062,a*.44,a*.062),C(e,t,r,a*.36);for(let e=0;e<5;e++){let t=a*(.123+.154*e),r=a*(.298-.047*e),c=a*(.435-.042*e),l=n()*U;if(h(s,u,i,e%2?oI:sI,0,t,0,r,c,r).rotation.y=l,h(s,u,i,aI,0,t+c*.18,0,r*.947,c*.835,r*.947).rotation.y=l,o)for(let n=0;n<13-2*e;n++){let i=n*U/(13-2*e);y(s,n%4?uI:0xff3633,Math.sin(i)*r,t+.101+.042*Math.sin(i*3),Math.cos(i)*r,.036)}}_(s,0,.048,0,a*.27,a*.068,a*.22),o&&(y(s,fI,0,a+.026,0,.113,.142,.113),x(s,fI,0,a+.026,0,.241))}function T(e,t,n){let r=m(e,t,0,n);g(r,lI,0,.941,0,.094,1.882,.094),g(r,lI,0,.25,0,.191,.5,.191),g(r,uI,0,1.702,0,.163,.077,.163),g(r,lI,0,1.831,0,.438,.073,.438),b(r,0xffdb8e,0,2.1,0,.315,.502,.315),x(r,fI,0,2.1,0,.452,.537,.452),x(r,fI,0,2.1,0,.708,.743,.708);for(let e of[-1,1])for(let t of[-1,1])g(r,lI,e*.159,2.1,t*.159,.037,.5,.037);g(r,lI,0,2.374,0,.475,.072,.475),_(r,0,2.412,0,.332,.131,.332),v(r,lI,0,2.549,0,.065,.114,.065);for(let e of[-1,1])v(r,dI,e*.104,1.655,-.114,.122,.079,.065).rotation.z=e*.48,g(r,dI,e*.088,1.501,-.105,.075,.259,.041).rotation.z=e*.53;v(r,uI,0,1.646,-.143,.055),_(r,0,.012,0,.431,.223,.431),C(e,t,n,1.94,!0)}function E(e,t,n,i,a){let o=m(e,t,0,n,i);g(o,a,0,1.06,0,3.54,2.12,3.14);let s=h(o,d,r,a,0,2.448,0,2.05,3.14,.704);s.rotation.x=-Math.PI/2;for(let e of[-1,1]){g(o,cI,e*.979,2.596,0,2.336,.188,3.61).rotation.z=-e*.535,g(o,aI,e*.979,2.723,0,2.353,.197,3.636).rotation.z=-e*.535,g(o,uI,e*1.719,1.062,-1.57,.108,2.125,.105);for(let t=0;t<9;t++)y(o,t%3?uI:0xff5347,e*(.064+t*.23),3.037-.137*t,-1.812,.049);for(let t of[0,e*Math.PI/2]){let n=m(o,0,0,0,t),r=t?0:e*1.085,i=t?-1.797:-1.6;g(n,cI,r,1.129,i,.962,1.163,.098),b(n,fI,r,1.129,i-.057,.787,.973,.024),g(n,uI,r,1.129,i-.082,.051,1.01,.046),g(n,uI,r,1.129,i-.082,.817,.057,.046),g(n,aI,r,.579,i-.08,1.013,.105,.168)}_(o,e*1.137,.101,-1.774,.854,.312,.481)}g(o,cI,-1,2.973,.763,.467,1.165,.523),g(o,aI,-1,3.542,.763,.566,.137,.61),g(o,lI,0,.839,-1.602,.799,1.678,.12),b(o,uI,0,1.289,-1.675,.438,.394,.033),y(o,uI,0,2.402,-1.61,.21,.21,.029),C(o,0,-1.615,2.28,!0)}function D(e,t,n,r){let i=m(e,t,0,n);for(let e=0;e<=r;e++){let t=e*1.59;if(g(i,cI,t,.544,0,.163,1.088,.163),_(i,t,1.098,0,.157,.088,.157),e===r)break;for(let e of[.375,.837])g(i,cI,t+.795,e,0,1.59,.131,.092);g(i,aI,t+.795,.922,0,1.59,.083,.101);for(let e=0;e<8;e++){let n=.867-.245*Math.sin((e+.5)*Math.PI/8),r=v(i,sI,t+.1+e*.198,n,-.132,.165,.086,.084);r.rotation.z=-.42*Math.cos(e*Math.PI/8),y(i,e%3?uI:0xff4431,t+.1+e*.198,n-.036,-.205,.044)}_(i,t+.795,.016,0,1.016,.246,.536)}}let O=S(10.525,-4,Math.PI);D(O,-1.59,3.54,2),w(O,-.77,2.14,3.34,!0),T(O,1.08,1.6);for(let e of[-1,1]){_(O,e*.98,.03,.68,.77,.34,.51);for(let t=0;t<5;t++){let n=e*(.57+t*.2);v(O,oI,n,.37,.67,.24,.21,.23),v(O,aI,n,.49,.67,.25,.135,.23),v(O,dI,n,.4,.45,.054)}}(function(e,t){D(e,-3.853,2.81,2),D(e,.673,2.81,2),w(e,-1.9*t,1.947,3.179,!0),T(e,1.079*t,1.734);for(let t of[-1,1]){let r=m(e,t*1.072,.013,.709);_(r,0,0,0,.733,.237,.465);for(let e=0;e<8;e++){let t=e*U/8,n=.392*Math.cos(t),i=.194*Math.sin(t);v(r,oI,n,.29,i,.244,.232,.212),v(r,aI,n,.423,i,.228,.114,.201),v(r,dI,n*1.24,.386,i*1.425,.055)}w(e,t*3.59,4.717,2.99+n()*.37)}for(let t=0;t<9;t++){let r=Math.sin(t*.68)*.184;v(e,9018048,r,.006,.374+t*.537,.544,.032,.271).rotation.y=n()*.3}E(e,t*.662,6.593,.128,4417133)})(S(16.55,-13,Math.PI/2),-1),E(S(-15,3,-Math.PI/2),0,0,.27,7557218),E(S(4,-19,Math.PI),0,0,-.17,9520444),E(S(-1,14),0,0,-.21,6505034);for(let[e,t]of[[-11.9,-1],[-13,6],[-10,9],[-6,13],[3,12],[6.5,13],[13.5,12.6],[20.5,13.4],[27.5,9],[29,2],[28,-4.4],[24,-20],[18,-20],[13,-21],[9,-21],[0,-17],[-4,-20],[-11,-20],[-17,-16],[-19,-10]])w(S(e,t),0,0,3.74+1.97*n());for(let[e,n]of[[-8.5,3],[-1,6],[2,5.25],[-6,-.5],[-5.86,1.94],[4.3,-13.1],[12.33,-19.08]])_(t,e,-.23,n,.86,.347,.636);t.updateMatrixWorld(!0);for(let{geo:t,mat:n,instances:r}of f.values()){let i=new wl(t,n,r.length),a=new B;r.forEach(({n:e,color:t},n)=>{i.setMatrixAt(n,e.matrixWorld),i.setColorAt(n,a.setHex(t))}),e.add(i)}let k=new oh({vertexColors:!0,roughness:1}),A=new B(0xc8dafb),j=new B(0xffad43);for(let[t,r,i,a]of iI){let o=r-t,s=a-i,c=new Cd(o,.62,s,Math.ceil(o/.86),1,Math.ceil(s/.86));c.translate((t+r)/2,-.51,(i+a)/2);let l=c.attributes.position,u=[];for(let e=0;e<l.count;e++){let t=A.clone().multiplyScalar(.89+n()*.11);for(let{at:n,radius:r,warm:i}of p){let a=1-((l.getX(e)-n.x)**2+(l.getZ(e)-n.z)**2)/r**2;a<=0||(i?t.add(j.clone().multiplyScalar(2.26*a*a)):t.multiplyScalar(1-.42*a))}u.push(t.r,t.g,t.b)}c.setAttribute(`color`,new V(u,3)),e.add(new Tc(c,k))}return{root:e,update:mI(e,n)}}var{sin:gI,cos:_I,sqrt:vI,abs:yI,min:bI,max:xI,PI:SI}=Math,CI=(e,t=0,n=1)=>bI(n,xI(t,e)),wI=e=>e*e*(3-2*e),TI=96,EI=.6,eL=.41,tL=1.03,nL=.02;function rL(e,t=0){let n=_I(e),r=gI(e),i=4.6,a=(yI(n/(EI+t))**i+yI(r/(eL+t))**i)**(-1/i);return[a*n,a*r]}function iL(e){let t=2048,n=[0],[r,i]=rL(0);for(let e=1;e<=t;e++){let[a,o]=rL(e/t*U);n.push(n[e-1]+Math.hypot(a-r,o-i)),r=a,i=o}let a=0;return Array.from({length:e+1},(r,i)=>{let o=i/e*n[t];for(;a<2047&&n[a+1]<o;)a++;return(a+(o-n[a])/(n[a+1]-n[a]))/t*U})}function aL(e){let[t,n]=rL(e);return .185+.05*wI(CI(-t/EI))-.083*wI(CI(n/eL*1.05-.05))-.022*wI(CI(t/EI))}function oL(e,t,n){let r=new ns;return r.setIndex(n),r.setAttribute(`position`,new V(e,3)),r.setAttribute(`color`,new V(t,3)),r.computeVertexNormals(),r}function sL(e,t){t.updateMatrixWorld(!0);let n=[];t.traverse(({isMesh:e,geometry:t,material:r,matrixWorld:i})=>{if(!e)return;let a=(t.index?t.toNonIndexed():t.clone()).applyMatrix4(i);for(let e of Object.keys(a.attributes))[`position`,`normal`,`color`].includes(e)||a.deleteAttribute(e);if(!a.attributes.color){let{r:e,g:t,b:n}=r.color;a.setAttribute(`color`,new V(Array.from({length:a.attributes.position.count},()=>[e,t,n]).flat(),3))}n.push(a)});let r=X(e,x3(n),G(0xffffff,{vertexColors:!0,roughness:.78}));r.castShadow=r.receiveShadow=!0}function cL(e){let t=[],n=[],r=[];return e.forEach(({grow:e,y:i,color:a},o)=>{for(let s=0;s<=TI;s++){let c=s/TI*U,[l,u]=rL(c,e);t.push(l,i(c),u);let d=a(c);if(n.push(d.r,d.g,d.b),s&&o){let e=o*97+s;r.push(e-97-1,e,e-97,e-97-1,e-1,e)}}}),oL(t,n,r)}var lL=G(0xffffff);function uL(e){let t=new B(1933428),n=new B(803391),r=new B(1534561),i=new B(0xffefd3),a=new B(0xc5283a),o=e=>()=>e,s=e=>()=>e;X(e,cL([{grow:-.045,y:o(.012),color:s(n)},{grow:-.03,y:o(.014),color:s(n)},{grow:-.012,y:o(.034),color:s(n.clone().lerp(t,.55))},{grow:.006,y:e=>aL(e)*.6,color:s(t)},{grow:.014,y:aL,color:s(t)},{grow:-.016,y:aL,color:s(r)},{grow:-.034,y:o(.03),color:s(n)}]),lL);let c=[],l=[],u=[],d=iL(272);for(let e=0;e<=272;e++){let t=d[e],[n,r]=rL(t),o=aL(t),[s,f]=rL(t-.01),[p,m]=rL(t+.01),h=Math.hypot(p-s,m-f),g=(m-f)/h,_=-(p-s)/h;for(let t=0;t<=8;t++){let s=t/8*U,d=.025;c.push(n+g*d*_I(s),o+d*gI(s)*.9,r+_*d*_I(s));let f=(e-t+8)%8<3?a:i;if(l.push(f.r,f.g,f.b),e&&t){let n=e*9+t;u.push(n-9-1,n,n-1,n-9-1,n-9,n)}}}X(e,oL(c,l,u),lL)}var dL=(e,t,n,r,i)=>Math.exp(-((e-n)**2+(t-r)**2)/(i*i));function fL(e,t,n){let r=gI(e*127.1+t*311.7)*43758.5,i=.013*(r-Math.floor(r)-.5)+.004*gI(e*19+t*7)*gI(t*23-e*5),a=.007*gI(t*58),o=.016*gI(t*44+gI(e*9))*dL(e,t,.12,0,.3),s=.125*dL(e,t,-.32,-.07,.14)+.028*dL(e,t,-.12,.2,.13)+.03*dL(e,t,.46,-.2,.13)-.04*dL(e,t,.14,.04,.21)+o;return xI(.036,.064+i+a*(1-n)+s*n)}function pL(e){let t=s6(77),n=[],r=[],i=[],a=[0xf0d6a6,0xe0bf8b,0xffecc8,0xcfa978,0x9fc9b4].map(e=>new B(e));for(let e=0;e<=38;e++)for(let o=0;o<=52;o++){let s=o/52*2-1,c=e/38*2-1,l=xI(yI(s),yI(c));l<1&&(s+=(t()-.5)/52,c+=(t()-.5)/38);let[u,d]=rL(Math.atan2(c*eL,s*EI),-.026),f=l&&l*Math.hypot(u,d)/Math.hypot(s*EI,c*eL),p=f+(1-f)*(1-l**6);n.push(s*EI*p*.955,0,c*eL*p*.94);let m=a[Math.floor(t()*t()*5)],h=.84+.24*t();if(i.push(m.r*h,m.g*h,m.b*h),o&&e){let t=e*53+o;r.push(t-53-1,t-1,t,t-53-1,t,t-53)}}let o=new ns;o.setIndex(r),o.setAttribute(`position`,new V(n,3)),o.setAttribute(`color`,new V(i,3)),o.computeVertexNormals();let s=X(e,o,G(0xffffff,{vertexColors:!0,roughness:1,flatShading:!0,emissive:3810836}));s.receiveShadow=!0;let c=new wl(new fm(1),G(0xffe6b8,{roughness:1,flatShading:!0,emissive:3810836}),190);c.receiveShadow=!0,e.add(c);let l=Array.from({length:c.count},()=>{let e=vI(t())*.93,[n,r]=rL(t()*U,-.035);return{x:n*e,z:r*e,size:.007+t()*.008,spin:t()*U}}),u=new Ci,d=-1;return e=>{if((e=Math.round(e*40)/40)===d)return;d=e;let t=o.attributes.position;for(let n=0;n<t.count;n++)t.setY(n,fL(t.getX(n),t.getZ(n),e));let n=o.attributes.color;for(let r=0;r<n.count;r++){let a=CI(1+(t.getY(r)-.062)*(t.getY(r)<.062?17:2.2)*e,.5,1.2);n.setXYZ(r,i[r*3]*a,i[r*3+1]*a,i[r*3+2]*a)}n.needsUpdate=!0,t.needsUpdate=!0,o.boundingSphere||=new yo(W(0,.06,0),.8),l.forEach(({x:t,z:n,size:r,spin:i},a)=>{u.position.set(t,fL(t,n,e)+r*.4,n),u.rotation.set(i,i*2,0),u.scale.set(r*1.25,r*.8,r),u.updateMatrix(),c.setMatrixAt(a,u.matrix)}),c.instanceMatrix.needsUpdate=!0}}function mL(e){let t=Y(e,.48,.075,-.27);t.rotation.set(-.62,-.5,.12);let n=G(0xe6bd72,{metalness:.35,roughness:.34});for(let e of[-1,1])Z(t,n,e*.072,.075,.012,.011,.15,.05);Z(t,n,0,.15,.012,.155,.013,.05);for(let e=-2;e<=2;e++)Z(t,n,e*.027,.075,-.008,.011,.15,.009);Z(t,n,0,.004,-.004,.155,.013,.018),$(t,q,0,.2,0,.013,.1),$(t,J,0,.33,0,.021,.18),$(t,q,0,.245,0,.025,.018),f6(t,q,[W(0,.415,0),W(-.028,.44,0),W(0,.468,0),W(.028,.44,0),W(0,.415,0)],.007,16)}function hL(e,t,n,r,i=0,a=0){let o=X(e,new _m(t,20),n,i,r,a);return o.rotation.x=-SI/2,o}function gL(){let e=[],t=new Tf;t.moveTo(0,.028),t.bezierCurveTo(.045,.028,.05,-.014,.078,-.038),t.bezierCurveTo(.112,-.07,.078,-.112,.038,-.098),t.bezierCurveTo(.014,-.09,-.014,-.09,-.038,-.098),t.bezierCurveTo(-.078,-.112,-.112,-.07,-.078,-.038),t.bezierCurveTo(-.05,-.014,-.045,.028,0,.028),e.push(t);for(let[t,n,r]of[[-.103,.018,.42],[-.04,.077,.13],[.04,.077,-.13],[.103,.018,-.42]]){let i=new Tf;i.absellipse(t,n,.027,.038,0,U,!1,r),e.push(i)}return e}function _L(e,t){let n=[.37,0,.01],r=Y(e,...n),i=Y(t,...n),a=G(0xa3283c),o=G(0xf3d9a4);X(i,new b3(2.16,.012,1.1,2,.006),o,0,.014,0),X(i,new b3(2.1,.012,1.04,2,.006),a,0,.018,0);let s=new Tf;s.absarc(0,0,.262,0,U),s.holes.push(new wf().absarc(0,0,.217,0,U,!0)),hL(i,s,G(4855078),.0262,tL-n[0],nL-n[2]);let c=G(0xe9c989,{roughness:.8,emissive:0xffb54d,emissiveIntensity:0});hL(r,gL(),c,.0266,tL-n[0],nL-n[2]+.008);let l=new gm(.223,.256,72,1,SI/2,U);l.scale(-1,1,1);let u=l.index;for(let e=0;e<u.count;e+=3){let t=u.getX(e);u.setX(e,u.getX(e+1)),u.setX(e+1,t)}l.computeVertexNormals(),l.setDrawRange(0,0);let d=X(r,l,new sc({color:0xffc45e,toneMapped:!1}),tL-n[0],.0272,nL-n[2]);return d.rotation.x=-SI/2,(e,t,n)=>{c.emissiveIntensity=e?.62+.22*gI(n*2.4):0,c.color.setHex(e?0xffdf9d:0xc99a78),d.visible=e||t>0,l.setDrawRange(0,e?432:Math.floor(t*72)*6)}}function vL(e){let t=[],n=[],r=[],i=new B(0xffb04a);[[-.05,.5],[.02,.42],[.07,.2],[.13,.07],[.2,0]].forEach(([e,a],o)=>{for(let s=0;s<=TI;s++){let[c,l]=rL(s/TI*U,e);if(t.push(c,.0282,l),n.push(i.r*a,i.g*a,i.b*a),s&&o){let e=o*97+s;r.push(e-97-1,e-97,e,e-97-1,e,e-1)}}});let a=new ns;a.setIndex(r),a.setAttribute(`position`,new V(t,3)),a.setAttribute(`color`,new V(n,3));let o={transparent:!0,blending:2,depthWrite:!1,toneMapped:!1},s=X(e,a,new sc({vertexColors:!0,side:2,...o})),c=new wl(new mm(1),new sc({color:0xffe3a1,...o}),14);c.frustumCulled=!1,e.add(c);let l=new Ci;return(e,t)=>{if(s.visible=c.visible=e,e){s.material.opacity=.72+.28*gI(t*2.4);for(let e=0;e<7;e++){let n=(t*.27+e*.382)%1,[r,i]=rL(e*2.4+Math.floor(t*.27+e*.382)*1.7,-.1),a=.05*gI(n*SI)**2*(.72+.28*gI(t*9+e*2));for(let t=0;t<2;t++)l.position.set(r*(.5+.45*gI(e*5)**2),.13+n*.42,i*.85),l.rotation.set(0,.48,0),l.scale.set(t?a:a*.2,t?a*.2:a*1.35,a*.2),l.updateMatrix(),c.setMatrixAt(e*2+t,l.matrix)}c.instanceMatrix.needsUpdate=!0}}}function yL(e){let t=s6(419),n=new wl(new fm(1),G(0xffefd2,{roughness:1,flatShading:!0,emissive:6048309}),eF.length*36);n.frustumCulled=!1,n.visible=!1,e.add(n);let r=[];for(let[e,n]of eF.entries())for(let i=0;i<36;i++){let i=t()<.5,a=n>.6,o=i?-.72-t()*.62:-.12-t()*.4,s=(t()-.5)*(i?.95:.58);r.push({start:n*TP+t()*.045,time:bI((i?.4:.28)+t()*.12,(1-n)*TP-.06),from:[(a?-.16:.1)+t()*.08,.09,(e%2?1:-1)*.055+(t()-.5)*.05],to:[o,i?.012+(yI(o)<.8?.016:.004):fL(o,s,1)+.004,s],lift:i?.3+t()*.09:.13+t()*.12,size:.0085+t()*.0085,spin:t()*U})}let i=new Ci,a;return(e,t)=>{let o=e+`/`+t;o!==a&&(a=o,n.visible=t>0&&e>0,n.visible&&(r.forEach((r,a)=>{let o=CI((e-r.start)/r.time),{from:s,to:c}=r,l=e<r.start?0:r.size*(o<1?1.25:t);i.position.set(s[0]+(c[0]-s[0])*o,s[1]+(c[1]-s[1])*o+4*r.lift*o*(1-o),s[2]+(c[2]-s[2])*o),i.rotation.set(r.spin+o*7,r.spin*2,o*5),i.scale.set(l*1.2,l*.85,l),i.updateMatrix(),n.setMatrixAt(a,i.matrix)}),n.instanceMatrix.needsUpdate=!0))}}function bL(){let e=new wi,t=new wi,n=_L(e,t);uL(t),mL(t),sL(e,t);let r=pL(e),i=vL(e),a=yL(e);function o(e,{t=0,cooldown:o=0,total:s=1,active:c=!0}={}){let l=c&&!t&&!o,u=c?CI(o/s):1,d=wI(CI(u*10)),f=t?wI(CI((t-.25)/.6)):l?0:d;r(f),n(l,c&&!t?1-u:0,e),i(l,e),a(t?t*TP:l?0:1/0,t?1:d)}return o(0,{active:!1}),o(0),{root:e,update:o}}var xL={life:.74,slow:1.1,fast:2.5,width:.066,opacity:.9,weave:.048,lineEvery:.42,moteEvery:.3,puff:.62,calm:.45},SL={gold:0xffcf6b,ginger:0xf47a2c,dusk:0xa04f9a,moon:4881919,puff:0xf3e6dc,shade:9413596},CL=.06,wL=96,TL=3,EL=4,eR=12,tR=72,nR=128,rR=12,iR=0,aR=1,oR=2,sR=1,cR=(e,t,n)=>e+(t-e)*n,lR=(e,t,n)=>Math.min(n,Math.max(t,e)),uR=(e,t,n)=>{let r=lR((e-t)/(n-t),0,1);return r*r*(3-2*r)},dR=e=>Math.atan2(Math.sin(e),Math.cos(e)),fR=`
  uniform vec3 uCat;
  float clearCat(vec4 view){
    vec4 cat=viewMatrix*vec4(uCat,1.);
    float nearer=smoothstep(-.1,.12,view.z-cat.z);
    vec2 onCat=view.xy*(cat.z/view.z)-cat.xy;
    return mix(1.,smoothstep(.24,.52,length(onCat)),nearer);
  }
`,pR=`
  // Premultiplied: cover hides what is behind, glow only adds light. The strokes
  // stay solid on snow and still shine on dark wood.
  void finish(vec3 color,float cover,float glow){
    gl_FragColor=vec4(color,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    gl_FragColor=vec4(gl_FragColor.rgb*(cover+glow),cover);
  }
`,mR=`
  attribute vec4 place;   // xyz, side
  attribute vec4 along;   // tangent xyz, strand
  attribute vec4 info;    // birth, strength, distance, distance behind her
  uniform float uTime,uLife,uWidth;
  varying vec4 vStroke;   // across, distance, age, strand
  varying float vAlpha;
  ${fR}
  void main(){
    float age=clamp((uTime-info.x)/uLife,0.,1.);
    float tail=step(1.5,along.w);
    vec4 view=viewMatrix*vec4(place.xyz+vec3(0.,.05*age*age,0.),1.);
    vec3 run=mat3(viewMatrix)*along.xyz;
    vec3 across=cross(run,normalize(view.xyz));
    float facing=length(across);
    across/=max(facing,.0001);
    float from=mix(.24,.5,tail);
    float grow=smoothstep(from,from+.5,info.w);
    float width=uWidth*mix(1.,.72,tail)*mix(.3,1.,grow)*(1.-pow(age,2.4));
    vAlpha=info.y*smoothstep(from,from+.26,info.w)*smoothstep(.04,.3,facing)*clearCat(view);
    vStroke=vec4(place.w,info.z,age,along.w);
    view.xyz+=across*place.w*width;
    gl_Position=projectionMatrix*view;
  }
`,hR=`
  uniform vec3 uGold,uGinger,uDusk,uMoon;
  uniform float uOpacity;
  varying vec4 vStroke;
  varying float vAlpha;
  float hash(vec2 p){
    p=fract(p*vec2(.1031,.1030));
    p+=dot(p,p.yx+33.33);
    return fract((p.x+p.y)*p.x);
  }
  float noise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f*=f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
  }
  ${pR}
  void main(){
    float s=vStroke.x,age=vStroke.z;
    float edge=1.-smoothstep(.62,1.,abs(s));
    // Long bristle marks open up as the stroke ages, like a drying brush.
    float bristle=noise(vec2(s*3.4+vStroke.w*17.+40.,vStroke.y*1.9+vStroke.w*5.));
    float dry=smoothstep(age*1.05-.46,age*1.05-.1,bristle);
    vec3 color=mix(uGold,uGinger,smoothstep(.08,.36,age));
    color=mix(color,uDusk,smoothstep(.32,.5,age));
    color=mix(color,uMoon,smoothstep(.46,.68,age));
    float core=exp(-s*s*9.)*(1.-age);
    float cover=vAlpha*edge*dry*uOpacity*(1.-smoothstep(.72,1.,age));
    if(cover<.004)discard;
    finish(mix(color,vec3(1.,.93,.74),core*.45),cover,cover*.22*core);
  }
`,gR=`
  attribute vec4 born;    // xyz, birth
  attribute vec4 drift;   // velocity xyz, life
  attribute vec4 kind;    // kind, size, seed, strength
  uniform float uTime;
  varying vec2 vAt;
  varying vec4 vCard;     // kind, age, seed, alpha
  ${fR}
  void main(){
    float age=(uTime-born.w)/drift.w;
    if(age<0.||age>=1.||kind.w<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
    float t=age*drift.w;
    vec2 at=position.xy;
    vec3 p=born.xyz;
    vec4 view;
    if(kind.x>1.5){
      view=viewMatrix*vec4(p,1.);
      vec3 run=mat3(viewMatrix)*drift.xyz;
      vec3 across=normalize(cross(run,view.xyz)+vec3(1e-5,0.,0.));
      // The front end holds still while the back catches up.
      view.xyz+=run*(at.x*.5-.5)*(1.-age*age)+across*at.y*kind.y;
    }else{
      bool puff=kind.x<.5;
      p+=drift.xyz*(1.-exp(-t*(puff?5.5:2.2)))/(puff?5.5:2.2);
      if(puff)p.y+=.1*t;
      else p.y-=.5*t*t;
      view=viewMatrix*vec4(p,1.);
      float size=kind.y*(puff?mix(.45,1.,1.-pow(1.-age,3.)):sin(3.1416*pow(age,.6))*(.75+.25*sin(t*31.+kind.z*40.)));
      float a=puff?kind.z*6.283:(kind.z-.5)*.7;
      view.xy+=mat2(cos(a),sin(a),-sin(a),cos(a))*at*size;
    }
    vAt=at;
    vCard=vec4(kind.x,age,kind.z,kind.w*clearCat(view));
    gl_Position=projectionMatrix*view;
  }
`,_R=`
  uniform vec3 uGold,uGinger,uMoon,uPuff,uShade;
  uniform float uPuffAlpha;
  varying vec2 vAt;
  varying vec4 vCard;
  ${pR}
  void main(){
    float age=vCard.y,seed=vCard.z;
    if(vCard.x<.5){
      // A little cartoon cloud: three lobes, lit from above, blue underneath.
      float r=length(vAt),a=atan(vAt.y,vAt.x);
      float rim=.86+.09*sin(a*3.+seed*20.)+.04*sin(a*5.-seed*9.);
      float hole=age*age*.9-.1;
      float cover=(1.-smoothstep(rim-.42,rim,r))*smoothstep(hole-.4,hole+.1,r);
      cover*=vCard.w*uPuffAlpha*(1.-smoothstep(.55,1.,age));
      if(cover<.004)discard;
      float spin=seed*6.283;
      float up=vAt.x*sin(spin)+vAt.y*cos(spin);
      finish(mix(uShade,uPuff,smoothstep(-.6,.35,up)),cover,0.);
    }else if(vCard.x<1.5){
      vec2 q=abs(vAt);
      float star=smoothstep(0.,.5,1.-pow(q.x,.55)-pow(q.y,.55));
      float halo=exp(-dot(vAt,vAt)*9.)*.3*(1.-smoothstep(.7,1.,length(vAt)));
      vec3 color=mix(uGold,uMoon,step(.68,seed));
      float cover=(star+halo)*vCard.w;
      if(cover<.004)discard;
      finish(mix(color,vec3(1.),star*.35),cover*.9,cover*.5);
    }else{
      float along=vAt.x*.5+.5;
      float cover=(1.-smoothstep(.2,1.,abs(vAt.y)))*smoothstep(0.,.75,along)*(1.-smoothstep(.93,1.,along));
      cover*=vCard.w*(1.-age)*.75;
      if(cover<.004)discard;
      finish(mix(uMoon,uGold,smoothstep(.25,.95,along-age*.5)),cover,cover*.25);
    }
  }
`;function vR(e){let t={start:0,count:0};return function(n,r){if(e.updateRanges.length){let e=Math.max(t.start+t.count,n+r);t.start=Math.min(t.start,n),t.count=e-t.start}else t.start=n,t.count=r,e.updateRanges.push(t);e.needsUpdate=!0}}function yR(e,t,n){return new ih({vertexShader:e,fragmentShader:t,uniforms:n,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,toneMapped:!1,blending:5,blendSrc:201,blendDst:205})}function bR(){let e=new wi;e.name=`zoomies trail`;let t=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`),n={uTime:{value:0},uLife:{value:xL.life},uWidth:{value:xL.width},uOpacity:{value:xL.opacity},uPuffAlpha:{value:xL.puff},uCat:{value:new z},uGold:{value:new B(SL.gold)},uGinger:{value:new B(SL.ginger)},uDusk:{value:new B(SL.dusk)},uMoon:{value:new B(SL.moon)},uPuff:{value:new B(SL.puff)},uShade:{value:new B(SL.shade)}},r=new Float32Array(6984),i=new rs(r,eR).setUsage(xt),a=new ns;for(let[e,t]of[`place`,`along`,`info`].entries())a.setAttribute(t,new os(i,4,e*4));let o=new Uint16Array(1728);for(let e=0,t=0;e<wL;e++)for(let n=0;n<TL;n++){let r=(e*TL+n)*2,i=r+6;for(let e of[r,r+1,i,i,r+1,i+1])o[t++]=e}a.setIndex(new po(o,1)),a.setDrawRange(0,0);let s=vR(i),c=new Float32Array(1536),l=new __(c,rR).setUsage(xt),u=new g_;u.setAttribute(`position`,new po(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),u.setIndex([0,1,2,0,2,3]);for(let[e,t]of[`born`,`drift`,`kind`].entries())u.setAttribute(t,new os(l,4,e*4));u.instanceCount=0;let d=vR(l),f=new Tc(a,yR(mR,hR,n)),p=new Tc(u,yR(gR,_R,n));f.name=`strokes`,p.name=`sparks`,f.renderOrder=2,p.renderOrder=3;for(let t of[f,p])t.frustumCulled=!1,e.add(t);let m=new Float64Array(1152),h=new Float64Array(12),g=new Float64Array(882),_=new Float64Array(873),v={x:0,y:0,z:0,yaw:0,strength:0,rise:0},y=!1,b=0,x=0,S=0,C=0,w=0,T=0,E=0,D=!1,O=0,k=0,A=!1,j=0,M=0,N=0,P=0,ee=1,F=()=>(ee=ee*16807%0x7fffffff)/0x7fffffff;function te(e,n,r,i,a,o,s,c,l){let u=Math.cos(o),d=Math.sin(o),f=t?.matches?0:xL.weave;for(let t=0;t<TL;t++){let o=t===0?-1:+(t===1),s=o?o*(.135+f*Math.sin(l*5.2)):f*2*Math.sin(l*3.7),c=o?.27+f*Math.sin(l*4.3+o*1.4):.5+f*Math.cos(l*4.6);e[n+t*3]=r+s*u,e[n+t*3+1]=i+c,e[n+t*3+2]=a-s*d}e[n+9]=s,e[n+10]=c,e[n+11]=l}function ne(e,t,n,r,i,a,o,s,l,f){let p=j*rR;c[p]=t,c[p+1]=n,c[p+2]=r,c[p+3]=S,c[p+4]=i,c[p+5]=a,c[p+6]=o,c[p+7]=s,c[p+8]=e,c[p+9]=l,c[p+10]=F(),c[p+11]=f,d(p,rR),j=(j+1)%nR,u.instanceCount=Math.max(u.instanceCount,j||nR),M=Math.max(M,S+s)}function re(e,n,r,i,a,o,s){if(!t?.matches)for(let t=0;t<o;t++){let c=i+a*((t+.5)/o*2-1)+(F()-.5)*.4,l=s*(.7+.6*F()),u=Math.sin(c),d=Math.cos(c);ne(iR,e+u*.12,n+.07,r+d*.12,u*l,.25+.35*F(),d*l,.42+.18*F(),.11+.08*F(),1)}}function ie(e,t,n,r,i){let a=(F()<.5?-1:1)*(.24+.3*F()),o=.45+.35*F(),s=Math.cos(r),c=Math.sin(r),l=(.55+.5*F())*i;ne(oR,e+a*s-o*c,t+.1+.62*F(),n-a*c-o*s,c*l,0,s*l,.2+.1*F(),.009,i)}function ae(e,t,n,r,i){let a=(F()-.5)*.62,o=Math.cos(r),s=Math.sin(r);ne(aR,e+a*o-.42*s,t+.2+.4*F(),n-a*s-.42*o,a*o*1.1+s*.5,.25+.45*F(),-a*s*1.1+o*.5,.45+.4*F(),.045+.04*F(),i)}function oe(){b=x=0,w=0,a.setDrawRange(0,0),f.visible=!1}function se(){S=j=M=0,u.instanceCount=0,p.visible=e.visible=!1}function ce(e,n,r,i){let a=n.x-v.x,o=n.z-v.z,s=Math.hypot(a,o),c=dR(n.yaw-v.yaw),l=(a*Math.sin(v.yaw)+o*Math.cos(v.yaw))/(s||1),u=(a*Math.sin(n.yaw)+o*Math.cos(n.yaw))/(s||1),d=+(l>.5&&u>.5),f=cR(a,Math.sin(v.yaw)*s,d),p=cR(o,Math.cos(v.yaw)*s,d),h=cR(a,Math.sin(n.yaw)*s,d),g=cR(o,Math.cos(n.yaw)*s,d),_=t?.matches;for(let t=CL-w;t<=r;t+=CL){let n=t/r,s=1-n,l=n*n*(3-2*n),u=n*s*s,d=-n*n*s,y=v.x+a*l+f*u+h*d,w=v.z+o*l+p*u+g*d,E=v.y+i*l+v.rise*e*u+i*d,D=v.yaw+c*n,O=cR(v.strength,T,n),k=(b+x)%wL;te(m,k*12,y,E,w,D,S-e*s,O,C+t),x<wL?x++:b=(b+1)%wL,_||(N+=CL*uR(O,.45,1),P+=CL*uR(O,.3,1),N>xL.lineEvery&&(N-=xL.lineEvery*(.6+.8*F()),ie(y,E,w,D,O)),P>xL.moteEvery&&(P-=xL.moteEvery*(.6+.8*F()),ae(y,E,w,D,O)))}w=(w+r)%CL,C+=r}function le(){for(;x&&S-m[b*12+9]>=xL.life;)b=(b+1)%wL,x--;for(let e=0;e<=x;e++){let t=e<x?m:h,n=e<x?(b+e)%wL*12:0;for(let r=0;r<9;r++)g[(e+1)*9+r]=g[e*9+r]+t[n+r]}for(let e=0;e<=x;e++){let t=Math.min(e,x-e,EL),n=(e-t)*9,r=(e+t+1)*9;for(let i=0;i<9;i++)_[e*9+i]=(g[r+i]-g[n+i])/(t*2+1)}let e=0;for(let t=0;t<=x;t++){let n=t<x?m:h,i=t<x?(b+t)%wL*12:0,a=Math.max(0,t-1)*9,o=Math.min(x,t+1)*9;e=Math.max(e,n[i+10]);let s=n[i+10]*Math.min(1,t/3);for(let e=0,c=t*tR;e<TL;e++){let l=t*9+e*3,u=a+e*3,d=o+e*3,f=_[d]-_[u],p=_[d+1]-_[u+1],m=_[d+2]-_[u+2],h=Math.hypot(f,p,m)||1;f/=h,p/=h,m/=h;for(let t=-1;t<2;t+=2,c+=eR)r[c]=_[l],r[c+1]=_[l+1],r[c+2]=_[l+2],r[c+3]=t,r[c+4]=f,r[c+5]=p,r[c+6]=m,r[c+7]=e,r[c+8]=n[i+9],r[c+9]=s,r[c+10]=n[i+11],r[c+11]=C-n[i+11]}}f.visible=x>1&&e>.01,a.setDrawRange(0,f.visible?x*TL*6:0),f.visible&&s(0,(x+1)*tR)}return{root:e,update:function(r,i){if(!(r>=0))return;let{x:a,y:o,z:s,yaw:c,speed:l,airborne:d,active:m}=i;y||(y=!0,D=d,v.x=a,v.y=o,v.z=s,v.yaw=c,v.rise=v.strength=0);let g=o-v.y,_=Math.hypot(a-v.x,g,s-v.z);if(_>sR)oe(),T=E=v.strength=v.rise=O=0,D=d,v.x=a,v.y=o,v.z=s,v.yaw=c;else if(r>0){S+=r;let e=t?.matches,u=m?uR(l,xL.slow,xL.fast):0;(T=cR(T,u,1-Math.exp(-r*(u>T?11:16))))<.002&&(T=0);let f=uR(l,.7,2);if(E=Math.max(m?f:0,E-r*4),(T||x)&&(_>1e-5?ce(r,i,_,g):v.rise=0),m){d&&!D&&re(v.x,v.y,v.z,c+Math.PI,.9,4,.9+E*.5),!d&&D&&re(a,o,s,c,Math.PI,6,.9+E*.35),k=Math.max(0,k-r);let e=dR(c-v.yaw)/r;O=cR(O,e,1-Math.exp(-r*14)),!d&&!k&&f>.5&&Math.abs(O)>4.2&&(re(a,o,s,c-Math.sign(O)*2,.45,3,1.25),k=.26),!A&&T>.35&&!d&&(A=!0,k||re(a,o,s,c+Math.PI,.6,3,1.3),k=.26),l<.4&&(A=!1)}else A=!1;D=d,v.x=a,v.y=o,v.z=s,v.yaw=c,v.strength=T,v.rise=g/r,n.uLife.value=xL.life,n.uWidth.value=xL.width,n.uPuffAlpha.value=xL.puff,n.uOpacity.value=e?xL.calm:xL.opacity}n.uTime.value=S,n.uCat.value.set(a,o+.33,s),te(h,0,a,o,s,c,S,T,C),x?le():f.visible=!1,p.visible=u.instanceCount>0&&S<M,p.visible||(u.instanceCount=j=0),e.visible=f.visible||p.visible,!e.visible&&!x&&se()},reset:function(){oe(),se(),y=D=A=!1,T=E=O=k=C=N=P=0,ee=1}}}function xR(e,t){let n=document.querySelector(`#effects`),r=new Ci,i=new wl(new mm(1),new oh({roughness:.36,metalness:.15,flatShading:!0}),360);i.frustumCulled=!1,i.count=0,e.add(i);let a=[];function o(e,r){let i=new z(e.x,e.y+.45,e.z).project(t),a=document.createElement(`div`);return a.textContent=r,a.style.left=(i.x+1)*50+`%`,a.style.top=Math.max(16,(1-i.y)*50)+`%`,n.append(a),setTimeout(()=>a.remove(),1400),a}return{burst:function(e){o(e,`+`+e.points+(e.multiplier>1?`  ×`+e.multiplier:``));let t=[`main`,`glass`,`tree`].includes(e.kind),n=e.kind===`tree`?[0xff3446,0xffd05c,2713667,3643754,0xfff2d0]:[e.color,e.color,0xffde9c,0xffffff];for(let r=0;r<(t?92:32);r++){let i=r*2.4,o=(.4+Math.random()*2.2)*(t?1.5:1);a.push({x:e.x,y:Math.max(e.y,.1),z:e.z,vx:Math.cos(i)*o,vy:1+3.4*Math.random(),vz:Math.sin(i)*o,size:.025+Math.random()*(t?.085:.05),spin:i,life:1+Math.random()*.9,color:new B(n[r%n.length]).multiplyScalar(r%4==0?2.8:1)})}a=a.slice(-360)},update:function(e){let t=0;for(let n of a){if(n.life-=e,n.life<=0)continue;n.vy-=11*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.y<.05&&(n.vy*=-.39,n.vx*=.71,n.vz*=.71,n.y=.05),r.position.set(n.x,n.y,n.z);let o=n.size*Math.min(1,n.life*3);r.scale.set(o*1.7,o,o*.48),r.rotation.set(n.spin+n.life*6,n.spin,n.life*8),r.updateMatrix(),i.setMatrixAt(t,r.matrix),i.setColorAt(t,n.color),a[t++]=n}a.length=i.count=t,i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0)},label:o,reset(){n.replaceChildren(),a=[],i.count=0}}}var SR=`3am-cat.progress`;function CR(e){let{cat:t,states:n,area:r,score:i}=e,a=[];for(let[e,{targets:t}]of Object.entries(gP))for(let r of Object.keys(t))(r===`tv`?n[e].tv===`broken`:n[e][r]>0)&&a.push(e+`.`+r);let o={};for(let t of e.items)t.broken?a.push(`dish.`+t.id):t.falling||(o[t.id]=[t.x,t.z]);let s=t.airborne||t.climb||t.drink?null:[t.x,t.y,t.z,t.yaw];return{version:1,area:r,score:i,cleared:a,dishes:o,tvOn:e.state.tv===`on`,position:s}}function wR(e,t){return Array.isArray(e)&&e.length===t&&e.every(Number.isFinite)}function TR(e,t){if(t?.version!==1||!Array.isArray(t.cleared)||!t.cleared.every(e=>typeof e==`string`))return!1;let n=new Set(t.cleared);t.tvOn===!0&&(e.state.tv=`on`);for(let[t,{targets:r}]of Object.entries(gP))for(let[i,a]of Object.entries(r))n.has(t+`.`+i)&&(e.states[t][i]=i===`tv`?`broken`:1,e.counts[t]++,e.score+=a.value);for(let r of e.items){if(n.has(`dish.`+r.id)){r.broken=!0,e.counts.living++,e.score+=50;continue}let i=t.dishes?.[r.id];wR(i,2)&&Math.abs(i[0]-pP.x)<pP.w/2&&Math.abs(i[1]-pP.z)<pP.d/2&&(r.x=i[0],r.z=i[1])}if(e.count=Object.values(e.counts).reduce((e,t)=>e+t,0),Number.isSafeInteger(t.score)&&t.score>=0&&(e.score=t.score),e.counts.bedroom===e.totals.bedroom&&Object.assign(e.owners,{awake:!0,kind:`wake`,elapsed:bP}),e.count===e.total&&(e.finished=!0),typeof t.area==`string`&&e.unlocked(t.area)&&(e.area=t.area,wR(t.position,4))){let[n,r,i,a]=t.position,o=gP[e.area].solids,s=0;for(let t of o)t.key&&e.states[e.area][t.key]||Math.abs(n-t.x)<t.w/2+.155&&Math.abs(i-t.z)<t.d/2+.155&&(s=Math.max(s,t.h));(function(e,t,n){return t>=xD(e)&&t<=SD(e,n)&&n>=CD(e,t)&&n<=wD(e,t)})(e.area,n,i)&&s<2&&Math.abs(r-s)<.05&&Object.assign(e.cat,{x:n,y:s,z:i,yaw:a,floor:s})}return!0}function ER(e,t=()=>window.localStorage){let n,r,i=``,a=!1,o=0,s=[],c=`Browser storage unavailable. Progress won’t be saved.`;try{if(n=t(),(r=n.getItem(SR))!==null){try{let t=JSON.parse(r);if(a=TR(e,t)){let n=new Set(CR(e).cleared);s=t.cleared.filter(e=>!n.has(e))}}catch{}a||(i=`Can’t read this save. Start over to replace it.`)}}catch{i=c}return{restored:a,write:function(e,t=!1,a=!1){if(!(!n||i&&!a||!t&&e.time<o)&&(o=e.time+1,t||!e.cat.airborne&&!e.cat.climb))try{let t=CR(e);t.cleared.push(...s);let o=a?null:JSON.stringify(t);if(o===r&&!a)return;if(n.getItem(`3am-cat.progress`)!==r){i=`Progress changed in another tab. Reload to continue that save.`;return}a?(n.removeItem(SR),s=[]):n.setItem(SR,o),r=o,i=``}catch{i=c}},get warning(){return i}}}var ez=`3am-cat.records`;function tz(e=()=>window.localStorage){let t={story:0,zoomies:0},n,r=!1;function i(){let e=n.getItem(ez),i;if(e!==null){try{i=JSON.parse(e)}catch{return}if(i?.version>1)r=!0;else for(let e of Object.keys(t)){let n=i?.[e];Number.isSafeInteger(n)&&n>t[e]&&(t[e]=n)}}}try{n=e(),i()}catch{}return{best:t,submit:function(e,a){try{i()}catch{}if(a<=t[e])return!1;t[e]=a;try{r||n.setItem(ez,JSON.stringify({version:1,...t}))}catch{}return!0}}}var nz={garden:[8,8,238,216],bedroom:[246,8,302,216],study:[548,8,244,216],living:[8,224,410,216],kitchen:[418,224,374,216],bathroom:[749,283,168,118]},rz={garden:[8,126,280,157],bedroom:[288,126,280,157],study:[568,8,224,196],living:[189,283,280,157],kitchen:[469,283,280,157],bathroom:[749,283,168,118]},iz=`
<defs>
  <pattern id="fp-wood" patternUnits="userSpaceOnUse" width="72" height="28">
    <rect width="72" height="28" fill="#60424a"/>
    <rect width="72" height="14" fill="#6c4745"/>
    <path d="M0 0H72M0 14H72M1 0V14M43 14V28" stroke="#3b2935" stroke-width="1"/>
  </pattern>
  <pattern id="fp-tile" patternUnits="userSpaceOnUse" width="36" height="36">
    <rect width="36" height="36" fill="#61636a"/>
    <path d="M0 0H18V18H0ZM18 18H36V36H18Z" fill="#424958"/>
    <path d="M18 14l4 4-4 4-4-4Z" fill="#caa67f"/>
  </pattern>
  <pattern id="fp-bath" patternUnits="userSpaceOnUse" width="14" height="14">
    <rect width="14" height="14" fill="#8d8790"/>
    <path d="M0 0H14V14H0Z" fill="none" stroke="#5b5566" stroke-width="1"/>
    <path d="M0 -3l3 3-3 3-3-3ZM14 11l3 3-3 3-3-3Z" fill="#2a7168"/>
    <path d="M14 -3l3 3-3 3-3-3ZM0 11l3 3-3 3-3-3Z" fill="#a5434f"/>
  </pattern>
  <pattern id="fp-snow" patternUnits="userSpaceOnUse" width="64" height="48">
    <rect width="64" height="48" fill="#406585"/>
    <path d="M21 13v10m-5-5h10M45 32h6m-3-3v6" stroke="#aecbe0" stroke-width="1.5"/>
    <circle cx="7" cy="33" r="1.7" fill="#c5e1f4"/>
    <circle cx="55" cy="12" r="1.6" fill="#c5e1f4"/>
  </pattern>
  <pattern id="fp-books" patternUnits="userSpaceOnUse" width="28" height="14">
    <path fill="#b35149" d="M0 0h6v14H0Z"/><path fill="#60847a" d="M8 1h5v12H8Z"/>
    <path fill="#daaa6c" d="M15 0h4v13h-4Z"/><path fill="#a77274" d="M20 3l5-2 3 12-4 1Z"/>
  </pattern>
  <radialGradient id="fp-light">
    <stop stop-color="#ffe4a8"/>
    <stop offset=".35" stop-color="#ffbf52" stop-opacity=".52"/>
    <stop offset="1" stop-color="#ff943b" stop-opacity="0"/>
  </radialGradient>
  <g id="fp-tree" stroke="#113942" stroke-width="2">
    <path fill="#236257" d="M-21 -23L-6 -19 0 -31 8 -19 23 -21 19 -7 33 0 19 9 22 22 6 18 0 31 -8 19 -23 23 -19 6 -31 0 -18 -8Z"/>
    <path fill="#428a72" d="M-16 -9L-4 -11 4 -19 10 -9 19 -5 12 4 16 15 4 13 -5 21 -10 8 -20 6 -13 -3Z"/>
  </g>
  <g id="fp-pine">
    <use href="#fp-tree"/>
    <path fill="#c5e3e5" d="M-21 -22L-6 -19 0 -31 8 -19 22 -21 15 -11 5 -14 0 -19 -4 -13 -17 -14Z M-15 -8L-4 -10 3 -18 9 -9 19 -5 6 -5 2 -9 -3 -5Z"/>
  </g>
  <g id="fp-lamp">
    <circle r="31" fill="url(#fp-light)"/>
    <circle r="8" fill="#ffebae" stroke="#b87738" stroke-width="2"/>
    <circle r="3" fill="#fcb851"/>
  </g>
  <g id="fp-gift">
    <rect x="-10" y="-10" width="20" height="20" rx="3" fill="#b73544" stroke="#551b37" stroke-width="2"/>
    <path d="M0 -10V10M-10 0H10" stroke="#ffca64" stroke-width="4"/>
  </g>
  <g id="fp-star"><path fill="#ffdc74" d="M0 -12 3 -4 12 -4 5 2 7 11 0 6 -7 11 -5 2 -12 -4 -3 -4Z"/></g>
</defs>`,az=(e,t)=>Array.from({length:e},(e,n)=>t(n)).join(``),oz=(e,t,n,r,i,a=3,o=`#301d2d`)=>`<rect x="${e}" y="${t}" width="${n}" height="${r}" rx="${a}" fill="${i}" stroke="${o}" stroke-width="2"/>`,sz=(e,t,n,r)=>`<circle cx="${e}" cy="${t}" r="${n}" fill="${r}"/>`,cz=(e,t,n,r=1)=>`<use href="#fp-${e}" transform="translate(${t} ${n}) scale(${r})"/>`;function lz(e,t,n,r,i){return oz(e,t,n,r,i,3,`#e1ae78`)+oz(e+6,t+6,n-12,r-12,`none`,1,`#da9675`)+`<path d="M${e+16} ${t+r/2}l${n/2-16} ${10-r/2} ${n/2-16} ${r/2-10} ${16-n/2} ${r/2-10}Z" fill="none" stroke="#eeac8266" stroke-width="3"/>`}function uz(e){let{living:t,garden:n,kitchen:r,bedroom:i,study:a,bathroom:o}=e.states;return{garden:`
      ${cz(`pine`,44,40,1.04)}${cz(`pine`,207,42,1.05)}
      ${oz(30,111,19,62,`#9b644b`)}${oz(34,116,8,52,`#c28760`)}
      ${n.lantern?``:cz(`lamp`,42,159)}
      ${oz(168,133,19,53,`#98473b`)}${n.gift?``:cz(`gift`,178,145)}
      ${az(2,e=>n[e?`seraph`:`cherub`]?``:`
        <g transform="translate(${e?187:61} 72)" fill="#b6d6e4" stroke="#517b9d">
          <path d="M0 3Q-23 -17 -15 2Q-8 13 0 5Q8 13 15 2Q23 -17 0 3"/><circle r="8" fill="#edf6fa"/>
        </g>`)}
      ${n.main?sz(126,90,17,`#719bb7`):`
        <path d="M96 83l19 11h25l18-16" stroke="#784b36" stroke-width="4" fill="none"/>
        ${sz(126,91,21,`#b4d7ed`)}${sz(126,89,17,`#eef4ff`)}
        <path d="M110 94q15 9 32 0m-9 4 6 15" stroke="#ce4642" stroke-width="5" fill="none"/>
        ${sz(126,87,12,`#fcfdff`)}${sz(126,86,9,`#29283c`)}`}
    `,bedroom:`
      ${lz(308,93,172,90,`#934556`)}
      ${oz(258,131,28,66,`#ab7050`)}
      ${oz(342,20,110,99,`#764134`,7)}
      ${oz(348,24,98,90,`#f8e3bf`,6)}
      ${oz(351,28,43,22,`#fff2e1`,6,`#bf936b`)}${oz(399,28,43,22,`#fff2e1`,6,`#bf936b`)}
      ${oz(347,53,100,61,`#276059`,5)}
      ${oz(347,74,100,22,`#a63c43`,1,`#e3ac72`)}
      ${az(5,e=>cz(`star`,357+e*20,85,.53))}
      ${i.pillow?``:oz(397,95,22,12,`#74bfb6`)}
      ${oz(302,22,34,32,`#996247`)}${oz(458,22,34,32,`#996247`)}
      ${cz(`lamp`,319,37)}${i.lamp?``:cz(`lamp`,475,37)}
      ${i.yarn?``:sz(500,152,13,`#c8845c`)+sz(498,149,7,`#ad3c5a`)+sz(506,153,6,`#62a89d`)}
    `,study:`
      ${oz(555,14,230,24,`#78483c`)}${oz(560,19,219,14,`url(#fp-books)`,1)}
      ${oz(766,40,19,168,`#774838`)}${az(16,e=>oz(768,44+e*10,15,7,[`#cb8e53`,`#519680`,`#b64652`][e%3],1))}
      ${lz(635,64,100,99,`#496773`)}
      ${oz(569,56,41,38,`#6d3543`,7)}${oz(574,66,31,24,`#ab4b54`,6)}
      ${oz(660,95,27,34,`#8e4533`,5)}
      ${oz(676,78,51,75,`#ac6b44`)}${oz(681,83,41,65,`#955336`,1,`#dca366`)}
      ${a.lamp?``:cz(`lamp`,702,90,.7)}${a.main?``:sz(703,125,10,`#7dc9e1`)+sz(700,123,5,`#c3efff`)}
      ${oz(639,158,24,25,`#996549`)}${a.ink?``:sz(651,167,6,`#483368`)}
    `,living:`
      ${lz(99,286,221,107,`#9c4448`)}
      ${oz(14,255,31,61,`#ae7352`)}${oz(29,260,14,51,`#392734`)}
      ${cz(`lamp`,38,286,1.18)}
      ${oz(23,327,68,88,`#9e404b`,11)}
      ${az(3,e=>oz(40,339+21*e,45,21,`#c4595f`,5,`#743040`))}
      ${cz(`lamp`,35,423,.71)}
      ${oz(161,299,104,43,`#a56547`,6)}${oz(166,304,94,33,`#96553d`,4,`#e1a275`)}
      ${az(4,t=>e.items[t]?.broken?``:sz(178+t*22,317+t%2*6,6,`#ffe8c7`))}
      ${oz(209,232,86,22,`#9a6548`)}${oz(215,237,74,9,t.tv===`on`?`#9ae0fd`:`#1c2033`)}
      <g transform="translate(356 270) scale(1.13) ${t.tree?`translate(0 21) scale(.84 .4)`:``}">
        ${cz(`tree`,0,0)}
        ${az(9,e=>sz(Math.sin(e*.7)*18,Math.cos(e*.7)*18,3,[`#ff7059`,`#ffde81`,`#a5ecfa`][e%3]))}
        ${cz(`star`,0,0)}
      </g>
      ${cz(`gift`,322,278,.8)}${cz(`gift`,340,300,.92)}
    `,kitchen:`
      ${oz(427,231,275,28,`#f1bc86`)}${oz(427,231,39,98,`#edc28e`)}
      ${az(6,e=>oz(473+e*37,237,32,15,`#367166`,1,`#3b5453`))}
      ${oz(589,234,61,21,`#86b4bd`)}
      ${oz(427,328,47,45,`#bb4143`,5)}${oz(465,334,4,19,`#fff2c3`,1)}
      ${oz(431,246,32,38,`#37323c`)}${az(4,e=>sz(441+e%2*13,257+Math.floor(e/2)*15,5,`#b69368`))}
      ${r.cake?``:sz(686,243,11,`#fff1c9`)+sz(686,243,6,`#ad3149`)}
      ${r.jar?``:sz(449,307,10,`#b6364a`)}
      ${r.fruit?``:sz(508,244,11,`#e7872b`)}
      ${oz(534,295,123,48,`#b77a4a`,6)}${oz(540,300,111,38,`#c88a56`,3,`#ffe4a3`)}
      ${r.main?``:oz(571,299,39,32,`#ad5f32`,3,`#fff6d8`)+oz(588,297,5,36,`#ffecbd`,2,`#d89969`)}
      ${sz(718,372,17,`#6e4333`)}${sz(718,372,13,`#a8343a`)}${r.milk?``:sz(718,372,7,`#fff5d5`)}
    `,bathroom:`
      ${oz(753,305,8,21,`#fff1dc`,2)}
      <ellipse cx="771" cy="315.5" rx="9.5" ry="7" fill="#c37d42" stroke="#301d2d" stroke-width="2"/>
      <ellipse cx="770" cy="315.5" rx="5" ry="3.4" fill="#a5e3f2"/>
      ${oz(778,288,44,13,`#a32f3c`)}${sz(800,294.5,5,`#fff1dc`)}${o.tumbler?``:sz(815,296,3,`#a8ecff`)}
      ${oz(839,289,61,21,`#b13140`,10)}${oz(843,292,53,15,`#eef7ff`,7,`#c9d6e6`)}
      ${oz(857,288,8,23,`#b98449`,1)}${o.duck?``:sz(861,303,4,`#ffd23c`)}
      ${oz(840,320,42,16,`#b73a4a`,2,`#ffe4bf`)}
      ${sz(902,326,7,`#6e4333`)}${o.shampoo?``:sz(902,326,4,`#63e0a6`)}
      ${sz(901,354,8,`#b98449`)}${sz(901,354,5,`#b73544`)}
      ${sz(902,389,7,`#6e4333`)}${o.plant?``:sz(902,389,5,`#ee3049`)}
      ${o.paper?`<path d="M756 334q12 -6 22 0t22 3" stroke="#fffaf0" stroke-width="4" fill="none"/>`:sz(757,334,4,`#fffaf0`)}
      ${cz(`tree`,765,388,.36)}
    `}}function dz(e){let t=uz(e),n=Object.entries(rz).map(([n,[r,i,a,o]])=>{let s=n===`garden`?`snow`:n===`kitchen`?`tile`:n===`bathroom`?`bath`:`wood`,[c,l,u,d]=nz[n],f=n===e.area?`#ffbf5319`:e.unlocked(n)?`#090f2e12`:`#090f2e72`;return`<g>
      <rect x="${r}" y="${i}" width="${a}" height="${o}" fill="url(#fp-${s})"/>
      <g transform="translate(${r} ${i}) scale(${a/u} ${o/d}) translate(${-c} ${-l})">${t[n]}</g>
      <rect x="${r}" y="${i}" width="${a}" height="${o}" fill="${f}"/>
    </g>`}).join(``),r=`M8 126H568V8H792V204H749V283H917V401H749V440H189V283H8ZM749 283V340M749 382V401M288 126V151M288 193V283M568 126V156M568 198V283M568 204H679V283M189 283H241M285 283H692M735 283H749M469 283V394M469 435V440`;function i(t,n,r,i,a=!1){let o=e.unlocked(i);return`<g transform="translate(${t} ${n}) rotate(${r})" stroke="${o?`#ffdd94`:`#b8b2bc`}" stroke-width="2.3" fill="none">
      ${o?`<rect x="-19" y="-10" width="38" height="20" rx="3" fill="#22776a" stroke="#a9f6be"/><path d="M-5 -3L0 -7L5 -3M-5 3L0 7L5 3" stroke="#fbffde"/>`:`<path d="M-21 0H21" stroke-dasharray="3 5"/>`}
      ${a&&!o?`<path d="M-25 -4H25M-25 4H25M0 -4V4"/>`:``}
      ${a?``:`<path d="M-19 0v-32M-19 -32A32 32 0 0 1 13 0" stroke-width="1.7"/>`}
    </g>`}return`<svg class="plan-drawing" viewBox="0 0 925 448" aria-hidden="true" preserveAspectRatio="none">
    ${iz}${n}
    ${oz(679,204,70,79,`url(#fp-wood)`,0)}${oz(695,203,38,77,`#195352`,0,`#dfa762`)}
    ${oz(568,204,111,79,`url(#fp-snow)`,0)}${cz(`pine`,644,236,.89)}${cz(`lamp`,598,248,.79)}
    <path d="${r}" fill="none" stroke="#120e22" stroke-width="13"/>
    <path d="${r}" fill="none" stroke="#ecbf82" stroke-width="6"/>
    ${i(263,283,0,`garden`,!0)}${i(288,172,90,`bedroom`,!0)}
    ${i(568,177,-90,`bedroom`)}${i(714,283,0,`study`)}
    ${i(469,414,90,`kitchen`)}${i(749,361,90,`bathroom`)}
  </svg>`}var fz=`<svg aria-hidden="true" viewBox="0 0 16 18"><path fill="none" d="M4 8V6a4 4 0 1 1 8 0v2"/><rect x="2" y="8" width="12" height="8" rx="2"/></svg>`;function pz({area:e,cat:t}){let{x:n,z:r}=hD(e,t.x,t.z),[i,a,o,s]=rz[e];return[(8+(n+11.45)*28-i)/o,(8+(r+18)*432/22-a)/s]}function mz(e,t,n){return e.unlocked(`kitchen`)?!e.unlocked(`study`)&&(e.area===`kitchen`||e.unlocked(`garden`))?t(`kitchen`):e.unlocked(`garden`)?e.unlocked(`bedroom`)?e.owners.awake?t(e.area):e.area===`bedroom`?t(`bedroom`):`Go to the bedroom and wake the owners.`:n(`bedroom`)+` to open the bedroom.`:t(`living`):t(`living`)}function hz(e,t,n,r,i){let a=document.createElement(`div`);a.className=`plan`,a.innerHTML=dz(t);let[o,s]=pz(t);for(let[e,[c,l,u,d]]of Object.entries(rz)){let f=e===t.area,p=t.unlocked(e),m=document.createElement(`button`);m.id=`go-`+e,m.disabled=!p,m.setAttribute(`aria-current`,String(f)),m.title=p?n(e):r(e);let h=t.counts[e]+` / `+t.totals[e];m.setAttribute(`aria-label`,_P[e]+`, `+h+(p?``:`, locked. `+m.title)),m.style.cssText=`left:${c/9.25}%;top:${l/4.48}%;width:${u/9.25}%;height:${d/4.48}%`;let g=e===`study`,_=f&&(g?s<.5:s>=.5);if(m.classList.toggle(`plan-upper`,g!==_),m.innerHTML=`<span class="plan-label">${_P[e]}
      <span class="plan-count">${p?``:fz}${h}</span></span>`,f){let e=document.createElement(`span`);e.className=`plan-cat`,e.style.left=o*100+`%`,e.style.top=s*100+`%`,m.append(e)}m.onclick=()=>i(e),a.append(m)}let c=document.createElement(`p`);c.className=`plan-goal`,c.textContent=mz(t,n,r),e.replaceChildren(a,c)}var gz=[`map`,`normalMap`,`bumpMap`,`roughnessMap`,`metalnessMap`,`emissiveMap`,`aoMap`,`alphaMap`,`lightMap`,`envMap`,`displacementMap`],_z=e=>[e.color?.getHex(),e.emissive?.getHex(),e.emissiveIntensity,e.opacity,e.visible].join();function vz(e,t,n){let r=[],i=new Map,a=new Map,o=new Set(t),s=new Set,c=new Set;e.traverse(e=>r.push(e));let l=e=>[...e.position,e.quaternion.x,e.quaternion.y,e.quaternion.z,e.quaternion.w,...e.scale,e.visible,e.parent],u=e=>[e.material,e.geometry,e.count,e.instanceMatrix?.version,...Object.values(e.geometry.attributes).map(e=>e.version)],d=(e,t)=>e.length!==t.length||e.some((e,n)=>e!==t[n]);n(()=>{for(let e of r){let t=l(e),n=e.isMesh?u(e):[],r=i.get(e);if(r?(d(r.now,t)&&o.add(e),d(r.skin,n)&&s.add(e)):i.set(e,{now:t,skin:n}),!e.isMesh||Array.isArray(e.material))continue;let f=_z(e.material);a.has(e.material)?a.get(e.material)!==f&&c.add(e.material):a.set(e.material,f)}});for(let e of r)e.visible||o.add(e);return{meshes:r.filter(e=>e.isMesh&&!Array.isArray(e.material)&&!e.material.transparent&&!e.isSkinnedMesh&&!s.has(e)&&!o.has(e)),loose:o,repainted:c,altered:s}}function yz(e,t=!1){if(!(e.type!==`MeshStandardMaterial`&&e.type!==`MeshBasicMaterial`||e.vertexColors&&!t||e.wireframe)&&!gz.some(t=>e[t]))return[e.type,e.roughness,e.metalness,e.emissive?.getHex(),e.emissive?.getHex()?e.emissiveIntensity:0,e.side,e.shadowSide,e.flatShading,e.toneMapped,e.depthTest,e.depthWrite,e.blending,e.opacity,e.alphaTest,e.visible,JSON.stringify(e.defines)].join()}function bz(e,t){let n=new xr,r=new xr,i=new tr,a=e[0].o.geometry,o=0,s=0;for(let{o:t,count:n}of e)o+=t.geometry.attributes.position.count*n,s+=(t.geometry.index?.count||0)*n;let c={};for(let[e,t]of Object.entries(a.attributes))c[e]=new po(new t.array.constructor(o*t.itemSize),t.itemSize,t.normalized);t&&(c.color=new po(new Float32Array(o*3),3));let l=a.index&&new Uint32Array(s),u=0,d=0;for(let{o:a,count:o,local:s}of e){let{attributes:e,index:f}=a.geometry,p=e.position.count;for(let m=0;m<o;m++){n.copy(s),a.isInstancedMesh&&(a.getMatrixAt(m,r),n.multiply(r));let o=n.elements;for(let[t,r]of Object.entries(e)){let e=r.array,a=c[t].array,s=r.itemSize,l=u*s;if(t===`position`)for(let t=0;t<p*3;t+=3){let n=e[t],r=e[t+1],i=e[t+2];a[l+t]=o[0]*n+o[4]*r+o[8]*i+o[12],a[l+t+1]=o[1]*n+o[5]*r+o[9]*i+o[13],a[l+t+2]=o[2]*n+o[6]*r+o[10]*i+o[14]}else if(t===`normal`){let t=i.getNormalMatrix(n).elements;for(let n=0;n<p*3;n+=3){let r=e[n],i=e[n+1],o=e[n+2],s=t[0]*r+t[3]*i+t[6]*o,c=t[1]*r+t[4]*i+t[7]*o,u=t[2]*r+t[5]*i+t[8]*o,d=1/(Math.sqrt(s*s+c*c+u*u)||1);a[l+n]=s*d,a[l+n+1]=c*d,a[l+n+2]=u*d}}else a.set(e.length===p*s?e:e.subarray(0,p*s),l)}if(t){let{r:e,g:t,b:n}=a.material.color,r=c.color.array;for(let i=u*3;i<(u+p)*3;i+=3)r[i]=e,r[i+1]=t,r[i+2]=n}if(l)for(let e=0;e<f.count;e++)l[d++]=f.array[e]+u;u+=p}}let f=new ns;for(let[e,t]of Object.entries(c))f.setAttribute(e,t);return l&&f.setIndex(new po(o<65536?new Uint16Array(l):l,1)),f}function xz(e,t,n){let{meshes:r,loose:i,repainted:a,altered:o}=vz(e,t,n),s=new Map,c=new Map,l=new Set(e.children);e.updateMatrixWorld(!0);for(let e of r){if(l.has(e))continue;let t=e.parent;for(;!l.has(t)&&!i.has(t);)t=t.parent;let n=e.isInstancedMesh?e.count:1;if(e.children.length||Object.values(e.geometry.attributes).some(e=>e.isInterleavedBufferAttribute)||e.geometry.drawRange.count!==1/0||e.instanceColor||e.morphTargetInfluences||e.geometry.attributes.position.count*n>24e3)continue;let r=t.matrixWorld.clone().invert().multiply(e.matrixWorld);if(!(r.determinant()>0))continue;let o=!e.geometry.attributes.color&&!a.has(e.material)&&yz(e.material);if(o&&!s.has(o)){let t=e.material.clone();e.material.defines&&(t.defines={...e.material.defines}),t.color.set(0xffffff),t.vertexColors=!0,t.onBeforeCompile=e.material.onBeforeCompile,s.set(o,t)}let u=o?s.get(o):e.material,d=Object.entries(e.geometry.attributes).map(([e,t])=>e+t.itemSize+t.array.constructor.name+t.normalized).sort().join(),f=[t.id,u.id,d,!!e.geometry.index,e.castShadow,e.receiveShadow,e.renderOrder].join(`/`);c.has(f)||c.set(f,{owner:t,material:u,tint:o,used:[]}),c.get(f).used.push({o:e,count:n,local:r})}for(let{owner:e,material:t,tint:n,used:r}of c.values()){if(r.length<2)continue;let i=bz(r,n);for(let{o:e}of r)e.removeFromParent();let{castShadow:a,receiveShadow:o,renderOrder:s}=r[0].o,c=Object.assign(new Tc(i,t),{castShadow:a,receiveShadow:o,renderOrder:s});e.add(c)}return{repainted:a,altered:o}}function Sz(e,t,{altered:n,repainted:r}){let i=new Map,a=[],o=new xr;t.updateMatrixWorld(!0),t.traverse(e=>{let t=e.material;if(!e.isMesh||e.isSkinnedMesh||e.isBatchedMesh||Array.isArray(t)||t.transparent||n.has(e)||r.has(t))return;let{attributes:a,drawRange:o}=e.geometry,s=e.isInstancedMesh?e.count:1;if(!a.position||!a.normal||e.instanceColor||e.renderOrder||e.morphTargetInfluences||o.count!==1/0||Object.values(a).some(e=>e.isInterleavedBufferAttribute)||a.position.count*s>24e3||e.matrixWorld.determinant()<0)return;let c=yz(t,!0);if(!c)return;let l=[c,e.castShadow,e.receiveShadow].join(`/`);i.has(l)||i.set(l,[]),i.get(l).push({o:e,shape:e.isInstancedMesh?e.uuid:e.geometry.uuid})});for(let t of i.values()){if(t.length<2)continue;let n=new Map,r=0,i=0;for(let{o:e,shape:a}of t)if(!n.has(a)){let t=s(e);r+=t.attributes.position.count,i+=t.index.count,n.set(a,{geometry:t})}let o=t[0].o,c=o.material.clone();o.material.defines&&(c.defines={...o.material.defines}),c.color.set(0xffffff),c.vertexColors=!0,c.onBeforeCompile=o.material.onBeforeCompile;let l=new Cu(t.length,r,i,c);l.sortObjects=!1,l.frustumCulled=!1,l.castShadow=o.castShadow,l.receiveShadow=o.receiveShadow,l.castShadow&&(l.customDepthMaterial=new uh);for(let{o:e,shape:r}of t){let t=n.get(r);t.id??=l.addGeometry(t.geometry);let i=l.addInstance(t.id);l.setColorAt(i,e.material.color),l.setMatrixAt(i,e.matrixWorld),a.push({node:e,batch:l,id:i})}for(let{geometry:e}of n.values())e.dispose();e.add(l)}return a;function s(e){let{position:t,normal:n,color:r}=e.geometry.attributes,i=new ns().setAttribute(`position`,c(t)).setAttribute(`normal`,c(n));return i.setAttribute(`color`,r?c(r,3):new po(new Float32Array(t.count*3).fill(1),3)),i.setIndex(e.geometry.index||Array.from({length:t.count},(e,t)=>t)),e.isInstancedMesh?bz([{o:{geometry:i,isInstancedMesh:!0,getMatrixAt:(t,n)=>e.getMatrixAt(t,n)},count:e.count,local:o}]):i}function c(e,t=e.itemSize){if(e.array instanceof Float32Array&&e.itemSize===t&&!e.normalized)return e;let n=new Float32Array(e.count*t);for(let r=0;r<e.count;r++)for(let i=0;i<t;i++)n[r*t+i]=e.getComponent(r,i);return new po(n,t)}}var Cz=[1,.85,.72,.6],wz=45,Tz=.02,Ez=1/57;function eB(){let e=0,t=[],n=0,r=0,i=0,a=8,o=()=>t.sort((e,t)=>e-t)[t.length>>1],s=n=>(e=n,t=[],i=0,Cz[e]);return{get scale(){return Cz[e]},reset(){t=[],n=0,i=0},step(c){if(c<=0||c>.09||(r-=c,t.push(c),t.length<wz))return;let l=o();if(t=[],n){let t=l/n;if(n=0,t>.93)return r=60,s(e-1)}if(l>Tz)return i=0,r>0||e===Cz.length-1?void 0:(n=l,s(e+1));if(e&&l<Ez&&(i+=wz*l)>a)return a*=2,s(e-1)}}}function tB(e){let t=new Set,n=new Map;e.traverse(e=>{if(e.isMesh&&!e.isInstancedMesh)for(let n of[e.material].flat())t.add(n)}),e.traverse(e=>{if(!e.isInstancedMesh||Array.isArray(e.material))return;let r=e.instanceColor?`tint`:`plain`;n.has(e.material)||n.set(e.material,{});let i=n.get(e.material);if(!i[r]){if(t.has(e.material)||Object.keys(i).length>0){let t=Object.create(e.material);Object.defineProperty(t,"id",{value:new fs().id}),i[r]=t}else i[r]=e.material}e.material=i[r]})}function nB(e){e.traverse(e=>{if(e.isMesh)for(let t of[e.material].flat())t.transparent&&t.side===2&&(t.forceSinglePass=!0)})}function rB(e,{links:t=[],skip:n}={}){let r=[];(function e(t){t!==n&&(r.push(t),t.children.forEach(e))})(e);let i=new Map(r.map((e,t)=>[e,t])),a=r.map(t=>t===e?-1:i.get(t.parent)),o=new Float64Array(r.length*10).fill(NaN),s=new Uint8Array(r.length),c=new Uint8Array(r.length),l=t.map(e=>({...e,i:i.get(e.node),shown:1}));if(e.matrixWorldAutoUpdate=!1,t.length){let n=new Set(t.map(({node:e})=>e));(function e(t){return t.children=t.children.filter(e),t.children.length>0||t.isLight||(t.isMesh||t.isLine||t.isPoints||t.isSprite)&&!n.has(t)})(e);for(let e of n)e.children.length&&e.layers.disableAll()}return function(){for(let e=0,t=0;e<r.length;e++,t+=10){let n=r[e],i=n.position,l=n.quaternion,u=n.scale,d=a[e],f=o[t]!==i.x||o[t+1]!==i.y||o[t+2]!==i.z||o[t+3]!==l.x||o[t+4]!==l.y||o[t+5]!==l.z||o[t+6]!==l.w||o[t+7]!==u.x||o[t+8]!==u.y||o[t+9]!==u.z;s[e]=f||d>=0&&s[d]?1:0,c[e]=n.visible&&u.x!==0&&(d<0||c[d])?1:0,f&&(o[t]=i.x,o[t+1]=i.y,o[t+2]=i.z,o[t+3]=l.x,o[t+4]=l.y,o[t+5]=l.z,o[t+6]=l.w,o[t+7]=u.x,o[t+8]=u.y,o[t+9]=u.z,n.updateMatrix()),s[e]&&(d<0?n.matrixWorld.copy(n.matrix):n.matrixWorld.multiplyMatrices(r[d].matrixWorld,n.matrix),n.matrixWorldNeedsUpdate=!1)}for(let e of l){let{i:t}=e;s[t]&&e.batch.setMatrixAt(e.id,r[t].matrixWorld),e.shown!==c[t]&&e.batch.setVisibleAt(e.id,!!(e.shown=c[t]))}}}var iB=`
float hash(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5453);}
float soft(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
float cloud(vec2 p){return soft(p)*.55+soft(p*2.1+7.)*.3+soft(p*4.3+3.)*.15;}
`,aB=`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;function oB(){let e=document.createElement(`canvas`),t=e.width=e.height=1024,n=e.getContext(`2d`);n.fillStyle=`#4a3a4c`,n.fillRect(0,0,t,t),n.translate(t/2,t/2);let r=5,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<6;e++){let t=84+e*76,r=8+e*6;for(let a=0;a<r;a++){let o=(a+e%2*.5)/r*Math.PI*2,s=o+Math.PI*2/r;n.beginPath(),n.arc(0,0,t+72,o+.012,s-.012),n.arc(0,0,t+3,s-.012,o+.012,!0),n.closePath();let c=62+i()*30;n.fillStyle=`rgb(${c*1.12},${c*.88},${c*1.16})`,n.fill()}}n.strokeStyle=`#e8a84c`,n.lineWidth=9;for(let e of[236,470])n.beginPath(),n.arc(0,0,e,0,Math.PI*2),n.stroke();n.fillStyle=`#e8a84c`;let a=(e,t,r,i,a)=>{n.beginPath(),n.ellipse(e,t,r,i,a,0,Math.PI*2),n.fill()};a(-118,-22,30,46,-.4),a(-46,-98,32,50,-.1),a(46,-98,32,50,.1),a(118,-22,30,46,.4),n.beginPath(),n.moveTo(-92,110),n.bezierCurveTo(-96,40,-40,-14,0,-14),n.bezierCurveTo(40,-14,96,40,92,110),n.bezierCurveTo(84,150,36,128,0,128),n.bezierCurveTo(-36,128,-84,150,-92,110),n.fill();let o=new yd(e);return o.colorSpace=ht,o.anisotropy=4,o}function sB(){let e=new aa;e.background=new B(657174);let t={time:{value:0},flash:{value:0},accent:{value:new B(1,.6,.2)}},n=new s_(30,1,.1,60),r=new m_(0xffe2c0,2.5);r.position.set(-2.2,4.2,3.4),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-1.4,right:1.4,bottom:-1.4,top:1.4,near:.1,far:12}),r.shadow.mapSize.set(1024,1024),r.shadow.normalBias=.012,r.shadow.radius=3;let i=new m_(9417983,1.6);i.position.set(2.5,2.6,-3.4),e.add(r,r.target,i,new Sg(0xb9a6ff,7027244,1.05));let a=Array.from({length:8},(t,n)=>{let r=new d_(0xff8a3c,0,7,1.6);return r.position.set(n%2?1.9:-1.9,1,-.7),e.add(r),r}),o=new Tc(new hm(26,15),function(e){return new ih({uniforms:e,vertexShader:aB,depthWrite:!1,toneMapped:!1,fragmentShader:`
    varying vec2 vUv;uniform float time,flash;uniform vec3 accent;${iB}
    float hand(vec2 p,vec2 d,float l,float w){float t=clamp(dot(p,d),0.,l);return smoothstep(w,w*.55,length(p-d*t));}
    void main(){
      vec2 p=(vUv-.5)*vec2(41.,23.6);
      vec3 c=mix(vec3(.045,.012,.05),vec3(.012,.014,.05),vUv.y);
      // Rays turn slowly behind the moon.
      vec2 q=p-vec2(0.,1.1);float r=length(q),a=atan(q.y,q.x);
      float ray=smoothstep(.25,.9,.5+.5*sin(a*14.+time*.22))*exp(-r*.16);
      c+=accent*ray*(.20+.5*flash);
      c+=accent*exp(-r*.42)*.35;
      // The moon is a clock face.
      float disc=smoothstep(3.02,2.98,r);
      vec3 moon=mix(vec3(.93,.80,.55),vec3(.75,.50,.32),cloud(q*.9)*.8)*(1.-.35*smoothstep(1.4,3.,r));
      float tick=smoothstep(.055,.03,abs(sin(a*6.))*r*.166)*smoothstep(2.35,2.4,r)*smoothstep(2.8,2.75,r);
      float hands=max(hand(q,vec2(0.,1.),2.05,.085),hand(q,vec2(1.,0.),1.35,.12));
      moon=mix(moon,vec3(.10,.035,.07),max(tick,max(hands,smoothstep(.2,.15,r))));
      c=mix(c,moon*(.62+.25*flash),disc);
      // Smoke crosses the moon, hills close the horizon.
      float smoke=cloud(vec2(p.x*.32-time*.10,p.y*.6+time*.03));
      c=mix(c,vec3(.05,.015,.05)+accent*.05,smoothstep(.45,.85,smoke)*.75*smoothstep(4.5,-2.,p.y));
      float hill=-2.35+.9*soft(vec2(p.x*.45,1.))+.35*soft(vec2(p.x*1.3,4.));
      float roof=max(step(abs(p.x+7.2),1.5-(p.y+1.2)*1.2)*step(-1.6,p.y)*step(p.y,.05),step(abs(p.x-7.6),1.9-(p.y+1.4)*1.25)*step(-1.8,p.y)*step(p.y,.12));
      c=mix(c,vec3(.018,.008,.026),max(roof,smoothstep(.06,0.,p.y-hill)));
      c+=(vec3(.6,.65,.9)*.5+accent*.4)*flash*smoothstep(-3.,6.,p.y);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`})}(t));o.position.set(0,1.35,-13),o.renderOrder=-5;let s=new oh({map:oB(),roughness:.75}),c=new oh({color:2891824,roughness:.9}),l=new Tc(new Td(1.75,1.92,.3,64),[c,s,c]);l.position.y=-.15,l.receiveShadow=!0;let u=new Tc(new wd(16,48),new sc({color:2363436}));u.rotation.x=-Math.PI/2,u.position.y=-.31,e.add(o,u,l);let d=new pm([[.05,0],[.2,.02],[.1,.1],[.08,.55],[.3,.72],[.36,.86],[.3,.84],[0,.8]].map(([e,t])=>new R(e,t)),20),f=new oh({color:3877424,roughness:.5,metalness:.4}),p=[-1,1].map((n,r)=>{let i=new Tc(d,f);i.position.set(n*1.95,-.3,-2.2);let a=new Tc(new hm(.95,1.45),function(e,t){return new ih({uniforms:{...e,seed:{value:t}},vertexShader:aB,transparent:!0,depthWrite:!1,blending:2,toneMapped:!1,side:2,fragmentShader:`
    varying vec2 vUv;uniform float time,seed;uniform vec3 accent;${iB}
    void main(){
      vec2 p=vec2((vUv.x-.5)*2.,vUv.y);
      float n=cloud(vec2(p.x*2.2+seed,p.y*2.6-time*1.9));
      float w=(1.-p.y)*.62*smoothstep(0.,.12,p.y);
      float f=smoothstep(0.,.45,w-abs(p.x+(n-.5)*.9*p.y)+(n-.5)*.42);
      vec3 c=mix(mix(accent,vec3(1.,.25,.04),.7),vec3(1.,.83,.42),smoothstep(.35,.95,f));
      gl_FragColor=vec4(c*f*1.25,f);
      #include <colorspace_fragment>
    }`})}(t,r*13.7));return a.position.set(n*1.95,1.18,-2.2),a.renderOrder=3,e.add(i,a),a}),m=new Float32Array(390),h=new Float32Array(130);for(let e=0;e<130;e++)m.set([(Math.random()-.5)*7,Math.random()*4,-2.5+Math.random()*3.6],e*3),h[e]=Math.random();let g=new ns;g.setAttribute(`position`,new po(m,3)),g.setAttribute(`kind`,new po(h,1));let _=new gd(g,new ih({uniforms:{...t,scale:{value:400}},transparent:!0,depthWrite:!1,blending:2,toneMapped:!1,vertexShader:`attribute float kind;uniform float time,scale;varying float vLife;
      void main(){vec3 p=position;float t=fract(p.y/4.+time*(.07+.12*kind));p.y=t*4.-.2;p.x+=sin(time*(.7+kind)+kind*40.)*.25;
        vLife=smoothstep(0.,.1,t)*(1.-t)*(.6+.4*sin(time*9.*(.5+kind)+kind*70.));
        vec4 v=modelViewMatrix*vec4(p,1.);gl_PointSize=scale*(.012+.022*kind)/-v.z;gl_Position=projectionMatrix*v;}`,fragmentShader:`uniform vec3 accent;varying float vLife;
      void main(){float d=length(gl_PointCoord-.5)*2.;float a=(1.-smoothstep(.2,1.,d))*vLife;gl_FragColor=vec4(mix(vec3(1.,.55,.18),accent,.4)*a,a);
      #include <colorspace_fragment>
      }`}));_.frustumCulled=!1,e.add(_);let v=new Tc(new gm(.86,1,72),new sc({color:0xffd27a,transparent:!0,depthWrite:!1,blending:2,toneMapped:!1}));v.rotation.x=-Math.PI/2,v.position.y=.012,e.add(v);let y=1,b=0,x=new B(1,.6,.2);return{scene:e,camera:n,accent(e){x.set(e)},strike(e=1){y=0,b=e,t.flash.value=e},update(e,r,i,o){t.time.value=r,t.flash.value*=Math.exp(-e*5),t.accent.value.lerp(x,1-Math.exp(-e*7)),y=Math.min(1,y+e*1.9),v.scale.setScalar(.3+1.5*(1-(1-y)**2)),v.material.opacity=(1-y)**1.5,v.material.color.copy(t.accent.value),b*=Math.exp(-e*7);let s=o?0:b*.045,c=i?.3:.36,l=i?4.9:3.55;n.position.set(Math.sin(r*.35)*.1+Math.sin(r*71)*s,.62+Math.sin(r*83)*s,l),n.lookAt(Math.sin(r*59)*s*.5,i?c-.24:c,0),a.forEach((e,n)=>{n>3?e.intensity=0:(e.intensity=n<2?3.2+.8*Math.sin(r*11+n*5)+.5*Math.sin(r*23+n):1.6,n>1&&(e.color.copy(t.accent.value),e.position.set(n===2?-1.2:1.2,.8,-1.3)))}),p.forEach(e=>e.quaternion.copy(n.quaternion))},resize(e,t,r){n.aspect=e/t,n.updateProjectionMatrix(),_.material.uniforms.scale.value=t*r}}}function cB({step:e,bar:t,voices:n,bass:r,chords:i=[],pattern:a=[]}){let o=[],s=(e,...t)=>(o[e]??=[]).push(t),c=0;for(let e of n){let n=0;for(let[t,r]of e)t&&s(n,t,r,`tune`),n+=r;c=Math.max(c,Math.ceil(n/t)*t)}for(let e=0;e*t<c;e++){r[e]&&s(e*t,r[e],t,`bass`);for(let n of a)for(let r of i[e]||[])s(e*t+n,r,2,`chord`)}return{step:e,length:c,at:o}}var lB=e=>e.trim().split(/\s+/).map(e=>e.split(`:`).map(Number)),uB=(e,t)=>({step:e,length:t,at:[]}),dB=[52,55,60],fB=[53,57,60],pB=[50,55,59],mB=cB({step:.2,bar:12,pattern:[4,8],voices:[lB(`67:3 69:1 67:2 64:6  67:3 69:1 67:2 64:6  74:4 74:2 71:6  72:4 72:2 67:6
    69:4 69:2 72:3 71:1 69:2  67:3 69:1 67:2 64:6  69:4 69:2 72:3 71:1 69:2  67:3 69:1 67:2 64:6
    74:4 74:2 77:3 74:1 71:2  72:6 76:6  72:3 67:1 64:2 67:3 65:1 62:2  60:12`)],bass:[48,48,43,48,41,48,41,48,43,48,43,48],chords:[dB,dB,pB,dB,fB,dB,fB,dB,pB,dB,[55],dB]}),hB=[[70,2],[69,1],[70,1],[67,2]],gB=cB({step:.21,bar:6,voices:[Array.from({length:20},()=>hB).flat(),lB(`0:72 74:4 72:2 70:6 72:4 70:2 69:6 70:4 69:2 67:6 66:4 69:2 67:6`)],bass:[0,0,0,0,55,53,51,50,55,53,51,50,43,43,48,50,51,48,50,43]}),_B=[mB,uB(.2,70),gB,uB(.2,70)],vB=[cB({step:.15,bar:8,pattern:[2,6],voices:[lB(`76:2 76:2 76:4  76:2 76:2 76:4  76:2 79:2 72:3 74:1  76:8
    77:2 77:2 77:3 77:1  77:2 76:2 76:2 76:1 76:1  76:2 74:2 74:2 76:2  74:4 79:4
    76:2 76:2 76:4  76:2 76:2 76:4  76:2 79:2 72:3 74:1  76:8
    77:2 77:2 77:3 77:1  77:2 76:2 76:2 76:1 76:1  79:2 79:2 77:2 74:2  72:8`)],bass:[48,48,48,48,41,48,50,43,48,48,48,48,41,48,43,48],chords:[dB,dB,dB,dB,fB,dB,pB,pB,dB,dB,dB,dB,fB,dB,pB,dB]})],yB=Array.from({length:256},()=>[]),bB=[31,31,27,29,31,34,27,26];yB[0].push([`gong`]);for(let e=0;e<yB.length;e++){let t=e%16,n=e>>4,r=bB[n%bB.length],i=n%4==3&&t>11;if((t%4==0||n%2&&t===14)&&yB[e].push([`kick`]),(t===4||t===12||i)&&yB[e].push([`snare`]),n>1&&t%2&&yB[e].push([`hat`]),t%4!=1&&yB[e].push([`bass`,t%8==6?r+12:r,t%4==0?1.8:.9]),n>7&&[0,6,12].includes(t))for(let t of[24,31,36])yB[e].push([`stab`,r+t,2])}function xB(e,t,n,r){for(let i=e,a=0;i<t;a++){let[e,t]=hB[a%hB.length];yB[i].push([`bell`,e+r,t*n]),i+=t*n}}xB(64,160,2,0),xB(160,256,1,12);var SB,CB,wB,TB,EB=!1,eV;function tV(){if(window.AudioContext){if(!SB){SB=eV||new AudioContext,CB=SB.createGain(),CB.gain.value=EB?0:.32,CB.connect(SB.destination),wB=SB.createBuffer(1,SB.sampleRate,SB.sampleRate);let e=wB.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}SB.state===`suspended`&&SB.resume().catch(()=>{})}}function nV(){let e=SB.createGain();e.gain.value=0,e.connect(CB);function t(t,n,r){let i=SB.createBufferSource(),a=SB.createBiquadFilter(),o=SB.createGain();return i.buffer=wB,i.loop=!0,a.type=t,a.frequency.value=n,a.Q.value=r,o.gain.value=0,i.connect(a).connect(o).connect(e),i.start(0,Math.random()*.8),{gain:o.gain,filter:a}}let n=SB.createGain();n.gain.value=1,n.connect(e);let r=t(`bandpass`,430,1.4),i=SB.createOscillator(),a=SB.createGain();i.frequency.value=.13,a.gain.value=170,i.connect(a).connect(r.filter.frequency),i.start();let o=SB.createOscillator(),s=SB.createBiquadFilter(),c=SB.createGain(),l=SB.createGain(),u=SB.createOscillator(),d=SB.createGain();return o.type=`sawtooth`,o.frequency.value=27,s.type=`lowpass`,s.frequency.value=240,c.gain.value=.62,u.frequency.value=.72,d.gain.value=.34,l.gain.value=0,u.connect(d).connect(c.gain),o.connect(s).connect(c).connect(l).connect(e),o.start(),u.start(),{bus:e,music:n,fire:t(`lowpass`,330,.4),wind:r,purr:l,beat:0,at:0,crackle:0,snore:0,resting:!0}}var rV=(e,t,n=.5)=>e.setTargetAtTime(t,SB.currentTime,n);function iV(){TB&&(TB.resting=!0,rV(TB.bus.gain,0,.08))}function aV(e,t,n,r,i=`triangle`){let a=SB.createOscillator(),o=SB.createGain();a.type=i,a.frequency.value=440*2**((e-69)/12),o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(r,t+.008),o.gain.exponentialRampToValueAtTime(1e-4,t+n),a.connect(o).connect(TB.music),a.start(t),a.stop(t+n+.01)}function oV(e){let t=SB.currentTime;for(TB.rush!==e&&(TB.rush=e,TB.beat=0),TB.at<t&&(TB.at=t+.06);TB.at<t+.22;){let t=e?vB:_B,n=TB.beat,r=0;for(;n>=t[r].length;)n-=t[r].length,r=(r+1)%t.length;let i=t[r];for(let[t,r,a]of i.at[n]||[]){let n=r*i.step;if(a===`bass`)aV(t,TB.at,Math.min(1.5,n*1.1),.085);else if(a===`chord`)aV(t,TB.at,Math.min(.9,n*1.4),.016);else{let r=e?.3:Math.max(.9,n*1.5);aV(t,TB.at,r,e?.06:.052,`sine`),aV(t+12,TB.at,r*.6,e?.022:.014,`sine`),aV(t+31,TB.at,.12,.005,`sine`)}}TB.beat++,TB.at+=i.step}}var sV;function cV(e){if(!e){if(!sV)return;let{bus:e}=sV;rV(e.gain,0,.12),setTimeout(()=>e.disconnect(),900),sV=null;return}if(!SB||EB||SB.state!==`running`)return;if(!sV){let e=SB.createGain(),t=SB.createWaveShaper(),n=SB.createBiquadFilter(),r=SB.createGain();e.gain.value=1.35,t.curve=Float32Array.from({length:257},(e,t)=>Math.tanh((t/128-1)*3.4)),n.type=`lowpass`,n.frequency.value=950,n.Q.value=3,r.gain.value=.34,t.connect(n).connect(r).connect(e),e.connect(CB),sV={bus:e,dirt:t,tone:n,beat:0,at:0}}let t=SB.currentTime,n=.1136;for(sV.at<t&&(sV.at=t+.05);sV.at<t+.2;){let e=sV.at,t=sV.beat%yB.length;for(let[r,i,a]of yB[t]){if(r===`kick`&&uV(`sine`,150,38,.26,.95,e),r===`snare`&&(uV(`noise`,1900,900,.17,.62,e),uV(`triangle`,210,120,.11,.35,e)),r===`hat`&&uV(`noise`,7800,6800,.045,.2,e),r===`gong`){for(let[t,n]of[[98,.32],[147,.2],[233,.15],[311,.1],[523,.05]])uV(`sine`,t,t*.985,2.6,n,e);uV(`noise`,900,300,1.3,.3,e)}r===`bass`&&uV(`sawtooth`,lV(i),lV(i),a*n,.5,e,sV.dirt),r===`bell`&&(uV(`square`,lV(i),lV(i),a*n*1.5,.075,e),uV(`sine`,lV(i+12),lV(i+12),a*n*2.2,.12,e)),r===`stab`&&uV(`sawtooth`,lV(i),lV(i)*.995,a*n,.085,e)}sV.tone.frequency.setTargetAtTime(700+900*(.5-.5*Math.cos(sV.beat/64*Math.PI*2)),e,.05),sV.beat++,sV.at+=n}}var lV=e=>440*2**((e-69)/12);function uV(e,t,n,r,i,a,o=sV.bus){let s=e===`noise`?SB.createBufferSource():SB.createOscillator(),c=SB.createGain();if(e===`noise`){s.buffer=wB;let e=SB.createBiquadFilter();e.type=`bandpass`,e.Q.value=.8,e.frequency.setValueAtTime(t,a),e.frequency.exponentialRampToValueAtTime(n,a+r),s.connect(e).connect(c)}else s.type=e,s.frequency.setValueAtTime(t,a),s.frequency.exponentialRampToValueAtTime(n,a+r),s.connect(c);c.gain.setValueAtTime(0,a),c.gain.linearRampToValueAtTime(i,a+.004),c.gain.exponentialRampToValueAtTime(1e-4,a+r),c.connect(o),s.start(a,e===`noise`?Math.random()*.5:0),s.stop(a+r+.02)}function dV({fire:e,outside:t,asleep:n,purr:r,rush:i}){if(!SB||EB||SB.state!==`running`)return;TB??=nV();let a=SB.currentTime;TB.resting&&(TB.resting=!1,TB.mood=``,rV(TB.bus.gain,1,.3));let o=Math.max(0,1-e/9),s=[Math.round(o*12),t,r,i].join();s!==TB.mood&&(TB.mood=s,rV(TB.fire.gain,o*.34),rV(TB.wind.gain,t?.42:.06,.8),rV(TB.purr.gain,r?.3:0,r?.9:.12),rV(TB.music.gain,r?.55:1)),o>.1&&a>TB.crackle&&(TB.crackle=a+.05+Math.random()*.5,gV(1500+Math.random()*2600,700,.03+Math.random()*.04,o*(.05+Math.random()*.2),0,`noise`)),n&&a>TB.snore&&(TB.snore=a+3.8,gV(210,330,1.25,.24,.1,`noise`),gV(620,300,1.1,.09,1.75,`noise`)),oV(i)}function fV(e){if(!SB||EB)return;let t=.9+Math.random()*.25;e===`snow`?(gV(1500*t,520,.1,.17,0,`noise`),gV(2600*t,1300,.05,.07,.035,`noise`)):e===`tile`?gV(1900*t,900,.035,.12,0,`noise`):e===`wood`?gV(520*t,190,.05,.2,0,`noise`):gV(260*t,140,.06,.15,0,`noise`)}var pV;function mV(){pV&&=(pV.gain.setTargetAtTime(0,SB.currentTime,.012),null)}function hV(e,t,n=0){if(mV(),!SB||EB)return;let r=SB.currentTime+.19;(pV=SB.createGain()).connect(CB);function i(t,n,i,a,o,s=!1){let c=r+n,l=SB.createGain(),u=SB.createStereoPanner();u.pan.value=t?.26:-.26,l.connect(u).connect(pV);let d=s?.93:1.04;l.gain.setValueAtTime(0,c),l.gain.linearRampToValueAtTime(d,c+i*.21),l.gain.linearRampToValueAtTime(d*.73,c+i*.56),l.gain.exponentialRampToValueAtTime(1e-4,c+i);let f=s?SB.createBufferSource():SB.createOscillator();if(s)f.buffer=wB,f.loop=!0;else{let e=t?171:112,n=new Float32Array(24);for(let e=1;e<n.length;e++)n[e]=1/e**1.3;f.setPeriodicWave(SB.createPeriodicWave(new Float32Array(n.length),n)),f.frequency.setValueAtTime(e*a,c),f.frequency.exponentialRampToValueAtTime(e*a*1.1,c+.06),f.frequency.exponentialRampToValueAtTime(e*o,c+i*.86)}let p=e===`wake`,m=s?[[3500,2150,1.8],[6200,4600,3]]:[[p?620:290,p?430:235,1.3],[p?1350:880,680,3],[2430,2110,5]];for(let[e,t,n]of m){let r=SB.createBiquadFilter();r.type=`bandpass`,r.Q.value=n,r.frequency.setValueAtTime(e,c),r.frequency.exponentialRampToValueAtTime(t,c+i*.87),f.connect(r).connect(l)}f.start(c),f.stop(c+i+.01)}e===`shush`?(i(t,0,n===2?1.12:.64,1,1,!0),n===4&&i(t,.56,.63,1,1,!0)):e===`mumble`?(i(t,0,.49,.93,1.16),i(t,.36,.33,1.1,.95),i(t,.57,n===3?.8:.51,1.06,.68)):e===`wake`&&(i(0,.35,.54,1.17,1.84),i(1,1.54,.34,1.21,1.57),i(1,1.79,.61,1.53,.92))}function gV(e,t,n,r,i=0,a=`sine`){let o=SB.currentTime+i,s=SB.createGain(),c=a===`noise`?SB.createBufferSource():SB.createOscillator();if(a===`noise`){c.buffer=wB;let r=SB.createBiquadFilter();r.type=`bandpass`,r.frequency.setValueAtTime(e,o),r.frequency.exponentialRampToValueAtTime(t,o+n),c.connect(r).connect(s)}else c.type=a,c.frequency.setValueAtTime(e,o),c.frequency.exponentialRampToValueAtTime(t,o+n),c.connect(s);s.connect(CB),s.gain.setValueAtTime(0,o),s.gain.linearRampToValueAtTime(r,o+.009),s.gain.exponentialRampToValueAtTime(1e-4,o+n),c.start(o),c.stop(o+n+.01)}var _V;function vV(e,t,n=1){if(SB&&!EB)switch(e){case`jump`:gV(200,460,.19,.18);break;case`land`:gV(108,43,.23,.43),gV(730,200,.22,.33,0,`noise`);break;case`swipe`:gV(2300,490,.24,.55,0,`noise`);break;case`climb`:for(let e=0;e<7;e++)gV(1700,360,.19,.3,e*.19,`noise`);break;case`litter`:gV(520,300,.12,.2,0,`noise`);break;case`dig`:for(let e=0;e<3;e++)gV(3100-e*420,1100,.09,.3,e*.05,`noise`);break;case`drink`:gV(230,430,.17,.14);break;case`lap`:gV(900,2300,.05,.26,0,`noise`),gV(620,980,.07,.12,.02),gV(1500,700,.06,.13,.06,`noise`);break;case`creak`:for(let e=0;e<5;e++)gV(410+e*34,360+e*52,.09,.05,e*.085,`sawtooth`);break;case`slam`:gV(150,38,.34,1),gV(1250,170,.16,1.1,0,`noise`),gV(290,170,.1,.4,.1),gV(900,240,.07,.4,.1,`noise`),gV(300,190,.07,.2,.21);break;case`hiss`:_V&&rV(_V.gain,0,.02);for(let[e,t,n]of[[5200,3900,.62],[8300,6100,.5],[2600,2100,.2]])gV(e,t,.95,n,.03,`noise`),gV(e*1.08,t,.5,n*.6,.12,`noise`);gV(330,210,.3,.05,.02,`sawtooth`);break;case`zoomies`:gV(300,3400,.55,.5,0,`noise`),gV(392,1568,.42,.16),gV(784,2093,.4,.1,.12);break;case`tick`:gV(1320,1320,.07,.2);break;case`tv`:gV(740,740,.2,.17),gV(988,988,.22,.17,.1);break;case`break`:{let e=[`dish`,`tv`,`glass`,`cherub`,`seraph`,`jar`,`lamp`,`tea`,`tumbler`,`plant`].includes(t);gV(e?4150:770,155,e?.46:.93,.94,0,`noise`),gV(140,32,.41,t===`tree`?.9:.35);for(let t=0;t<(e?13:6);t++){let t=e?1300+Math.random()*3200:430+Math.random()*440;gV(t,t*.96,.12+Math.random()*.38,.12,Math.random()*.29,`triangle`)}if(t===`duck`&&(gV(980,1750,.11,.34),gV(1650,760,.2,.3,.12)),t===`paper`)for(let e=0;e<9;e++)gV(1500+e*120,800,.07,.16,e*.07,`noise`);let r=2**([0,2,4,7,9][n-1]/12);gV(1046*r,1046*r,.38,.15,.15),gV(1568*r,1568*r,.52,.11,.235);break}case`meow`:{let e=440+Math.random()*60;(_V=SB.createGain()).connect(CB);for(let t of[1,2,3,4,5]){let n=SB.createOscillator(),r=SB.createGain(),i=SB.currentTime;n.frequency.setValueAtTime(e*t*.77,i),n.frequency.exponentialRampToValueAtTime(e*t*1.35,i+.14),n.frequency.exponentialRampToValueAtTime(e*t*1.18,i+.31),n.frequency.exponentialRampToValueAtTime(e*t*.74,i+.56),r.gain.setValueAtTime(0,i),r.gain.linearRampToValueAtTime(.31/t,i+.12),r.gain.linearRampToValueAtTime(.19/t,i+.3),r.gain.exponentialRampToValueAtTime(1e-4,i+.59),n.connect(r).connect(_V),n.start(i),n.stop(i+.6)}break}case`select`:gV(520,1040,.09,.2,0,`square`),gV(3e3,900,.12,.3,0,`noise`);break;case`thump`:gV(120,34,.5,.9),gV(900,160,.3,.7,0,`noise`);break;case`announce`:for(let e=0;e<4;e++)gV(82,36,.7,.55*.5**e,e*.21),gV(420,130,.5,.3*.5**e,e*.21,`noise`);break;case`fight`:gV(98,97,2.2,.5),gV(147,145,1.9,.32),gV(233,231,1.5,.22),gV(1400,260,1.1,.7,0,`noise`),gV(60,28,1.2,.9);break;case`win`:[523,659,784,1046,1318,1568].forEach((e,t)=>gV(e,e,.98,.18,t*.115))}}var yV=matchMedia(`(prefers-reduced-motion:reduce)`),bV=e=>document.getElementById(e);function xV({renderer:e,detail:t,borrow:n,choose:r}){let i=bV(`fighters`),a=bV(`roster`),o=new Map,s,c=!1,l=0,u=0,d=1,f=0,p=0,m=0,h=``,g=0,_=new s_(15,1,.1,20);Sw.forEach((e,t)=>{let n=document.createElement(`button`);n.className=`fighter`,n.id=`cat-`+e.id,n.style.setProperty(`--accent`,e.accent),n.setAttribute(`aria-label`,e.name+`, `+e.title),n.innerHTML=`<i><canvas width="220" height="220"></canvas></i><b>`+e.name+`</b>`,n.onclick=()=>t===l?E():T(t),a.append(n)});let v=bV(`stats`),y=(e,t)=>{e.classList.remove(t),e.offsetWidth,e.classList.add(t)};function b(){if(!s)return;let t=e.getSize(new R);s.resize(t.x,t.y,e.getPixelRatio())}async function x(e){if(!o.has(e)){let n=g,r=await uD({detail:t,kind:e});if(n!==g||o.has(e)){r.dispose();return}S(e,r)}return o.get(e)}function S(e,t){o.set(e,t),t.root.visible=!1,t.root.position.set(0,0,0),t.root.rotation.y=0,s.scene.add(t.root),C(e,t)}function C(t,n){let r=e.domElement,i=e.getPixelRatio(),a=Math.floor(Math.min(r.width,r.height)/i),c=[...o.values()].map(e=>e.root.visible);for(let e of o.values())e.root.visible=e===n;n.root.rotation.y=.42,n.update(.016,{...w,time:0}),n.update(.5,{...w,time:.75}),_.position.set(0,.5,2.35),_.lookAt(.13,.47-iT[t].build.low,.25),e.setViewport(0,0,a,a),e.render(s.scene,_);let l=e.getSize(new R);e.setViewport(0,0,l.x,l.y);let u=bV(`cat-`+t).querySelector(`canvas`),d=a*i;u.getContext(`2d`).drawImage(r,0,r.height-d,d,d,0,0,u.width,u.height),[...o.values()].forEach((e,t)=>{e.root.visible=c[t]})}let w={speed:0,vy:0,airborne:!1,climb:!1,swipe:0,dig:0};function T(e,t=!1){if(f)return;l=(e+Sw.length)%Sw.length;let n=Sw[l];h=n.id,[...a.children].forEach((e,t)=>{e.classList.toggle(`on`,t===l),e.setAttribute(`aria-pressed`,t===l)}),i.style.setProperty(`--accent`,n.accent),s.accent(n.accent),bV(`fighterName`).textContent=n.name,bV(`fighterName`).dataset.name=n.name,bV(`fighterTitle`).textContent=n.title,bV(`fighterAbout`).textContent=n.about,bV(`fight`).firstElementChild.textContent=`Play as `+n.name,v.innerHTML=Object.entries(n.stats).map(([e,t])=>`<div role="img" aria-label="`+e+` `+t+` of 5"><span>`+e+`</span><u>`+`<i></i>`.repeat(t)+`<s></s>`.repeat(5-t)+`</u></div>`).join(``),y(bV(`fighterCard`),`slam`),y(v,`slam`),t||vV(`select`),vV(`announce`),x(n.id).then(e=>{if(e&&h===n.id){for(let t of o.values())t.root.visible=t===e;d=0,p=m=0,u=Math.max(u,.01)}})}function E(){!f&&o.has(Sw[l].id)&&(f=.001,s.strike(1.6),vV(`fight`),vV(`announce`),i.classList.add(`finish`))}function D(e){let t=o.get(e);g++,cV(!1);for(let e of o.values())e!==t&&(s.scene.remove(e.root),e.dispose());o.clear(),c=!1,f=0,i.classList.remove(`finish`),bV(`hud`).classList.remove(`away`),i.open&&i.close(),t.root.visible=!0,r(e,t)}let O;return bV(`fight`).onclick=E,bV(`prevCat`).onclick=()=>T(l-1),bV(`nextCat`).onclick=()=>T(l+1),i.oncancel=e=>{e.preventDefault(),f||D(O)},i.addEventListener(`keydown`,e=>{let t={ArrowLeft:-1,KeyA:-1,ArrowRight:1,KeyD:1}[e.code];tV(),t&&!e.repeat&&(e.preventDefault(),T(l+t)),e.code!==`Space`&&e.code!==`Enter`&&e.code!==`KeyE`||e.repeat||(e.preventDefault(),E())}),{begin:function(e){c||(s??=sB(),c=!0,O=e,u=0,b(),bV(`hud`).classList.add(`away`),i.showModal(),S(e,n()),T(Sw.findIndex(t=>t.id===e),!0),bV(`fight`).focus({preventScroll:!0}),(async()=>{let e=g;for(let t of Sw){if(await new Promise(e=>setTimeout(e,250)),e!==g)return;await x(t.id)}})())},frame:function(t){u+=t;let n=o.get(Sw[l].id);if(n&&n.root.visible){let e=d;d=Math.min(1,d+t*2.6);let r=d<1?1.5*(1-d*d):0;e<1&&d===1&&(s.strike(),vV(`thump`)),p+=t;let i=p%4.2,a=i>2.6&&i<3.4?(i-2.6)%.4/.4:0;f&&(f+=t);let o=f>.12&&f<.62?(f-.12)/.5:0;m+=((f?0:.42*Math.sin(p*.55+.9))-m)*(1-Math.exp(-t*3)),n.root.rotation.y=.14+m,n.root.position.y=r+(o?.34*Math.sin(o*Math.PI):0),n.update(t,{...w,time:u,airborne:r>.02||o>0,vy:r>.02?-3:o?2.4*(1-2*o):0,swipe:f?o:a})}s.update(t,u,s.camera.aspect<1,yV.matches),cV(!0),e.render(s.scene,s.camera),f>1.35&&D(Sw[l].id)},resize:b,get open(){return c}}}var SV=.9,CV=1.5,wV=.11,TV=.26,EV=.1;function eH(){let e=!1,t=!1,n=0,r=SV,i=0,a=0,o={get charge(){return t?1:Math.max(0,(n-EV)/.35)},get hissing(){return t},get amount(){return a*a*(3-2*a)},press(){e=!0,t=!1,n=0},release(){e=t=!1,n=0},reset(){o.release(),r=SV,i=a=0},step(o,s=!0){r+=o,i=Math.max(0,i-o);let c=!1;return s?e&&!t&&!i&&(n+=o)>=.45&&(c=t=!0,r=0,i=CV):(r=SV,t||(n=0)),a=r<.64?Math.min(1,a+o/wV):Math.max(0,a-o/(s?TV:wV)),c}};return o}var tH=e=>document.getElementById(e),nH=matchMedia(`(pointer:coarse)`).matches,rH=tH(`loader`),iH=tH(`pauseMenu`),aH=tH(`atlas`),oH=new Set,sH={jump:!1,action:!1},cH=0,lH=0,uH=.48,dH=1,fH=0,pH,mH;function hH(e){let t=new sc({color:0xffd989,depthFunc:6,depthWrite:!1,toneMapped:!1}),n=e.getObjectByName(`skin`);(0,n.userData.bend)(t,e=>{e.vertexShader=e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
mvPosition.z+=.055;gl_Position=projectionMatrix*mvPosition;`)}),e.traverse(e=>{e.isGroup&&(e.renderOrder=10)});let r=new Tc(n.geometry,t);return r.renderOrder=-1,r.onBeforeRender=n.onBeforeRender,e.add(r),t}function gH(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,1,32,32,32);n.addColorStop(0,`#000000da`),n.addColorStop(1,`#00000000`),t.fillStyle=n,t.fillRect(0,0,64,64),t.setTransform(.42,0,0,.52,32,32);let r=t.createRadialGradient(0,0,8,0,0,32);r.addColorStop(0,`#00000088`),r.addColorStop(1,`#00000000`),t.fillStyle=r,t.fillRect(-32,-32,64,64);let i=new Tc(new hm(.82,1.3),new sc({map:new yd(e),depthWrite:!1,blending:5}));return i.renderOrder=5,i.rotation.order=`YXZ`,i.rotation.x=-Math.PI/2,i}function _H(e){let t=new _3({canvas:tH(`world`),antialias:!0,powerPreference:`high-performance`});t.toneMapping=4,t.toneMappingExposure=1.02,t.shadowMap.enabled=!0,t.shadowMap.type=1;let n=new aa;n.background=new B(857391);let r=new s_(34,1,.1,65),i=new m_(6790399,1.52);i.position.set(-3,6,-5),i.castShadow=!0,Object.assign(i.shadow.camera,{left:-7,right:7,bottom:-7,top:7,near:.1,far:20});let a=nH?1024:2048;i.shadow.mapSize.set(a,a),i.shadow.normalBias=.018,i.shadow.bias=-2e-4,i.shadow.radius=3;let o=new m_(0xb3c3ff,.5);o.position.set(4,4,3),n.add(i,i.target,o,new Sg(9416703,8482712,.91));function s(){r.aspect=innerWidth/innerHeight,r.updateProjectionMatrix(),t.setPixelRatio(e.scale*Math.min(devicePixelRatio,1.75,Math.sqrt(235e4/(innerWidth*innerHeight)))),t.setSize(innerWidth,innerHeight,!1)}return window.addEventListener(`resize`,s),s(),{renderer:t,scene:n,camera:r,key:i,resize:s}}async function vH(e){{let e=d1.lights_fragment_begin;e.includes(`if ( directLight.visible ) RE_Direct`)||(d1.lights_fragment_begin=e.replace(`RE_Direct( directLight`,`if ( directLight.visible ) RE_Direct( directLight`))}let t=eB(),{scene:n,renderer:r,camera:i,key:a,resize:o}=_H(t),s=n6();await e(65);let c=ib(s.gardenWall),l=nH?`low`:`high`,u=Tw(),d=!u;u??=Sw[0].id;let f=await uD({detail:l,kind:u}),p=hH(f.root),m=gH(),h=xR(n,i),g=bR(),_=bL();_.root.position.set(wP.x,0,wP.z),_.root.rotation.y=wP.yaw||0,s.root.add(c.root,_.root),n.add(m,f.root,g.root);let v={living:s,kitchen:tk(),garden:fA()};await e(72),v.study=lk(),v.bathroom=hM(),v.bedroom=function(){let e=dP(),t=cN();return e.root.add(t.root),{...e,owners:t}}();let{root:y,update:b}=rI(n,v,hI()),x=`living`,S;function C(e){clearTimeout(S),tH(`notice`).textContent=e,tH(`notice`).hidden=!1,S=setTimeout(()=>tH(`notice`).hidden=!0,4800)}function w(e=!1){mV();let t=A.area;x=t,tH(`map`).lastElementChild.textContent=_P[t],tH(`notice`).hidden=!0,tH(`map`).classList.remove(`new`),e||(h.reset(),ye())}let T=c.items.map(({mesh:e,id:t,radius:n,color:r,name:i})=>({x:e.position.x,z:e.position.z,id:t,radius:n,color:r,name:i})),E=Sz(n,y,xz(y,new Set(c.items.map(e=>e.mesh)),function(e){let t=pF([],{zoomies:!0}),n=new z,r={...t,unlocked:()=>!1,passable:()=>!1},i=[[`idle`,-1],[`mumble`,0],[`shush`,1],[`mumble`,1],[`shush`,0],[`wake`,0],[`wake`,1]];[0,.001,.12,.3,.5,.7,.9,1].forEach((a,o)=>{for(let e of Object.values(t.states))for(let t of Object.keys(e))e[t]=a;Object.keys(_P).forEach((s,l)=>{let[u,d]=i[(o+l)%i.length],f=o*1.37+l*.61,p=[`off`,`on`,`broken`][(o+l)%3],m=[.1,.4,.8,1.3,1.9,2.6,3.5,5][(o*3+l)%8];Object.assign(t,{area:s,time:f}),t.state.tv=p,Object.assign(t.owners,{kind:u,speaker:d,elapsed:m,awake:u===`wake`}),Object.assign(r,{area:s,time:f}),Object.assign(t.toilet,{t:o%2?a:0,cooldown:o%2?0:a*20});let h=hD(s,(l-2)*1.5,(o-3.5)*.9);b(o%2?t:r,n.set(h.x,0,h.z),o+l),c.update(f,t.state),_.update(f,{t:o%2?a:0,cooldown:o%2?0:a*60,total:60,active:l%2==0}),e()})})}));tB(n),nB(n);let D=rB(y,{links:E}),O=rB(n,{skip:y}),k=()=>{D(),O()},A=pF(T),j=ER(A),M=tz(),N=A,P=``;function ee(e=!1,t=!1){A.zoomies||(j.write(A,e,t),P!==j.warning&&(P=j.warning)&&C(P))}let F=new z(0,1.05,.08),te=F.clone(),ne=tH(`score`),re=tH(`count`),ie=tH(`hint`),ae=0,oe=0,se=0,ce=!1,le=-1,ue=A.owners.awake,de=0,fe=0,pe,me=eH();function he(e){let t=f.root.position,n=uH,r=i.aspect<1,a=r?.28:cF((dH-.37)*1.58,0,1.06);te.set(t.x-Math.sin(n)*a+.32*Math.cos(n)*a,.57+.45*a+t.y*(1-.46*a),t.z-Math.cos(n)*a-.32*Math.sin(n)*a),e||F.copy(te),F.lerp(te,1-Math.exp(-e*5.7));let o=dH*(r?9.8:11.32),s=cF((r?.72:.54)+fH,.14,1.12);i.position.set(Math.sin(n)*Math.cos(s),Math.sin(s),Math.cos(n)*Math.cos(s)),i.position.multiplyScalar(o).add(F),i.lookAt(F),A.owners.awake&&!ue&&xF(i,F,A.owners.elapsed),i.updateMatrixWorld()}function ge(e){let t=A.cat;x!==A.area&&w(A.events.some(e=>e.type===`travel`&&e.walking));let o=hD(x,t.x,t.z);f.root.position.set(o.x,t.y,o.z),f.root.rotation.y=t.yaw+mD[x].yaw,a.target.position.set(o.x,0,o.z),a.position.set(o.x-3,6,o.z-5),he(e),b(A,f.root.position,uH),SF(A,v[x],i),c.update(A.time,A.state),_.update(A.time,{...A.litter,total:60,active:!A.zoomies}),c.items.forEach(({mesh:e},t)=>{let n=A.items[t];e.visible=!n.broken,e.position.set(n.x,n.y,n.z),e.rotation.z=n.angle,e.rotation.x=n.angle*.62}),me.step(e,!t.climb&&!t.dig&&!t.drink)&&(vV(`hiss`),pe?.remove(),rt(`Hisss!`)),at(),f.update(e,{...t,time:A.time,hiss:me.amount}),p.visible=!t.drink&&(x!==`living`||t.y>.4||Math.hypot(t.x-wP.x,t.z-wP.z)>1.25);let s=t.floor??0;m.position.set(o.x,s+.031,o.z),m.rotation.y=f.root.rotation.y,m.material.opacity=t.climb?0:1/(1+(t.y-s)*2),h.update(e),g.update(e,{x:o.x,y:t.y,z:o.z,yaw:f.root.rotation.y,speed:t.speed,airborne:t.airborne,active:A.zoomies&&A.started&&!A.finished});let l=!1;for(let e of A.events)vV(e.type,e.kind,e.multiplier),e.type===`voice`&&(tH(`notice`).hidden=!0,hV(e.kind,e.speaker,e.variation)),e.type===`zoomies`&&(l=!0),e.type===`hiss`&&rt(`Hisss!`),e.type===`break`&&h.burst({...e,...hD(e.area,e.x,e.z)}),e.type===`unlock`&&!A.zoomies&&(tH(`map`).classList.add(`new`),C({kitchen:`Kitchen and bathroom open! Walk through the door on the right.`,garden:`Window open! Walk through to the garden.`,study:`Study open! Follow the Study rug.`,bedroom:`Bedroom open! Follow the Bedroom arrows.`}[e.area])),e.type===`locked`&&C(A.zoomies?`Break the window first!`:we(e.area)),e.type===`travel`&&!A.zoomies&&C(Te());if(ee(A.events.some(e=>[`break`,`travel`,`tv`,`land`].includes(e.type))),A.events.length=0,l)return Ce();let u=A.context(),d=!u&&!bF(A)&&A.cat.speed<.25&&A.landing(),y=!u&&!d&&!t.drink,S=(e,t,n)=>y&&t()&&e.cooldown>0&&n+Math.ceil(e.cooldown)+` s`,T=S(A.litter,A.nearLitter,`Litter box ready in `)||S(A.toilet,A.nearToilet,`Lid opens in `),E=u?.label||d&&`Jump to `+d.name||T;ie.hidden=!E,E&&ie.lastElementChild.textContent!==E&&(ie.firstElementChild.textContent=u?`E`:`Space`,ie.firstElementChild.hidden=!!T,ie.lastElementChild.textContent=E);let D=u?u.label.split(` `)[0]:`Swat`,O=tH(`action`).lastElementChild;O.textContent!==D&&(O.textContent=D),ne.textContent!==String(A.score)&&(ne.textContent=A.score);let j=A.count+` / `+A.total;re.textContent!==j&&(re.textContent=j),_e(),ve(e),A.finished&&!se&&(se=A.time),k(),r.render(n,i)}function _e(){let{combo:e}=A,t=tH(`timer`),n=tH(`combo`);if(t.hidden=!A.zoomies,A.zoomies){let e=Math.ceil(A.clock),n=Math.floor(e/60)+`:`+String(e%60).padStart(2,`0`);t.textContent!==n&&(t.textContent=n),t.classList.toggle(`late`,e<=10)}if(n.hidden=e.left<=0||A.finished||bF(A),n.hidden)return;let r=`×`+Math.min(5,e.chain+1),i=n.querySelector(`b`);i.textContent!==r&&(i.textContent=r),n.querySelector(`u`).style.transform=`scaleX(`+(e.left/5).toFixed(3)+`)`}function ve(e){let t=A.cat;fe=t.speed>.1||t.airborne||t.climb||t.drink||me.amount?0:fe+e,t.airborne||t.climb?de=0:de+=t.speed*e,de>(t.speed>4?.74:.44)&&(de=0,fV(t.y>0?`soft`:{garden:`snow`,kitchen:`tile`,bathroom:`tile`}[A.area]||`wood`)),dV({fire:A.area===`living`?Math.hypot(t.x+4.4,t.z+1.75):1/0,outside:A.area===`garden`,asleep:A.area===`bedroom`&&!A.owners.awake&&A.owners.kind===`idle`,purr:fe>3.5&&!A.zoomies,rush:A.zoomies&&A.started&&!A.finished})}function ye(){oH.clear(),me.release(),at(),sH.jump=sH.action=!1,mH=pH=null,cH=lH=0,tH(`stick`).firstElementChild.style.transform=``}function be(e=``){if(iH.open||aH.open||et.open||tH(`hud`).hidden)return;ye(),ee(!0),tH(`saving`).textContent=A.zoomies?`Your story is safe. Zoomies never changes it.`:P||`Progress saved in this browser`,mV(),iV(),e&&vV(`win`);let t=e&&A.finished;xe(t),tH(`zoomies`).hidden=!A.zoomies,tH(`zoomies`).classList.toggle(`primary`,!!t),iH.querySelector(`h2`).textContent=e===`wake`?`They’re awake!`:e?`Purrfect chaos!`:`Catnap`,tH(`objective`).textContent=t?`All `+A.total+` targets down. You earned `+A.score+` mischief points before sunrise.`:e?`Both humans are up! You earned `+A.score+` points. There’s still mischief left in the house.`:A.finished?`The whole house is wrecked. The litter box in the living room still starts the Zoomies.`:Te()+` Clear all `+A.total+` targets for a perfect night.`,nH&&(tH(`guide`).textContent=`Use the stick to walk through doorways. Release it and tap Jump when a perch appears. Try the sofa, then the mantel! Tap the paw to swat or use an object. Hold Meow to hiss. Drag to look around. Use the litter box in the living room for a 90-second Zoomies run!`),A.zoomies&&(iH.querySelector(`h2`).textContent=e?A.clock>0?`House cleared!`:`Time’s up!`:`Catnap`,tH(`objective`).textContent=e?`You scored `+A.score+` points and broke `+A.count+` of `+A.total+` targets. Best combo: ×`+A.combo.best+`.`+(A.timeBonus?` Time bonus: `+A.timeBonus+`.`:``):`Every door is open. Break as much as you can in 90 seconds. Crash fast to raise your combo up to ×5.`),tH(`guide`).hidden=!!e,tH(`resume`).hidden=A.zoomies&&!!t,tH(`resume`).textContent=e?`Keep playing`:`Resume`,tH(`reset`).hidden=A.zoomies,tH(`reset`).textContent=e?`Play again`:`Start over`,iH.showModal()}function xe(e){let t=A.zoomies?`zoomies`:`story`,n=e&&M.submit(t,A.score),r=CP(t,A.score);tH(`stars`).hidden=!e,e&&(tH(`stars`).innerHTML=`★`.repeat(r)+`<s>`+`★`.repeat(3-r)+`</s>`,tH(`stars`).setAttribute(`aria-label`,r+` of 3 stars`));let i=SP[t][r],{story:a,zoomies:o}=M.best;tH(`best`).textContent=e?(n?`New best!`:`Best: `+M.best[t])+(i?` Next star at `+i+` points.`:``):[a&&`Best full night: `+a,o&&`Best Zoomies: `+o].filter(Boolean).join(` · `)}function Se(e){A=e,ue=A.zoomies||A.owners.awake&&!bF(A),se=oe=0,ce=!1,g.reset(),me.reset(),le=-1,tH(`map`).disabled=A.zoomies,w(),ge(0),iH.open&&iH.close()}function Ce(){ee(!0),N=A;let{x:e,z:t,yaw:n}=A.cat,r=pF(T,{zoomies:!0});Object.assign(r.cat,{x:e,z:t,yaw:n}),Se(r);let i=tH(`rush`);i.hidden=!0,i.offsetWidth,i.hidden=!1,C(`90 seconds! The clock starts when you move.`)}function we(e){if(e===`garden`&&!A.state.tree)return`Topple the tree, then break the window`;if(e===`bedroom`){if(A.states.garden.main)return`Smash the snow globe in the study`;if(A.states.study.main)return`Topple the snowman in the garden`}return vP[e]}function Te(e=A.area){if(e===`bedroom`)return A.owners.awake?`Both owners are awake!`:A.totals.bedroom-A.counts.bedroom===1?`One more crash to wake them up!`:`Break all five items to wake the owners.`;if(A.unlocked(`bedroom`)&&!A.owners.awake&&(e===`garden`||e===`study`))return`Walk through the bedroom door to wake the owners.`;if(e===`living`){if(!A.state.tree)return`Climb the Christmas tree to open the kitchen.`;if(!A.state.glass)return`Break the window between the curtains to reach the garden.`;if(A.state.tv!==`broken`)return`Switch on the TV, then smash it.`;if(!A.state.left||!A.state.right)return`Climb both curtains.`;if(A.items.some(e=>!e.broken))return`Clear the dishes off the table.`}return e===`kitchen`&&!A.states.kitchen.main?`Jump onto the island and smash the gingerbread house to open the study.`:e===`study`&&!A.states.study.main?`Smash the desk snow globe to reach the bedroom.`:e===`garden`&&!A.states.garden.main?`Topple the snowman to reach the bedroom.`:e===`bathroom`&&A.counts.bathroom<A.totals.bathroom?`Break all five items. The big white bowl has fresh water, too.`:(e===`study`||e===`garden`)&&!A.unlocked(`bedroom`)?we(`bedroom`)+` to open the bedroom.`:A.counts[e]===A.totals[e]?`Area cleared! Follow the arrows to another room.`:`Find the remaining breakables.`}function Ee(){iH.open||aH.open||et.open||A.zoomies||A.cat.climb||A.cat.dig||A.cat.drink||bF(A)||(iV(),mV(),ye(),tH(`map`).classList.remove(`new`),tH(`notice`).hidden=!0,hz(tH(`places`),A,Te,we,e=>{(e===A.area||A.travel(e))&&(ge(0),aH.close())}),aH.showModal())}let et=xV({renderer:r,detail:l,borrow(){return p.visible=!1,f},choose(e,t){t!==f&&(f=t,p=hH(f.root)),u=e,Ew(e),n.add(f.root),O=rB(n,{skip:y}),tt(),ye(),g.reset(),ae=performance.now(),ge(0)}});function tt(){let{icon:e}=Sw.find(({id:e})=>e===u);for(let t of[tH(`avatar`).firstElementChild,iH.querySelector(`img`)])t.src=e}tt();function nt(){aH.open||et.open||bF(A)||(iH.open&&iH.close(),ee(!0),ye(),me.reset(),mV(),iV(),et.begin(u))}tH(`avatar`).onclick=tH(`swap`).onclick=nt,tH(`map`).onclick=Ee,tH(`back`).onclick=()=>aH.close(),tH(`pause`).onclick=()=>be(),iH.oncancel=e=>{tH(`resume`).hidden&&e.preventDefault()},tH(`resume`).onclick=()=>iH.close(),tH(`reset`).onclick=()=>{window.confirm(`Start over and erase this browser’s saved game?`)&&(A=N=pF(T),ee(!0,!0),uH=.48,dH=1,fH=0,Se(A))},tH(`zoomies`).onclick=()=>{N.restLitter(),Se(N),C(`Phew. The litter box needs 60 seconds to settle.`)},tH(`sound`).onclick=()=>{EB=!EB,CB&&CB.gain.setTargetAtTime(EB?0:.32,SB.currentTime,.015),EB&&mV(),tH(`sound`).querySelector(`use`).setAttribute(`href`,EB?`#quiet`:`#volume`),tH(`sound`).setAttribute(`aria-label`,EB?`Enable sound`:`Mute sound`)};let rt=e=>h.label({...f.root.position,y:A.cat.y+.42},e);function it(){me.press(),A.time-le<.54||(le=A.time,vV(`meow`),pe=rt(`Meow!`))}function at(){let e=tH(`meow`),t=me.hissing?`Hiss`:`Meow`,n=me.hissing?`0`:me.charge.toFixed(2);e.style.getPropertyValue(`--charge`)!==n&&e.style.setProperty(`--charge`,n),e.textContent!==t&&(e.textContent=t,e.classList.toggle(`hissing`,me.hissing),e.setAttribute(`aria-label`,me.hissing?`Hiss`:`Meow, hold to hiss`))}window.addEventListener(`pointerdown`,tV,{passive:!0,capture:!0}),window.addEventListener(`keydown`,e=>{iH.open||aH.open||et.open||e.ctrlKey||e.metaKey||e.altKey||tH(`hud`).hidden||[`Space`,`KeyC`,`KeyH`,`KeyE`,`KeyM`,`KeyW`,`KeyA`,`KeyS`,`KeyD`,`ArrowLeft`,`ArrowUp`,`ArrowDown`,`ArrowRight`,`Escape`].includes(e.code)&&(e.preventDefault(),e.repeat||(tV(),oH.add(e.code),e.code===`Escape`&&be(),e.code===`KeyH`&&Ee(),e.code===`KeyC`&&nt(),e.code===`Space`&&(sH.jump=!0),e.code===`KeyE`&&(sH.action=!0),e.code===`KeyM`&&it()))}),window.addEventListener(`keyup`,e=>{oH.delete(e.code),e.code===`KeyM`&&me.release()}),window.addEventListener(`blur`,ye),document.addEventListener(`visibilitychange`,()=>{document.hidden&&be()}),window.addEventListener(`pagehide`,()=>ee(!0));for(let e of[`jump`,`action`])tH(e).onpointerdown=()=>{sH[e]=!0};tH(`meow`).onpointerdown=e=>{e.button||(tH(`meow`).setPointerCapture(e.pointerId),it())},tH(`meow`).onlostpointercapture=()=>me.release(),tH(`touch`).oncontextmenu=e=>e.preventDefault(),tH(`meow`).addEventListener(`touchstart`,e=>e.preventDefault(),{passive:!1});let ot=r.domElement,I=tH(`stick`);function st(e){if(mH!==e.pointerId)return;let t=I.getBoundingClientRect(),n=e.clientX-t.left-t.width/2,r=e.clientY-t.top-t.height/2,i=Math.max(35,Math.hypot(n,r));cH=n/i,lH=r/i,I.firstElementChild.style.transform=`translate(`+cH*35+`px,`+lH*35+`px)`}I.onpointerdown=e=>{mH=e.pointerId,I.setPointerCapture(mH),st(e)},I.onpointermove=st,I.onlostpointercapture=()=>{mH=null,cH=lH=0,I.firstElementChild.style.transform=``},ot.onpointerdown=e=>{pH={id:e.pointerId,x:e.clientX,y:e.clientY,angle:uH,tilt:fH},ot.setPointerCapture(e.pointerId)},ot.onpointermove=e=>{if(pH?.id===e.pointerId){uH=pH.angle+(pH.x-e.clientX)*.006;let t=i.aspect<1?.72:.54;fH=cF(pH.tilt+(e.clientY-pH.y)*.004,.14-t,1.12-t)}},ot.onlostpointercapture=()=>{pH=null},ot.onwheel=e=>{dH=cF(dH+e.deltaY*7e-4,.36,1.46)},await e(81),function(){try{eV??=window.AudioContext&&new AudioContext}catch{}}(),k(),await r.compileAsync(n,i),ge(0),n.traverse(({material:e})=>{for(let t of[e].flat())for(let e of Object.values(t||{}))e?.isTexture&&e.image&&r.initTexture(e)});let ct=new f_(-18,18,14,-14,.1,45);ct.position.set(3,27,-5),ct.rotation.x=-Math.PI/2,r.setViewport(0,0,64,64),r.render(n,ct),r.setViewport(0,0,innerWidth,innerHeight),ge(0),j.restored&&!P&&C(`Welcome back! `+_P[A.area]+` · `+A.score+` pts`),window.addEventListener(`resize`,()=>{et.open?et.resize():(iH.open||aH.open)&&ge(0)}),await e(95),r.setAnimationLoop(function(e){let n=Math.min(.1,(e-ae)/1e3);if(ae=e,(et.open||iH.open||aH.open)&&t.reset(),et.open)return et.frame(n);if(!(iH.open||aH.open)){if(d&&rH.classList.contains(`ready`))return d=!1,nt();if(rH.classList.contains(`ready`)){let e=(e,t)=>Number(oH.has(e)||oH.has(t)),r=cH+e(`KeyD`,`ArrowRight`)-e(`KeyA`,`ArrowLeft`),i=lH+e(`KeyS`,`ArrowDown`)-e(`KeyW`,`ArrowUp`);for(t.step(n)&&o(),oe+=n;oe>=fP;){let e=uH-mD[A.area].yaw;sH.x=r*Math.cos(e)+i*Math.sin(e),sH.z=i*Math.cos(e)-r*Math.sin(e),A.step(sH),sH.jump=sH.action=!1,oe-=fP}ge(n),A.owners.awake&&!ue?bF(A)||(ue=!0,be(`wake`)):se&&!ce&&A.time-se>(A.zoomies?1.1:1.85)&&(ce=!0,be(`all`))}}})}export{vH as start};