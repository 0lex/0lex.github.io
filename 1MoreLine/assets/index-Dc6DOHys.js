var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var n=document.getElementById(`boot`);function r(e){return document.getElementById(`boot-stage`).textContent=e,n?.querySelector(`.loading-strip`).classList.remove(`measured`),new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(()=>e())))}function i(){if(!n||n.classList.contains(`failed`))return;let e=n.querySelector(`#wordmark`);e&&document.querySelector(`.logo`)?.append(e),n.remove(),n=null}function a(e,t){if(!n)return;let r=e=>(e/1e6).toFixed(1),i=document.getElementById(`boot-stage`),a=document.getElementById(`boot-size`),o=t?r(e)+` / `+r(t)+` MB`:r(e)+` MB`;if(i.textContent!==`Downloading pictures`&&(i.textContent=`Downloading pictures`),a.textContent!==o&&(a.textContent=o),!t)return;let s=n.querySelector(`.loading-strip`);s.classList.add(`measured`),s.style.setProperty(`--got`,Math.min(1,e/t)*100+`%`)}var o={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},s={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},c=`attached`,l=1e3,u=1001,d=1002,f=1003,p=1004,m=1005,h=1006,g=1007,_=1008,v=1009,y=1010,b=1011,x=1012,S=1013,C=1014,w=1015,T=1016,E=1017,D=1018,O=1020,k=35902,A=35899,j=1021,M=1022,N=1023,ee=1026,P=1027,te=1028,ne=1029,F=1030,re=1031,ie=1033,I=33776,L=33777,ae=33778,oe=33779,R=35840,se=35841,ce=35842,le=35843,ue=36196,de=37492,fe=37496,pe=37488,me=37489,he=37490,ge=37491,_e=37808,ve=37809,ye=37810,be=37811,xe=37812,Se=37813,Ce=37814,we=37815,Te=37816,Ee=37817,et=37818,tt=37819,nt=37820,rt=37821,z=36492,it=36494,at=36495,ot=36283,B=36284,st=36285,ct=36286,lt=2300,ut=2301,dt=2302,ft=2303,pt=2400,mt=2401,ht=2402,gt=3200,_t=`srgb`,vt=`srgb-linear`,yt=`linear`,bt=`srgb`,xt=7680,St=35044,Ct=35048,wt=2e3;function Tt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Et(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function en(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function tn(){let e=en(`canvas`);return e.style.display=`block`,e}var nn={};function rn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function an(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=an(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function on(...e){e=an(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function sn(...e){let t=e.join(` `);t in nn||(nn[t]=!0,V(...e))}function cn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ln={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},dn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),fn=1234567,pn=Math.PI/180,mn=180/Math.PI;function hn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(dn[e&255]+dn[e>>8&255]+dn[e>>16&255]+dn[e>>24&255]+`-`+dn[t&255]+dn[t>>8&255]+`-`+dn[t>>16&15|64]+dn[t>>24&255]+`-`+dn[n&63|128]+dn[n>>8&255]+`-`+dn[n>>16&255]+dn[n>>24&255]+dn[r&255]+dn[r>>8&255]+dn[r>>16&255]+dn[r>>24&255]).toLowerCase()}function gn(e,t,n){return Math.max(t,Math.min(n,e))}function _n(e,t){return(e%t+t)%t}function vn(e,t,n){return(1-n)*e+n*t}function yn(e){return 2**Math.floor(Math.log2(e))}function bn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function xn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=bn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Sn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=bn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var H={DEG2RAD:pn,RAD2DEG:mn,generateUUID:hn,clamp:gn,euclideanModulo:_n,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:vn,damp:function(e,t,n,r){return vn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(_n(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(fn=e);let t=fn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*pn},radToDeg:function(e){return e*mn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:yn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:V(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:Sn,denormalize:xn},U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gn(this.x,e.x,t.x),this.y=gn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gn(this.x,e,t),this.y=gn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},W=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gn(this.x,e.x,t.x),this.y=gn(this.y,e.y,t.y),this.z=gn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gn(this.x,e,t),this.y=gn(this.y,e,t),this.z=gn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cn.copy(this).projectOnVector(e),this.sub(Cn)}reflect(e){return this.sub(Cn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cn=new G,wn=new W,Tn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return sn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(En.makeScale(e,t)),this}rotate(e){return sn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(En.makeRotation(-e)),this}translate(e,t){return sn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(En.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},En=new Tn,er=new Tn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tr=new Tn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),nr=function(){let e={enabled:!0,workingColorSpace:vt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=rr(e.r),e.g=rr(e.g),e.b=rr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ir(e.r),e.g=ir(e.g),e.b=ir(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?yt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[vt]:{primaries:t,whitePoint:r,transfer:yt,toXYZ:er,fromXYZ:tr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:t,whitePoint:r,transfer:bt,toXYZ:er,fromXYZ:tr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),e}();function rr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ir(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ar,or=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ar===void 0&&(ar=en(`canvas`)),ar.width=e.width,ar.height=e.height;let t=ar.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ar}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=en(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=rr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(rr(t[e]/255)*255):t[e]=rr(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},sr=0,cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sr++}),this.uuid=hn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(lr(r[t].image)):e.push(lr(r[t]))}else e=lr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function lr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?or.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var ur=0,dr=new G,fr=class e extends un{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=u,i=u,a=h,o=_,s=N,c=v,l=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ur++}),this.uuid=hn(),this.name=``,this.source=new cr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Tn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dr).x}get height(){return this.source.getSize(dr).y}get depth(){return this.source.getSize(dr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case l:e.x-=Math.floor(e.x);break;case u:e.x=e.x<0?0:1;break;case d:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case l:e.y-=Math.floor(e.y);break;case u:e.y=e.y<0?0:1;break;case d:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fr.DEFAULT_IMAGE=null,fr.DEFAULT_MAPPING=300,fr.DEFAULT_ANISOTROPY=1;var pr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=gn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gn(this.x,e.x,t.x),this.y=gn(this.y,e.y,t.y),this.z=gn(this.z,e.z,t.z),this.w=gn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gn(this.x,e,t),this.y=gn(this.y,e,t),this.z=gn(this.z,e,t),this.w=gn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mr=class extends un{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:h,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pr(0,0,e,t),this.scissorTest=!1,this.viewport=new pr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new fr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:h,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new cr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},hr=class extends mr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gr=class extends fr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},_r=class extends fr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},vr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/yr.setFromMatrixColumn(e,0).length(),i=1/yr.setFromMatrixColumn(e,1).length(),a=1/yr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xr,e,Sr)}lookAt(e,t,n){let r=this.elements;return Tr.subVectors(e,t),Tr.lengthSq()===0&&(Tr.z=1),Tr.normalize(),Cr.crossVectors(n,Tr),Cr.lengthSq()===0&&(Math.abs(n.z)===1?Tr.x+=1e-4:Tr.z+=1e-4,Tr.normalize(),Cr.crossVectors(n,Tr)),Cr.normalize(),wr.crossVectors(Tr,Cr),r[0]=Cr.x,r[4]=wr.x,r[8]=Tr.x,r[1]=Cr.y,r[5]=wr.y,r[9]=Tr.y,r[2]=Cr.z,r[6]=wr.z,r[10]=Tr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=yr.set(r[0],r[1],r[2]).length(),o=yr.set(r[4],r[5],r[6]).length(),s=yr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),br.copy(this);let c=1/a,l=1/o,u=1/s;return br.elements[0]*=c,br.elements[1]*=c,br.elements[2]*=c,br.elements[4]*=l,br.elements[5]*=l,br.elements[6]*=l,br.elements[8]*=u,br.elements[9]*=u,br.elements[10]*=u,t.setFromRotationMatrix(br),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=wt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=wt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},yr=new G,br=new vr,xr=new G(0,0,0),Sr=new G(1,1,1),Cr=new G,wr=new G,Tr=new G,Er=new vr,ei=new W,ti=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(gn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-gn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(gn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-gn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(gn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-gn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Er.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Er,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ei.setFromEuler(this),this.setFromQuaternion(ei,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER=`XYZ`;var ni=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ri=0,ii=new G,ai=new W,oi=new vr,si=new G,ci=new G,li=new G,ui=new W,di=new G(1,0,0),fi=new G(0,1,0),pi=new G(0,0,1),mi={type:`added`},hi={type:`removed`},gi={type:`childadded`,child:null},_i={type:`childremoved`,child:null},vi=!0,yi=!0,bi=class e extends un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ri++}),this.uuid=hn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new ti,r=new W,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new vr},normalMatrix:{value:new Tn}}),this.matrix=new vr,this.matrixWorld=new vr,this.matrixAutoUpdate=vi,this.matrixWorldAutoUpdate=yi,this.matrixWorldNeedsUpdate=!1,this.layers=new ni,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ai.setFromAxisAngle(e,t),this.quaternion.multiply(ai),this}rotateOnWorldAxis(e,t){return ai.setFromAxisAngle(e,t),this.quaternion.premultiply(ai),this}rotateX(e){return this.rotateOnAxis(di,e)}rotateY(e){return this.rotateOnAxis(fi,e)}rotateZ(e){return this.rotateOnAxis(pi,e)}translateOnAxis(e,t){return ii.copy(e).applyQuaternion(this.quaternion),this.position.add(ii.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(di,e)}translateY(e){return this.translateOnAxis(fi,e)}translateZ(e){return this.translateOnAxis(pi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?si.copy(e):si.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ci.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(ci,si,this.up):oi.lookAt(si,ci,this.up),this.quaternion.setFromRotationMatrix(oi),r&&(oi.extractRotation(r.matrixWorld),ai.setFromRotationMatrix(oi),this.quaternion.premultiply(ai.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(on(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mi),gi.child=e,this.dispatchEvent(gi),gi.child=null):on(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hi),_i.child=e,this.dispatchEvent(_i),_i.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mi),gi.child=e,this.dispatchEvent(gi),gi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ci,e,li),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ci,ui,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return sn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),vi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){sn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),vi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return sn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),yi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){sn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),yi=e}};bi.DEFAULT_UP=new G(0,1,0);var xi=class extends bi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Si={type:`move`},Ci=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Si)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Ti={h:0,s:0,l:0},Ei={h:0,s:0,l:0};function ea(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var ta=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=nr.workingColorSpace){return this.r=e,this.g=t,this.b=n,nr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=nr.workingColorSpace){if(e=_n(e,1),t=gn(t,0,1),n=gn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ea(i,r,e+1/3),this.g=ea(i,r,e),this.b=ea(i,r,e-1/3)}return nr.colorSpaceToWorking(this,r),this}setStyle(e,t=_t){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=wi[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return nr.workingToColorSpace(na.copy(this),e),Math.round(gn(na.r*255,0,255))*65536+Math.round(gn(na.g*255,0,255))*256+Math.round(gn(na.b*255,0,255))}getHexString(e=_t){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nr.workingColorSpace){nr.workingToColorSpace(na.copy(this),t);let n=na.r,r=na.g,i=na.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=nr.workingColorSpace){return nr.workingToColorSpace(na.copy(this),t),e.r=na.r,e.g=na.g,e.b=na.b,e}getStyle(e=_t){nr.workingToColorSpace(na.copy(this),e);let t=na.r,n=na.g,r=na.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(Ei),Ti.s===0&&(Ti.h=Ei.h),Ei.s===0&&(Ei.h=Ti.h);let n=vn(Ti.h,Ei.h,t),r=vn(Ti.s,Ei.s,t),i=vn(Ti.l,Ei.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},na=new ta;ta.NAMES=wi;var ra=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new ta(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},ia=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new ta(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},aa=class extends bi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},oa=new G,sa=new G,ca=new G,la=new G,ua=new G,da=new G,fa=new G,pa=new G,ma=new G,ha=new G,ga=new pr,_a=new pr,va=new pr,ya=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),oa.subVectors(e,t),r.cross(oa);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){oa.subVectors(r,t),sa.subVectors(n,t),ca.subVectors(e,t);let a=oa.dot(oa),o=oa.dot(sa),s=oa.dot(ca),c=sa.dot(sa),l=sa.dot(ca),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,la)!==null&&la.x>=0&&la.y>=0&&la.x+la.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,la)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,la.x),s.addScaledVector(a,la.y),s.addScaledVector(o,la.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ga.setScalar(0),_a.setScalar(0),va.setScalar(0),ga.fromBufferAttribute(e,t),_a.fromBufferAttribute(e,n),va.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ga,i.x),a.addScaledVector(_a,i.y),a.addScaledVector(va,i.z),a}static isFrontFacing(e,t,n,r){return oa.subVectors(n,t),sa.subVectors(e,t),oa.cross(sa).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oa.subVectors(this.c,this.b),sa.subVectors(this.a,this.b),oa.cross(sa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ua.subVectors(r,n),da.subVectors(i,n),pa.subVectors(e,n);let s=ua.dot(pa),c=da.dot(pa);if(s<=0&&c<=0)return t.copy(n);ma.subVectors(e,r);let l=ua.dot(ma),u=da.dot(ma);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ua,a);ha.subVectors(e,i);let f=ua.dot(ha),p=da.dot(ha);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(da,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return fa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(fa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ua,a).addScaledVector(da,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ba=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Sa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Sa):Sa.fromBufferAttribute(r,t),Sa.applyMatrix4(e.matrixWorld),this.expandByPoint(Sa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Ca.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Ca.copy(e.boundingBox)),Ca.applyMatrix4(e.matrixWorld),this.union(Ca)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,Sa),Sa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ro),io.subVectors(this.max,ro),wa.subVectors(e.a,ro),Ta.subVectors(e.b,ro),Ea.subVectors(e.c,ro),!co(so,wa,Ta,Ea,io)))return!1;eo.subVectors(Ta,wa),to.subVectors(Ea,Ta),no.subVectors(wa,Ea);let t=[0,-eo.z,eo.y,0,-to.z,to.y,0,-no.z,no.y,eo.z,0,-eo.x,to.z,0,-to.x,no.z,0,-no.x,-eo.y,eo.x,0,-to.y,to.x,0,-no.y,no.x,0];return co(t,wa,Ta,Ea,io)?(ao.crossVectors(eo,to),t=[ao.x,ao.y,ao.z],co(t,wa,Ta,Ea,io)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(xa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xa=[new G,new G,new G,new G,new G,new G,new G,new G],Sa=new G,Ca=new ba,wa=new G,Ta=new G,Ea=new G,eo=new G,to=new G,no=new G,ro=new G,io=new G,ao=new G,oo=new G,so=[1,0,0,0,1,0,0,0,1];function co(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){oo.fromArray(e,a);let o=i.x*Math.abs(oo.x)+i.y*Math.abs(oo.y)+i.z*Math.abs(oo.z),s=t.dot(oo),c=n.dot(oo),l=r.dot(oo);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var lo=new G,uo=new U,fo=0,po=class extends un{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=St,this.updateRanges=[],this.gpuType=w,this.version=0,this._normalizationScale=e===void 0?void 0:bn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)uo.fromBufferAttribute(this,t),uo.applyMatrix3(e),this.setXY(t,uo.x,uo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)lo.fromBufferAttribute(this,t),lo.applyMatrix3(e),this.setXYZ(t,lo.x,lo.y,lo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)lo.fromBufferAttribute(this,t),lo.applyMatrix4(e),this.setXYZ(t,lo.x,lo.y,lo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)lo.fromBufferAttribute(this,t),lo.applyNormalMatrix(e),this.setXYZ(t,lo.x,lo.y,lo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)lo.fromBufferAttribute(this,t),lo.transformDirection(e),this.setXYZ(t,lo.x,lo.y,lo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?xn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Sn(e,this.array):Math.round(e*t)}},mo=class extends po{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ho=class extends po{constructor(e,t,n){super(new Uint32Array(e),t,n)}},go=class extends po{constructor(e,t,n){super(new Float32Array(e),t,n)}},_o=new ba,vo=new G,yo=new G,bo=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?_o.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vo.subVectors(e,this.center);let t=vo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(vo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vo.copy(e.center).add(yo)),this.expandByPoint(vo.copy(e.center).sub(yo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xo=0,So=new vr,Co=new bi,wo=new G,To=new ba,Eo=new ba,es=new G,ts=new G,ns=new G,rs=class e extends un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xo++}),this.uuid=hn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Tt(e)?ho:mo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Tn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return So.makeRotationFromQuaternion(e),this.applyMatrix4(So),this}rotateX(e){return So.makeRotationX(e),this.applyMatrix4(So),this}rotateY(e){return So.makeRotationY(e),this.applyMatrix4(So),this}rotateZ(e){return So.makeRotationZ(e),this.applyMatrix4(So),this}translate(e,t,n){return So.makeTranslation(e,t,n),this.applyMatrix4(So),this}scale(e,t,n){return So.makeScale(e,t,n),this.applyMatrix4(So),this}lookAt(e){return Co.lookAt(e),Co.updateMatrix(),this.applyMatrix4(Co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wo).negate(),this.translate(wo.x,wo.y,wo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new go(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ba);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)on(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];To.setFromBufferAttribute(n),this.morphTargetsRelative?(ts.addVectors(this.boundingBox.min,To.min),ns.addVectors(this.boundingBox.max,To.max),this.boundingBox.expandByPoint(ts),this.boundingBox.expandByPoint(ns)):(this.boundingBox.expandByPoint(To.min),this.boundingBox.expandByPoint(To.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&on(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)on(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(To.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Eo.setFromBufferAttribute(n),this.morphTargetsRelative?(ts.addVectors(To.min,Eo.min),ns.addVectors(To.max,Eo.max),To.expandByPoint(ts),To.expandByPoint(ns)):(To.expandByPoint(Eo.min),To.expandByPoint(Eo.max))}To.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)es.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(es));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)es.fromBufferAttribute(a,t),o&&(wo.fromBufferAttribute(e,t),es.add(wo)),r=Math.max(r,n.distanceToSquared(es))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&on(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){on(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new po(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new U,p=new U,m=new U,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new po(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)es.fromBufferAttribute(e,t),es.normalize(),e.setXYZ(t,es.x,es.y,es.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new po(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},is=new G,as=new G,os=new Tn,ss=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=is.subVectors(n,t).cross(as.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(is),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||os.getNormalMatrix(e),r=this.coplanarPoint(is).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},cs=0,ls=class extends un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cs++}),this.uuid=hn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ta(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xt,this.stencilZFail=xt,this.stencilZPass=xt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ta().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ss().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},us=new G,ds=new G,fs=new G,ps=new G,ms=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,us)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=us.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(us.copy(this.origin).addScaledVector(this.direction,t),us.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ds.copy(e).add(t).multiplyScalar(.5),fs.copy(t).sub(e).normalize(),ps.copy(this.origin).sub(ds);let i=e.distanceTo(t)*.5,a=-this.direction.dot(fs),o=ps.dot(this.direction),s=-ps.dot(fs),c=ps.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ds).addScaledVector(fs,d),f}intersectSphere(e,t){if(e.radius<0)return null;us.subVectors(e.center,this.origin);let n=us.dot(this.direction),r=us.dot(us)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,us)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,P=C/w,te=1/w,ne=T-ee*D,F=E-P*D,re=O-ee*A,ie=k-P*A,I=j-ee*N,L=M-P*N,ae=I*ie-L*re,oe=ne*L-F*I,R=re*F-ie*ne;if(r){if(ae<0||oe<0||R<0)return null}else if((ae<0||oe<0||R<0)&&(ae>0||oe>0||R>0))return null;let se=ae+oe+R;if(se===0)return null;let ce=te*(ae*D+oe*A+R*N);return(se>0?ce<0:ce>0)?null:this.at(ce/se,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hs=class extends ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new ta(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gs=new vr,_s=new ms,vs=new bo,ys=new G,bs=new G,xs=new G,Ss=new G,Cs=new G,ws=new G,Ts=new G,Es=new U,ec=new U,tc=new U,nc=new pr,rc=new pr,ic=new G,ac=new G,oc=class extends bi{constructor(e=new rs,t=new hs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){rc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(nc.fromBufferAttribute(a[e],t),o?rc.addScaledVector(nc,r):rc.addScaledVector(nc.sub(n),r))}n.add(rc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vs.copy(n.boundingSphere),vs.applyMatrix4(i),_s.copy(e.ray).recast(e.near),vs.containsPoint(_s.origin)===!1&&(_s.intersectSphere(vs,ys)===null||_s.origin.distanceToSquared(ys)>(e.far-e.near)**2)||(gs.copy(i).invert(),_s.copy(e.ray).applyMatrix4(gs),(n.boundingBox===null||_s.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=cc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=cc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=cc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=cc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function sc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ac.copy(s),ac.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ac);return c<n.near||c>n.far?null:{distance:c,point:ac.clone(),object:e}}function cc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,bs),e.getVertexAttribute(`position`,c,xs),e.getVertexAttribute(`position`,l,Ss);let u=sc(e,t,n,r,bs,xs,Ss,ic);if(u){let t=new G;ya.getBarycoord(ic,bs,xs,Ss,t),i&&(e.getVertexAttribute(`uv`,s,Es),e.getVertexAttribute(`uv`,c,ec),e.getVertexAttribute(`uv`,l,tc),u.uv=new U().addScaledVector(Es,t.x).addScaledVector(ec,t.y).addScaledVector(tc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Es),e.getVertexAttribute(`uv1`,c,ec),e.getVertexAttribute(`uv1`,l,tc),u.uv1=new U().addScaledVector(Es,t.x).addScaledVector(ec,t.y).addScaledVector(tc,t.z)),o&&(e.getVertexAttribute(`normal`,s,Cs),e.getVertexAttribute(`normal`,c,ws),e.getVertexAttribute(`normal`,l,Ts),u.normal=new G().addScaledVector(Cs,t.x).addScaledVector(ws,t.y).addScaledVector(Ts,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new G,materialIndex:0};ya.getNormal(bs,xs,Ss,n.normal),u.face=n,u.barycoord=t}return u}var lc=new pr,uc=new pr,dc=new pr,fc=new pr,pc=new pr,mc=new G,hc=new bo,gc=new vr,_c=new ms,vc=class extends oc{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=c,this.bindMatrix=new vr,this.bindMatrixInverse=new vr,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ba),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,mc),this.boundingBox.expandByPoint(mc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,mc),this.boundingSphere.expandByPoint(mc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hc.copy(this.boundingSphere),hc.applyMatrix4(r),e.ray.intersectsSphere(hc)!==!1&&(gc.copy(r).invert(),_c.copy(e.ray).applyMatrix4(gc),this.boundingBox===null||_c.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,_c))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(pc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,pc),n.x=pc.x,n.y=pc.y,n.z=pc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():V(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;uc.fromBufferAttribute(r.attributes.skinIndex,e),dc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(lc.copy(t),t.set(0,0,0,0)):(lc.set(t.x,t.y,t.z,1),t.set(0,0,0)),lc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=dc.getComponent(e);if(r!==0){let i=uc.getComponent(e);fc.copy(lc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(fc,r)}}return t.isVector4&&(t.w=lc.w),t.applyMatrix4(this.bindMatrixInverse)}},yc=class extends bi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},bc=class extends fr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=f,l=f,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xc=new vr,Sc=new vr,Cc=class e{constructor(e=[],t=[]){this.uuid=hn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){V(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new vr)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new vr;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Sc;xc.multiplyMatrices(i,t[r]),xc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new bc(t,e,e,N,w);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(V(`Skeleton: No bone found with UUID:`,r),i=new yc),this.bones.push(i),this.boneInverses.push(new vr().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},wc=class extends po{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tc=new vr,Ec=new vr,el=[],tl=new ba,nl=new vr,rl=new oc,il=new bo,al=class extends oc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,nl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ba),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tc),tl.copy(e.boundingBox).applyMatrix4(Tc),this.boundingBox.union(tl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tc),il.copy(e.boundingSphere).applyMatrix4(Tc),this.boundingSphere.union(il)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(rl.geometry=this.geometry,rl.material=this.material,rl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),il.copy(this.boundingSphere),il.applyMatrix4(n),e.ray.intersectsSphere(il)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Tc),Ec.multiplyMatrices(n,Tc),rl.matrixWorld=Ec,rl.raycast(e,el);for(let e=0,n=el.length;e<n;e++){let n=el[e];n.instanceId=i,n.object=this,t.push(n)}el.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new wc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new bc(new Float32Array(r*this.count),r,this.count,te,w));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ol=new bo,sl=new U(.5,.5),cl=new G,ll=class{constructor(e=new ss,t=new ss,n=new ss,r=new ss,i=new ss,a=new ss){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ol.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ol.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ol)}intersectsSprite(e){return ol.center.set(0,0,0),ol.radius=.7071067811865476+sl.distanceTo(e.center),ol.applyMatrix4(e.matrixWorld),this.intersectsSphere(ol)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(cl.x=r.normal.x>0?e.max.x:e.min.x,cl.y=r.normal.y>0?e.max.y:e.min.y,cl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(cl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ul=new vr,dl=class e{constructor(){this.coordinateSystem=wt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ul.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ll),n[e].setFromProjectionMatrix(ul,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ll),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},fl=class extends ls{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new ta(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pl=new vr,ml=new ms,hl=new bo,gl=new G,_l=class extends bi{constructor(e=new rs,t=new fl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(r),hl.radius+=i,e.ray.intersectsSphere(hl)===!1)return;pl.copy(r).invert(),ml.copy(e.ray).applyMatrix4(pl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);gl.fromBufferAttribute(l,n),vl(gl,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)gl.fromBufferAttribute(l,a),vl(gl,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function vl(e,t,n,r,i,a,o){let s=ml.distanceSqToPoint(e);if(s<n){let n=new G;ml.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var yl=class extends fr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bl=class extends fr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xl=class extends fr{constructor(e,t,n=C,r,i,a,o=f,s=f,c,l=ee,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Sl=class extends xl{constructor(e,t=C,n=301,r,i,a=f,o=f,s,c=ee){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Cl=class extends fr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wl=class e extends rs{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new go(c,3)),this.setAttribute(`normal`,new go(l,3)),this.setAttribute(`uv`,new go(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Tl=class e extends rs{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new G,g=new G;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new go(o,3)),this.setAttribute(`normal`,new go(s,3)),this.setAttribute(`uv`,new go(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},El=class e extends rs{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new go(u,3)),this.setAttribute(`normal`,new go(d,3)),this.setAttribute(`uv`,new go(f,2));function _(n){let i=p,a=new U,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},eu=class e extends rs{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new G,r=new G,i=new G;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new G;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new G;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new go(i,3)),this.setAttribute(`normal`,new go(i.slice(),3)),this.setAttribute(`uv`,new go(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new G,t=new G,n=new G,r=new G,o=new U,s=new U,c=new U;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},tu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){V(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new U:new G);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,r=[],i=[],a=[],o=new G,s=new vr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new G)}i[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(gn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(gn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},nu=class extends tu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new U){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ru=class extends nu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function iu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var au=new G,ou=new G,su=new iu,cu=new iu,lu=new iu,uu=class extends tu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(ou.subVectors(r[0],r[1]).add(r[0]),c=ou);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(au.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=au),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),su.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),cu.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),lu.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(su.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),cu.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),lu.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(su.calc(s),cu.calc(s),lu.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function du(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function fu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function pu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var mu=class extends tu{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(pu(e,r.x,i.x,a.x,o.x),pu(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hu=class extends tu{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(pu(e,r.x,i.x,a.x,o.x),pu(e,r.y,i.y,a.y,o.y),pu(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gu=class extends tu{constructor(e=new U,t=new U){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_u=class extends tu{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vu=class extends tu{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(fu(e,r.x,i.x,a.x),fu(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yu=class extends tu{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(fu(e,r.x,i.x,a.x),fu(e,r.y,i.y,a.y),fu(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bu=class extends tu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new U){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(du(o,s.x,c.x,l.x,u.x),du(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this}},xu=Object.freeze({__proto__:null,ArcCurve:ru,CatmullRomCurve3:uu,CubicBezierCurve:mu,CubicBezierCurve3:hu,EllipseCurve:nu,LineCurve:gu,LineCurve3:_u,QuadraticBezierCurve:vu,QuadraticBezierCurve3:yu,SplineCurve:bu}),Su=class extends tu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new xu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new xu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Cu=class extends Su{constructor(e){super(),this.type=`Path`,this.currentPoint=new U,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new gu(this.currentPoint.clone(),new U(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new vu(this.currentPoint.clone(),new U(e,t),new U(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new mu(this.currentPoint.clone(),new U(e,t),new U(n,r),new U(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new bu([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new nu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},wu=class extends Cu{constructor(e){super(e),this.uuid=hn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Cu().fromJSON(n))}return this}};function Tu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Eu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=od(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return td(a,o,n,s,c,l,0),o}function Eu(e,t,n,r,i){let a;if(i===rf(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ef(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ef(i/r|0,e[i],e[i+1],a);return a&&yd(a,a.next)&&(tf(a),a=a.next),a}function ed(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(yd(n,n.next)||vd(n.prev,n,n.next)===0)){if(tf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function td(e,t,n,r,i,a,o){if(!e)return;!o&&a&&dd(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?rd(e,r,i,a):nd(e))t.push(c.i,e.i,l.i),tf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=id(ed(e),t),td(e,t,n,r,i,a,2)):o===2&&ad(e,t,n,r,i,a):td(ed(e),t,n,r,i,a,1);break}}}function nd(e){let t=e.prev,n=e,r=e.next;if(vd(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&gd(i,s,a,c,o,l,m.x,m.y)&&vd(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function rd(e,t,n,r){let i=e.prev,a=e,o=e.next;if(vd(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=pd(p,m,t,n,r),v=pd(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&gd(s,u,c,d,l,f,y.x,y.y)&&vd(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&gd(s,u,c,d,l,f,b.x,b.y)&&vd(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&gd(s,u,c,d,l,f,y.x,y.y)&&vd(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&gd(s,u,c,d,l,f,b.x,b.y)&&vd(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function id(e,t){let n=e;do{let r=n.prev,i=n.next.next;!yd(r,i)&&bd(r,n,n.next,i)&&wd(r,i)&&wd(i,r)&&(t.push(r.i,n.i,i.i),tf(n),tf(n.next),n=e=i),n=n.next}while(n!==e);return ed(n)}function ad(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&_d(o,e)){let s=Ed(o,e);o=ed(o,o.next),s=ed(s,s.next),td(o,t,n,r,i,a,0),td(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function od(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Eu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(md(o))}i.sort(sd);for(let e=0;e<i.length;e++)n=cd(i[e],n);return n}function sd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function cd(e,t){let n=ld(e,t);if(!n)return t;let r=Ed(n,e);return ed(r,r.next),ed(n,n.next)}function ld(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(yd(e,n))return n;do{if(yd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&hd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);wd(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ud(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function ud(e,t){return vd(e.prev,e,t.prev)<0&&vd(t.next,e,e.next)<0}function dd(e,t,n,r){let i=e;do i.z===0&&(i.z=pd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,fd(i)}function fd(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function pd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function md(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function hd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function gd(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&hd(e,t,n,r,i,a,o,s)}function _d(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Cd(e,t)&&(wd(e,t)&&wd(t,e)&&Td(e,t)&&(vd(e.prev,e,t.prev)||vd(e,t.prev,t))||yd(e,t)&&vd(e.prev,e,e.next)>0&&vd(t.prev,t,t.next)>0)}function vd(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function yd(e,t){return e.x===t.x&&e.y===t.y}function bd(e,t,n,r){let i=Sd(vd(e,t,n)),a=Sd(vd(e,t,r)),o=Sd(vd(n,r,e)),s=Sd(vd(n,r,t));return!!(i!==a&&o!==s||i===0&&xd(e,n,t)||a===0&&xd(e,r,t)||o===0&&xd(n,e,r)||s===0&&xd(n,t,r))}function xd(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Sd(e){return e>0?1:e<0?-1:0}function Cd(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&bd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function wd(e,t){return vd(e.prev,e,e.next)<0?vd(e,t,e.next)>=0&&vd(e,e.prev,t)>=0:vd(e,t,e.prev)<0||vd(e,e.next,t)<0}function Td(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Ed(e,t){let n=nf(e.i,e.x,e.y),r=nf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ef(e,t,n,r){let i=nf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function tf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function nf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rf(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var af=class{static triangulate(e,t,n=2){return Tu(e,t,n)}},of=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];sf(e),cf(n,e);let a=e.length;t.forEach(sf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,cf(n,t[e]);let o=af.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function sf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function cf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var lf=class e extends eu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},uf=class e extends eu{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},df=class e extends rs{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new go(p,3)),this.setAttribute(`normal`,new go(m,3)),this.setAttribute(`uv`,new go(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ff=class e extends rs{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new G,p=new U;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new go(s,3)),this.setAttribute(`normal`,new go(c,3)),this.setAttribute(`uv`,new go(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},pf=class e extends rs{constructor(e=new wu([new U(0,.5),new U(-.5,-.5),new U(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new go(r,3)),this.setAttribute(`normal`,new go(i,3)),this.setAttribute(`uv`,new go(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;of.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];of.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=of.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return mf(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function mf(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var hf=class e extends rs{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new go(p,3)),this.setAttribute(`normal`,new go(m,3)),this.setAttribute(`uv`,new go(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},gf=class e extends rs{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new G,f=new G,p=new G;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new go(c,3)),this.setAttribute(`normal`,new go(l,3)),this.setAttribute(`uv`,new go(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function _f(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(yf(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(yf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function vf(e){let t={};for(let n=0;n<e.length;n++){let r=_f(e[n]);for(let e in r)t[e]=r[e]}return t}function yf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function bf(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function xf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:nr.workingColorSpace}var Sf={clone:_f,merge:vf},Cf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tf=class extends ls{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cf,this.fragmentShader=wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_f(e.uniforms),this.uniformsGroups=bf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new ta().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new pr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Tn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new vr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ef=class extends Tf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ep=class extends ls{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new ta(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ta(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tp=class extends ep{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new U(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ta(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ta(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ta(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return gn(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return sn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){sn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},np=class extends ls{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new ta(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ta(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rp=class extends ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=gt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ip=class extends ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ap(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function op(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var sp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},cp=class extends sp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pt,endingEnd:pt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case mt:i=e,o=2*t-n;break;case ht:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case mt:a=e,s=2*n-t;break;case ht:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},lp=class extends sp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},up=class extends sp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},dp=class extends sp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=mp(n,t,g,y,r);i[p]=fp(x,o,_,b,m)}return i}};function fp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function pp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function mp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=fp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=pp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var hp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ap(t,this.TimeBufferType),this.values=ap(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ap(e.times,Array),values:ap(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),op(e.settings)&&(n.settings={inTangents:ap(e.settings.inTangents,Array),outTangents:ap(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new up(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lt:t=this.InterpolantFactoryMethodDiscrete;break;case ut:t=this.InterpolantFactoryMethodLinear;break;case dt:t=this.InterpolantFactoryMethodSmooth;break;case ft:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lt;case this.InterpolantFactoryMethodLinear:return ut;case this.InterpolantFactoryMethodSmooth:return dt;case this.InterpolantFactoryMethodBezier:return ft}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;op(this.settings)&&(gp(this.settings.inTangents,e),gp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;op(this.settings)&&(_p(this.settings.inTangents,e),_p(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(on(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(on(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){on(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){on(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Et(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){on(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===dt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,op(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function gp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function _p(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}hp.prototype.ValueTypeName=``,hp.prototype.TimeBufferType=Float32Array,hp.prototype.ValueBufferType=Float32Array,hp.prototype.DefaultInterpolation=ut;var vp=class extends hp{constructor(e,t,n){super(e,t,n)}};vp.prototype.ValueTypeName=`bool`,vp.prototype.ValueBufferType=Array,vp.prototype.DefaultInterpolation=lt,vp.prototype.InterpolantFactoryMethodLinear=void 0,vp.prototype.InterpolantFactoryMethodSmooth=void 0;var yp=class extends hp{constructor(e,t,n,r){super(e,t,n,r)}};yp.prototype.ValueTypeName=`color`;var bp=class extends hp{constructor(e,t,n,r){super(e,t,n,r)}};bp.prototype.ValueTypeName=`number`;var xp=class extends sp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)W.slerpFlat(i,0,a,c-o,a,c,s);return i}},Sp=class extends hp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xp(this.times,this.values,this.getValueSize(),e)}};Sp.prototype.ValueTypeName=`quaternion`,Sp.prototype.InterpolantFactoryMethodSmooth=void 0;var Cp=class extends hp{constructor(e,t,n){super(e,t,n)}};Cp.prototype.ValueTypeName=`string`,Cp.prototype.ValueBufferType=Array,Cp.prototype.DefaultInterpolation=lt,Cp.prototype.InterpolantFactoryMethodLinear=void 0,Cp.prototype.InterpolantFactoryMethodSmooth=void 0;var wp=class extends hp{constructor(e,t,n,r){super(e,t,n,r)}};wp.prototype.ValueTypeName=`vector`;var Tp={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Ep(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Ep(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Ep(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var em=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},tm=class{constructor(e){this.manager=e===void 0?em:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};tm.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var nm={},rm=class extends Error{constructor(e,t){super(e),this.response=t}},im=class extends tm{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=Tp.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(nm[e]!==void 0){nm[e].push({onLoad:t,onProgress:n,onError:r});return}nm[e]=[],nm[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&V(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=nm[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new rm(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{Tp.add(`file:${e}`,t);let n=nm[e];delete nm[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=nm[e];if(n===void 0)throw this.manager.itemError(e),t;delete nm[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},am=new WeakMap,om=class extends tm{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Tp.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=am.get(a);e===void 0&&(e=[],am.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=en(`img`);function s(){l(),t&&t(this);let n=am.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}am.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Tp.remove(`image:${e}`);let n=am.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}am.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Tp.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},sm=class extends tm{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new bc,o=new im(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType(`arraybuffer`),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(i.withCredentials),o.load(e,function(e){let n;try{n=i.parse(e)}catch(e){r===void 0?on(e):r(e);return}i._applyTexData(a,n),t&&t(a,n)},n,r),a}createDataTexture(e){let t=new bc;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image===void 0?t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data):e.image=t.image,e.wrapS=t.wrapS===void 0?u:t.wrapS,e.wrapT=t.wrapT===void 0?u:t.wrapT,e.magFilter=t.magFilter===void 0?h:t.magFilter,e.minFilter=t.minFilter===void 0?h:t.minFilter,e.anisotropy=t.anisotropy===void 0?1:t.anisotropy,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=_),t.mipmapCount===1&&(e.minFilter=h),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},cm=class extends tm{constructor(e){super(e)}load(e,t,n,r){let i=new fr,a=new om(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},lm=class extends bi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new ta(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},um=class extends lm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(bi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ta(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},dm=new vr,fm=new G,pm=new G,mm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=v,this.map=null,this.mapPass=null,this.matrix=new vr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ll,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new pr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;fm.setFromMatrixPosition(e.matrixWorld),t.position.copy(fm),pm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){dm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(dm,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(dm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hm=new G,gm=new W,_m=new G,vm=class extends bi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new vr,this.projectionMatrix=new vr,this.projectionMatrixInverse=new vr,this.coordinateSystem=wt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hm,gm,_m),_m.x===1&&_m.y===1&&_m.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hm,gm,_m.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(hm,gm,_m),_m.x===1&&_m.y===1&&_m.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hm,gm,_m.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ym=new G,bm=new U,xm=new U,Sm=class extends vm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mn*2*Math.atan(Math.tan(pn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ym.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ym.x,ym.y).multiplyScalar(-e/ym.z),ym.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ym.x,ym.y).multiplyScalar(-e/ym.z)}getViewSize(e,t){return this.getViewBounds(e,bm,xm),t.subVectors(xm,bm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cm=class extends vm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wm=class extends mm{constructor(){super(new Cm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tm=class extends lm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(bi.DEFAULT_UP),this.updateMatrix(),this.target=new bi,this.shadow=new wm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Em=-90,eh=1,th=class extends bi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Sm(Em,eh,e,t);r.layers=this.layers,this.add(r);let i=new Sm(Em,eh,e,t);i.layers=this.layers,this.add(i);let a=new Sm(Em,eh,e,t);a.layers=this.layers,this.add(a);let o=new Sm(Em,eh,e,t);o.layers=this.layers,this.add(o);let s=new Sm(Em,eh,e,t);s.layers=this.layers,this.add(s);let c=new Sm(Em,eh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},nh=class extends Sm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},rh=RegExp(`[\\[\\]\\.:\\/]`,`g`),ih=`[^\\[\\]\\.:\\/]`,ah=`((?:WC+[\\/:])*)`.replace(`WC`,ih),oh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ih),sh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ih),ch=RegExp(`^`+ah+`([^\\[\\]:\\/]+)?`+oh+sh+`$`),lh=[`material`,`materials`,`bones`,`map`],uh=[`__proto__`,`constructor`,`prototype`],dh=class{constructor(e,t,n){let r=n||fh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},fh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(rh,``)}static parseTrackName(e){let t=ch.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);lh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(uh.includes(r)||uh.includes(n.objectIndex)||uh.includes(i)||uh.includes(a)){on(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){on(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){on(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){on(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){on(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){on(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){on(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){on(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){on(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){on(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){on(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){on(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fh.Composite=dh,fh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},fh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},fh.prototype.GetterByBindingType=[fh.prototype._getValue_direct,fh.prototype._getValue_array,fh.prototype._getValue_arrayElement,fh.prototype._getValue_toArray],fh.prototype.SetterByBindingTypeAndVersioning=[[fh.prototype._setValue_direct,fh.prototype._setValue_direct_setNeedsUpdate,fh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fh.prototype._setValue_array,fh.prototype._setValue_array_setNeedsUpdate,fh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fh.prototype._setValue_arrayElement,fh.prototype._setValue_arrayElement_setNeedsUpdate,fh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fh.prototype._setValue_fromArray,fh.prototype._setValue_fromArray_setNeedsUpdate,fh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ph=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=gn(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(gn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var mh=class extends un{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}},hh=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function gh(e){Math.abs(e)>65504&&V(`DataUtils.toHalfFloat(): Value out of range.`),e=gn(e,-65504,65504),hh.floatView[0]=e;let t=hh.uint32View[0],n=t>>23&511;return hh.baseTable[n]+((t&8388607)>>hh.shiftTable[n])}function _h(e){let t=e>>10;return hh.uint32View[0]=hh.mantissaTable[hh.offsetTable[t]+(e&1023)]+hh.exponentTable[t],hh.floatView[0]}var vh=class{static toHalfFloat(e){return gh(e)}static fromHalfFloat(e){return _h(e)}};function yh(e,t,n,r){let i=bh(r);switch(n){case j:return e*t;case te:case ne:return e*t/i.components*i.byteLength;case F:case re:return e*t*2/i.components*i.byteLength;case M:return e*t*3/i.components*i.byteLength;case N:case ie:return e*t*4/i.components*i.byteLength;case I:case L:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case se:case le:return Math.max(e,16)*Math.max(t,8)/4;case R:case ce:return Math.max(e,8)*Math.max(t,8)/2;case ue:case de:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fe:case he:case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ve:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ye:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case nt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case rt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case z:case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ot:case B:return Math.ceil(e/4)*Math.ceil(t/4)*8;case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function bh(e){switch(e){case v:case y:return{byteLength:1,components:1};case x:case b:case T:return{byteLength:2,components:1};case E:case D:return{byteLength:2,components:4};case C:case S:case w:return{byteLength:4,components:1};case k:case A:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function xh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Sh(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var Ch={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},wh=class extends hr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new yl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new wl(5,5,5),i=new Tf({name:`CubemapFromEquirect`,uniforms:_f(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new oc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=h),new th(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Th=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new th(1,10,null),this._boxMesh=new oc(new wl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ng(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ng(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Eh(e,t,n){return new wh(e,{minFilter:_,generateMipmaps:t,type:T,colorSpace:vt,depthBuffer:n})}function eg(e,t,n){return new Tf({name:e,uniforms:t,vertexShader:Ch.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function tg(e){return eg(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ng(e){return eg(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var rg=256,ig=256,ag=512,og=class{constructor(e){this._cubeMapGenerator=new Th(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(yn(6/i),16),rg),o=Math.min(2*a,ig),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Eh(a,!1,!1),n.texture.minFilter=h);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=sg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(yn(n),ig),ag);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Eh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function sg(){return eg(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var K={common:{diffuse:{value:new ta(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Tn},alphaMap:{value:null},alphaMapTransform:{value:new Tn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Tn}},envmap:{envMap:{value:null},envMapRotation:{value:new Tn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Tn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Tn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Tn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Tn},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Tn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Tn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Tn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Tn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ta(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ta(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Tn},alphaTest:{value:0},uvTransform:{value:new Tn}},sprite:{diffuse:{value:new ta(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Tn},alphaMap:{value:null},alphaMapTransform:{value:new Tn},alphaTest:{value:0}}},cg={basic:{uniforms:vf([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:Ch.meshbasic_vert,fragmentShader:Ch.meshbasic_frag},lambert:{uniforms:vf([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new ta(0)},envMapIntensity:{value:1}}]),vertexShader:Ch.meshlambert_vert,fragmentShader:Ch.meshlambert_frag},phong:{uniforms:vf([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new ta(0)},specular:{value:new ta(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ch.meshphong_vert,fragmentShader:Ch.meshphong_frag},standard:{uniforms:vf([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new ta(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ch.meshphysical_vert,fragmentShader:Ch.meshphysical_frag},toon:{uniforms:vf([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new ta(0)}}]),vertexShader:Ch.meshtoon_vert,fragmentShader:Ch.meshtoon_frag},matcap:{uniforms:vf([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:Ch.meshmatcap_vert,fragmentShader:Ch.meshmatcap_frag},points:{uniforms:vf([K.points,K.fog]),vertexShader:Ch.points_vert,fragmentShader:Ch.points_frag},dashed:{uniforms:vf([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ch.linedashed_vert,fragmentShader:Ch.linedashed_frag},depth:{uniforms:vf([K.common,K.displacementmap]),vertexShader:Ch.depth_vert,fragmentShader:Ch.depth_frag},normal:{uniforms:vf([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:Ch.meshnormal_vert,fragmentShader:Ch.meshnormal_frag},sprite:{uniforms:vf([K.sprite,K.fog]),vertexShader:Ch.sprite_vert,fragmentShader:Ch.sprite_frag},background:{uniforms:{uvTransform:{value:new Tn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ch.background_vert,fragmentShader:Ch.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Tn}},vertexShader:Ch.backgroundCube_vert,fragmentShader:Ch.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ch.cube_vert,fragmentShader:Ch.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ch.equirect_vert,fragmentShader:Ch.equirect_frag},distance:{uniforms:vf([K.common,K.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ch.distance_vert,fragmentShader:Ch.distance_frag},shadow:{uniforms:vf([K.lights,K.fog,{color:{value:new ta(0)},opacity:{value:1}}]),vertexShader:Ch.shadow_vert,fragmentShader:Ch.shadow_frag}};cg.physical={uniforms:vf([cg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Tn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Tn},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Tn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Tn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Tn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Tn},sheen:{value:0},sheenColor:{value:new ta(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Tn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Tn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Tn},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Tn},attenuationDistance:{value:0},attenuationColor:{value:new ta(0)},specularColor:{value:new ta(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Tn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Tn},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Tn}}]),vertexShader:Ch.meshphysical_vert,fragmentShader:Ch.meshphysical_frag};var lg={r:0,b:0,g:0},ug=new vr,dg=new Tn;dg.set(-1,0,0,0,1,0,0,0,1);function fg(e,t,n,r,i,a){let o=new ta(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new og(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(lg,xf(e)),n.buffers.color.setClear(lg.r,lg.g,lg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new oc(new wl(1,1,1),new Tf({name:`BackgroundCubeMaterial`,uniforms:_f(cg.backgroundCube.uniforms),vertexShader:cg.backgroundCube.vertexShader,fragmentShader:cg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ug.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(dg),l.material.toneMapped=nr.getTransfer(i.colorSpace)!==bt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new oc(new df(2,2),new Tf({name:`BackgroundMaterial`,uniforms:_f(cg.background.uniforms),vertexShader:cg.background.vertexShader,fragmentShader:cg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=nr.getTransfer(i.colorSpace)!==bt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function pg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function mg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function hg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(V(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function gg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ss,s=new Tn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var _g=256,vg=3,yg=20,bg=256,xg=16,Sg=3,Cg=new G,wg=new ta,Tg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Th(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Cg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(wg));let h=new th(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_g,yn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?_g:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Eh(e,!1,!1),n=Math.log2(e)-vg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Eh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Eg(),this._integrationMaterial=e_());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/xg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Sg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(bg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=t_());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function Eg(){return eg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bg}u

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
	`)}function e_(){return eg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xg}},`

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
	`)}function t_(){return eg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yg}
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
	`)}function n_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new wh(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new Tg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new Tg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function r_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&sn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function i_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ho:mo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function a_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function o_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:on(`WebGLInfo: Unknown draw mode:`,r)}}}}function s_(e,t,n){let r=new WeakMap,i=new pr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new gr(h,p,m,u);g.type=w,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new U(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function c_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var l_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function u_(e,t,n,r,i,a){let o=new hr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new rs;u.setAttribute(`position`,new go([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new go([0,2,0,0,2,0],2));let d=new Ef({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new oc(u,d),p=new Cm(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new hr(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}),c=new hr(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new xl(t,n),a===!0&&(l.format=P,l.type=O)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},nr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=l_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var d_=new fr,f_=new xl(1,1),p_=new Sl(1),m_=new gr,h_=new _r,g_=new yl,__=[],v_=[],y_=new Float32Array(16),b_=new Float32Array(9),x_=new Float32Array(4);function S_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=__[i];if(a===void 0&&(a=new Float32Array(i),__[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function C_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function w_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function T_(e,t){let n=v_[t];n===void 0&&(n=new Int32Array(t),v_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function E_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function e1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(C_(n,t))return;e.uniform2fv(this.addr,t),w_(n,t)}}function t1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(C_(n,t))return;e.uniform3fv(this.addr,t),w_(n,t)}}function n1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(C_(n,t))return;e.uniform4fv(this.addr,t),w_(n,t)}}function r1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(C_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),w_(n,t)}else{if(C_(n,r))return;x_.set(r),e.uniformMatrix2fv(this.addr,!1,x_),w_(n,r)}}function i1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(C_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),w_(n,t)}else{if(C_(n,r))return;b_.set(r),e.uniformMatrix3fv(this.addr,!1,b_),w_(n,r)}}function a1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(C_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),w_(n,t)}else{if(C_(n,r))return;y_.set(r),e.uniformMatrix4fv(this.addr,!1,y_),w_(n,r)}}function o1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function s1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(C_(n,t))return;e.uniform2iv(this.addr,t),w_(n,t)}}function c1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(C_(n,t))return;e.uniform3iv(this.addr,t),w_(n,t)}}function l1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(C_(n,t))return;e.uniform4iv(this.addr,t),w_(n,t)}}function u1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function d1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(C_(n,t))return;e.uniform2uiv(this.addr,t),w_(n,t)}}function f1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(C_(n,t))return;e.uniform3uiv(this.addr,t),w_(n,t)}}function p1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(C_(n,t))return;e.uniform4uiv(this.addr,t),w_(n,t)}}function m1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function h1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?m1(f_):d_,n.setTexture2D(t||a,i)}function g1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||h_,i)}function _1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?m1(p_):g_,n.setTextureCube(t||a,i)}function v1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||m_,i)}function y1(e){switch(e){case 5126:return E_;case 35664:return e1;case 35665:return t1;case 35666:return n1;case 35674:return r1;case 35675:return i1;case 35676:return a1;case 5124:case 35670:return o1;case 35667:case 35671:return s1;case 35668:case 35672:return c1;case 35669:case 35673:return l1;case 5125:return u1;case 36294:return d1;case 36295:return f1;case 36296:return p1;case 35678:case 36198:case 36298:case 36306:case 35682:return h1;case 35679:case 36299:case 36307:return g1;case 35680:case 36300:case 36308:case 36293:return _1;case 36289:case 36303:case 36311:case 36292:return v1}}function b1(e,t){e.uniform1fv(this.addr,t)}function x1(e,t){let n=S_(t,this.size,2);e.uniform2fv(this.addr,n)}function S1(e,t){let n=S_(t,this.size,3);e.uniform3fv(this.addr,n)}function C1(e,t){let n=S_(t,this.size,4);e.uniform4fv(this.addr,n)}function w1(e,t){let n=S_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function T1(e,t){let n=S_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function E1(e,t){let n=S_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function e0(e,t){e.uniform1iv(this.addr,t)}function t0(e,t){e.uniform2iv(this.addr,t)}function n0(e,t){e.uniform3iv(this.addr,t)}function r0(e,t){e.uniform4iv(this.addr,t)}function i0(e,t){e.uniform1uiv(this.addr,t)}function a0(e,t){e.uniform2uiv(this.addr,t)}function o0(e,t){e.uniform3uiv(this.addr,t)}function s0(e,t){e.uniform4uiv(this.addr,t)}function c0(e,t,n){let r=this.cache,i=t.length,a=T_(n,i),o;C_(r,a)||(e.uniform1iv(this.addr,a),w_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?m1(f_):d_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function l0(e,t,n){let r=this.cache,i=t.length,a=T_(n,i);C_(r,a)||(e.uniform1iv(this.addr,a),w_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||h_,a[e])}function u0(e,t,n){let r=this.cache,i=t.length,a=T_(n,i),o;C_(r,a)||(e.uniform1iv(this.addr,a),w_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?m1(p_):g_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function d0(e,t,n){let r=this.cache,i=t.length,a=T_(n,i);C_(r,a)||(e.uniform1iv(this.addr,a),w_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||m_,a[e])}function f0(e){switch(e){case 5126:return b1;case 35664:return x1;case 35665:return S1;case 35666:return C1;case 35674:return w1;case 35675:return T1;case 35676:return E1;case 5124:case 35670:return e0;case 35667:case 35671:return t0;case 35668:case 35672:return n0;case 35669:case 35673:return r0;case 5125:return i0;case 36294:return a0;case 36295:return o0;case 36296:return s0;case 35678:case 36198:case 36298:case 36306:case 35682:return c0;case 35679:case 36299:case 36307:return l0;case 35680:case 36300:case 36308:case 36293:return u0;case 36289:case 36303:case 36311:case 36292:return d0}}var p0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=y1(t.type)}},m0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=f0(t.type)}},h0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},g0=/(\w+)(\])?(\[|\.)?/g;function _0(e,t){e.seq.push(t),e.map[t.id]=t}function v0(e,t,n){let r=e.name,i=r.length;for(g0.lastIndex=0;;){let a=g0.exec(r),o=g0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){_0(n,l===void 0?new p0(s,e,t):new m0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new h0(s),_0(n,e)),n=e}}}var y0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);v0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function b0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var x0=37297,S0=0;function C0(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var w0=new Tn;function T0(e){nr._getMatrix(w0,nr.workingColorSpace,e);let t=`mat3( ${w0.elements.map(e=>e.toFixed(4))} )`;switch(nr.getTransfer(e)){case yt:return[t,`LinearTransferOETF`];case bt:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function E0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+C0(e.getShaderSource(t),r)}return i}var ev={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},tv=new G;function nv(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function rv(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function iv(e){return e!==``}function av(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ov(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function cv(e){return e.replace(sv,lv)}function lv(e,t){let n=Ch[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return cv(n)}var uv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dv(e){return e.replace(uv,fv)}function fv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function pv(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var mv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},hv={302:`ENVMAP_MODE_REFRACTION`},gv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function _v(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return mv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:hv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:gv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(iv).join(`
`),p=nv(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(iv).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(iv).join(`
`)).length>0&&(g+=`
`)):(h=[pv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(iv).join(`
`),g=[pv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Ch.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ev[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Ch.colorspace_pars_fragment,function(e,t){let n=T0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(nr.getLuminanceCoefficients(tv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${tv.x.toFixed(4)}, ${tv.y.toFixed(4)}, ${tv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(iv).join(`
`)),o=cv(o),o=av(o,n),o=ov(o,n),s=cv(s),s=av(s,n),s=ov(s,n),o=dv(o),s=dv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=b0(i,i.VERTEX_SHADER,v),x=b0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=E0(i,b,`vertex`),n=E0(i,x,`fragment`);on(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new y0(i,m),w=rv(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,x0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=S0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var vv=0,yv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bv(e),t.set(e,n)),n}},bv=class{constructor(e){this.id=vv++,this.code=e,this.usedTimes=0}};function xv(e,t,n,r,i,a){let o=new ni,s=new yv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=cg[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,ne=!!x,F=ne&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,I=!!i.bumpMap&&i.wireframe===!1,L=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,R=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=ce&&!!i.anisotropyMap,_e=le&&!!i.clearcoatMap,ve=le&&!!i.clearcoatNormalMap,ye=le&&!!i.clearcoatRoughnessMap,be=ue&&!!i.diffuseRoughnessMap,xe=pe&&!!i.iridescenceMap,Se=pe&&!!i.iridescenceThicknessMap,Ce=me&&!!i.sheenColorMap,we=me&&!!i.sheenRoughnessMap,Te=!!i.specularMap,Ee=!!i.specularColorMap,et=!!i.specularIntensityMap,tt=he&&!!i.transmissionMap,nt=he&&!!i.thicknessMap,rt=!!i.gradientMap,z=!!i.alphaMap,it=i.alphaTest>0,at=!!i.alphaHash,ot=!!i.extensions,B=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(B=e.toneMapping);let st=F?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ct={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:nr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:F,envMapMaxLod:F?st.length-1:null,envMapSize:F?st[0].width:null,aoMap:re,lightMap:ie,bumpMap:I,normalMap:L,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:L&&i.normalMapType===1,normalMapTangentSpace:L&&i.normalMapType===0,packedNormalMap:L&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:R,roughnessMap:se,anisotropy:ce,anisotropyMap:ge,clearcoat:le,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,diffuseRoughness:ue,diffuseRoughnessMap:be,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:me,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:Te,specularColorMap:Ee,specularIntensityMap:et,transmission:he,transmissionMap:tt,thicknessMap:nt,gradientMap:rt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:z,alphaTest:it,alphaHash:at,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:I&&p(i.bumpMap.channel),normalMapUv:L&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:R&&p(i.metalnessMap.channel),roughnessMapUv:se&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:we&&p(i.sheenRoughnessMap.channel),specularMapUv:Te&&p(i.specularMap.channel),specularColorMapUv:Ee&&p(i.specularColorMap.channel),specularIntensityMapUv:et&&p(i.specularIntensityMap.channel),transmissionMapUv:tt&&p(i.transmissionMap.channel),thicknessMapUv:nt&&p(i.thicknessMap.channel),alphaMapUv:z&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(L||ce),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||z),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&L===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:B,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&nr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&nr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ot&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ot&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ct.vertexUv1s=c.has(1),ct.vertexUv2s=c.has(2),ct.vertexUv3s=c.has(3),c.clear(),ct},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=cg[t];n=Sf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new _v(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Sv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function Cv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function wv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Tv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||Cv),r.length>1&&r.sort(t||wv),i.length>1&&i.sort(t||wv)}}}function Ev(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new Tv,e.set(t,[i])):n>=r.length?(i=new Tv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function ey(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new ta};break;case`SpotLight`:n={position:new G,direction:new G,color:new ta,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new ta,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new ta,groundColor:new ta};break;case`RectAreaLight`:n={color:new ta,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function ty(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ny=0;function ry(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function iy(e){let t=new ey,n=ty(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,a=new vr,o=new vr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(ry);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=ny++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function ay(e){let t=new iy(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function oy(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ay(e),t.set(n,[a])):r>=i.length?(a=new ay(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cy=`uniform sampler2D shadow_pass;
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
}`,ly=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],uy=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],dy=new vr,fy=new G,py=new G;function my(e,t,n){let r=new ll,i=new U,a=new U,o=new pr,s=new rp,c=new ip,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},p=new Tf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:sy,fragmentShader:cy}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new rs;g.setAttribute(`position`,new po(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new oc(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){V(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let g=d.getFrameExtents();i.multiply(g),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/g.x),i.x=a.x*g.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/g.y),i.y=a.y*g.y,d.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new hr(i.x,i.y,{format:F,type:T,minFilter:h,magFilter:h,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new xl(i.x,i.y,w),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ee,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f}else l.isPointLight?(d.map=new wh(i.x),d.map.depthTexture=new Sl(i.x,C)):(d.map=new hr(i.x,i.y),d.map.depthTexture=new xl(i.x,i.y,C)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ee,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=h,d.map.depthTexture.magFilter=h):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),fy.setFromMatrixPosition(l.matrixWorld),e.position.copy(fy),py.copy(e.position),py.add(ly[t]),e.up.copy(uy[t]),e.lookAt(py),e.updateMatrixWorld(),n.makeTranslation(-fy.x,-fy.y,-fy.z),dy.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(dy,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new hr(i.x,i.y,{format:F,type:T}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function hy(e,t){let n=new function(){let t=!1,n=new pr,r=null,i=new pr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?I(e.DEPTH_TEST):L(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ln[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?I(e.STENCIL_TEST):L(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ta(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new pr().fromArray(P),F=new pr().fromArray(te);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),I(e.DEPTH_TEST),r.setFunc(3),se(!1),ce(1),I(e.CULL_FACE),R(0);function I(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function L(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ae={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ae[103]=e.MIN,ae[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function R(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(L(e.BLEND),p=!1);else if(p===!1&&(I(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:on(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:on(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:on(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:on(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ae[n],ae[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function se(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ce(t){t===0?L(e.CULL_FACE):(I(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function le(t,n,i){t?(I(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):L(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:I,disable:L,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:R,setMaterial:function(t,a){t.side===2?L(e.CULL_FACE):I(e.CULL_FACE);let o=t.side===1;a&&(o=!o),se(o),t.blending===1&&t.transparent===!1?R(0):R(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),le(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?I(e.SAMPLE_ALPHA_TO_COVERAGE):L(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:se,setCullFace:ce,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:le,setScissorTest:function(t){t?I(e.SCISSOR_TEST):L(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){on(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){on(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){on(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){on(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){on(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){on(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){on(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){on(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){on(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){on(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){F.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),F.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ta(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),F.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function gy(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new U,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):en(`canvas`)}function D(e,t,n){let r=1,i=Ee(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?yt:nr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function te(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ne(e){re(e.target)}function F(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,ne),te(e),I(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ie(e){e.removeEventListener(`dispose`,F),te(e),ae(e)}function I(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&L(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function L(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function ae(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let oe=0;function R(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function se(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ce(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let le={[l]:e.REPEAT,[u]:e.CLAMP_TO_EDGE,[d]:e.MIRRORED_REPEAT},ue={[f]:e.NEAREST,[p]:e.NEAREST_MIPMAP_NEAREST,[m]:e.NEAREST_MIPMAP_LINEAR,[h]:e.LINEAR,[g]:e.LINEAR_MIPMAP_NEAREST,[_]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&sn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=f,s=s!==1003&&s!==1006&&a.mipmaps.length>0?p:f),e.texParameteri(n,e.TEXTURE_WRAP_S,le[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,le[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,le[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ue[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ue[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,de[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne),ee(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=R(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&L(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=me(n.start,r.width,4),c=me(t.start,r.width,4);n.start<=i+1&&a===c&&me(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ge(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=pe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=nr.getPrimaries(nr.workingColorSpace),r=o.colorSpace===``?null:nr.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=D(o.image,!1,i.maxTextureSize);r=Te(o,r);let f=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=j(o.internalFormat,f,p,o.normalized,o.colorSpace,o.isVideoTexture);fe(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,x=N(o,r);if(o.isDepthTexture)m=M(o.format===P,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),y&&he(o,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],o.format!==1023){if(f!==null){if(_){if(y){if(o.layerUpdates.size>0){let r=yh(h.width,h.height,o.format,o.type);for(let i of o.layerUpdates){let a=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,f,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),y){if(o.layerUpdates.size>0){let t=yh(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,f,p,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),b.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=Ee(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);o.generateMipmaps=!1}else if(_){if(v){let t=Ee(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function _e(t,o,s){if(o.image.length!==6)return;let c=pe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=nr.getPrimaries(nr.workingColorSpace),r=o.colorSpace===``?null:nr.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Te(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=N(o,h),C;if(fe(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=M(o.format===P,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Ee(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ve(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),we(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Ce(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;we(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);we(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function be(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ce(i.depthTexture,0):se(i.depthTexture,0);let u=c.__webglTexture,d=Ce(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)we(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)we(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function xe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)be(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?be(i.__webglFramebuffer[0],t,0):be(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ye(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ye(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Se=[];function Ce(e){return Math.min(i.maxSamples,e.samples)}function we(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Te(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(nr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):on(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ee(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=oe;return e>=i.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),oe+=1,e},this.resetTextureUnits=function(){oe=0},this.getTextureUnits=function(){return oe},this.setTextureUnits=function(e){oe=e},this.setTexture2D=se,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ce,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ve(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&xe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,F),ee(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&we(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Ce(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ye(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),fe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ve(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ve(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),fe(c,a),ve(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),fe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ve(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ve(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&xe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(we(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Se.length=0,Se.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Se.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Se))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=we,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}C.clear(),b.clear()}}function _y(e,t){return{convert:function(n,r=``){let i,a=nr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var vy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yy=`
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

}`,by=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Cl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tf({vertexShader:vy,fragmentShader:yy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new oc(new df(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xy=class extends un{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new by,g={},_=t.getContextAttributes(),y=null,b=null,x=[],S=[],w=new U,T=null,E=null,D=new Sm;D.viewport=new pr;let k=new Sm;k.viewport=new pr;let A=[D,k],j=new nh,M=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new Ci,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new Ci,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new Ci,x[e]=t),t.getHandSpace()};function ne(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function F(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,F),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}M=null,te=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,F),r.addEventListener(`inputsourceschange`,re),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?P:ee,a=_.stencil?O:C);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new hr(d.textureWidth,d.textureHeight,{format:N,type:v,depthTexture:new xl(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new hr(f.framebufferWidth,f.framebufferHeight,{format:N,type:v,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=k.near=D.near=t,j.far=k.far=D.far=n,(M!==j.near||te!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,te=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,k.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;ie(j,i);for(let e=0;e<a.length;e++)ie(a[e],i);j.projectionMatrix.copy(D.projectionMatrix),j.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),I(e,j,i)};function I(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=mn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let L=null,ae=new xh;ae.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=A[n];o===void 0&&(o=new Sm,o.layers.enable(n),o.viewport=new pr,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Cl,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}L&&L(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){L=e},this.dispose=function(){}}},Sy=new vr,Cy=new Tn;Cy.set(-1,0,0,0,1,0,0,0,1);function wy(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Sy.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Cy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,xf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function Ty(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var Ey=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),e2=null;function t2(){return e2===null&&(e2=new bc(Ey,16,16,F,T),e2.name=`DFG_LUT`,e2.minFilter=h,e2.magFilter=h,e2.wrapS=u,e2.wrapT=u,e2.generateMipmaps=!1,e2.needsUpdate=!0),e2}var n2=class{constructor(e={}){let{canvas:t=tn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=v}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ie,re,ne]),g=new Set([v,C,x,O,E,D]),y=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,k=null,A=[],j=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ee=!1,P=null,te=null,F=null,I=null;this._outputColorSpace=_t;let L=0,ae=0,oe=null,R=-1,se=null,ce=new pr,le=new pr,ue=null,de=new ta(0),fe=0,pe=t.width,me=t.height,he=1,ge=null,_e=null,ve=new pr(0,0,pe,me),ye=new pr(0,0,pe,me),be=!1,xe=new ll,Se=new dl,Ce=!1,we=!1,Te=new vr,Ee=new G,et=new pr,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function rt(){return oe===null?he:1}let z=n;function it(e,n){return t.getContext(e,n)}let at,ot,B,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,vt,yt,bt,xt,St,Ct,Tt,Et,en,nn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),z===null){let t=`webgl2`;if((z=it(t,e))===null)throw it(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}an()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),on(`WebGLRenderer: `+e.message),e}function an(){at=new r_(z),at.init(),Et=new _y(z,at),ot=new hg(z,at,e,Et),B=new hy(z,at),ot.reversedDepthBuffer&&d&&B.buffers.depth.setReversed(!0),te=z.createFramebuffer(),F=z.createFramebuffer(),I=z.createFramebuffer(),st=new o_(z),ct=new Sv,lt=new gy(z,at,B,ct,ot,Et,st),ut=new n_(N),dt=new Sh(z),en=new pg(z,dt),ft=new i_(z,dt,st,en),pt=new c_(z,ft,dt,en,st),St=new s_(z,ot,lt),yt=new gg(ct),mt=new xv(N,ut,at,ot,en,yt),ht=new wy(N,ct),gt=new Ev,vt=new oy(at),xt=new fg(N,ut,B,pt,p,s),bt=new my(N,pt,ot),nn=new Ty(z,st,ot,B),Ct=new mg(z,at,st),Tt=new a_(z,at,st),st.programs=mt.programs,N.capabilities=ot,N.extensions=at,N.properties=ct,N.renderLists=gt,N.shadowMap=bt,N.state=B,N.info=st}m!==1009&&(M=new u_(m,t.width,t.height,o,r,i));let sn=new xy(N,z);this.xr=sn,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=at.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=at.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(e){e!==void 0&&e!==he&&(he=e,this.setSize(pe,me,!1))},this.getSize=function(e){return e.set(pe,me)},this.setSize=function(e,n,r=!0){sn.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(pe=e,me=n,t.width=Math.floor(e*he),t.height=Math.floor(n*he),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(pe*he,me*he).floor()},this.setDrawingBufferSize=function(e,n,r){pe=e,me=n,he=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)on(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ce)},this.getViewport=function(e){return e.copy(ve)},this.setViewport=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),B.viewport(ce.copy(ve).multiplyScalar(rt()).round())},this.getScissor=function(e){return e.copy(ye)},this.setScissor=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),B.scissor(le.copy(ye).multiplyScalar(rt()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(e){B.setScissorTest(be=e)},this.setOpaqueSort=function(e){ge=e},this.setTransparentSort=function(e){_e=e},this.getClearColor=function(e){return e.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(oe!==null){let t=oe.texture.format;e=h.has(t)}if(e){let e=oe.texture.type,t=g.has(e),n=xt.getClearColor(),r=xt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,z.clearBufferuiv(z.COLOR,0,y)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,z.clearBufferiv(z.COLOR,0,b))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),M!==null&&M.dispose(),xt.dispose(),gt.dispose(),vt.dispose(),lt.dispose(),ct.dispose(),ut.dispose(),pt.dispose(),ft.dispose(),en.dispose(),nn.dispose(),mt.dispose(),sn.dispose(),sn.removeEventListener(`sessionstart`,hn),sn.removeEventListener(`sessionend`,gn),_n.stop()};function ln(e){e.preventDefault(),rn(`WebGLRenderer: Context Lost.`),ee=!0}function un(){rn(`WebGLRenderer: Context Restored.`),ee=!1;let e=st.autoReset,t=bt.enabled,n=bt.autoUpdate,r=bt.needsUpdate,i=bt.type;an(),st.autoReset=e,bt.enabled=t,bt.autoUpdate=n,bt.needsUpdate=r,bt.type=i}function dn(e){on(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=ct.get(e).programs;t!==void 0&&(t.forEach(function(e){mt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&mt.releaseShaderCache(e)})(e),ct.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=tt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Tn(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ft.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;en.setup(i,r,s,n,c);let h,g=Ct;if(c!==null&&(h=dt.get(c),(g=Tt).setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*rt()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*rt()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(at.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?dt.get(c).bytesPerElement:1,o=ct.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pn(e,t,n,r){P!==null&&e.isNodeMaterial&&P.setObject(r,e),Ce===!0&&yt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,U(e,t,r),e.side=0,e.needsUpdate=!0,U(e,t,r),e.side=2):U(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),P!==null&&P.renderStart(e,t,n),k=vt.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),P!==null&&P.updateLights(k.state.lightsArray),we=this.localClippingEnabled,(Ce=yt.init(this.clippingPlanes,we))===!0&&yt.setGlobalState(this.clippingPlanes,t),P!==null&&bt.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pn(o,n,t,e),r.add(o)}else pn(i,n,t,e),r.add(i)}}),k=j.pop(),P!==null&&P.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ct.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}at.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mn=null;function hn(){_n.stop()}function gn(){_n.start()}let _n=new xh;_n.setAnimationLoop(function(e){mn&&mn(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){mn=e,sn.setAnimationLoop(e),e===null?_n.stop():_n.start()},sn.addEventListener(`sessionstart`,hn),sn.addEventListener(`sessionend`,gn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){on(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;P!==null&&P.renderStart(e,t);let n=sn.enabled===!0&&sn.isPresenting===!0,r=M!==null&&(oe===null||n)&&M.begin(N,oe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),sn.enabled===!0&&sn.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(sn.cameraAutoUpdate===!0&&sn.updateCamera(t),t=sn.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,oe),k=vt.get(e,j.length),k.init(t),k.state.textureUnits=lt.getTextureUnits(),j.push(k),Te.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Se.setFromArrayCamera(t):xe.setFromProjectionMatrix(Te,wt,t.reversedDepth),we=this.localClippingEnabled,Ce=yt.init(this.clippingPlanes,we),w=gt.get(e,A.length),w.init(),A.push(w),this.info.render.frame++,sn.enabled===!0&&sn.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,N.sortObjects)}vn(e,t,0,N.sortObjects),w.finish(),P!==null&&P.updateLights(k.state.lightsArray),N.sortObjects===!0&&w.sort(ge,_e),(nt=sn.enabled===!1||sn.isPresenting===!1||sn.hasDepthSensing()===!1)&&xt.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&yt.beginShadows();let i=k.state.shadowsArray;if(bt.render(i,e,t),Ce===!0&&yt.endShadows(),(r&&M.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);nt&&xt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(w,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),nt&&xt.render(e),yn(w,e,t)}oe!==null&&ae===0&&(lt.updateMultisampleRenderTarget(oe),lt.updateRenderTargetMipmap(oe)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),en.resetDefaultState(),R=-1,se=null,j.pop(),j.length>0?(k=j[j.length-1],lt.setTextureUnits(k.state.textureUnits),Ce===!0&&yt.setGlobalState(N.clippingPlanes,k.state.camera)):k=null,A.pop(),w=A.length>0?A[A.length-1]:null,P!==null&&P.renderEnd()};function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&et.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Te);let i=pt.update(e),a=e.material;a.visible&&w.push(e,i,a,n,et.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=pt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),et.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),et.copy(e.boundingSphere.center)),et.applyMatrix4(e.matrixWorld).applyMatrix4(Te)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,et.z,s,t)}}else a.visible&&w.push(e,i,a,n,et.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Ce===!0&&yt.setGlobalState(N.clippingPlanes,n),r&&B.viewport(ce.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=at.has(`EXT_color_buffer_half_float`)||at.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new hr(1,1,{generateMipmaps:!0,type:e?T:v,minFilter:_,samples:Math.max(4,ot.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nr.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||ce;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(de),(fe=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),nt&&xt.render(n);let u=N.toneMapping;N.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Ce===!0&&yt.setGlobalState(N.clippingPlanes,r),xn(e,n,r),lt.updateMultisampleRenderTarget(a),lt.updateRenderTargetMipmap(a),at.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(lt.updateMultisampleRenderTarget(a),lt.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(de,fe),d!==void 0&&(r.viewport=d),N.toneMapping=u}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Sn(o,t,n,s,l,c)}}function Sn(e,t,n,r,i,a){P!==null&&i.isNodeMaterial&&P.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function H(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function U(e,t,n){t.isScene!==!0&&(t=tt);let r=ct.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=mt.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=mt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ut.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wn(e,s),d}else s.uniforms=mt.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,N),d=mt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=yt.uniform),wn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=H(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function W(e,t,n,r,i){let a=ct.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=U(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Cn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=y0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wn(e,t){let n=ct.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tn(e,t,n,r,i){t.isScene!==!0&&(t=tt),lt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=oe===null?N.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:nr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ut.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=ct.get(r),y=k.state.lights;if(Ce===!0&&(we===!0||e!==se)){let t=e===se&&r.id===R;yt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==yt.numPlanes||v.numIntersection!==yt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===H(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||x===!0)&&(C=x===!0?W(r,t,i,s,h):U(r,t,i),P&&r.isNodeMaterial&&P.onUpdateProgram(r,C,v));let w=!1,T=!1,E=!1,D=C.getUniforms(),O=v.uniforms;if(B.useProgram(C.program)&&(E=T=w=!0),r.id!==R&&(R=r.id,T=!0),w||se!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(z,`projectionMatrix`,e.projectionMatrix),D.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(z,Ee.setFromMatrixPosition(e.matrixWorld)),ot.logarithmicDepthBuffer&&D.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),se!==e&&(se=e,E=T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&D.setValue(z,`sunShadowMap`,y.state.sunShadowMap,lt),y.state.directionalShadowMap.length>0&&D.setValue(z,`directionalShadowMap`,y.state.directionalShadowMap,lt),y.state.spotShadowMap.length>0&&D.setValue(z,`spotShadowMap`,y.state.spotShadowMap,lt),y.state.pointShadowMap.length>0&&D.setValue(z,`pointShadowMap`,y.state.pointShadowMap,lt)),i.isSkinnedMesh){D.setOptional(z,i,`bindMatrix`),D.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(z,`boneTexture`,e.boneTexture,lt))}i.isBatchedMesh&&(D.setOptional(z,i,`batchingTexture`),D.setValue(z,`batchingTexture`,i._matricesTexture,lt),D.setOptional(z,i,`batchingIdTexture`),D.setValue(z,`batchingIdTexture`,i._indirectTexture,lt),D.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(z,`batchingColorTexture`,i._colorsTexture,lt));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&St.update(i,n,C),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,D.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=t2()),T){if(D.setValue(z,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&En(O,E),a&&r.fog===!0&&ht.refreshFogUniforms(O,a),ht.refreshMaterialUniforms(O,r,he,me,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=S,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}y0.upload(z,Cn(v),O,lt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(y0.upload(z,Cn(v),O,lt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(z,`center`,i.center),D.setValue(z,`modelViewMatrix`,i.modelViewMatrix),D.setValue(z,`normalMatrix`,i.normalMatrix),D.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];nn.update(n,C),nn.bind(n,C)}}return C}function En(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(e,t,n){let r=ct.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ct.get(e.texture).__webglTexture=t,ct.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ct.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){oe=e,L=t,ae=n;let r=null,i=!1,a=!1;if(e){let o=ct.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),ce.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest,B.viewport(ce),B.scissor(le),B.setScissorTest(ue),R=-1;return}if(o.__webglFramebuffer===void 0)lt.setupRenderTarget(e);else if(o.__hasExternalTextures)lt.rebindTextures(e,ct.get(e.texture).__webglTexture,ct.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ct.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);lt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ct.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&lt.useMultisampledRTT(e)===!1?ct.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ce.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest}else ce.copy(ve).multiplyScalar(he).round(),le.copy(ye).multiplyScalar(he).round(),ue=be;if(n!==0&&(r=te),B.bindFramebuffer(z.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(ce),B.scissor(le),B.setScissorTest(ue),i){let r=ct.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=ct.get(e.textures[t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=ct.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}R=-1};function er(e){let t=ct.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ot.textureFormatReadable(e.format),t.__typeReadable=ot.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){on(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ct.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=B.getBoundFramebuffer(z.READ_FRAMEBUFFER);B.bindFramebuffer(z.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=er(o);if(u.__formatReadable===!1){on(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){on(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,Et.convert(c),Et.convert(l),a)}finally{B.bindFramebuffer(z.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ct.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=B.getBoundFramebuffer(z.READ_FRAMEBUFFER);B.bindFramebuffer(z.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let f=er(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,Et.convert(u),Et.convert(d),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),B.bindFramebuffer(z.READ_FRAMEBUFFER,o);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await cn(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(p),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;lt.setTexture2D(e,0),B.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=Et.convert(t.format),_=Et.convert(t.type),v;t.isData3DTexture?(lt.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(lt.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(lt.setTexture2D(t,0),v=z.TEXTURE_2D),B.activeTexture(z.TEXTURE0),B.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(z.UNPACK_ROW_LENGTH),b=B.getParameter(z.UNPACK_IMAGE_HEIGHT),x=B.getParameter(z.UNPACK_SKIP_PIXELS),S=B.getParameter(z.UNPACK_SKIP_ROWS),C=B.getParameter(z.UNPACK_SKIP_IMAGES);B.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(z.UNPACK_SKIP_PIXELS,l),B.pixelStorei(z.UNPACK_SKIP_ROWS,u),B.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ct.get(e),r=ct.get(t),h=ct.get(n.__renderTarget),g=ct.get(r.__renderTarget);B.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ct.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ct.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.DEPTH_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ct.has(e)){let n=ct.get(e),r=ct.get(t);B.bindFramebuffer(z.READ_FRAMEBUFFER,F),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,I);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.COLOR_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(z.UNPACK_ROW_LENGTH,y),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(z.UNPACK_SKIP_PIXELS,x),B.pixelStorei(z.UNPACK_SKIP_ROWS,S),B.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&z.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){ct.get(e).__webglFramebuffer===void 0&&lt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?lt.setTextureCube(e,0):e.isData3DTexture?lt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?lt.setTexture2DArray(e,0):lt.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){L=0,ae=0,oe=null,B.reset(),en.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return wt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nr._getDrawingBufferColorSpace(e),t.unpackColorSpace=nr._getUnpackColorSpace()}},r2=[13,39,65,91],i2=4.6,a2=1.5,o2=8.8,s2=5.8,c2=1,l2=2.6,u2=.62,d2=.07,f2=2,p2=5;function m2(e,t=!1){if(e<=f2)return 0;if(e<7){let n=e-f2;return t?-.07*n/p2:-.07*n*n/10}if(e<117)return t?-.07:-.07*(e-f2-p2/2);let n=Math.min(e-117,8);return t?e-117<8?-.07*(1-n/8):0:-.07*(115-p2/2)-d2*(n-n*n/16)}function h2(e,t){let n=m2(e,t);for(let r of r2){let i=e-r;if(i<-4.6||i>14.600000000000001)continue;if(i<=0){let e=1+i/i2;return n+(t?2*a2*e/i2:a2*e*e)}if(i<8.8){let e=i/o2;return n+(t?-.62*Math.PI/o2*Math.sin(2*Math.PI*e):a2-u2*Math.sin(Math.PI*e)**2)}let a=i-o2,o=a2/4,s=s2-a;return a<c2?n+(t?-.375*a/c2:a2-o*a*a/2):s<l2?n+(t?-.375*s/l2:o*s*s/(2*l2)):n+(t?-.375:a2-o*(a-c2/2))}return n}var g2=4.4*.48**2+2.35*.98**2,_2=2*Math.PI,v2=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},y2=class{pressed=!1;buffer=0;last=0;caught=0;side=1;opposite=!1;opposites=0;get clearanceSide(){return this.side}swept=0;rate=0;age=0;count=0;get angle(){return this.side*this.swept}get sideways(){return this.swept===_2?0:Math.sin(this.angle)}get forward(){return 1-Math.cos(this.angle)}get recoil(){return-.085*this.sideways}get pull(){return-.065*this.forward}pitch(e){return e+(-.21-e)*this.clear}get active(){return this.count>0&&this.caught<.09}get ready(){return this.buffer>0}get clear(){return this.active?v2(this.age/.14)*(1-v2(this.caught/.09)):0}lift(e){if(!this.active)return 0;let t=e===this.side;return v2((this.age-(t?0:.045))/.13)*(1-v2((this.swept/_2-.88+(t?.04:0)+this.caught)/.2))}input(e,t,n,r=!1){t&&!this.pressed&&!this.active?(this.buffer=.2,this.opposite=r,this.side=r?-n:n):this.buffer=Math.max(0,this.buffer-e),this.pressed=t}reset(e=!1){e&&this.active&&(this.buffer=.12),this.opposites=this.count=this.swept=this.rate=this.age=this.caught=0}advance(e){if(this.ready&&!this.active&&(this.count++,this.opposite&&this.opposites++,this.buffer=this.age=this.swept=this.caught=this.rate=0,this.last=e),!this.active)return;let t=e-this.last;if(t<=0)return;this.last=e;let n=Math.ceil(t*480),r=t/n;for(let e=0;e<n;e++){if(this.age+=r,this.swept>=_2){this.caught+=r;continue}let e=this.age<.14?408*Math.sin(Math.PI*this.age/.14):0,t=this.age<.36?5:0,n=_2-this.swept,i=Math.min(205,g2*this.rate**2/(2*n)),a=i>194||n<.85?-i:e+t-1.3*this.rate,o=Math.max(0,this.rate+r*a/g2);this.swept+=r*(this.rate+o)/2,this.rate=o,this.swept>=_2-1e-5&&(this.swept=_2,this.rate=0)}}land(){return this.buffer=0,!this.active}},b2=2*Math.PI,x2=class{load=0;diagonal=!1;side=0;flat=!1;phase=0;missed=!1;get yaw(){return this.side*this.phase*b2}get fold(){return this.phase===1?0:Math.sin(this.phase*Math.PI)**2}get bank(){return this.side*(this.flat?1.27:.21)*this.fold}get lead(){let e=Math.max(0,Math.min(1,(this.phase-.18)/.69));return this.side*b2*(1-this.phase)*e*e*(3-2*e)}get name(){return this.side?this.flat?`Flatspin 360`:`360`:``}prepare(e,t,n,r){if(!r||Math.abs(t)<.52){this.load=0,this.diagonal=!1;return}let i=Math.sign(t);this.load=(i*this.load>0?this.load:0)+i*e,this.diagonal=n>.43}launch(){this.side=Math.abs(this.load)>=.05-1e-8?Math.sign(this.load):0,this.flat=!!this.side&&this.diagonal,this.phase=0,this.missed=!1}advance(e){if(!this.side)return;let t=Math.min(1,e/(this.flat?1.035:.96)),n=.14;this.phase=(t<n?t*t/(2*n):t>.76?.81-(1-t)**2/.48:t-n/2)/.81}land(){return this.missed=!!this.side&&this.phase<.92,!this.missed&&this.side&&(this.phase=1),!this.missed}},S2=.38,C2=class{turn=new x2;tail=new y2;held=0;pressed=!1;buffer=0;queued=[];throwSide=1;barSide=1;opposites=0;lastRotation=0;phase=0;momentum=0;pull=0;inputPitch=0;rotationError=0;slopeOffset=0;get compact(){return this.direction?this.pull:0}trigger=0;requested=0;ttl=0;started=-1;direction=0;flip=0;bar=0;spins=0;missed=!1;get residual(){return this.phase-Math.max(1,Math.round(this.phase))}get underrotated(){return!!this.direction&&this.residual+this.slopeOffset<-.1111111111111111}get overrotated(){return!!this.direction&&this.residual+this.slopeOffset>.1111111111111111}get landingPitch(){return this.rotationError}get rate(){return this.momentum/(1-.735*this.pull)}get turns(){return this.direction?Math.max(1,Math.round(this.phase)):0}get thrown(){return this.started>=0}get name(){let e=[``,`Barspin`,`Double Barspin`,`Triple Barspin`][this.spins]??this.spins+`× Barspin`,t=(e,t,n)=>n?(n===t?`Oppo `:`Mixed `)+e:e,n=this.direction<0?`Frontflip`:this.direction>0?`Backflip`:``,r=this.turns===2?`Double `:this.turns===3?`Triple `:this.turns>3?this.turns+`× `:``,i=this.tail.count>1?this.tail.count+`× Tailwhip`:this.tail.count?`Tailwhip`:``;return[this.turn.name,r+n,t(i,this.tail.count,this.tail.opposites),t(e,this.spins,this.opposites)].filter(Boolean).join(` + `)}trim(e){return e*this.direction>0||this.turn.flat&&e>0?0:e}input(e,t,n,r,i=0,a=!1){i&&i!==this.trigger?(this.requested=Math.sign(i),this.ttl=.24):(this.ttl-=e)<=0&&(this.requested=0),this.trigger=i,this.inputPitch=t,this.held=r&&Math.abs(t)>.75?(this.held*t>0?this.held:0)+Math.sign(t)*e:0,n&&!this.pressed&&(this.throwSide=a?-1:1),this.buffer=n&&!this.pressed?.2:Math.max(0,this.buffer-e),this.pressed=n}takeoff(e,t=0){this.turn.launch(),this.tail.reset(),this.direction=0,this.phase=this.pull=this.momentum=this.rotationError=this.slopeOffset=0,this.started=-1,this.flip=this.bar=this.spins=0,this.queued.length=this.opposites=0,this.missed=!1;let n=e&&Math.abs(this.held)>=.075?Math.sign(this.held):0;this.turn.side?this.requested=0:(this.requested||n)&&this.startFlip(this.requested||n,0,t),this.fly(0)}startFlip(e,t,n=0){this.direction=e,this.requested=0,this.lastRotation=t,this.phase=this.flip=0;let r=this.held*e>0?Math.min(1,Math.abs(this.held)/.23):.74;this.momentum=.34+.17*r+Math.max(-.025,Math.min(.025,e*n*.018)),this.pull=.32*r}retryEdge(){this.tail.reset(!0),this.direction&&(this.requested=this.direction,this.ttl=.12),this.thrown&&(this.buffer=.12),this.direction=this.phase=this.pull=this.flip=this.bar=this.spins=0,this.started=-1}fly(e,t=0,n=1/0){if(this.turn.advance(e),this.tail.advance(e),this.buffer>0&&(this.queued.push(this.throwSide),this.buffer=0),this.queued.length&&(!this.thrown||e-this.started>=S2)&&(this.started=e,this.spins++,this.barSide=this.queued.shift(),this.barSide<0&&this.opposites++),this.requested&&!this.direction&&!this.turn.side&&this.startFlip(this.requested,e),this.direction&&e>this.lastRotation){let r=e-this.lastRotation,i=Math.max(0,Math.min(1,this.direction*(this.trigger||this.inputPitch))),a=.14*t+i*(.94-.08*t);if(n<.42&&this.phase>.48){let e=this.phase+n*this.rate,t=Math.max(1,Math.round(e))-e,r=Math.min(1,(.42-n)/.12,Math.max(0,(.32-Math.abs(t))/.12));a=Math.max(0,Math.min(1,a+r*Math.max(-.26,Math.min(.26,t*2.5))))}let o=this.rate;this.pull+=(a-this.pull)*(1-Math.exp(-r/(a>this.pull?.205:.092))),this.phase+=r*(o+this.rate)*.5,this.flip=this.direction*this.phase,this.lastRotation=e}this.thrown&&(this.bar=Math.min(1,(e-this.started)/S2))}land(e=!1,t=0){this.buffer=0,this.queued.length=0,this.requested=0,this.slopeOffset=this.direction*t/(2*Math.PI);let n=this.tail.land(),r=this.turn.land();return this.missed=e||!r||!n||this.underrotated||this.overrotated||this.thrown&&this.bar<1,this.missed||(this.rotationError=this.direction*this.residual*2*Math.PI,this.flip=this.bar=this.pull=0),this.missed?``:this.name}},w2=(e,t,n)=>Math.max(t,Math.min(e,n)),T2=class{slip=0;rate=0;camber=0;front=0;rear=0;release(e){this.rate*=Math.exp(-14*e),this.slip*=Math.exp(-9*e),this.camber*=Math.exp(-14*e),this.front=this.rear=0}step(e,t,n,r,i,a,o,s,c,l){let u=w2((t-4)/4,0,1),d=u*u*(3-2*u);if(!d)return this.release(e),s;let f=.55*c,p=.45*c,m=s*c/(t*t)-this.slip-f*this.rate/t,h=p*this.rate/t-this.slip,g=225+55*w2((t-10)/3,0,1);this.camber+=(2.2*Math.sin(n-r)-this.camber)*e*t/.35;let _=i*Math.tan(r),v=a+o,y=a/Math.max(.001,v),b=w2(g*(.45*m+.55*h)+this.camber-_,-v,v),x=.45*.55*g*(m-h),S=w2(x,Math.max(-a-b*y,b*(1-y)-o),Math.min(a-b*y,b*(1-y)+o)),C=b*y+S,w=b*(1-y)-S;this.front=C,this.rear=w;let T=C+w+_,E=c*((1-y)*C-y*w),D=(1-(Math.abs(x)>1e-6?w2(E/(c*x),0,1):1))*(s/t-this.rate);return this.rate+=e*(E/l+24*D),this.slip=w2(this.slip+e*(T/t-this.rate),-.09,.09),s+(T-s)*d}},E2=(e,t,n)=>Math.max(t,Math.min(e,n)),e4=class{effort=0;lever=0;lifted=0;mode=``;step(e,t,n,r){let i=E2((n-.7)/1.4,0,1)*E2(1-2*r,0,1),a=E2(t,-1,1)*i;this.effort+=(a-this.effort)*e*(a?15:10),!a&&Math.abs(this.effort)<.001&&(this.effort=0)}moment(e,t,n,r,i,a){let o=Math.sign(this.effort),s=Math.abs(this.effort),c=o>0?n:t,l=o>0?t:n,u=r-c.angle,d=c.rx*Math.cos(c.angle)+c.ry*Math.sin(c.angle),f=this.effort*(o>0?.46:.32),p=E2((s-.05)/.55,0,1),m=o>0?a*.08:0,h=E2(1.48*(f-u)-.36*i,-.32,.32),g=p*E2(-d+h-m,-.69,.62);this.lever+=(g-this.lever)*e*32,!p&&Math.abs(this.lever)<1e-4&&(this.lever=0);let _=s>.2&&c.ground&&!l.ground&&l.gap>.05;return this.lifted=_?Math.min(.15,this.lifted+e):Math.max(0,this.lifted-2*e),this.mode=this.lifted<.06?``:o<0?`Nose manual`:a>.01?`Wheelie`:`Manual`,this.lever*Math.min(22,t.push+n.push)}airborne(){this.lifted=0,this.mode=``,this.lever+=(.24*this.effort-this.lever)*.045}},t4=.9,n4=.77,r4=[{lip:23.5,ramp:4.45,rise:1.07,deck:7.2,sag:.06,landing:8.8,steepen:[0,.14],face:`dirt`},{lip:85.7,ramp:4.82,rise:1.46,deck:7.55,sag:.1,landing:9.4,steepen:[.04,.245],face:`wood`},{lip:130.7,ramp:4.98,rise:1.76,deck:7.7,sag:.3,landing:10.05,steepen:[.06,.37],face:`dirt`},{lip:196.8,ramp:5.38,rise:2.07,deck:7.87,sag:.16,landing:10.6,steepen:[.1,.45],face:`metal`}],i4=3.4,a4=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},o4=e=>e<=1.5?0:i4*a4(1.5,9,e)*(1-a4(38,45,e)),s4=5.699999999999999,c4=t({base:()=>a3,bends:()=>v4,bermAt:()=>E4,bog:()=>w3,built:()=>y3,clear:()=>h3,curve:()=>x4,deck:()=>f4,deckHalf:()=>g4,drop:()=>-10,dropHeight:()=>t4,finish:()=>227,gearing:()=>l4,ground:()=>x3,heading:()=>b4,hold:()=>T3,jumps:()=>r4,limit:()=>e6,lips:()=>u4,local:()=>S4,loose:()=>C3,material:()=>b3,pace:()=>d4,plank:()=>r6,platform:()=>o3,profile:()=>d3,rails:()=>E3,rampHalf:()=>2,ripple:()=>s6,rollers:()=>p4,rootAt:()=>n6,roots:()=>t6,rough:()=>o6,scaleAt:()=>C4,sheet:()=>i6,smooth:()=>e3,soil:()=>v3,start:()=>-15,tilt:()=>S3,touch:()=>c6,tread:()=>g3,world:()=>T4}),l4=1.6,u4=r4.map(e=>e.lip),d4=e=>11.05+.8*Math.min(1,Math.max(0,(e-u4[0])/(u4[3]-u4[0]))),f4=e=>r4.find(t=>t.lip===e)?.deck??0,p4=[44.2,53,154.1,162.9],m4=4.4,h4=.27,g4=1.6,_4=3,v4=[{from:3,to:16,radius:-36,ease:4},{from:57.3,to:75.3,radius:32,ease:4.5},{from:103.2,to:121.7,radius:-34,ease:4.5},{from:168.2,to:184.7,radius:34,ease:4.5}],y4=function(e,t,n){let r=e.map(e=>(e.to-e.from-e.ease)/e.radius),i=t=>{for(let n of e){if(t<=n.from||t>=n.to)continue;let e=Math.min(1,(t-n.from)/n.ease,(n.to-t)/n.ease);return e*e*(3-2*e)/n.radius}return 0},a=t=>{let n=0;for(let i=0;i<e.length;i++){let a=e[i];if(t>=a.to){n+=r[i];continue}if(t<=a.from)break;let o=1/a.radius,s=e=>a.ease*o*(e*e*e-e*e*e*e/2),c=(t-a.from)/a.ease,l=(a.to-t)/a.ease;n+=c<1?s(c):l<1?r[i]-s(l):s(1)+(t-a.from-a.ease)*o;break}return n},o=[t,...e.flatMap(e=>[e.from,e.from+e.ease,e.to-e.ease,e.to]),n].filter(e=>e>=t&&e<=n),s=[];for(let e=1;e<o.length;e++){let t=Math.max(1,Math.ceil((o[e]-o[e-1])/.5));for(let n=0;n<t;n++)o[e]>o[e-1]&&s.push(o[e-1]+(o[e]-o[e-1])*n/t)}s.push(n);let c=[0,.5384693101056831,-.5384693101056831,.906179845938664,-.906179845938664],l=[.5688888888888889,.47862867049936647,.47862867049936647,.23692688505618908,.23692688505618908];function u(e,t,n){let r=(t+n)/2,i=(n-t)/2,o=0,s=0;for(let e=0;e<5;e++){let t=a(r+i*c[e]);o+=l[e]*Math.sin(t),s+=l[e]*Math.cos(t)}return{right:e.right+o*i,forward:e.forward+s*i}}let d=[{right:0,forward:t}];for(let e=1;e<s.length;e++)d.push(u(d[e-1],s[e-1],s[e]));function f(e,t){let n=0,r=e.length-1;for(;n<r;){let i=n+r+1>>1;e[i]<=t?n=i:r=i-1}return n}let p=d.length-1;function m(e){if(e<=t)return{right:d[0].right,forward:d[0].forward+e-t};if(e>=n){let t=a(n);return{right:d[p].right+(e-n)*Math.sin(t),forward:d[p].forward+(e-n)*Math.cos(t)}}let r=f(s,e);return e===s[r]?d[r]:u(d[r],s[r],e)}let h=d.map(e=>e.forward);return{heading:a,curve:i,world:function(e,t){let n=m(t),r=a(t);return{right:n.right+e*Math.cos(r),forward:n.forward-e*Math.sin(r)}},local:function(e,t){let n=f(h,t),r=s[n]+(t-h[n]);for(let n=0;n<12;n++){let n=m(r),o=a(r),s=Math.sin(o),c=Math.cos(o),l=e-n.right,u=t-n.forward,d=l*c-u*s,f=(l*s+u*c)/Math.max(.2,1-d*i(r));if(r+=f,Math.abs(f)<1e-12)break}let o=m(r),c=a(r);return{x:(e-o.right)*Math.cos(c)-(t-o.forward)*Math.sin(c),d:r}},scaleAt:(e,t)=>1-e*i(t)}}(v4,-60,317),{heading:b4,curve:x4,local:S4,scaleAt:C4}=y4,w4=13;function T4(e,t){let n=Math.max(-13,Math.min(w4,e)),r=y4.world(n,t);return{right:r.right+e-n,forward:r.forward}}var E4=e=>p3.find(t=>e>t.from&&e<t.to),e3=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function t3(e,t,n){let r=[0];for(let t=1;t<e.length;t++)r.push(r[t-1]+(e[t][1]+e[t-1][1])/2*(e[t][0]-e[t-1][0]));let i=(t,n)=>{let i=e.length-1;if(t<=e[0][0])return n?e[0][1]:(t-e[0][0])*e[0][1];if(t>=e[i][0])return n?e[i][1]:r[i]+(t-e[i][0])*e[i][1];let a=1;for(;e[a][0]<t;)a++;let[o,s]=e[a-1],[c,l]=e[a],u=t-o,d=(l-s)/(c-o);return n?s+d*u:r[a-1]+s*u+d*u*u/2},a=n-i(t,!1);return(e,t=!1)=>i(e,t)+(t?0:a)}var n3=t3([[-40,0],[-19,-.02],[-12.4,-.04],[-11,-.1],[-9.6,-.34],[-5,-.34],[2,-.05],[18,-.036],...r4.flatMap(({lip:e,deck:t,landing:n,steepen:[r,i]})=>{let a=e+t,o=a+n;return[[a,-.036],[a+n4,-.036-r],[o-_4,-.036-i],[o,-.036]]}),[257,-.03]],0,0),r3=228.5,i3=t3([[r3,n3(r3,!0)],[237,-.012],[265,-.012],[287,-.04]],r3,n3(r3)),a3=(e,t=!1)=>e<r3?n3(e,t):i3(e,t),o3=t3([[-14.6,0],[-13.4,-.15],[-10,-.15]],-10,a3(-10)+t4);function s3(e,t,n){let r=t-e.lip;if(r<-e.ramp||r>e.deck+e.landing)return 0;if(r<=0){let t=1+r/e.ramp;return n?2*e.rise*t/e.ramp:e.rise*t*t}if(r<e.deck){let t=r/e.deck;return n?-e.sag*Math.PI/e.deck*Math.sin(2*Math.PI*t):e.rise-e.sag*Math.sin(Math.PI*t)**2}let i=r-e.deck,a=e.rise/(e.landing-(n4+_4)/2),o=e.landing-i;return i<.77?n?-a*i/n4:e.rise-a*i*i/(2*n4):o<_4?n?-a*o/_4:a*o*o/6:n?-a:e.rise-a*(i-n4/2)}var c3=e=>r4.find(t=>e>t.lip-t.ramp&&e<t.lip+t.deck+t.landing),l3=[[6.6,6,.06],[12.6,6,-.065],[58,.95,.014],[58.95,.95,.02],[59.9,.95,.02],[60.85,.95,.014],[65.7,6.2,-.07],[72.4,5.6,.04],[106.3,6,.065],[112.5,6.4,-.085],[118.7,6,.06],[168.7,1,.015],[169.7,1,.021],[170.7,1,.016],[175.3,6,-.07],[181.4,6,.06],[220.4,5.6,.055],[225.6,4.8,-.04]];function u3(e,t){let n=0;for(let r=0;r<l3.length;r++){let i=l3[r][0],a=l3[r][1],o=l3[r][2],s=(e-i)/a;Math.abs(s)<.5&&(n+=t?-o*Math.PI/a*Math.sin(2*Math.PI*s):o*Math.cos(Math.PI*s)**2)}for(let r of p4){let i=(e-r)*Math.PI/m4;Math.abs(i)<Math.PI&&(n+=t?-.135*Math.PI/m4*Math.sin(i):h4/2*(1+Math.cos(i)))}return n}function d3(e,t){if(e<=-10)return o3(e,t);let n=c3(e);return a3(e,t)+(n?s3(n,e,t):u3(e,t))}var f3=(e,t)=>1-e3(t,t+1.5,Math.abs(e)),p3=[{from:2.5,to:17,side:-1,lift:.034},{from:57.1,to:75.6,side:1,lift:.07},{from:103.2,to:122.2,side:-1,lift:.055},{from:167.7,to:185.2,side:1,lift:.045}];function m3(e,t){let n=0;for(let r of p3){let i=e3(r.from,r.from+4.5,t)*(1-e3(r.to-4.5,r.to,t));if(!i)continue;let a=1.2-e*r.side,o=Math.max(0,Math.min(a,4.3)),s=Math.max(0,a-4.3);n+=i*(r.lift*(o*o-1.44)-Math.min(.5,s*.5)*r.lift*14)}let r=Math.max(-3,Math.min(3,e));return!c3(t)&&t>2&&(n+=r*.034*Math.sin(t*.19+.6)*h3(t)*v4.reduce((e,n)=>e*(1-e3(n.from-3,n.from,t)*(1-e3(n.to,n.to+3,t))),1)),n}function h3(e){let t=e3(1,4,e);for(let n of r4)t=Math.min(t,1-e3(n.lip-n.ramp-3,n.lip-n.ramp-.5,e)*(1-e3(n.lip+n.deck+n.landing,n.lip+n.deck+n.landing+2,e)));return t}function g3(e){let t=0;for(let n of v4)t=Math.max(t,e3(n.from-2,n.from+4,e)*(1-e3(n.to,n.to+4,e)));return 1.5+.7*t+o4(e-227)}var _3=(e,t)=>e3(g3(t)-.1,g3(t)+1.2,Math.abs(e))*(.021*Math.sin(2.7*t+2.1*e)+.017*Math.sin(4.6*t-3.3*e+1.2)+.012*Math.sin(1.3*t+5.2*e+.4)+.02*Math.sin(.9*t-1.4*e));function v3(e,t){let n=c3(t),r=Math.abs(e),i=(1-e3(2.4,3.3,r))*(t<=-10?1-e3(-10.5,-10,t):n&&n.face!==`dirt`?e3(n.lip-n.ramp-.25,n.lip-n.ramp+.15,t)*(1-e3(n.lip-.1,n.lip+.3,t)):0),a=n&&n.face!==`dirt`?e3(n.lip-n.ramp,n.lip-n.ramp+.4,t):1,o=a3(t)+(m3(e,t)+_3(e,t))*(1-i)-.02*i*a;if(n){let i=t-n.lip,a=1.25+2.8*e3(1.95,2.35,r),s=n.face!==`dirt`&&i<=0?n.rise*e3(-a,0,i)*Math.max(0,1+i/a)*.93:s3(n,t,!1);o+=s*f3(e,n.face===`dirt`?1.9:2.3)}else t>-10&&(o+=u3(t,!1)*(1-.55*e3(2.2,4.5,r)));t<-2&&(o-=1.15*e3(1.9,5.2,r)*(1-e3(-10,-2.5,t)));let s=r-3.4-o4(t-227);return s>0&&(o-=(e>0?.17:.085)*s*s/(s+3.5)-e3(4,9,r)*(.34*Math.sin(.21*e+.13*t)+.2*Math.cos(.43*e-.29*t))),o}function y3(e,t){let n=Math.abs(e);if(t<=-10)return n<=1.6&&t>=-19?{face:`wood`,half:g4,from:-19,to:-10}:void 0;if(!(n>2)){for(let e of r4)if(e.face!==`dirt`&&t>=e.lip-e.ramp&&t<=e.lip)return{face:e.face,half:2,from:e.lip-e.ramp,to:e.lip}}}var b3=(e,t)=>y3(e,t)?.face??`dirt`,x3=(e,t)=>y3(e,t)?d3(t,!1):v3(e,t);function S3(e,t){return y3(e,t)?0:Math.max(-.8,Math.min(.8,(v3(e+.12,t)-v3(e-.12,t))/.24))}var C3=(e,t)=>y3(e,t)?0:Math.min(1,Math.max(0,(Math.abs(e)-g3(t))/1.15)),w3=(e,t,n)=>y3(e,t)?0:.34*Math.min(1,Math.max(0,(n-3)/4))*e3(g3(t)+.7,g3(t)+2.3,Math.abs(e)),T3={dirt:1,wood:.94,metal:.92},E3=[{side:1,out:9.4,from:-7,to:19.4},{side:-1,out:9.4,from:54.1,to:78.1},{side:1,out:9.4,from:100.7,to:124.7},{side:-1,out:9.4,from:165.7,to:187.3}],e6=(e,t)=>E3.some(n=>n.side*e>0&&t>n.from&&t<n.to)?8.9:11.5,t6=[{d:107.9,skew:.22,h:.02,r:.045},{d:112.8,skew:-.3,h:.026,r:.055},{d:113.7,skew:-.12,h:.018,r:.04},{d:177.7,skew:.35,h:.022,r:.05}],n6=(e,t)=>e.d+e.skew*t+.13*Math.sin(1.9*t+e.d)+.05*Math.sin(4.7*t+2*e.d),r6=.142,i6=1.22,a6=e=>{let t=Math.sin(e*127.1+31.7)*43758.5453;return t-Math.floor(t)},o6=e=>e3(.35,.95,Math.sin(e*.31+1)+.6*Math.sin(e*.83+2.2))*h3(e);function s6(e,t,n){if(n!==`dirt`){let e=n===`wood`?r6:i6,r=n===`wood`?.0022:.0011,i=Math.floor(t/e),a=t-i*e,o=Math.min(1,a/.035);return r*(a6(i-1)*(1-o)+a6(i)*o)}let r=1/0;for(let e of u4)r=Math.min(r,Math.abs(t-e+1.2));let i=e3(1.4,3,r),a=e3(g3(t)-.3,g3(t)+.9,Math.abs(e)),o=o6(t);return i*((.0027+.0013*o+.004*a)*(.4*Math.sin(4.31*t+1.7+e)+.33*Math.sin(6.87*t+.3)+.24*Math.sin(10.9*t+2.6-e)+.14*Math.sin(17.3*t+4.4))+(5e-4*o+.0022*a)*Math.sin(23*t+3*e))}function c6(e,t,n,r,i){let a=Math.cos(r)/Math.max(.3,C4(e,t)),o=Math.sin(r),s=y3(e,t),c=n=>{let r=t+n*a,i=e+n*o;return s?d3(r,!1):v3(i,r)},l=-i,u=i,d={gap:1/0,angle:0,on:s?.face??`dirt`,wall:!1},f=(e,t,n)=>{e<d.gap&&(d.gap=e,d.angle=t,d.on=n)},p=(e,r,o,s)=>{let c=(e-t)/a;Math.abs(c)>i+o+.02||f(Math.hypot(c,n-r)-i-o,Math.atan2(c,Math.max(1e-6,n-r)),s)};if(Math.abs(t- -10)<1&&Math.abs(e)<=1.6){let e=d3(-10,!1),r=(-10-t)/a;r>=0?u=Math.min(u,r-1e-6):l=Math.max(l,r+1e-6),n>e?p(-10,e,0,`wood`):r>-i-.02&&f(-r-i,-Math.PI/2,`wood`)}for(let r of r4){if(Math.abs(t-r.lip)>1)continue;let i=(r.lip-t)/a;i>=0?u=Math.min(u,i-1e-6):l=Math.max(l,i+1e-6);let o=s||Math.abs(e)<=2?d3(r.lip,!1):v3(e,r.lip-1e-6);n>o&&p(r.lip,o,0,r.face)}if(!s)for(let n of t6){let r=n6(n,e);Math.abs(r-t)<.6&&Math.abs(e)<3&&p(r,v3(e,r)+n.h-n.r,n.r,`dirt`)}let m=0,h=.004;for(let e=0;e<4;e++){let e=Math.max(l,m-h),t=Math.min(u,m+h),n=t>e?(c(t)-c(e))/(t-e):0;m=Math.min(u,Math.max(l,i*n/Math.hypot(1,n)))}let g=c(m);return s&&n<g+.02?d.wall=t<-10.4||t>-9:f((n-g-Math.sqrt(Math.max(0,i*i-m*m)))*Math.sqrt(Math.max(0,i*i-m*m))/i,Math.asin(m/i),s?.face??`dirt`),d.gap-=s6(e,t,d.on)*Math.cos(d.angle),d.gap<-.42&&(d.wall=!0),d}var l6=4.4,u6=(e,t,n)=>{let r=Y((n-e)/(t-e),0,1);return r*r*(3-2*r)},d6=e=>1.45*u6(3.4,11.6,e),f6=e=>.12+.33*u6(l6,11,e),p6=class{time=0;still=0;foot=0;body=0;sliding=!1;side;speed;thrown=0;aim=0;aimRate=0;control={pedal:0,brake:0,steer:0,hop:!1,front:0,rear:0};constructor(e,t){this.speed=e.speed,this.side=this.pick(e,t)}get stand(){return-this.side}pick(e,t){return Math.abs(e.drift)>.12?Math.sign(e.drift):Math.abs(t)>.3?Math.sign(t):Math.abs(e.x)>.7?-Math.sign(e.x):Math.abs(e.lean)>.12?Math.sign(e.lean):-e.lead}heading(e){let t=this.speed<l6?0:1-Y(Math.abs(e.x)/1.6,0,1);return Y(-Math.atan(e.x/12),-.2,.2)-.08*t*this.side*d6(this.speed)}ready(e){let t=this.time-f6(this.speed);return t>=0&&(t>.4||Math.abs(e.offsetAngle-this.heading(e))<.09)}step(e,t){let n=this.control,r=Math.hypot(e.vx,e.lateral);this.time+=q,r||(this.still+=q);let i=e.x+Math.sin(e.offsetAngle)*r*.8,a=i*t.steer>0&&Math.abs(i)>2.2?0:t.steer,o=Math.max(t.brake,t.front??0,t.rear??0)>.3;if(!this.sliding&&this.speed>=l6&&(Math.abs(a)>.3&&(this.side=Math.sign(a)),o||this.ready(e)||Math.abs(e.drift)>.12)&&(Math.abs(e.drift)>.12&&(this.side=Math.sign(e.drift)),this.sliding=!0,this.thrown=Math.max(r,.1)),this.sliding){let e=1-r/this.thrown,t=Y(d6(this.speed)+.2*a*this.side,.04,1.5),i=this.side*t*(.42+.58*u6(0,.48,e));this.aimRate+=((i-this.aim)*22-9.4*this.aimRate)*q,this.aim+=this.aimRate*q,n.rear=1,n.brake=n.front=n.steer=0}else{let t=this.heading(e);n.steer=r>1.2?Y(5*(t-e.offsetAngle),-.7,.7):0,n.brake=this.speed<l6&&(o||this.time>f6(this.speed))?.8:0,n.rear=n.front=0}this.body+=(1-this.body)*(1-Math.exp(-q*7));let s=r/(this.sliding?6:5),c=r<3.2&&s<.26&&(this.sliding||n.brake>0||r<.05)?1:0;this.foot=Y(this.foot+(c?1:-1)*q/.46,0,1)}get stance(){return this.still>0?.01:this.sliding||this.time>.1?-.11:-.04}};function m6(e,t,n,r,i,a,o){let s=Math.hypot(e,t);if(s<1e-6)return{along:0,across:0,slip:0};let c=Math.min(i*a,o*s),l=Math.sin(n),u=Math.cos(n),d=Math.atan2(-e*l+t*u,Math.max(1e-6,Math.abs(e*u+t*l))),f=-Math.min(i*(1-(1-a)*Y((Math.abs(d)-.2)/.3,0,1)),o*Math.abs(-e*l+t*u))*Math.tanh(d/.13);return{along:-c*e/s*r-f*l*(1-r),across:-c*t/s*r+f*u*(1-r),slip:d}}var h6,g6=e=>{h6=e},_6=e=>Math.max(0,Math.min(13,e-33))/19,v6=e=>h6?h6.heading(e):_6(e),y6={side:1,from:29.5,to:51},b6=e=>h6?h6.bermAt(e):e>29.5&&e<51?y6:void 0,x6=e=>e>29.5&&e<51,S6=_6(46),C6=Math.cos(S6),w6=Math.sin(S6);function T6(e,t){if(h6)return h6.world(e,t);if(t<=33)return{right:e,forward:t};let n=_6(t),r=Math.max(0,t-46);return{right:19-(19-e)*Math.cos(n)+r*w6,forward:33+(19-e)*Math.sin(n)+r*C6}}function E6(e,t){if(h6)return h6.local(e,t);if(t<=33)return{x:e,d:t};let n=19-e,r=t-33,i=r*C6-n*w6;return i>0?{x:19-n*C6-r*w6,d:46+i}:{x:19-Math.hypot(n,r),d:33+19*Math.atan2(r,n)}}function eb(e){return e<=0?0:e>=1?1:e*e*(3-2*e)}function tb(e,t){let n=Math.max(0,2.4-Math.max(-3.5,e)),r=2*Math.PI/13,i=t-(1-function(e,t){return h6?h6.scaleAt(e,t):t>33&&t<46?1-e/19:1}(e,t))*Math.sin(r*(t-33))/r;return .068*n*n*eb((i-29.5)/7)*eb((51-i)/12)}var q=1/120,nb=`pine`,rb=76,ib=[16,56],ab=[16,56],J;function ob(e){let t=e===`four`;nb=e,J=e===`slope`?c4:void 0,g6(J),rb=J?J.finish:t?113:76,ib.splice(0,ib.length,...J?J.lips:t?r2:[16,56]),ab.splice(0,ab.length,...J?[J.drop]:[],...ib),Eb.splice(0,Eb.length,...J?J.rollers:t?[]:[35,45])}var sb=e=>e>0?e*rb/76:e,cb=e=>nb===`four`?m2(e):J?J.base(e):0,lb=9.81,ub=1.8,db=4.5,fb=e=>e+(J?J.deck(e):nb===`four`?o2:7.63),pb=5.3,mb=1.09,hb=.76,Y=(e,t,n)=>Math.min(n,Math.max(t,e)),gb=.33,_b=12/28,vb=40/3.6,yb=10,bb=12.5,xb=80,Sb=84*Math.PI/180,Cb=Math.cos(21*Math.PI/180);function wb(e,t=1){let n=e*e,r=.46/(1+.049*n)+(Sb*Cb-.46)*Math.exp(-n/1.15),i=Math.atan2(mb*function(e){let t=Y((e-3)/5.5,0,1);return .15+.645*t*(2-t)+.036*Y(e-8.5,0,3.5)}(e)*lb*t,n),a=Y((e-4)/2.5,0,1);return r+(i-r)*a*a*(3-2*a)}function Tb(e,t){let n=e*3.6,r=t.slowAngle/20,i=t.midAngle/10,a=t.fastAngle/4.5,o=Y(n<10?(n-3)/7:n<25?(n-10)/15:(n-25)/15,0,1),s=o*o*(3-2*o);return n<10?1+(r-1)*s:n<25?r+(i-r)*s:i+(a-i)*s}var Eb=[35,45],e8=e=>Eb.some(t=>J?e>=t-6.8&&e<t-3.2:e>=t-7.5&&e<t-3.6);function t8(e,t){if(J)return J.profile(e,t);if(e<-1){let n=Y((-1-e)/13,0,1);return t?-2.35*6*n*(1-n)/13:2.35*n*n*(3-2*n)}if(nb===`four`)return h2(e,t);for(let n of Eb){let r=(e-n)*Math.PI/5;if(Math.abs(r)<Math.PI)return t?-.168*Math.PI/5*Math.sin(r):.168*(1+Math.cos(r))}for(let n of ib){let r=e-n,i=fb(n)-n;if(r<-4.5||r>i+pb)continue;if(r<=0){let e=1+r/db;return t?2*ub*e/db:ub*e*e}if(r<i)return t?0:ub;let a=r-i,o=2.4,s=ub/3.5999999999999996;if(a<1)return t?-.5000000000000001*a:ub-s*a*a/2;let c=pb-a;return c<o?t?-.5000000000000001*c/o:s*c*c/(2*o):t?-.5000000000000001:ub-s*(a-.5)}return 0}var n8=e=>t8(e,!1),r8=e=>t8(e,!0),i8=(e,t)=>J?J.ground(e,t):n8(t),a8=class{remainder=0;get blend(){return Y(this.remainder/q,0,1)}advance(e,t){for(this.remainder+=Y(e,0,.1);this.remainder+1e-10>=q;)this.remainder-=q,t(this.remainder)}};function o8(e,t,n){return Math.max(0,e*Math.sin(n)-t*Math.cos(n))}function s8(e,t,n,r){let i=.06*Math.sin(n),a=.06*Math.cos(n),o=E6(e-i,t-a),s=E6(e+i,t+a),c=Math.atan((tb(s.x,s.d)-tb(o.x,o.d))/.12);return{y:r+c8/Math.cos(c),angle:c}}var c8=.346,l8=.51,u8=.856,d8=.325,f8=4,X=q/f8,p8=.25,m8={front:8.6,rear:7},h8=.011,g8=.87,_8=1.12,v8=.16,y8=989,b8=9;function x8(e){let t=(e?.55:-.45)*mb,n=lb*(e?.45:.55),r=e?215:330;return{front:e,offset:t,rest:n,stiffness:r,sag:n/r,squash:n/y8,mass:e?.034:.052,travel:e?.1:.075,compression:n/r,slide:n/r,slideRate:0,push:n,load:n,hold:n,lever:0,spin:0,skid:!1,angle:0,on:`dirt`,wall:!1,ground:!0,rx:t,ry:-.51,gap:0,normalSpeed:0,d:t}}var S8=[[4.31,1.7,.4],[6.87,.3,.33],[10.9,2.6,.24],[17.3,4.4,.14]],C8=.004;function w8(e){let t=1/0;for(let n of ib)t=Math.min(t,Math.abs(e-n+1.2));let n=nb===`pine`?1-.75*Y((e-26)/4,0,1)*Y((52-e)/4,0,1):1,r=Y((t-1.4)/1.6,0,1)*n;if(!r)return 0;let i=0;for(let[t,n,r]of S8)i+=r*Math.sin(t*e+n+.9*Math.sin(e*.37+n));return C8*r*i}function T8(e){let t=e;for(let n=0;n<3;n++){let n=r8(t);t=e+c8*n/Math.hypot(1,n)}let n=n8(t)+Math.sqrt(Math.max(0,c8**2-(t-e)**2));for(let r of ib){if(Math.abs(r-e)>c8)continue;let i=n8(r)+Math.sqrt(c8**2-(r-e)**2);i>n&&(t=r,n=i)}return{y:n,angle:Math.asin(Y((t-e)/c8,-1,1))}}var E8=class{curved;gate;constructor(e=!1,t=e||nb===`four`){this.curved=e,this.gate=t,t&&(this.d=-15,this.y=n8(this.d),this.speed=this.vx=0)}railHit=!1;struck=!1;astray=!1;thrown;drift=0;driftRate=0;lead=1;plantedSide;tuck=0;spill=0;spillRate=0;assist={pop:`assisted`,land:`assisted`,pump:`manual`,trim:`held`,brake:`modulated`};tune={steer:1,response:1,grip:1,berm:1,help:0,slowAngle:20,midAngle:10,fastAngle:4.5};pumping=!1;get direction(){return this.curved?v6(this.d):0}get offsetAngle(){return this.yaw-this.direction}get along(){return this.curved?this.vx*Math.cos(this.direction)+this.lateral*Math.sin(this.direction):this.vx}get position(){return this.curved?T6(this.x,this.d):{right:this.x,forward:this.d}}move(){if(!this.curved){this.d+=this.vx*X,this.x+=this.lateral*X;return}let e=this.position,t=E6(e.right+this.lateral*X,e.forward+this.vx*X);this.x=t.x,this.d=t.d}tick=0;time=0;d=0;x=0;y=0;speed=10.2;vx=10.2;vy=0;lateral=0;pitch=0;omega=0;yaw=0;corner=new T2;balance=new e4;get slip(){return this.corner.slip}rearTrack=0;get frameYaw(){return this.yaw+this.drift-this.rearTrack}lean=0;get finishBlend(){return Y(this.after*q*4,0,1)}get bikeLean(){let e=.36*Math.tanh(1.45*this.lean);return e+(this.lean-e)*this.finishBlend}steering=0;barRate=0;rollRate=0;frontGrip=1;effort=0;pressure=0;get braking(){return this.pressure}airYaw=0;airBar=0;airBank=0;wristRate=0;whipRate=0;caster=0;get forkTurn(){let e=Math.atan2(Math.sin(this.rearTrack),.45*Math.cos(this.rearTrack))*Math.cos(this.bikeLean)/Cb;return this.steering+this.caster*(e-this.steering)+this.airBar}airPitch=0;pitchMomentum=0;pitchTrimRate=0;trimOffset=0;get legTuck(){return Y((.12-this.stroke)/.26,0,1)}charge=0;compression=0;stroke=0;pumpWork=0;front=x8(!0);rear=x8(!1);flight;tricks=new C2;landings=[];state=`ready`;ending;after=0;spinning=0;get moving(){return this.state===`riding`||!!this.ending&&!this.ending.still}get stopped(){return!!this.ending&&this.ending.still>0}get turned(){return this.ending?this.ending.body*this.drift:0}preload=0;held=!1;spent=!1;strokeRate=0;groundedAt=-1;lastLip=0;earlierLip=0;nextBoost=0;absorb=9;popping=0;contactIn=1/0;approach=1/0;receiver=0;lift=lb;feet=`coasting`;spunOut=!1;tuckWind=0;crank=0;crankRate=0;cranking=0;pushing=0;loft=0;tipped=0;get overrun(){return this.feet===`driving`?0:Math.max(0,this.rear.spin/c8-this.crankRate/_b)}rearShift=0;shiftRate=0;unspent=0;propped=!1;get hipShift(){return this.rearShift}get load(){return Math.max(this.charge,this.preload)}get timeInAir(){return this.flight?this.time-this.flight.startTime:0}get sinceLanding(){return this.time-this.groundedAt}get atEdge(){return this.approach<.75||ab.some(e=>e!==this.lastLip&&this.d>=e&&this.d<e+1.1)}step(e){if(this.state===`ready`&&e.pedal>0&&(this.state=`riding`),this.state===`ready`&&this.gate)for(let t=0;t<f8;t++)this.settleBars(Sb*e.steer,0);if(this.state===`finished`){this.runOut(e);return}if(this.state!==`riding`)return;this.tick++;let t=this.held&&!e.hop;if(this.held=e.hop,e.hop||(this.spent=!1),!this.flight&&(this.front.ground||this.rear.ground)){if(t&&this.charge>0&&this.assist.pop===`manual`&&this.approach<.7)this.popping=this.charge;else if(t&&this.charge>0){let e=(ab.find(e=>e>this.d-.4&&e!==this.lastLip)??1/0)-this.d,t=e/Math.max(.5,this.along);t<.43&&e<=4.5?this.preload=this.charge*Y(1.13-t,.73,1):this.nextBoost=2.45*Math.sqrt(this.charge)}this.charge=e.hop&&!this.spent?Math.min(1,this.charge+q/.32):0}this.plan();let n=!this.flight&&(this.atEdge||this.held||t)&&(!e.balance||Math.abs(this.balance.effort)<.25||this.held||t);this.flight||this.tricks.turn.prepare(q,e.steer,e.flip??0,n),this.tricks.input(q,e.flip??0,!!e.barspin,n,e.throwFlip,e.oppoBar),this.tricks.tail.input(q,!!e.tailwhip,this.lead,e.oppoTail),this.flight&&(e.barspin||e.throwFlip||e.tailwhip)&&this.tricks.fly(this.timeInAir,this.legTuck),this.footwork(e),this.pumping=!this.flight&&(!!e.pump||this.assist.pump===`auto`&&this.dip());let r=0;for(;r<f8&&this.state===`riding`;)this.advance(e),r++;this.unspent=this.state===`riding`?0:(f8-r)*X,J?(this.struck=this.front.wall||this.rear.wall,this.astray=Math.abs(this.x)>J.limit(this.x,this.d),(this.struck||this.astray)&&(this.state=`crash`)):this.curved&&Math.abs(this.x)+.38*Math.abs(Math.cos(this.offsetAngle))>=3.33?(this.railHit=!0,this.state=`crash`):!this.curved&&Math.abs(this.x)>2.35&&(this.state=`crash`),this.d>=rb&&this.state===`riding`&&!this.flight&&(this.state=`finished`,this.ending=new p6(this,e.steer),this.charge=this.preload=this.nextBoost=this.popping=0,this.held=this.pumping=!1)}runOut(e){let t=this.ending;this.after++,t.step(this,e),this.plan(),this.footwork(t.control);for(let e=0;e<f8;e++)this.advance(t.control)}plan(){if(this.contactIn=this.approach=1/0,this.absorb+=q,this.flight){for(let e=0;e<=.72;e+=.03){let t=this.d+this.along*e;if(this.y+this.vy*e-4.905*e*e<=i8(this.x,t)){this.contactIn=e,this.receiver=Math.atan(r8(t+.25));break}}return}let e=ab.find(e=>e>this.d-.4&&e!==this.lastLip);e!==void 0&&(this.approach=(e-this.d)/Math.max(.5,this.along)),this.approach>=(this.assist.pop===`manual`?.75:gb)?this.popping=0:this.assist.pop===`assisted`&&this.load>0&&(this.popping=Math.max(this.popping,this.load))}footwork(e){this.speed>=vb?this.spunOut=!0:this.speed<=yb&&(this.spunOut=!1);let t=this.spunOut&&!this.flight&&this.absorb>.3&&this.approach>1.2&&!this.held&&!e.brake&&!e.front&&!e.rear;this.tuckWind=Y(this.tuckWind+q*(t?2:-4),0,1);let n=this.feet!==`coasting`,r=this.rear.spin/c8*_b,i=Math.max(this.pressure,this.front.lever,this.rear.lever),a=this.speed>3&&ab.some(e=>this.d>=e&&this.d<e+1.4),o=!!J&&this.d<J.drop,s=this.charge>0||this.popping>0||a||!o&&this.approach<(this.preload?.45:.3);if(this.loft=this.front.ground||this.rear.ground?0:this.loft+q,e.pedal>0&&(this.balance.effort>=0||this.rear.ground)&&!this.flight&&this.loft<.12&&!s&&i<(n?.12:.05)&&this.tipped<(n?.34:.24)&&!this.spunOut?n||(this.feet=`catching`):this.feet=`coasting`,this.feet===`catching`&&(this.crankRate+=xb*q,this.crankRate>=r&&(this.feet=`driving`)),this.feet===`driving`)this.crankRate=r;else if(this.feet===`coasting`){let e=(((this.ending&&this.ending.stand!==this.lead?Math.PI:0)-this.crank)%(2*Math.PI)+2*Math.PI)%(2*Math.PI),t=e>(this.ending?.5:3.6)?e-2*Math.PI:e;this.crankRate=t>0?Math.min(t/q,Math.max(2,r)):Math.max(t*20,this.ending?-9:-14)}this.crank+=this.crankRate*q,this.cranking+=((this.feet===`driving`?.25+.75*Y(this.pushing*.7,0,1):0)-this.cranking)*q*9}dip(){if(this.approach<1.1||this.curved&&!J&&x6(this.d)||J&&!Eb.some(e=>Math.abs(e-this.d)<6.5))return!1;let e=.6+.05*this.along;return r8(this.d+e)-r8(this.d-.3)>.035}stance(){return this.flight?this.flight.lip?this.contactIn<.36?.055:-.15:this.contactIn<.12?0:-.09:this.popping?.02+.2*Math.sqrt(this.popping):this.pumping?.16:this.ending?this.ending.stance:this.absorb<.2?-.1:this.approach<gb?-.16:this.approach<.85?-.14:-.09*this.load}contact(e){let t=Math.cos(this.pitch),n=Math.sin(this.pitch),r=l8+this.stroke+e.sag+e.squash,i=e.offset+this.rearShift;e.rx=i*t+r*n,e.ry=i*n-r*t;let a=this.position,o=this.frameYaw,s=e.rx,c=e.ry,l=0,u=this.tricks.tail,d=this.flight&&u.active;if(d){let r=u.pitch(this.pitch),i=(e.front?.5:-.5)*mb,a=e.front?0:mb*Cb-.04,o=r+21*Math.PI/180;if(l=u.recoil+a*u.sideways,s+=u.pull+i*(Math.cos(r)-t)+a*u.forward*Math.cos(o),c+=i*(Math.sin(r)-n)+a*u.forward*Math.sin(o),this.tricks.flip){let e=this.tricks.flip*2*Math.PI,t=Math.cos(e),n=Math.sin(e),r=s*t-c*n;c=s*n+c*t,s=r}}if(this.flight&&this.tricks.flip&&!d){let e=this.pitch+this.tricks.flip*2*Math.PI;s=i*Math.cos(e)+r*Math.sin(e),c=i*Math.sin(e)-r*Math.cos(e)}let f=this.tricks.turn,p=this.flight&&f.side&&f.phase<1;if(p){let e=l*Math.cos(f.bank)+c*Math.sin(f.bank);c=c*Math.cos(f.bank)-l*Math.sin(f.bank),l=e*Math.cos(f.yaw)+s*Math.sin(f.yaw),s=s*Math.cos(f.yaw)-e*Math.sin(f.yaw)}let m=a.right+s*Math.sin(o)+l*Math.cos(o),h=a.forward+s*Math.cos(o)-l*Math.sin(o),g=this.curved?E6(m,h):{x:m,d:h};e.d=g.d;let _=!J&&this.curved&&x6(e.d),v=Math.cos(this.offsetAngle+this.drift),y=e.gap,b=J?.touch(g.x,e.d,this.y+u8+c,o-v6(e.d),c8),x=b??(_?s8(m,h,o,tb(g.x,e.d)):T8(e.d)),S=e.angle=x.angle,C=Math.sin(S),w=Math.cos(S);b?(e.gap=b.gap,e.on=b.on,e.wall=b.wall):`y`in x&&(e.gap=(this.y+u8+c-x.y-w8(e.d))*w);let T=_||b||d||p?y===0?0:(e.gap-y)/X:(this.vy+this.omega*e.rx-this.strokeRate*t+this.shiftRate*n)*w-(this.along+(-this.omega*e.ry+this.strokeRate*n+this.shiftRate*t)*v)*C-(w8(e.d+.005)-w8(e.d-.005))*100*this.along*w;e.normalSpeed=T;let E=-e.slideRate,D=e.front?E>0?35:16+6/(1+.38*E*E):E>0?35:26,O=()=>{let t=-e.gap-e.slide,n=-T-e.slideRate;e.load=t>0?Math.max(0,y8*t+b8*n):0;let r=Math.max(0,e.slide-e.travel),i=e.front?Math.max(0,e.slide-e.sag):0;e.push=Math.max(0,e.stiffness*e.slide+i*i*i*9200+r*1550+e.slideRate*D)};O();let k=e.load>0,A=(D+(k?b8:0)+X*(e.stiffness+(k?y8:0)))*X/e.mass;e.slideRate+=((e.load-e.push)/e.mass-(k?this.lift:0))*X/(1+A),e.slide+=e.slideRate*X,e.slide<0&&(e.slide=0,e.slideRate=Math.max(0,e.slideRate)),O(),e.compression=Math.min(e.travel,e.slide),e.ground=e.load>0}advance(e){this.compression*=Math.exp(-.025);let t=this.front.ground||this.rear.ground,n=!!this.ending||this.assist.brake===`modulated`,r=t?Y(1+(this.pitch-this.front.angle+.08)/.12,0,1):1;this.pressure+=((n?e.brake*r:0)-this.pressure)*X*29;for(let t of[this.front,this.rear]){let r=Math.max(n?0:e.brake,(t.front?e.front:e.rear)??0);t.lever+=(r-t.lever)*X*29,!r&&t.lever<.001&&(t.lever=0)}let i=Math.sign(e.steer);t&&Math.sign(this.effort)===i||(this.effort=0),t&&(this.effort=Y(this.effort+i*X,-1.2,1.2));let a=this.stance(),o=this.ending?0:this.front.lever*Y((this.speed-3.5)/4,0,1),s=Y(Math.hypot(this.vx,this.lateral)/1.8,0,1),c=this.atEdge&&Math.abs(this.balance.effort)<.25,l=this.ending||this.held||c?0:e.balance??(e.flip?0:e.trim??0);this.balance.step(X,l,Math.hypot(this.vx,this.lateral),Math.max(this.pressure,this.front.lever,this.rear.lever));let u=(this.pressure*.17+this.rear.lever*(1-this.front.lever)*.12)*s-o*(.2-.05*this.rear.lever)+.145*this.balance.effort;this.shiftRate+=((t?u:0)-this.rearShift)*X*460-42*this.shiftRate*X,this.rearShift+=X*this.shiftRate;let d=!this.flight&&!this.popping&&(this.pumping||this.stroke>.02),f=!this.flight&&!this.popping&&this.absorb>.2&&this.approach>gb,p=d?19.7:f?6.5:13;this.strokeRate+=((a-this.stroke)*p*p-1.93*p*this.strokeRate)*X,this.stroke+=this.strokeRate*X,this.contact(this.front),this.contact(this.rear);let m=this.front.load+this.rear.load;this.lift=m>0?this.front.push+this.rear.push:0;let h=this.flight;if(h&&this.flipStrike())this.tricks.land(!0),this.state=`crash`,this.flight=void 0;else{if(h&&m>0&&this.land(h,this.front.load>=this.rear.load?this.front:this.rear),!h&&(!m&&t||this.nextBoost>0&&m>0)){let e=ab.find(e=>e-this.d<1.1&&this.d-e<1.6&&e!==this.lastLip)??0,t=e?0:this.nextBoost;(e||t>0||this.vy>1)&&(e&&(this.earlierLip=this.lastLip,this.lastLip=e),this.launch(e,t))}if(this.whip(this.flight&&!this.tricks.turn.side?e.steer:0),(this.flight||m===0)&&this.freeWheels(),this.flight||m===0){if(this.move(),this.y+=this.vy*X-.5*lb*X*X,this.vy-=lb*X,this.flight){this.flight.peak=Math.max(this.flight.peak,this.y);let t=this.assist.trim===`eased`&&this.flight.lip?Y((this.contactIn-.3)/.3,0,1):1;this.tricks.fly(this.timeInAir+X,this.legTuck,this.assist.flip===`on`?this.contactIn:1/0),this.airPitch+=(this.tricks.trim(e.trim??0)*.55*t-this.airPitch)*X*10;let n=Math.max(1,Math.hypot(this.vx,this.lateral)),r=this.flight.lip?.18*lb*Math.exp(-(this.vy**2)/10):0,i=(this.flight.lip?Y(this.timeInAir*4,0,1):0)*(.033+.028*Math.exp(-(this.vy**2)/10)),a=Math.atan2(this.vy-r,n)*(this.flight.lip?.595:.33)-i,o=this.flight.lip&&this.assist.land===`assisted`?Y(1-this.contactIn/.4,0,1):0,s=a+(this.receiver+.07-a)*o*(2-o)*.8+this.airPitch+this.spill;if(this.assist.land===`manual`){let e=this.airPitch;this.pitchTrimRate+=(110*(e-this.trimOffset)-19*this.pitchTrimRate)*X,this.trimOffset+=this.pitchTrimRate*X,this.omega=this.pitchMomentum/(1-.3*this.legTuck)+this.spillRate+this.pitchTrimRate}else this.omega+=((s-this.pitch)*110-19*this.omega)*X}else{let e=this.balance.effort,t=e?(e>0?this.rear:this.front).angle:Math.atan(this.curved&&!J&&x6(this.d)?0:r8(this.d));this.omega+=((t+e*(e>0?.46:.32)-this.pitch)*90-this.omega*17)*X}this.frontGrip=0,this.settleBars(0,0)}else if(this.airPitch*=1-14*X,this.spill*=1-14*X,this.spillRate=0,this.pumpWork+=this.lift*this.strokeRate*X,this.ending?.sliding?this.broadside(this.ending,m):this.ground(e,m),n&&!this.ending&&e.brake>0&&!this.rear.load&&!this.front.lever){let e=Y(1.5-m/lb,0,1)*Y(Math.max(-1-this.omega/.6,(this.front.angle-this.pitch)/.08-1.4),0,1);this.omega+=Math.max(0,(this.front.angle-this.pitch)*90-this.omega*17)*e*X}this.pitch+=this.omega*X,this.speed=this.stopped?0:Math.hypot(this.vx,this.lateral,this.vy),this.time+=X,this.ending||(Math.abs(this.pitch)>1.25&&(this.state=`crash`),!this.flight&&this.front.lever>.1&&this.pitch-this.front.angle<-.92&&this.omega<0&&(this.state=`crash`,this.thrown=`bars`))}}freeWheels(){this.rearTrack*=Math.exp(-10*X),this.caster*=Math.exp(-24*X),this.balance.airborne(),this.corner.release(X);for(let e of[this.front,this.rear]){let t=this.pressure*7+e.lever*(e.front?m8.front:m8.rear),n=Math.min(e.spin,t/h8*X);e.spin-=n,e.skid=!1,this.spillRate-=n*h8*c8/d8}this.spill+=this.spillRate*X,this.ending?.sliding?this.drift+=this.spinning*X:(this.driftRate-=(this.drift*40+this.driftRate*9)*X,this.drift+=this.driftRate*X)}slide(e,t,n){if(this.rear.skid){let r=Y((n-1)/3.5,0,1),i=(.78*e+.21*this.lead)*r*Y(this.front.hold/4,0,1),a=t*.45*mb*(Math.sin(this.drift)+.45*mb*this.driftRate/Math.max(2,n));return this.driftRate+=((i-a)/v8-2.6*this.driftRate)*X,this.drift+=this.driftRate*X,0}if(!this.drift&&!this.driftRate)return 0;this.driftRate-=(this.drift*150+this.driftRate*23)*X;let r=this.drift;return this.drift+=this.driftRate*X,Math.abs(this.drift)<1e-4&&Math.abs(this.driftRate)<.001&&(this.drift=this.driftRate=0),Y((r-this.drift)*.4*n/X,-t,t)}whip(e){this.wristRate+=((.48*e-this.airBar)*576-46*this.wristRate)*X,this.airBar+=this.wristRate*X;let t=this.flight?10:18;this.whipRate+=((.94*this.airBar-this.airYaw)*t**2-2*t*this.whipRate)*X,this.airYaw+=this.whipRate*X,this.airBank+=(this.airBar*.33+this.airYaw*.56-this.airBank)*X*14}settleBars(e,t,n=0){let r=this.tune.response,i=(15+7*n)*r,a=(24+17*n)*r;this.barRate+=((e-this.steering)*a**2-(2*a-2)*this.barRate)*X,this.steering+=this.barRate*X,this.rollRate+=((Y(t,-.95,.95)-this.lean)*i**2-1.87*i*this.rollRate)*X,this.lean+=this.rollRate*X}railed(e,t,n,r){let i=this.curved?b6(this.d):void 0;if(!i||t*i.side<=0||n<3)return e;let{side:a,to:o}=i,s=a*this.x,c=this.d+.1*n,l=a*(v6(c+.5)-v6(c-.5)),u=Y(.15*(.3-s),-.15,.15)*Y((o-3-this.d)/4,0,1),d=Math.atan(mb*Math.max(0,l/(1-l*s)+.6*(u-a*this.offsetAngle))),f=this.tune.berm*Y((o-this.d)/1.5,0,1)*Y((n-3)/2,0,1),p=Math.atan(Math.tan(e)+mb*lb*Math.max(0,a*Math.tan(r))/Math.max(9,n*n));return e+(Math.min(p,Math.max(d,.05*e))-e)*f}ground(e,t){let n=this.curved&&!J&&x6(this.d),r=n||J?1:Math.cos(this.offsetAngle),i=J?J.loose(this.x,this.d):this.curved?Y((Math.abs(this.x)-1.5-o4(this.d-rb))/1.15,0,1):0,a=Math.hypot(this.vx,this.lateral),o=this.balance.effort>.25?Y((.69-this.pitch+this.rear.angle)*4,0,1):this.front.ground?1:Y(1.4-5*(this.pitch-this.rear.angle),0,1),s=J?-Math.atan(J.tilt(this.x,this.d)):n?Math.atan((tb(this.x-.01,this.d)-tb(this.x+.01,this.d))/.02):0;this.tipped=Math.abs(this.lean-Y(this.lean,Math.min(0,s),Math.max(0,s)));let c=1-.8*Y((this.tipped-.12)/.25,0,1),l=J?this.d>J.lips[0]?J.gearing+(3.8-J.gearing)*Y((5-this.speed)/2,0,1):3.8:nb===`four`?this.d>r2[0]?.55:3.8:this.curved&&this.d>24&&this.d<50?1.4:3.8,[u,d]=J?[J.pace(this.d),1.8]:nb===`four`?[11.2,1.8]:this.curved?[11.4,4]:[11.45,3],f=Y(Math.min((u-this.speed)*d,.62+(vb-this.speed)*1.35),0,l),p=(this.feet===`driving`&&(this.rear.ground||!this.balance.effort)?e.pedal:0)*o*f*(1-Math.max(this.pressure,this.rear.lever))*c;this.pushing=p;let m=Math.min(7*this.pressure,a/X),h=.0034-.00155*this.tuckWind,g=Math.min((.0095+.13*i+(J?J.bog(this.x,this.d,a):0))*t+h*a*a,Math.max(0,a/X-m));for(let e of[this.front,this.rear])e.hold+=(e.load-e.hold)*Math.min(1,X*Math.max(1.5,a)/p8);let _=Math.max(.01,this.front.hold+this.rear.hold),v=this.steering*Cb,y=Tb(a,this.tune),b=_8*Y(y,1,1.5),x=0,S=-9.81,C=0,w=0,T=0,E=0;for(let e of[this.front,this.rear]){if(!e.ground&&this.balance.effort){e.spin=Math.max(0,e.spin-e.lever*(e.front?m8.front:m8.rear)/h8*X),e.skid=!1;continue}if(!e.ground&&e.slide===0)continue;let t=e.hold*hb*this.tune.grip*(1-.38*i)*(J?J.hold[e.on]:1),n=.015+(e.lever||e.skid?.135:.195)*Y(Math.abs(v)/.055,0,1),o=(e.front?0:p)-(m+g)*e.hold/_,s=Y(o,-t*(1-n),t);e.lever||e.skid?s=this.braked(e,o,t,t*(1-n),a):e.spin=a;let c=Math.sin(e.angle),l=Math.cos(e.angle),u=s*l-e.push*c*r,d=e.push*l+s*c*r;x+=u,S+=d,C+=(e.rx+c8*c)*d-(e.ry-c8*l)*u;let f=e.skid?0:b*Math.sqrt(Math.max(0,t*t-s*s));w+=f,e.front&&(E=f),e.front||(T=e.skid?-s:t)}let D=this.slide(e.steer,T,a),O=Y((a-4)/4.5,0,1),k=y*wb(a,1+(this.tune.steer*this.tune.grip-1)*Y((a-3)/3,0,1)),A=Math.abs(this.effort)*this.tune.response,j=Y(A/.2,0,1),M=1-(.43-.14*O)*(1-j*j*(3-2*j)),N=e.steer?this.railed(k,e.steer,a,s)*e.steer*M:this.tune.help*Y(-.35*this.offsetAngle,-.4*k,.4*k),ee=Y((this.front.hold-.3)/1.3,0,1);this.frontGrip+=(ee-this.frontGrip)*X*32;let P=J?-_*J.tilt(this.x,this.d)*Math.cos(this.offsetAngle):n?_*(tb(this.x-.01,this.d)-tb(this.x+.01,this.d))/.02*Math.cos(this.offsetAngle):0,te=e=>ee*Y(this.frontGrip*a*a*Math.tan(e)/mb,Math.min(0,P-w),Math.max(0,P+w)),ne=Math.max(0,Math.abs(v)-Math.atan2(Math.abs(te(v))*mb,a*a+1e-4)),F=E*Math.sin(ne)*Y(a/2,0,1);x-=F,w-=E*(1-Math.cos(ne)),E*=Math.cos(ne);let re=te(v),ie=!this.front.ground&&this.rear.ground&&this.balance.effort>0&&!this.ending,I=ie&&!this.rear.skid?Y(this.balance.effort*2,0,1)*Y(a/2,0,1):0,L=I*e.steer*M*Math.atan2(.32*a*a,lb*(1.9+.105*a*a)),ae=re;if(ie){this.corner.release(X);let e=w-E;ae=Y(lb*Math.tan(this.lean)*I,P-e,P+e)}else this.front.skid||this.rear.skid||this.ending?this.corner.release(X):ae=this.corner.step(X,a,this.lean,Math.atan(P/_),_,E,w-E,re,mb,v8);if(a<6&&this.front.ground&&!this.front.skid&&!this.rear.skid&&!this.ending){let e=.45*a*Cb*this.barRate*.4*Y((6-a)/3,0,1)*Y(a/1.5,0,1);ae=Y(ae+e*ee*this.frontGrip,Math.min(0,P-w),Math.max(0,P+w))}let oe=Math.atan2(X*(ae+D),Math.max(.1,a)),R=!this.ending&&!this.rear.skid;this.rearTrack+=R?oe-X*a*Math.sin(this.rearTrack)/(.45*mb):-.025*this.rearTrack,this.yaw+=oe;let se=te(v+.75*(N-v)),ce=.78-.46*O*Y(1-A/.17,0,1),le=.6+.4*Y((a-3)/4,0,1);this.settleBars(N/Cb,ie?L:le*Math.atan2(ce*se+(1-ce)*ae,lb),O);let ue=R&&!this.front.skid?.94*Y(a/2.65,0,1)*this.frontGrip:0;this.caster+=(ue-this.caster)*X*28,ue&&this.front.ground&&!this.front.lever&&(this.front.spin=a*Math.hypot(Math.cos(this.rearTrack),Math.sin(this.rearTrack)/.45)),C+=this.balance.moment(X,this.front,this.rear,this.pitch,this.omega,p),this.omega+=(C/d8-2.2*this.omega)*X;let de=Y(Math.max(this.front.angle,this.rear.angle),0,.9),fe=Y((de-.1)/.1,0,1)*Y((1.7-a)/.5,0,1);this.propped=fe>0&&a<.05,fe&&(x+=e.pedal*fe*(1-Math.max(this.pressure,this.front.lever,this.rear.lever))*(lb*Math.sin(de)*Math.cos(de)+1.4));let pe=a<.02&&Math.max(e.brake,e.front??0,e.rear??0)>.3,me=pe?0:Math.max(0,a+x*X);pe&&(x=0),this.tuck=this.front.skid&&a>2?this.tuck+X*(1+3*Math.abs(v)/.06+2*Math.abs(this.lean)):Math.max(0,this.tuck-3*X),!this.ending&&this.tuck>.85&&this.pitch-this.front.angle>-.2&&(this.state=`crash`,this.thrown=`front`),!this.ending&&Math.abs(this.drift)>1.25&&(this.state=`crash`,this.thrown=`rear`),this.vx=me*Math.cos(this.yaw),this.lateral=me*Math.sin(this.yaw),this.move(),this.y+=this.vy*X+S*X*X*.5,this.vy+=S*X;let he=Math.hypot(this.vx,this.lateral,this.vy);if(he>bb){let e=bb/he;this.vx*=e,this.lateral*=e,this.vy*=e}}broadside(e,t){this.rearTrack*=Math.exp(-12*X),this.caster*=Math.exp(-24*X);let n=Math.hypot(this.vx,this.lateral);this.spinning||=this.driftRate+n*Math.tan(this.steering)/mb;let r=this.offsetAngle,i=r+this.drift,a=Math.cos(this.drift),o=Math.sin(this.drift),s=J?J.loose(this.x,this.d):this.curved?Y((Math.abs(this.x)-1.5-o4(this.d-rb))/1.15,0,1):0;for(let e of[this.front,this.rear])e.hold+=(e.load-e.hold)*X*Math.max(25,n/p8);let c=e=>e.hold*hb*this.tune.grip*(1-.38*s)*(J?J.hold[e.on]:1),l=.55*mb,u=.45*mb,d=n*a,f=.19/X,{front:p,rear:m}=this,h=c(m),g=m.lever*m8.rear;g>Math.min(h,m8.rear*.9)*.98&&n>.6&&(m.skid=!0),m.spin=m.skid?Math.max(0,Math.min(m.spin,Math.abs(d))-Math.max(.3,g-h*g8)/h8*X):Math.abs(d);let _=m6(d,-n*o-this.spinning*u,0,m.skid?1-m.spin/Math.max(.1,Math.abs(d)):0,h,g8,f);m.skid||(_.along-=Math.min(g,h*.98,f*Math.abs(d))*Math.sign(d));let v=-n*o+this.spinning*l,y=c(p),b=v8*(40*(e.aim-this.drift)+20*(e.aimRate-this.driftRate))*Y(n/.5,0,1)+u*_.across,x=Y(b,-.65,.65),S=y*Y((n-.6)/2.6,0,1),C=u*_.across/l,w=Y((b-x)/l,C-S,C+S),T=Math.atan2(v,Math.max(.01,d)),E=.8,D=24*this.tune.response,O=(2*D-2)/D**2,k=n<.4?this.steering+(Y(this.steering,-.2,.2)-this.steering)*.02:Y(T-this.driftRate*O+.13*Math.atanh(Y(w/Math.max(.01,y),-.92,.92)),-.8,E),A=m6(d,v,this.steering,0,y,g8,f),j=m6(d,v,this.steering,1,y,g8,f),M=Y((Math.abs(T)-E+.12)/.3,0,1),N=j.across-A.across,ee=Y(2.4-2*n,0,1);e.control.front=Math.max(ee,M*(Math.abs(N)<1e-6?1:Y((w-A.across)/N,0,1)));let P=p.lever,te={along:A.along+(j.along-A.along)*P,across:A.across+N*P};p.spin=Math.abs(d)*(1-P),p.skid=n>.3&&(M>.4||Math.abs(A.slip)>.35);let ne=-9.81,F=0;for(let[e,t]of[[p,te],[m,_]]){let n=Math.sin(e.angle)*(J?1:Math.cos(i)),r=Math.cos(e.angle),a=t.along*r-e.push*n,o=e.push*r+t.along*n;ne+=o,F+=(e.rx+c8*n)*o-(e.ry-c8*r)*a}this.omega+=(F/d8-2.2*this.omega)*X;let re=te.along+_.along,ie=te.across+_.across;this.spinning+=(l*te.across-u*_.across+x)/v8*X;let I=J?J.profile(this.d,!0):r8(this.d),L=J?J.tilt(this.x,this.d):0,ae=(.0095+.13*s+(J?J.bog(this.x,this.d,n):0))*t+.0034*n*n,oe=re*a-ie*o-this.lift*(I*Math.cos(r)+L*Math.sin(r))-Math.min(ae,n/X*.2),R=re*o+ie*a-this.lift*(L*Math.cos(r)-I*Math.sin(r)),se=n<.03,ce=se?0:Math.max(0,n+oe*X),le=Math.atan2(R*X,Math.max(.4,ce))*Y((ce-.3)/.9,0,1);se&&(this.spinning=0),this.driftRate=this.spinning-le/X,this.drift+=this.driftRate*X,this.yaw+=le,this.settleBars(k,Math.atan2(ie,lb)*Y(n/1.6,0,1)),this.cranking*=1-9*X,this.vx=ce*Math.cos(this.yaw),this.lateral=ce*Math.sin(this.yaw),this.move(),this.y+=this.vy*X+ne*X*X*.5,this.vy+=ne*X}braked(e,t,n,r,i){let a=e.lever*(e.front?m8.front:m8.rear)-t;if(!e.skid&&a>r&&i>.6&&(e.skid=!0),e.skid){let t=n*(1-.13*Y((1-e.spin/Math.max(.1,i)-.1)/.4,0,1));if(e.spin+=(t-a)/h8*X,e.spin<i&&i>.3)return e.spin=Math.max(0,e.spin),-Math.min(t,i/X*.5);e.skid=!1}return e.spin=i,Y(-a,-Math.min(r,i/X*.5),n)}flipStrike(){if(!this.tricks.flip)return!1;let e=this.tricks.flip*2*Math.PI,t=Math.cos(e),n=Math.sin(e),r=(e,r,i)=>{let a=e*t-r*n,o=this.x+a*Math.sin(this.offsetAngle),s=this.d+a*Math.cos(this.offsetAngle);return this.y+u8+e*n+r*t-i<i8(o,s)};return r(.06,.68,.13)||r(0,.35,.19)}launch(e,t){this.vy=(e?this.vy:Math.max(0,this.vy))+t;let n=e?this.popping?Math.max(0,this.strokeRate):0:t;this.flight={lip:e,d:this.d,x:this.x,start:this.tick,startTime:this.time,y:this.y,vy:this.vy,peak:this.y,boost:n,speed:this.speed},this.pitchMomentum=this.omega*(1-.3*this.legTuck),this.trimOffset=this.pitchTrimRate=0,this.tricks.takeoff(!0,this.omega),this.charge=this.preload=this.nextBoost=this.popping=0,this.spent=this.held,this.front.ground=this.rear.ground=!1,this.front.load=this.rear.load=this.front.hold=this.rear.hold=0}land(e,t){let n=this.time-e.startTime;if(this.flight=void 0,n<.055&&e.lip){this.lastLip=this.earlierLip,this.tricks.retryEdge();return}let r=this.tricks.turn,i=r.side*2*Math.PI-r.yaw,a=this.tricks.land(!1,this.pitch-t.angle);r.side&&!r.missed&&(this.airYaw+=i);let o=this.tricks.landingPitch;if(o){this.pitch+=o;for(let e of[this.front,this.rear]){let{rx:t,ry:n}=e;e.rx=t*Math.cos(o)-n*Math.sin(o),e.ry=t*Math.sin(o)+n*Math.cos(o)}}if(!this.tricks.missed&&(n<.055||this.time-this.groundedAt<.15))return;this.groundedAt=this.time,this.absorb=0;let s=o8(this.along,this.vy,t.angle),c=(this.tricks.flip-Math.round(this.tricks.flip))*2*Math.PI,l=Math.abs(this.pitch-t.angle+c),u=l+Math.abs(this.airYaw)*.65,d=(this.curved||nb===`four`)&&e.lip>0&&t.d<fb(e.lip),f=this.tricks.missed||s>8.5||u>.98?`crash`:s>5.35||u>.7?`heavy`:d?`short`:s>4.5||u>.51?`rough`:`clean`,p=this.along*Math.cos(t.angle)+this.vy*Math.sin(t.angle),m=Y(.19*u**2,0,.4);this.vx*=1-m,this.lateral*=1-m,this.compression=Y(.025+s*.026,0,.18),this.ending||(this.landings.push({lip:e.lip,air:n,amplitude:e.peak-e.y,range:this.d-e.d,boost:e.boost,...f!==`crash`&&a?{trick:a}:{},takeoff:e.speed,exit:Math.max(0,p)*(1-m),impact:s,pitchError:l,wheel:t.front?`front`:`rear`,grade:f}),f===`crash`&&(this.state=`crash`))}},ex=new G;function tx(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;ex.copy(t),ex[r]=0,ex.normalize();let l=.5*o/(o+s),u=1-ex.angleTo(e)/c;return Math.sign(ex[n])===1?u*l:s/(o+s)+l+l*(1-u)}var nx=class e extends wl{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new G,c=new G,l=new G(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new G,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=tx(m,c,`z`,`y`,i,n),f[a+1]=1-tx(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-tx(m,c,`z`,`y`,i,n),f[a+1]=1-tx(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-tx(m,c,`x`,`z`,i,e),f[a+1]=tx(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-tx(m,c,`x`,`z`,i,e),f[a+1]=1-tx(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-tx(m,c,`x`,`y`,i,e),f[a+1]=1-tx(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=tx(m,c,`x`,`y`,i,e),f[a+1]=1-tx(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function rx(e,t,n,r=!1){t.colorSpace=_t,t.wrapT=l,t.anisotropy=8;let i=new ep({map:t,bumpMap:t,bumpScale:.003,roughness:.88}),a=new ep({color:5852737,roughness:.63,metalness:.49}),o=new ep({color:0xafa398,roughness:.43,metalness:.65}),s=new bi,c=594,u=()=>(c=c*16807%0x7fffffff)/0x7fffffff;function d(t,n,a,o=0,c){let l=new al(t,n,a);return l.castShadow=l.receiveShadow=!0,l.count=0,Object.assign(l.userData,{speck:o,far:c}),e.add(l),(e,t,a,o=0,c=1)=>{let d=r?T6(e,a):{right:e,forward:a};s.position.set(d.right,t,-d.forward),s.rotation.set(o,r?-v6(a):0,0,`YXZ`),s.scale.set(1,c,1),s.updateMatrix(),l.setMatrixAt(l.count,s.matrix),n===i&&l.setColorAt(l.count,new ta(2.16,1.76,1.47).multiplyScalar(.77+u()*.47)),l.count++}}function f(e,t,n,r){let a=new nx(e,t,n,1,.007),o=new wl(e,t,n);for(let{position:t,uv:r,normal:i}of[a.attributes,o.attributes])for(let a=0;a<t.count;a++){let o=Math.abs(i.getX(a))>.5?t.getZ(a)/n:t.getX(a)/e;r.setXY(a,.096*o,t.getY(a)*.45)}return a.setAttribute(`cut`,new wc(Float32Array.from({length:r*2},(e,t)=>t%2?u():.114+.112*Math.floor(u()*8)),2)),d(a,i,r,0,o)}i.onBeforeCompile=e=>{e.vertexShader=`attribute vec2 cut;
`+e.vertexShader.replace(`#include <uv_vertex>`,`#include <uv_vertex>
 vMapUv+=cut; vBumpMapUv+=cut;`)};let p=r||nb===`four`,m=J?.rails,h=m?Math.max(...m.map(e=>Math.ceil((e.to-e.from)/2.4))):Math.floor((rb+1.2+(p?18:6))/2.4),g=m?.length??2,_=f(.16,1.42,.16,g*(h+1)),v=f(.071,2.4,.155,2*g*h),y=d(new nx(.17,.032,.17,1,.006),a,g*(h+1),0,new wl(.17,.032,.17)),b=d(new El(.024,.024,.007,12).rotateZ(Math.PI/2),a.clone(),4*g*h,.024),x=d(new El(.012,.012,.015,6).rotateZ(Math.PI/2),o,4*g*h,.012);for(let{side:e,x:t,from:i,count:a}of m?.map(e=>({side:e.side,x:e.side*e.out,from:e.from,count:Math.ceil((e.to-e.from)/2.4)}))??[-1,1].map(e=>({side:e,x:e*3.48,from:p?-18:-6,count:h})))for(let o=0;o<=a;o++){let s=2.4*o+i,c=n(t,s),l=c+1.23+u()*.05;if(_(t,l-.71,s),y(t,l,s),o===a)break;let d=n(t,s+2.4)-c,f=T6(t-e*.115,s),p=T6(t-e*.115,s+2.4),m=r?Math.hypot(p.right-f.right,p.forward-f.forward):2.4,h=Math.atan2(d,m);for(let n of[.48,1]){v(t-e*.115,c+n+d/2,s+1.2,h-Math.PI/2,(Math.hypot(m,d)-.008)/2.4);for(let r of[.045,2.355]){let i=c+n+d*r/2.4;b(t-e*.153,i,s+r),x(t-e*.16,i,s+r)}}}}var ix={full:{pixels:100,adapt:`off`,shadows:`high`,contact:`on`,grass:100,reach:100},balanced:{pixels:100,adapt:`off`,shadows:`high`,contact:`on`,grass:80,reach:60},fast:{pixels:90,adapt:`on`,shadows:`low`,contact:`off`,grass:50,reach:30}};function ax(e){return Object.keys(ix).find(t=>Object.entries(ix[t]).every(([t,n])=>e[t]===n))}var ox=()=>typeof matchMedia<`u`&&matchMedia(`(pointer:coarse)`).matches,sx={quality:`fast`,...ix.fast};async function cx(e,t){let n=await new om().loadAsync(e),r=document.createElement(`canvas`);r.width=t,r.height=Math.round(t*n.height/n.width);let i=r.getContext(`2d`);return i.imageSmoothingQuality=`high`,i.drawImage(n,0,0,r.width,r.height),new bl(r)}function lx(e,t,n){let r=t>>1,i=n>>1,a=new Uint16Array(r*i*4),{fromHalfFloat:o,toHalfFloat:s}=vh;for(let n=0;n<i;n++)for(let i=0;i<r;i++)for(let c=0;c<4;c++){let l=(2*n*t+2*i)*4+c,u=l+t*4;a[(n*r+i)*4+c]=s(Math.min(65504,(o(e[l])+o(e[l+4])+o(e[u])+o(e[u+4]))/4))}return{data:a,width:r,height:i}}var ux,dx=!1,fx=!1;function px(e){e!==dx&&(dx=e,mx())}async function mx(){if(!fx&&typeof navigator<`u`&&navigator.wakeLock){fx=!0;try{for(;dx!==!!ux;){if(ux){await ux.release(),ux=void 0;continue}let e=await navigator.wakeLock.request(`screen`);e.addEventListener(`release`,()=>{ux===e&&(ux=void 0)}),ux=e}}catch{}fx=!1}}var hx=()=>typeof document<`u`&&!!document.fullscreenEnabled;async function gx(e){try{if(!e){await document.exitFullscreen();return}await document.documentElement.requestFullscreen({navigationUI:`hide`}),await screen.orientation.lock?.(`landscape`)}catch{}}var _x=`position.y*position.y`,vx=`position.x*4.`,yx={windClock:{value:0}};function bx(e,t,n){Object.assign(e.uniforms,yx),e.vertexShader=`uniform float windClock;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
    #include <begin_vertex>
    #ifdef USE_INSTANCING
    {
      vec3 root=instanceMatrix[3].xyz;
      float front=dot(root.xz,vec2(.11,.17))-windClock*1.15;
      float gust=.45+.55*smoothstep(-.35,.95,sin(front)+.45*sin(front*2.3+1.7));
      float own=root.x*3.7+root.y*2.9+root.z*5.1;
      float bend=${_x};
      transformed.z+=bend*gust*(${t.toFixed(4)}*(.55+sin(windClock*2.1+own*.35))
        +${n.toFixed(4)}*sin(windClock*9.+own+${vx}));
      transformed.x+=bend*gust*${(t*.5).toFixed(4)}*sin(windClock*1.6+own*.6);
    }
    #endif
  `)}var xx={reach:{value:1},turf:{value:1}},Sx=8e-4,Cx=.25,wx=(e,t,n,r)=>Math.min(1,Math.max(n*(.5+.5*r),t*r/Math.max(.01,e))),Tx=(e,t,n,r)=>Math.min(e,Math.ceil(t*r*Math.min(1,n*1.25)));function Ex(e,t){let n=0,r=e.length;for(;n<r;){let i=n+r>>1;e[i]>=t?n=i+1:r=i}return n}var e5=.35,t5=.3;function n5(e,t=t5){let n=new df(1,1,2,e).translate(0,.5,0),r=n.attributes.position;for(let e=0;e<r.count;e++){let n=r.getY(e),i=r.getX(e);r.setZ(e,.16*Math.abs(i)+.23*n*(1-n)+t*i*(n-.5)-.12*n*n)}return n.computeVertexNormals(),n}function r5(e,t,n,r,i,a=``){let o=e.onBeforeCompile.bind(e),s=Object.hasOwn(e,`customProgramCacheKey`)?e.customProgramCacheKey():e.onBeforeCompile.toString();e.onBeforeCompile=(e,s)=>{o(e,s),Object.assign(e.uniforms,t),e.vertexShader=n+e.vertexShader.replace(`void main() {`,`void main() {
`+r).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
`+a).replace(`bend=`+_x,a?`bend=mix(${_x},position.y,flatter)`:`$&`).replace(vx,a?`(1.-flatter)*${vx}`:`$&`).replace(`#include <project_vertex>`,i+`
#include <project_vertex>`)},e.customProgramCacheKey=()=>s+n+r+i+a}function i5(e,{near:t,least:n,grow:r,flat:i,grass:a},o){r5(e,{thinning:{value:new G(t,n,o)},sightReach:xx.reach,turf:a?xx.turf:{value:1}},`
    uniform vec3 thinning; uniform float sightReach,turf;
    ${i?`attribute vec3 flatNormal;`:``}
  `,`
    float away=distance(cameraPosition,instanceMatrix[3].xyz);
    float keep=clamp(thinning.x*sightReach/max(away,.01),thinning.y*(.5+.5*sightReach),1.);
    float rank=(float(gl_InstanceID)+.5)/(thinning.z*turf);
    float grown=clamp((keep*${1.25.toFixed(3)}-rank)/(keep*${Cx.toFixed(3)}),0.,1.);
    // The pieces left cover for the ones that are gone.
    float cover=max(1.,1./(${1.125.toFixed(4)}*keep));
    ${i?`float flatter=smoothstep(.7,1.,away/(thinning.x*sightReach));`:``}
  `,r===`width`?`transformed*=grown;transformed.x*=min(cover,9.);`:`${i?`transformed.z-=flatter*(${e5}*position.y*(1.-position.y)+${t5}*position.x*(position.y-.5));`:``}transformed*=grown*sqrt(min(cover,2.4));`,i?`objectNormal=mix(objectNormal,flatNormal,flatter);`:``)}function a5(e,t){r5(e,{sightReach:xx.reach},`uniform float sightReach;
`,`
    float wide=length(instanceMatrix[0].xyz)*${t.toFixed(4)};
    float least=distance(cameraPosition,instanceMatrix[3].xyz)*${Sx}/sightReach;
  `,`transformed*=clamp(2.5*(wide/max(least,1e-6)-1.),0.,1.);`)}function o5(e){let t=n5(1),n=n5(1,0),r=n.attributes.position,i=n.attributes.normal,a=new G,o=new G;for(let n of[...e,t]){let e=n.attributes.position,t=new Float32Array(e.count*3);for(let n=0;n<e.count;n++){a.set(0,0,0);for(let t=0;t<r.count;t++)Math.abs(r.getX(t)-e.getX(n))<1e-6&&a.add(o.fromBufferAttribute(i,t));a.normalize().toArray(t,n*3)}n.setAttribute(`flatNormal`,new po(t,3))}return t}function s5(e,t,n=e){let r=Object.entries(n.attributes).filter(([,e])=>e.isInstancedBufferAttribute);if(!r.length)return e;let i=new rs;for(let[t,n]of Object.entries(e.attributes))i.setAttribute(t,n);i.setIndex(e.index);for(let[e,n]of r){let r=n.itemSize,a=new Float32Array(t.length*r);t.forEach((e,t)=>{for(let i=0;i<r;i++)a[t*r+i]=n.array[e*r+i]}),i.setAttribute(e,new wc(a,r))}return i}var c5=class{along;group=new xi;stretches=[];hooked=new Set;eye=new G;constructor(e){this.along=e}plants(e,t){this.hooked.has(e.material)||(this.hooked.add(e.material),i5(e.material,t,t.unit*t.per)),this.cut(e,t.unit,t.per,t.grass?t.unit:1,{thin:t,far:t.far,swap:t.near*(t.swap??1)})}pebbles(e,t,n=1,r,i=0){let a=e.material;this.hooked.has(a)||(this.hooked.add(a),a5(a,n)),this.cut(e,1,t,1,{width:n,far:r,swap:i})}solid(e,t,n,r=0){this.cut(e,1,t,1,{far:n,swap:r})}cut(e,t,n,r,{thin:i,width:a,far:o,swap:s=0}){let c=e.instanceMatrix.array,l=e.instanceColor?.array,u=e.count/t,d=Array.from({length:u},(e,n)=>this.along(c[n*t*16+12],c[n*t*16+14])),f=d.map((e,t)=>t).sort((e,t)=>d[e]-d[t]),p=4177,m=()=>(p=p*16807%0x7fffffff)/0x7fffffff,h=e=>Math.hypot(c[e*16],c[e*16+1],c[e*16+2]);for(let d=0;d<u;d+=n){let u=f.slice(d,d+n),p=[];for(let e of u)for(let n=0;n<t;n+=r)p.push(e*t+n);if(a)p.sort((e,t)=>h(t)-h(e));else for(let e=p.length-1;e>0;e--){let t=Math.floor(m()*(e+1));[p[e],p[t]]=[p[t],p[e]]}let g=p.length*r,_=s5(e.geometry,p),v=new al(_,e.material,g);l&&(v.instanceColor=new wc(new Float32Array(g*3),3));let y=new ba,b=new G,x=0;p.forEach((e,t)=>{for(let n=0;n<r;n++){let i=e+n,a=t*r+n;v.instanceMatrix.array.set(c.subarray(i*16,i*16+16),a*16),l&&v.instanceColor.array.set(l.subarray(i*3,i*3+3),a*3),y.expandByPoint(b.set(c[i*16+12],c[i*16+13],c[i*16+14]));for(let e=0;e<3;e++)x=Math.max(x,Math.hypot(c[i*16+e*4],c[i*16+e*4+1],c[i*16+e*4+2]))}}),e.geometry.boundingSphere||e.geometry.computeBoundingSphere();let S=e.geometry.boundingSphere;y.expandByScalar(x*(S.radius+S.center.length())*(i?.grow===`size`?1.6:1.05)),v.boundingSphere=y.getBoundingSphere(new bo),v.castShadow=e.castShadow,v.receiveShadow=e.receiveShadow,v.matrixAutoUpdate=!1,this.group.add(v),this.stretches.push({mesh:v,box:y,full:g,thin:i,close:_,far:o&&s5(o,p,e.geometry),swap:s,sizes:a?Float32Array.from(p,e=>h(e)*a):void 0})}}set(e,t){xx.reach.value=Math.max(.05,e),xx.turf.value=t}look(e,t){let n=this.eye.setFromMatrixPosition(e.matrixWorld),r=xx.reach.value,i=xx.turf.value;for(let e of this.stretches){let a=e.thin?.grass?i:1,o=e.full;if(t)o=Math.min(e.full,Math.ceil(e.full*a)),e.mesh.geometry=e.close;else{let t=e.box.distanceToPoint(n);if(e.thin){let n=wx(t,e.thin.near,e.thin.least,r);o=Tx(e.full,e.thin.unit*e.thin.per,n,a)}else e.sizes&&(o=Ex(e.sizes,t*Sx/r));e.mesh.geometry=e.far&&t>e.swap*r?e.far:e.close}e.mesh.count=o,e.mesh.visible=o>0}}};function l5(e,t=!1){let n=document.createElement(`canvas`);n.width=512,n.height=768;let r=n.getContext(`2d`);r.lineCap=`round`;function i(e,t,n,i,a){r.beginPath(),r.moveTo(e,t),r.lineTo(n,i),r.strokeStyle=`#79563a`,r.lineWidth=a,r.stroke()}let a=256,o=768,s=t?18:27;for(let n=0;n<s;n++){let c=(n+1)/s,l=n%2?1:-1,u=256+12*Math.sin(10*c)+e()*5,d=768-696*c;i(a,o,u,d,10-8*c),a=u,o=d;let f=(.35+.71*e())*(1-c**1.8),p=l*(14+165*f),m=-37-117*f*e(),h=26+e()*15+c*16;i(a,o,a+p,o+m,4.7-2*c);for(let n=0;n<10;n++){let s=(n+e())/10,u=a+p*s,d=o+m*s,f=(.36+.63*e())*(1-.46*c),g=(n%2?56:-13)*f*l,_=-(n%2?8:85)*f;i(u,d,u+g,d+_,2);let v=h+11*s+e()*8;if(t)for(let t=0;t<4;t++){let n=t*.25,a=u+g*n,o=d+_*n;r.beginPath();let s=l*(t%2?1:-1)*(15+18*f),c=10+12*f;r.moveTo(a,o),r.quadraticCurveTo(a+s*.17,o-c,a+s,o-c),r.quadraticCurveTo(a+s*.8,o+c*.28,a,o),r.fillStyle=`hsl(`+(70+e()*28)+` 28% `+(v+e()*13)+`%)`,r.fill(),i(a,o,a+s*.72,o-c*.67,1)}else for(let t=0;t<2;t++){r.beginPath();for(let n=0;n<18;n++){let n=(t+e())*.5,i=e()*3.2-.9,a=5+e()*19;r.moveTo(u+g*n,d+_*n),r.lineTo(u+g*n+l*a*Math.sin(i),d+_*n-a*Math.cos(i))}r.lineWidth=t?1.91:2.81,r.strokeStyle=`hsl(`+(79+e()*22)+` 13% `+(v+t*8)+`%)`,r.stroke()}}}let c=new bl(n);return c.colorSpace=_t,c.anisotropy=4,c}function u5(e,t){let n=new np({map:e,alphaTest:.28,side:2});return n.onBeforeCompile=e=>{bx(e,t,t*.22),e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
 totalEmissiveRadiance+=diffuseColor.rgb*.24;`)},n}function d5(e,t,n){n.colorSpace=_t,n.wrapT=l,n.repeat.set(1,8);let r=3814,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff,a=u5(l5(i),.045),o=u5(l5(i,!0),.075),s=u5(a.map,.045),c=new ep({map:n,roughness:.98}),u=c.clone();for(let e of[c,u,a,s,o]){let t=e.onBeforeCompile.bind(e);e.onBeforeCompile=(e,n)=>{t(e,n),e.fragmentShader=e.fragmentShader.replace(`#include <fog_fragment>`,`
        #ifdef USE_FOG
          float haze=1.-exp(-.56*fogDensity*fogDensity*vFogDepth*vFogDepth);
          gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.20,.223,.23),haze);
        #endif
      `)}}let d=(e,t)=>{let n=new El(.035,1,1,e,t,!0),r=n.attributes.position;for(let e=0;e<r.count;e++){let t=r.getY(e)+.5,n=(t<.05?1.32:1.04)+.09*Math.sin(28*r.getX(e)+15*r.getZ(e));r.setX(e,r.getX(e)*n+.25*Math.sin(t*6)),r.setZ(e,r.getZ(e)*n)}return n.computeVertexNormals(),n},f=ox(),p=f?d(6,4):d(10,5),m=J?1.5:1,h=J?5.6:0,g=320*m,_=54*m,v=286*m,y=130*m,b=560*m,x=new al(p,c,g),S=new al(new El(.12,1,1,5,1,!0).translate(0,.5,0),u,y*10),C=new al(n5(f?2:3),a,_*136),w=new al(n5(1),s,(g-_)*65),T=new al(n5(f?1:2),o,b*12),E=new bi,D=new ta;for(let e of[x,S,C,w,T])e.count=0;let O=!1,k=(e,t,n)=>{O=t>rb-1&&t<rb+36+5&&Math.abs(e)<5.699999999999999+n};function A(e){if(O)return;let t=e.count++;E.updateMatrix(),e.setMatrixAt(t,E.matrix),e.setColorAt(t,D)}for(let e=0;e<g;e++){let n=e%2?-1:1,r=e<_,a=r?Math.floor(e/2)*4.1/m-9+i()*3:e<v?i()*130-11:100+i()*22,o=sb(a),s=n*(h+(r?4.7+i()*3.3:e<v?8+i()**1.42*29:3.92+i()*11));if((n>0?a>0&&a<40||a>55&&a<89:a>50&&a<78)&&(r||e%13!=0)||a>87&&(Math.abs(s)<13||e%3!=0))continue;k(s,o,4);let c=t(s,o)-.24,l=r?8+i()*9:6+i()*16,u=l*(.009+.008*i()),d=(i()-.5)*.081;E.position.set(s+d*l*.5,c+l*.5,-o),E.rotation.set(0,i()*6.28,-d,`ZXY`),E.scale.set(u,l,u),D.setRGB(1,.95,.85).multiplyScalar(.95+i()*.8),A(x);let f=.15+i()**1.24*.43;if(e<y)for(let e=0;e<10;e++){let t=l*f*(.23+i()*.87);E.position.set(s+t*d,c+t,-o),E.rotation.set(1.48+i()*.56,e*2.39+i(),0,`YXZ`);let n=u*(.07+i()*.09);E.scale.set(n,u*1.6+i()**2*.98,n),A(S)}let p=.225+i()*.116,g=Math.min(3.21,l*(.134+i()*.073)),b=r?136:65,T=i()*6.28,O=.8+.36*i();for(let e=0;e<b;e++){let t=(e+i())/b,a=l*(f+t*(1-f)),u=T+e*2.399+i()*.75,m=g*(.59+i()*.72)*(.14+(1-t)**.86),_=Math.abs(s+a*d)-2.84-h*.7,v=r?Math.min(m,_/Math.max(.35,-n*Math.sin(u)+.11)):m,y=2.05-.72*t-.35*t**9+(i()-.5)*.61;E.position.set(s+a*d,c+a,-o),E.rotation.set(y,u,i()*2.2-1.1,`YXZ`),E.scale.set(v*(.67+i()*.34),v,v),D.setHSL(p+.03*i(),.13+i()*.19,.28+.072*t+.15*i()).multiplyScalar(O),A(r?C:w)}}for(let e=0;e<b;e++){let n=e%2?1:-1,r=e>=360*m,a=sb(i()*123-8),o=n*(r?11+i()*20:(J?7.4:3.92)+i()**1.5*13),s=.32+i()**1.1*(r?2.36:Math.min(1.7,Math.abs(o)*.25)),c=.155+.139*i();k(o,a,1.4);let l=t(o,a)-.055;for(let e=0;e<12;e++){let t=s*(.55+i()*.83);E.position.set(o,l,-a),E.rotation.set(.16+e*.103+i()*.17,e*2.4+i(),i()*1.5-.75,`YXZ`),E.scale.set(t*.78,t,t),D.setHSL(c,.18+i()*.23,.24+.19*i()),A(T)}}let j=o5([C.geometry,T.geometry]);C.userData.thin={unit:136,per:4,near:34,least:.3,grow:`size`,far:j,flat:!0},w.userData.thin={unit:65,per:14,near:48,least:.45,grow:`size`},T.userData.thin={unit:12,per:70,near:28,least:.34,grow:`size`,far:j,flat:!0},x.userData.far=d(6,4),S.userData.speck=1;for(let t of[x,S,C,w,T])t.castShadow=t!==w,t.receiveShadow=!0,e.add(t)}function f5(){let e=[],t=[];for(let t=-46;t<-20;t+=1.6)e.push(t);for(let t=-20;t<233;t+=.165)e.push(t);for(let t=233;t<267;t+=.36)e.push(t);for(let t=267;t<317;t+=1.5)e.push(t);let n=u4.flatMap(e=>[e-.015,e+.004]),r=[...e.filter(e=>!n.some(t=>Math.abs(t-e)<.03)),...n].sort((e,t)=>e-t),i=0,a=.1;for(;i<76;)t.push(i),(i+=a)>3.4&&(a*=1.17);let o=[...t.slice(1).reverse().map(e=>-e),...t],s=o.length,c=new Float32Array(r.length*s*3),l=new Float32Array(r.length*s*2),u=new Float32Array(r.length*s),d=0;for(let e of r){let t=r4.some(t=>e>t.lip-t.ramp-1.2&&e<t.lip+t.deck+t.landing+.6)?1.15:e<1.5&&e>-11.5?.6:g3(e)-1.5;for(let n of o){let r=T4(n,e);c.set([r.right,v3(n,e),-r.forward],d*3),l.set([n*.35,e*.35],d*2),u[d++]=t}}let f=u.slice();for(let e=0;e<r.length;e++)for(let t=0;t<s;t++){let n=0,i=0;for(let a=Math.max(0,e-7);a<=Math.min(r.length-1,e+7);a++)n+=u[a*s+t],i++;f[e*s+t]=n/i}let p=[];for(let e=0;e<r.length-1;e++)for(let t=0;t<s-1;t++){let n=e*s+t,r=n+s;p.push(n,n+1,r+1,n,r+1,r)}let m=new rs;return m.setAttribute(`position`,new po(c,3)),m.setAttribute(`uv`,new po(l,2)),m.setAttribute(`bare`,new po(f,1)),m.setIndex(p),m.computeVertexNormals(),m}function p5(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new rs;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=m5(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=m5(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function m5(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?w:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new po(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var Z=(e=0,t=0,n=0)=>new G(e,t,n),h5=(e,t=0,n=.63)=>new ep({color:e,metalness:t,roughness:n}),g5={full:!0,slack:.33},_5=(e,t)=>g5.full?t:Math.min(t,Math.max(5,Math.ceil(Math.PI*Math.sqrt(e/(2*g5.slack)))));function v5(e,t,n){if(g5.full)return n;let{slack:r}=g5,i=e=>{let n=e*(t.length-1);return H.lerp(t[Math.floor(n)],t[Math.ceil(n)],n%1)},a=Array.from({length:97},(t,n)=>e.getPoint(n/96)),o=Z(),s=Z();for(let t=2;t<n;t++)if(a.every((n,a)=>{let c=a/96,l=Math.min(t-1,Math.floor(c*t)),u=c*t-l;return e.getPoint(l/t,o),e.getPoint((l+1)/t,s),o.lerp(s,u).distanceTo(n)<r&&Math.abs(H.lerp(i(l/t),i((l+1)/t),u)-i(c))<r}))return t;return n}function y5(e,t,n,r=Z()){let i=new oc(t,n);return i.position.copy(r),e.add(i),i}function Q(e,t,n,r,i,a=r,o=24){let s=n.clone().sub(t),c=y5(e,new El(a,r,s.length(),_5(Math.max(r,a),o)),i,t.clone().lerp(n,.5));return c.quaternion.setFromUnitVectors(Z(0,1,0),s.normalize()),c}function b5(e,t,n,r,i,a,o){return y5(e,new nx(n,r,i,g5.full||a>5?2:1,a),o,t)}function x5(e,t,n=40,r=16,i=1,a=!1){let o=new rs,s=[],c=[],l=[],u=new uu(e);a||(n=v5(u,t,n),r=_5(Math.max(...t)*Math.max(1,i),r));let d=Z(0,1,0);for(let e=0;e<=n;e++){let a=e/n,o=u.getPoint(a),f=u.getTangent(a);Math.abs(d.dot(f))>.999&&(d=Z(1,0,0));let p=f.clone().cross(d).normalize();d=p.clone().cross(f).normalize();let m=a*(t.length-1),h=H.lerp(t[Math.floor(m)],t[Math.ceil(m)],m%1);for(let t=0;t<r;t++){let n=Math.PI*2*t/r,u=o.clone().addScaledVector(d,h*Math.cos(n)*i).addScaledVector(p,h*Math.sin(n));if(s.push(u.x,u.y,u.z),c.push(a,t/r),!e)continue;let f=e*r+t,m=e*r+(t+1)%r;l.push(f-r,m-r,f,f,m-r,m)}}return o.setAttribute(`position`,new go(s,3)),o.setAttribute(`uv`,new go(c,2)),o.setIndex(l),o.computeVertexNormals(),o}function S5(e){let t=new Map;for(let n of e.children)!(n instanceof oc)||n.morphTargetInfluences||n instanceof al||(t.has(n.material)||t.set(n.material,[]),t.get(n.material).push(n));for(let[n,r]of t){if(r.length<2)continue;let t=r.map(t=>{t.updateMatrix();let n=t.geometry.index?t.geometry.toNonIndexed():t.geometry;return n.applyMatrix4(t.matrix),e.remove(t),n});y5(e,p5(t),n);for(let e of t)e.dispose()}}var C5=Math.PI/20,w5=Z(0,-850.18,-873.21),T5=C5+21*Math.PI/180,E5=Z(0,Math.cos(T5),Math.sin(T5)),e7=(e,t,n=0)=>Z(e,t,-n).applyAxisAngle(Z(1),T5).add(w5),t7=e=>e7(0,e-20,-40),n7=t7(625),r7=e7(0,605,-5),i7=e7(-86,306,-34),$=(e,t,n)=>Z(e,t,n).applyAxisAngle(Z(1),C5).add(w5),a7=$(0,0,1090),o7=[`frame`,`body`,`lowers`,`cranks`,`pedalLeft`,`pedalRight`,`handLeft`,`handRight`],s7=12,c7=o7.length+s7;function l7(){let e=[],t=(t,n)=>{let r=n.index?n.toNonIndexed():n;for(let e of Object.keys(r.attributes))e!==`position`&&r.deleteAttribute(e);r.setAttribute(`part`,new po(new Float32Array(r.attributes.position.count).fill(t),1)),e.push(r)},n=e=>{let n=o7.indexOf(e);return{rod(e,r,i,a=i,o=6){let s=r.clone().sub(e),c=new El(a,i,s.length(),o,1,!0);c.applyQuaternion(new W().setFromUnitVectors(Z(0,1,0),s.normalize()));let l=e.clone().lerp(r,.5);t(n,c.translate(l.x,l.y,l.z))},tube(e,r,i,a=1){t(n,x5(e,r,i,6,a))},box(e,r,i,a){t(n,new wl(r,i,a).translate(e.x,e.y,e.z))},wheel(e,r){let i=(r,i=0)=>t(n,r.rotateY(Math.PI/2).translate(e.x+i,e.y,e.z));i(new gf(314,32,5,36)),i(new gf(280,13,3,24)),i(new ff(66,80,20),r),this.rod(e.clone().add(Z(-38)),e.clone().add(Z(38)),21);for(let t=0;t<3;t++){let n=t*Math.PI/3;this.rod(e.clone().add(Z(r,72*Math.cos(n),72*Math.sin(n))),e.clone().add(Z(r,-72*Math.cos(n),-72*Math.sin(n))),4,4,3)}}}},r=n(`frame`),i=n(`body`),a=n(`lowers`),o=n(`cranks`),s=$(0,-24,700),c=$(0,265,771);r.rod(t7(480),t7(605),34,25,8),r.tube([t7(573),$(0,490,300),$(0,416,454),$(0,305,685),c],[27,25,23,22,22],7),r.tube([t7(511),$(0,377,301),$(0,242,423),$(0,34,632),s],[33,32,31,29,27],7,1.1),r.rod(s,$(0,285,779),18,16),r.rod(s.clone().add(Z(-48)),s.clone().add(Z(48)),22),r.rod($(0,281,778),$(0,364,809),14);for(let e of[-1,1]){let t=$(e*70,0,1090);r.tube([$(e*24,-24,700),$(e*35,-23,765),$(e*51,-13,893),t],[14,11,11,10],4,1.4),r.tube([$(9*e,250,766),$(e*43,216,813),$(e*55,137,919),t],[14,12,11,10],4,1.28)}r.tube([$(0,449,667),$(0,448,683),$(0,409,770),$(0,369,851),$(0,365,891),$(0,369,908),$(0,372,918)],[0,25,37,63,57,38,0],12,.4),r.box($(-58,55,1040),23,46,46),r.rod(a7.clone().add(Z(-81)),a7.clone().add(Z(81)),12);for(let e of[-1,1])r.rod(s.clone().add(Z(52,e*57)),a7.clone().add(Z(52,e*24)),4.5,4.5,4);r.wheel(a7,-54),i.rod(t7(451),t7(480),28,32,8),i.rod(n7.clone().add(Z(0,-20)),n7.clone().add(Z(0,30)),21),i.rod(n7,r7,20);let l=r7.clone().sub(Z(0,-349,-565)),u=[Z(0,-349,-565),Z(74,-349,-565),Z(137,-344,-561),Z(245,-341,-551),Z(311,-339,-545),Z(385,-337,-539)],d=new vr().compose(u[4],new W().setFromEuler(new ti(0,-.091,.028,`YXZ`)),Z(1,1,1));for(let e of[-1,1]){let t=t=>t.clone().add(l).multiply(Z(e,1,1)),r=(e,n,r)=>t(Z(e,n,r).applyMatrix4(d));i.tube(u.map(t),[16,15.5,13,12,16,16],6),i.rod(r(-95,-3,0),r(-120,-5,-47),13),i.rod(r(-88,-5,-47),r(-160,-5,-47),13),i.tube([r(-120,-4,-54),r(-83,-4,-63),r(-44,-4,-57),r(-23,-2,-65)],[8,6,5,4],3);let c=n(e<0?`handLeft`:`handRight`);c.rod(Z(-36,3,-6),Z(36,3,-6),31,29,8),c.rod(Z(0,22,22),Z(13,14,96),33,28,8);let f=t=>e7(e*64,t,-34);i.rod(e7(0,463,40),f(463),26,21),i.rod(f(190),f(484),18),a.rod(f(32),f(325),18.5,23),a.rod(f(36),e7(e*64,0),18,15),a.tube([e7(e*64,287,-34),e7(e*59,336,1),e7(e*31,362,26),e7(0,364,29)],[17,13,12,12],4,.7),o.tube([Z(68*e),$(e*70,-24,700-45*e).sub(s),$(e*72,-24,700-165*e).sub(s)],[16,12,11],2),n(e<0?`pedalLeft`:`pedalRight`).box(Z(e*65),105,17,98)}o.rod(Z(-79),Z(79),11),t(o7.indexOf(`cranks`),new ff(40,60,20).rotateY(Math.PI/2).translate(52,0,0));for(let e=0;e<5;e++){let t=2*Math.PI*e/5;o.rod(Z(52),Z(52,47*Math.cos(t),47*Math.sin(t)),7,7,3)}a.rod(e7(-88,0),e7(88,0),13),a.box(e7(-53,57,-56),23,48,31),a.wheel(w5,-43);for(let e=0;e<s7;e++)t(o7.length+e,new Tl(1,1,2,6));return p5(e)}var u7=class{mesh;triangles;matrices=Array.from({length:c7},()=>new vr);at=new G;along=new G;size=new G;turn=new W;follow;constructor(e){let t=l7();this.triangles=t.attributes.position.count/3,this.mesh=new oc(t,new Tf({uniforms:{matrices:{value:this.matrices}},side:2,depthTest:!1,depthWrite:!1,vertexShader:`
        attribute float part; uniform mat4 matrices[${c7}];
        void main(){ gl_Position=projectionMatrix*viewMatrix*matrices[int(part+.5)]*vec4(position,1.); }
      `,fragmentShader:`void main(){ gl_FragColor=vec4(0.,0.,0.,1.); }`})),this.mesh.frustumCulled=!1,this.follow=o7.map((t,n)=>{let r=e.getObjectByName(t);if(!r)throw Error(`The bike has no part called `+t);return[r,this.matrices[n]]})}limb(e,t,n,r){let i=t.distanceTo(n);this.at.lerpVectors(t,n,.5),this.turn.setFromUnitVectors(bi.DEFAULT_UP,this.along.subVectors(n,t).divideScalar(i||1)),this.matrices[o7.length+e].compose(this.at,this.turn,this.size.set(r,(i+1.5*r)/3,r))}pose(e){for(let e=0;e<this.follow.length;e++){let[t,n]=this.follow[e];e>5&&t.updateWorldMatrix(!0,!1),n.copy(t.matrixWorld)}this.limb(0,e.head,e.eye,.135),this.limb(1,e.neck,e.chest,.14),this.limb(2,e.chest,e.pelvis,.135),this.limb(3,e.shoulders[0],e.shoulders[1],.075);for(let t=0;t<2;t++)this.limb(4+4*t,e.hips[t],e.knees[t],.085),this.limb(5+4*t,e.knees[t],e.ankles[t],.06),this.limb(6+4*t,e.shoulders[t],e.elbows[t],.062),this.limb(7+4*t,e.elbows[t],e.wrists[t],.05)}},d7=1.75,f7=new G(0,1,0),p7={shadeMap:{value:null},shadeMatrix:{value:new vr},shadeSoft:{value:0}},m7=`
  uniform sampler2D shadeMap; uniform mat4 shadeMatrix; uniform float shadeSoft;
  float riderLight(vec3 at){
    vec4 p=shadeMatrix*vec4(at,1.);
    vec2 uv=p.xy*.5+.5;
    if(min(uv.x,uv.y)<.02||max(uv.x,uv.y)>.98)return 1.;
    float sum=0.;
    for(int i=0;i<12;i++){
      float r=sqrt((float(i)+.5)/12.),a=float(i)*2.39996;
      sum+=texture2D(shadeMap,uv+shadeSoft*r*vec2(cos(a),sin(a))).r;
    }
    return sum/12.;
  }
`,h7=class{bike;target=new hr(768,768,{format:te,depthBuffer:!1});camera=new Cm(-1.75,d7,d7,-1.75,.1,24);clear=new ta;centre=new G;standin;scene=new aa;constructor(e){this.bike=e,this.standin=new u7(e),this.scene.add(this.standin.mesh),this.scene.matrixWorldAutoUpdate=!1,p7.shadeMap.value=this.target.texture}render(e,t,n,r){this.bike.updateMatrixWorld(),this.standin.pose(t);let i=this.bike.localToWorld(this.centre.set(0,-520,-330));r&&i.copy(r),this.camera.position.copy(i).addScaledVector(f7,8),this.camera.lookAt(i),this.camera.updateMatrixWorld(),p7.shadeMatrix.value.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),p7.shadeSoft.value=(.012+.016*Math.max(0,n))/(2*d7);let a=e.getRenderTarget(),o=e.getClearAlpha();e.getClearColor(this.clear),e.setClearColor(0xffffff,1),e.setRenderTarget(this.target),e.render(this.scene,this.camera),e.setRenderTarget(a),e.setClearColor(this.clear,o)}},{deckHalf:g7,drop:_7,heading:v7,jumps:y7,plank:b7,profile:x7,rampHalf:S7,soil:C7,start:w7,world:T7}=c4,E7=.038;function e9(e,t){let n=ox(),r=n?6:9,i=n?48:72,a=new oc(p5(t6.map(e=>{let t=[],n=[],a=[],o=t=>{let n=T7(t,n6(e,t));return new G(n.right,0,-n.forward)};for(let a=0;a<=i;a++){let s=-3+6*a/i,c=o(s),l=o(s+.02).sub(o(s-.02)).normalize(),u=e.r*(1+.22*Math.sin(3.1*s+e.d)+.13*Math.sin(8.3*s)),d=.09*e3(2.4,3,Math.abs(s));c.y=C7(s,n6(e,s))+e.h-u-d;let f=new G(-l.z,0,l.x);for(let i=0;i<=r;i++){let a=2*Math.PI*i/r,o=c.clone().addScaledVector(f,u*Math.sin(a));t.push(o.x,o.y+u*Math.cos(a),o.z),n.push(.17+.09*i/r,s*.45+e.d)}}for(let e=0;e<i;e++)for(let t=0;t<r;t++){let n=e*(r+1)+t,i=n+r+1;a.push(n,n+1,i,n+1,i+1,i)}let s=new rs;return s.setAttribute(`position`,new go(t,3)),s.setAttribute(`uv`,new go(n,2)),s.setIndex(a),s.computeVertexNormals(),s})),new ep({map:t,bumpMap:t,bumpScale:2,color:0xffe6cf,roughness:.95}));a.castShadow=a.receiveShadow=!0,e.add(a)}function t9(e,t,n,r){e9(e,t),t.colorSpace=_t,t.wrapS=t.wrapT=l,t.anisotropy=8;let i=1291,a=()=>(i=i*16807%0x7fffffff)/0x7fffffff,o=[],s=[],c=[],u=[],d=(e,t,n)=>{let r=T7(e,n);return new G(r.right,t,-r.forward)},f=new G(0,1,0);function p(e,t,n,r,i,a){let o=n.clone().sub(t),s=o.length();o.divideScalar(s);let c=(a??new G(1,0,0)).clone().addScaledVector(o,-o.dot(a??new G(1,0,0))).normalize(),l=new G().crossVectors(c,o);e.push({at:t.clone().add(n).multiplyScalar(.5),turn:new W().setFromRotationMatrix(new vr().makeBasis(c,o,l)),size:new G(i,s,r),worn:0})}let m=e=>new G(Math.cos(v7(e)),0,Math.sin(v7(e))),h=e=>{let t=Math.atan(x7(e,!0)),n=v7(e);return new G(-Math.sin(t)*Math.sin(n),Math.cos(t),Math.sin(t)*Math.cos(n))};function g(e,t,n,r){for(let i=Math.floor(e/b7);i*b7<t-.02;i++){let s=Math.max(e,i*b7),l=Math.min(t,(i+1)*b7);if(l-s<.03)continue;let u=(s+l)/2,g=.03+.035*a(),_=h(u),v=x7(u,!1)-(i%3?0:8e-4),y=d(0,v,u).addScaledVector(_,-.019),b=m(u),x=(l-s)/Math.cos(Math.atan(x7(u,!0)));p(o,y.clone().addScaledVector(b,-n-g),y.clone().addScaledVector(b,n+g),x-.006,E7,_),o.at(-1).worn=l>t-.08?2:1;for(let e of r)for(let t of[-.25,.25]){let n=d(e+.012*(a()-.5),v+x7(u,!0)*t*(l-s),u+t*(l-s));c.push({at:n,turn:new W().setFromUnitVectors(f,_),size:new G(.0055,.0022,.0055),worn:0})}}}function _(e,t,n,r,i,a,o,s){for(let c=0;c<s;c++){let l=n+(r-n)*c/s,u=n+(r-n)*(c+1)/s;p(e,d(t,x7(l,!1),l).addScaledVector(h(l),-i),d(t,x7(u,!1),u).addScaledVector(h(u),-i),a,o,m((l+u)/2))}}let v=(e,t)=>C7(e,t);g(-19,_7,g7,[-1.52,-.5,.5,1.52]);for(let e of[-1.52,-.5,.5,1.52])_(o,e,-18.95,_7-.05,.138,.19,.045,6);let y=[-18.85,-16.7,-14.55,-12.4,-10.18];for(let[e,t]of y.entries()){let n=x7(t,!1)-E7-.2;for(let e of[-1.5,1.5]){p(o,d(e,v(e,t)-.35,t),d(e,n+.17,t),.115,.115);for(let r of[.05,.13])c.push({at:d(e+Math.sign(e)*.083,n+r,t),turn:new W().setFromUnitVectors(f,m(t)),size:new G(.016,.012,.016),worn:0})}if(p(o,d(-1.6,n+.04,t+.09),d(1.6,n+.04,t+.09),.16,.05,new G(0,0,1)),p(o,d(-1.5,v(-1.5,t)+.1,t-.09),d(1.5,n-.06,t-.09),.1,.032,new G(0,0,1)),e){let r=y[e-1],i=x7(r,!1)-E7-.2;for(let e of[-1.6,1.6])p(o,d(e,v(e,r)+.12,r),d(e,n-.04,t),.1,.032);for(let n of[-1.6,1.6])e%2&&p(o,d(n,i-.04,r),d(n,v(n,t)+.1,t),.1,.032)}}let b=Math.min(v(-1.4,_7),v(0,_7),v(1.4,_7))-.1;for(let e=x7(_7,!1)-E7-.075;e>b;e-=.15)p(o,d(-1.63,e,_7-.03),d(1.63,e,_7-.03),.142,.03,new G(0,0,1));let x=1.72;for(let e of[-1.64,1.64])_(o,e,-14.1,_7-.3,-.05,.1,.07,3);for(let e of[-1.72,x]){for(let t of[-13.1,-11.9])p(o,d(e,x7(t,!1)-.36,t),d(e,x7(t,!1)+.86,t),.09,.075);p(o,d(e-Math.sign(e)*.055,x7(-14.2,!1)+1.02,-14.3),d(e-Math.sign(e)*.055,x7(-11.8,!1)+.8,-11.8),.14,.035),p(o,d(e-Math.sign(e)*.055,x7(-14.2,!1)+.55,-14.3),d(e-Math.sign(e)*.055,x7(-11.8,!1)+.42,-11.8),.14,.035);for(let t of[-18.95,-17.1,-15.3])p(o,d(e,x7(t,!1)-.36,t),d(e,x7(t,!1)+1.08,t),.09,.075);for(let t of[.55,1.02])p(o,d(e-Math.sign(e)*.055,x7(-19,!1)+t,-19.02),d(e-Math.sign(e)*.055,x7(-15.2,!1)+t,-15.2),.14,.035)}for(let e of[.3,.55,1.02])p(o,d(-1.72,x7(-19,!1)+e,-19.02),d(x,x7(-19,!1)+e,-19.02),.14,.035,new G(0,0,1));let S=w7+.62;for(let e of[-1.78,1.78])p(o,d(e,x7(S,!1)-.4,S),d(e,x7(S,!1)+2.82,S),.12,.12),p(o,d(e,x7(S,!1)+2.1,S),d(e-Math.sign(e)*.62,x7(S,!1)+2.72,S),.09,.045,new G(0,0,1));p(o,d(-2.05,x7(S,!1)+2.78,S-.075),d(2.05,x7(S,!1)+2.78,S-.075),.17,.05,new G(0,0,1)),p(o,d(-2.05,x7(S,!1)+2.78,S+.075),d(2.05,x7(S,!1)+2.78,S+.075),.17,.05,new G(0,0,1));for(let e of y7){if(e.face===`dirt`)continue;let t=e.lip-e.ramp,n=e.face===`metal`,r=[-S7+.06,S7-.06];n||g(t,e.lip,S7,[-1.9,-.65,.65,1.9]);let i=n?s:o;for(let a of n?[...r,-.55,.55]:[-1.6,-.55,.55,1.6])_(i,a,t+(n?.3:.55),e.lip-.03,n?.04:.10800000000000001,n?.055:.13,n?.055:.042,9);let a=[1.25,2.05,2.85,3.65,e.ramp-.09].map(e=>t+e);for(let o of r){let r=o+Math.sign(o)*(n?0:.055);p(i,d(r,v(o,t+.7)+.04,t+.7),d(r,v(o,t+.7)+.04-(v(o,t+.7)-v(o,e.lip-1.35)),e.lip-.05),n?.05:.1,.05);for(let[t,s]of a.entries()){let l=x7(s,!1)-(n?.05:.09),u=t=>v(o,Math.min(t,e.lip-1.35));if(!(l-u(s)<.08)&&(p(i,d(r,u(s)-.15,s),d(r,l,s),n?.048:.09,n?.048:.045),t&&p(i,d(r+Math.sign(o)*.03,u(a[t-1])+.06,a[t-1]),d(r+Math.sign(o)*.03,l-.04,s),n?.034:.075,n?.034:.025),!n))for(let e of[.02,.07])c.push({at:d(r+Math.sign(o)*.028,l-e,s),turn:new W().setFromUnitVectors(f,m(s)),size:new G(.012,.01,.012),worn:0})}}if(p(i,d(-S7,e.lip?x7(e.lip,!1)-(n?.045:.088):0,e.lip-.035),d(S7,x7(e.lip,!1)-(n?.045:.088),e.lip-.035),n?.06:.1,.05,new G(0,0,1)),!n){let e=d(0,x7(t,!1)+.0015,t-.2),n=d(0,x7(t+.2,!1)+.0015,t+.2),r=e.add(n).multiplyScalar(.5),i=m(t);p(u,r.clone().addScaledVector(i,-S7),r.clone().addScaledVector(i,S7),.4,.003,h(t))}}function C(e,t,i){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,p7,{frontHub:{value:n},rearHub:{value:r}}),e.vertexShader=`varying vec3 boardWorld;
`+t(e.vertexShader).replace(`#include <project_vertex>`,`
        #include <project_vertex>
        {
          vec4 w=vec4(transformed,1.);
          #ifdef USE_INSTANCING
            w=instanceMatrix*w;
          #endif
          boardWorld=(modelMatrix*w).xyz;
        }`),e.fragmentShader=m7+`varying vec3 boardWorld; uniform vec3 frontHub,rearHub;
`+e.fragmentShader.replace(`#include <lights_fragment_begin>`,Ch.lights_fragment_begin.replaceAll(`RE_Direct( directLight`,`directLight.color*=riderLight(boardWorld);
		RE_Direct( directLight`)).replace(`#include <map_fragment>`,`${i}
          {
            vec3 a=boardWorld-frontHub,b=boardWorld-rearHub;
            float gap=max(0.,min(dot(a,a),dot(b,b))-.346*.346);
            diffuseColor.rgb*=1.-.5*exp(-gap*65.)-.17*exp(-gap*9.);
          }`)},e}function w(t,n,r,i,a=0){if(!t.length)return;let o=new al(n,r,t.length),s=new vr;t.forEach((e,t)=>{o.setMatrixAt(t,s.compose(e.at,e.turn,e.size)),i&&o.setColorAt(t,i(t))}),o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,o.userData.speck=a,e.add(o)}let T=new wl(1,1,1);T.setAttribute(`cut`,new wc(Float32Array.from({length:o.length*3},(e,t)=>t%3==0?.114+.112*Math.floor(a()*8):t%3==1?a():o[(t-2)/3].worn),3));let E=C(new ep({map:t,bumpMap:t,bumpScale:.8,roughness:.86}),e=>`attribute vec3 cut; varying vec3 onBoard; varying float walked;
`+e.replace(`#include <uv_vertex>`,`
      #include <uv_vertex>
      {
        // Real size of this piece, so the grain never stretches.
        vec3 size=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
        vec3 q=position*size;
        float cross=abs(normal.x)>.5 ? position.z : position.x;
        vec2 grain=vec2(.096*cross,q.y*.45)+cut.xy;
        vMapUv=grain;vBumpMapUv=grain;
        onBoard=vec3(q.y,normal.x,position.z);walked=cut.z;
      }`),`
      #include <map_fragment>
      // Tires polish a grey strip down the middle and leave dirt on it.
      float painted=step(1.5,walked),tread=min(1.,walked);
      float path=tread*exp(-pow(abs(onBoard.x+.08*sin(boardWorld.z*.9))*1.55,2.));
      float grainy=diffuseColor.g;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.26,.18)*(.55+1.6*grainy),path*.52);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.78,.70)*(.5+1.3*grainy),painted*clamp(1.15-.75*path-.5*smoothstep(.3,.12,grainy),0.,1.));
      diffuseColor.rgb*=1.-tread*.42*smoothstep(.42,.5,abs(onBoard.z));`);E.customProgramCacheKey=()=>`boards`;let D=E.onBeforeCompile;E.onBeforeCompile=(e,t)=>{D(e,t),e.fragmentShader=`varying vec3 onBoard; varying float walked;
`+e.fragmentShader},w(o,T,E,()=>new ta(2.75,2.32,1.95).multiplyScalar(.78+a()*.5)),w(s,new El(.5,.5,1,10),new ep({color:7172722,roughness:.5,metalness:.72})),w(c,new El(1,1,1,ox()?5:8),new ep({color:9275520,roughness:.42,metalness:.8}),void 0,1),w(u,new wl(1,1,1),new ep({color:7301731,roughness:.52,metalness:.7}));for(let t of y7){if(t.face!==`metal`)continue;let n=t.lip-t.ramp,r=[],i=[],a=[];for(let e of[0,1])for(let a=0;a<=60;a++)for(let o=0;o<=8;o++){let s=n+t.ramp*a/60,c=S7*(2*o/8-1),l=d(c,x7(s,!1),s).addScaledVector(h(s),e?-.012:0);r.push(l.x,l.y,l.z),i.push(c,s-n)}for(let e=0;e<60;e++)for(let t=0;t<8;t++){let n=e*9+t,r=n+9;a.push(n,n+1,r+1,n,r+1,r,549+n,549+r+1,549+n+1,549+n,549+r,549+r+1)}for(let e=0;e<8;e++){let t=540+e;a.push(t,t+1,549+t+1,t,549+t+1,549+t)}for(let e=0;e<60;e++)for(let t of[0,8]){let n=e*9+t,r=n+9;t?a.push(n,549+n,549+r,n,549+r,r):a.push(n,549+r,549+n,n,r,549+r)}let o=new rs;o.setAttribute(`position`,new go(r,3)),o.setAttribute(`uv`,new go(i,2)),o.setIndex(a),o.computeVertexNormals();let s=C(new ep({color:9080719,roughness:.46,metalness:.78}),e=>`varying vec2 onSheet;
`+e.replace(`#include <uv_vertex>`,`#include <uv_vertex>
 onSheet=uv;`),`
      #include <map_fragment>
      float hashA=fract(sin(dot(floor(onSheet*vec2(190.,7.)),vec2(12.9,78.2)))*43758.5);
      float hashB=fract(sin(dot(floor(onSheet*vec2(23.,31.)),vec2(41.3,17.7)))*24634.6);
      // Dust and rubber down the middle, scratches along the direction of travel.
      float path=exp(-pow(abs(onSheet.x+.07*sin(onSheet.y*1.7))*1.7,2.));
      diffuseColor.rgb*=.93+.05*hashA+.05*hashB;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.225,.155),.5*path+.16*smoothstep(1.5,.2,onSheet.y));
      // Sheet joints every ${i6} m and the shadow under their edge.
      // A painted band along the lip, chipped by tires.
      float band=smoothstep(4.62,4.63,onSheet.y)*step(.25,hashB+.6*(1.-path));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.76,.68),band*.85);
      float seam=abs(fract((onSheet.y+${(n-Math.floor(n/i6)*i6).toFixed(4)})/${i6}+.5)-.5)*${i6};
      diffuseColor.rgb*=1.-.6*(1.-smoothstep(.002,.006,seam));`);s.roughnessMap=null;let c=s.onBeforeCompile;s.onBeforeCompile=(e,t)=>{c(e,t),e.fragmentShader=`varying vec2 onSheet;
`+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
 roughnessFactor=mix(roughnessFactor+.12*hashA,.82,.55*path);`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
 metalnessFactor*=1.-.55*path;`)},s.customProgramCacheKey=()=>`sheet`;let l=new oc(o,s);l.castShadow=l.receiveShadow=!0,e.add(l);let u=[],p=(e,t)=>u.push({at:d(e,x7(t,!1),t),turn:new W().setFromUnitVectors(f,h(t)),size:new G(.011,.004,.011),worn:0});for(let e=n+.12;e<t.lip;e+=.3)for(let t of[-S7+.05,S7-.05])p(t,e);for(let e=Math.ceil(n/i6);e*i6<t.lip;e++)for(let t=-1.4;t<=1.4;t+=.35)e*1.22-n>.15&&p(t,e*i6-.05);w(u,new hf(1,8,5,0,Math.PI*2,0,Math.PI/2),new ep({color:0xa5a49e,roughness:.35,metalness:.85}),void 0,1)}}var n9=e=>3.5+(s4-3.5)*Math.min(1,Math.max(0,(e-1.2)/5.6));function r9(e,t,n){let r=2203,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff,a=(e,r,i,a)=>{let o=n?T6(e,r):{right:e,forward:r};return a.set(o.right,t(e,r)+i,-o.forward)},o=new bi,s=e=>n?-v6(e):0,c=[];for(let e=1.2;e<36.5;e+=2.9)c.push(e);let l=new al(new El(.021,.026,1.16,7),new ep({color:9071175,roughness:.9}),c.length*2),u=[],d=[],f=[],p=new G,m=new G,h=new G,g=.93,_=.075;for(let e of[-1,1]){let t=0;for(let[n,r]of c.entries()){let s=e*n9(r),v=rb+r;if(a(s,v,.5,o.position),o.rotation.set((i()-.5)*.09,i()*6,(i()-.5)*.09),o.updateMatrix(),l.setMatrixAt(l.count=n+(e<0?0:c.length),o.matrix),!n)continue;let y=c[n-1],b=.05+.07*i(),x=(i()-.5)*.5;a(e*n9(y),rb+y,g,p),a(s,v,g,m);let S=p.distanceTo(m);for(let n=0;n<=10;n++){let r=n/10,i=4*r*(1-r),a=Math.sin(Math.PI*r)*x;h.lerpVectors(p,m,r);let o=u.length/3;u.push(h.x,h.y-i*b,h.z,h.x+e*Math.sin(a)*_,h.y-i*b+Math.cos(a)*_,h.z),d.push(t+S*r,0,t+S*r,1),n&&f.push(o-2,o,o-1,o-1,o,o+1)}t+=S}}l.count=c.length*2;let v=new rs;v.setAttribute(`position`,new go(u,3)),v.setAttribute(`uv`,new go(d,2)),v.setIndex(f),v.computeVertexNormals();let y=new ep({color:0xffffff,roughness:.45,side:2});y.onBeforeCompile=e=>{e.vertexShader=`varying vec2 stripe;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 stripe=uv;`),e.fragmentShader=`varying vec2 stripe;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      // Slanted bars, faded to their mean once they get finer than a pixel.
      float bar=abs(fract(stripe.x*2.2+stripe.y*.18)-.5)*2.,soft=fwidth(stripe.x)*4.4;
      float ink=mix(smoothstep(.5-soft,.5+soft,bar),.5,clamp(soft-.4,0.,1.));
      diffuseColor.rgb*=mix(vec3(.9,.86,.74),vec3(.85,.105,.02),ink);
    `)};let b=new oc(v,y),x=[];for(let e=0;e<9;e++){let t=(e-4)*1.2;x.push([t,37.6-.035*t*t,-.07*t])}for(let e of[-1,1])x.push([e*3.15,.75,Math.PI/2+e*.12],[e*3.25,1.95,Math.PI/2-e*.2]);let S=new ep({color:0xffffff,roughness:.97});S.onBeforeCompile=e=>{e.vertexShader=`varying vec3 bale;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 bale=position;`),e.fragmentShader=`varying vec3 bale;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      // Stalks run mostly along the bale, packed in flakes a hand wide.
      vec2 q=abs(bale.y)>.215 ? bale.xz : bale.xy;
      float h1=fract(sin(dot(floor(vec2(q.x*26.+sin(q.y*31.)*1.3,q.y*150.)),vec2(12.99,78.23)))*43758.5);
      float h2=fract(sin(dot(floor(vec2(q.x*61.+q.y*17.,q.y*260.)),vec2(39.34,11.13)))*24634.6);
      float near=1.-smoothstep(.002,.012,max(fwidth(q.x),fwidth(q.y)));
      float flake=.86+.14*smoothstep(.0,.16,abs(fract(bale.x*9.)-.5));
      vec3 dry=vec3(.55,.39,.17)*flake*mix(1.,.55+.55*h1+.35*h2,near);
      float string=1.-smoothstep(.006,.011,abs(abs(bale.x)-.24));
      diffuseColor.rgb*=mix(dry,vec3(.62,.2,.05),string*.85);
    `)};let C=new al(new nx(1.02,.45,.5,2,.045),S,x.length);x.forEach(([e,t,n],r)=>{a(e,rb+t,.215,o.position),o.rotation.set(0,s(rb+t)+n+(i()-.5)*.12,0),o.scale.setScalar(.96+.08*i()),o.updateMatrix(),C.setMatrixAt(r,o.matrix),C.setColorAt(r,new ta().setScalar(.88+.24*i()))});for(let t of[l,b,C])t.castShadow=t.receiveShadow=!0,e.add(t)}var i9=3.45,a9=[3.6,5.5,9,16,1/0],o9=[{miss:.006,lean:.055,from:0},{miss:.015,lean:.07,from:12},{miss:.05,lean:.16,from:42},{miss:.12,lean:.4,from:85}],s9={miss:.012,lean:.1,from:0},c9=16;function l9(e,t,n=!1){let{rows:r,columns:i}=t,a=e.attributes.position.array,o=e.attributes.normal.array,s=e.index.array,c=Object.entries(e.attributes).filter(([e])=>![`position`,`normal`,`uv`].includes(e)).map(([,e])=>e.array),l=Float64Array.from({length:r},(e,n)=>t.station(n)),u=Float64Array.from({length:i},(e,n)=>t.across(n)),d=(e,t,n,r,{miss:i,lean:s})=>{let l=1-r,u=e*3,d=t*3,f=n*3,p=a[f]-a[u]*l-a[d]*r,m=a[f+1]-a[u+1]*l-a[d+1]*r,h=a[f+2]-a[u+2]*l-a[d+2]*r;if(p*p+m*m+h*h>i*i)return!1;let g=o[f]-o[u]*l-o[d]*r,_=o[f+1]-o[u+1]*l-o[d+1]*r,v=o[f+2]-o[u+2]*l-o[d+2]*r;if(g*g+_*_+v*v>s*s)return!1;for(let i of c)if(Math.abs(i[n]-i[e]*l-i[t]*r)>s)return!1;return!0};function f(e,t,n){let r=[e];for(;r.at(-1)<t;){let e=r.at(-1),i=1,a=2;for(;e+a<=t&&n(e,e+a);)i=a,a*=2;for(let r=Math.floor(i/2);r>=1;r=Math.floor(r/2))e+i+r<=t&&n(e,e+i+r)&&(i+=r);r.push(e+i)}return r}let p=(e,t,n,r,a)=>f(e,t,(e,t)=>{for(let o=1,s=e+t>>1;o<t-e;s+=o%2?o:-o,o++){let o=(l[s]-l[e])/(l[t]-l[e]);for(let c=n;c<=r;c+=r-n>40?2:1)if(!d(e*i+c,t*i+c,s*i+c,o,a))return!1}return!0}),m=(e,t)=>f(0,i-1,(n,r)=>{for(let a=1,o=n+r>>1;a<r-n;o+=a%2?a:-a,a++){let a=(u[o]-u[n])/(u[r]-u[n]);for(let s of e)if(!d(s*i+n,s*i+r,s*i+o,a,t))return!1}return!0}),h=e=>Math.floor(e/i),g=(e,t,n)=>(t%i-e%i)*(h(n)-h(e))-(n%i-e%i)*(h(t)-h(e)),_=Math.sign(g(s[0],s[1],s[2])),v=0,y=n?2.6:i9;for(;v<i&&u[v]<-y;)v++;let b=i-1-[...u].reverse().findIndex(e=>e<=y),x=Math.abs(l[r-1]-l[0]),S=[],C=[0];for(let e=1;e<r-1;e++)Math.abs(l[e]-l[0])>=C.length*x/Math.round(x/c9)&&C.push(e);C.push(r-1);let w=new xi;for(let t=1;t<C.length;t++){let r=C[t-1],o=C[t],c=[];for(let[t,a]of o9.entries()){let l=[],d=(e,t,n)=>{let r=g(e,t,n);r&&l.push(e,...Math.sign(r)===_?[t,n]:[n,t])},f=(e,t,n)=>{let r=0,i=0;for(;r<e.length-1||i<t.length-1;)i===t.length-1||r<e.length-1&&n(e[r+1])<=n(t[i+1])?(d(e[r],e[r+1],t[i]),r++):(d(e[r],t[i+1],t[i]),i++)},y=(e,t)=>e.map(e=>e*i+t),x=(e,t)=>t.map(t=>e*i+t);if(t){let e=p(r,o,0,i-1,a),t=Array.from({length:i},(e,t)=>t),n=m(e,a);e.slice(1).forEach((r,a)=>f(x(e[a],a?n:t),x(r,a===e.length-2?t:n),e=>e%i))}else{for(let e=r;e<o;e++)for(let t=v;t<b;t++){let n=(e*(i-1)+t)*6;for(let e=0;e<6;e++)l.push(s[n+e])}for(let e of[-1,1]){let t=e<0?v:b,s=Array.from({length:o-r+1},(e,t)=>r+t);for(let c of a9){let l=t;for(;l+e>=0&&l+e<i&&Math.abs(u[l+e])<=c;)l+=e;if(l===t)continue;let d=p(r,o,Math.min(t+e,l),Math.max(t+e,l),n?s9:a);f(y(s,t),y(d,t+e),h);for(let n=t+e;n!==l;n+=e)f(y(d,n),y(d,n+e),h);s=d,t=l}}}let S=new rs;for(let[t,n]of Object.entries(e.attributes))S.setAttribute(t,n);S.setIndex(l),c.push(S)}let l=new ba,d=new G;for(let e=r*i;e<(o+1)*i;e++)l.expandByPoint(d.fromArray(a,e*3));let f=l.getBoundingSphere(new bo);for(let e of c)e.boundingSphere=f,e.boundingBox=l;let y=new oc(c[0]);y.matrixAutoUpdate=!1,w.add(y),S.push({mesh:y,box:l,levels:c})}return{group:w,stretches:S}}var u9=new G;function d9(e,t,n){u9.setFromMatrixPosition(t.matrixWorld);for(let t of e){let e=t.box.distanceToPoint(u9),r=o9.length-1;for(;r&&e<o9[r].from*(.25+.75*n);)r--;t.mesh.geometry=t.levels[r]}}function f9(e,t,n,r){let{map:i}=e;if(i&&(!r||i.width!==t||i.height!==n)&&(i.dispose(),e.map=null),e.mapSize.set(t,n),!r||e.map)return;let a=new hr(t,n,{format:te}),o=a.depthTexture=new xl(t,n,x);o.compareFunction=515,o.minFilter=o.magFilter=h,e.map=a}function p9(e,t,n){if(J)return J.ground(e,t);let r=Math.max(0,Math.abs(e)-o4(t-rb)),i=H.smoothstep(r,2.42,4.95),a=H.smoothstep(r,2.36,2.79)*(1-H.smoothstep(r,2.73,3.54)),o=.085+.043*Math.sin(t*1.1+e*2)+.026*Math.cos(t*4.6-e*7)+.018*Math.cos(t*11.7+e*13),s=(n||nb===`four`)&&(t<0||n&&t>29.5&&t<51),c=cb(t),l=s&&t>0?tb(e,t):n8(t),u=s?H.smoothstep(r,3.55,7):i;return a*o+c+(l-c)*(1-u)+i*(-.09+.043*Math.sin(t*1.4+e*2)+H.smoothstep(r,4,22)*(.76*Math.sin(.28*e+.16*t)+.38*Math.cos(e*.57-t*.36)))}var m9=class extends sm{constructor(e){super(e),this.type=T}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){let i=n;if(i<8||i>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);i!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let a=new Uint8Array(4*n*r);a.length||t(4,`unable to allocate buffer space`);let o=0,s=0,c=4*i,l=new Uint8Array(4),u=new Uint8Array(c),d=r;for(;d>0&&s<e.byteLength;){s+4>e.byteLength&&t(1),l[0]=e[s++],l[1]=e[s++],l[2]=e[s++],l[3]=e[s++],(l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=i)&&t(3,`bad rgbe scanline format`);let n=0,r;for(;n<c&&s<e.byteLength;){r=e[s++];let i=r>128;if(i&&(r-=128),(r===0||n+r>c)&&t(3,`bad scanline data`),i){let t=e[s++];for(let e=0;e<r;e++)u[n++]=t}else u.set(e.subarray(s,s+r),n),n+=r,s+=r}let f=i;for(let e=0;e<f;e++){let t=0;a[o]=u[e+t],t+=i,a[o+1]=u[e+t],t+=i,a[o+2]=u[e+t],t+=i,a[o+3]=u[e+t],o+=4}d--}return a},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=vh.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=vh.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=vh.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=vh.toHalfFloat(1)},s=new Uint8Array(e);s.pos=0;let c=r(s),l=c.width,u=c.height,d=i(s.subarray(s.pos),l,u),f,p,m;switch(this.type){case w:m=d.length/4;let e=new Float32Array(m*4);for(let t=0;t<m;t++)a(d,t*4,e,t*4);f=e,p=w;break;case T:m=d.length/4;let t=new Uint16Array(m*4);for(let e=0;e<m;e++)o(d,e*4,t,e*4);f=t,p=T;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:l,height:u,data:f,header:c.string,gamma:c.gamma,exposure:c.exposure,type:p,colorSpace:vt,minFilter:h,magFilter:h,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}},h9=new URL(`dirt_aerial_03_diff_1k-rgVf36GW.jpg`,import.meta.url).href,g9=new URL(`dirt_aerial_03_nor_gl_1k-DYAvwY3b.jpg`,import.meta.url).href,_9=new URL(`leafy_grass_diff_1k-vig3bC4b.jpg`,import.meta.url).href,v9=new URL(`grass_path_2_diff_1k-Bz3Z42M0.jpg`,import.meta.url).href,y9=new URL(`weathered_planks_diff_1k-Bq6_ETuz.jpg`,import.meta.url).href,b9=new URL(`gravel_diff_1k-Dy0rlNss.jpg`,import.meta.url).href,x9=new URL(`pine_bark-BSR36Ykt.jpg`,import.meta.url).href,S9=new URL(`chornohora-6k-EgTSKWzI.webp`,import.meta.url).href,C9=new URL(`alps_field_2k-BPTwgQUy.hdr`,import.meta.url).href,w9=new URL(`soil-jlCFAqvL.webp`,import.meta.url).href,T9=new URL(`meadow-B2rJDbld.webp`,import.meta.url).href,E9=new URL(`shoulder-CFHqfxIE.webp`,import.meta.url).href,eS=new URL(`planks-B3q24JJJ.webp`,import.meta.url).href,tS=new URL(`gravel-BUM7CEte.webp`,import.meta.url).href,nS=new URL(`bark-CSVE5rEx.webp`,import.meta.url).href,rS=new URL(`chornohora-Cm4bs74k.webp`,import.meta.url).href,iS=new URL(`sky-C-JkW9x4.hdr`,import.meta.url).href;async function aS(e,t){let n=await Promise.all(e.map(async e=>{let t=await fetch(e).catch(()=>void 0);if(!t?.ok)throw Error(`Download failed: `+e);return t})),r=n.map(e=>e.headers.get(`content-encoding`)?0:Number(e.headers.get(`content-length`))),i=r.every(e=>e>0)?r.reduce((e,t)=>e+t,0):0,a=0;return Promise.all(n.map(async e=>{if(!e.body)return e.blob();let n=[],r=e.body.getReader();try{for(;;){let{done:e,value:o}=await r.read();if(e)break;n.push(o),t(a+=o.length,i)}}catch{throw Error(`Download failed: `+e.url)}return new Blob(n,{type:e.headers.get(`content-type`)??``})}))}var oS=new URL(`rider-b-mobile-BkHO_x1S.bin`,import.meta.url).href,sS={kit:new URL(`rider-b-DQi_trC1.webp`,import.meta.url).href,figure:new URL(`rider-b-CdLrSK9X.bin`,import.meta.url).href,soil:h9,normal:g9,meadow:_9,shoulder:v9,timber:y9,gravel:b9,bark:x9,ridge:S9,sky:C9},cS=S9,lS={figure:oS,soil:w9,meadow:T9,shoulder:E9,timber:eS,gravel:tS,bark:nS,ridge:rS,sky:iS},uS=new Map;async function dS(e=Object.keys(sS)){let t=[];for(let n of e){let e=ox()&&lS[n]||sS[n];e.startsWith(`data:`)?uS.set(n,e):t.push([n,e])}t.length&&((await aS(t.map(([,e])=>e),a)).forEach((e,n)=>uS.set(t[n][0],URL.createObjectURL(e))),await r(`Unpacking pictures`))}async function fS(e,t){let n=uS.get(e);if(!n)throw Error(`Picture not fetched: `+e);try{return await t(n)}finally{n.startsWith(`blob:`)&&URL.revokeObjectURL(n),uS.delete(e)}}var pS=(e,t=0)=>fS(e,n=>t&&ox()&&!lS[e]?cx(n,t):new cm().loadAsync(n)),mS=()=>fS(`figure`,async e=>{let t=await fetch(e);if(!t.ok||!t.body)throw Error(`Missing rider geometry`);return new Response(t.body.pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()});async function hS(){let e=await fS(`sky`,e=>new m9().loadAsync(e));return ox()&&!lS.sky&&function(e){let{data:t,width:n,height:r}=e.image;e.image=lx(t,n,r),e.needsUpdate=!0}(e),e}async function gS(e,t,n=!1){let r=ox(),i=(e,t)=>p9(e,t,n),a=n||nb===`four`,o=nb===`four`||J?rb/2:38,s=807,c=()=>(s=s*16807%0x7fffffff)/0x7fffffff,[u,d,f,p,m,h,g,_,v]=await Promise.all([pS(`soil`),pS(`normal`),pS(`meadow`,512),pS(`shoulder`,512),pS(`timber`),pS(`gravel`),hS(),pS(`ridge`,3072),pS(`bark`)]);t.toneMapping=4,t.toneMappingExposure=1.05,t.shadowMap.enabled=!0,t.shadowMap.type=1,t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!0,g.mapping=303,e.environment=g,e.environmentRotation.y=-.83,function(e,t,n){t.colorSpace=_t;let r=new Tf({side:1,depthWrite:!1,uniforms:{ridge:{value:t},sky:{value:n}},vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*ray,1.);
        gl_Position=p.xyww;
      }
    `,fragmentShader:`
      varying vec3 ray;
      uniform sampler2D ridge,sky;
      void main(){
        vec3 d=normalize(ray);
        float az=atan(d.x,-d.z);
        float u=.475+.365*sin(az-.21);
        float v=.617-.925*d.y;
        vec3 slope=texture2D(ridge,vec2(u,1.-v)).rgb;
        vec2 st=vec2(fract(.5+(az-2.4)*.15915494),.5+asin(clamp(d.y,-1.,1.))*.31830989);
        vec3 clouds=texture2D(sky,st).rgb;
        float high=smoothstep(.245,.43,d.y);
        vec3 hill=slope*vec3(1.09,1.08,1.04)+vec3(.014,.019,.018);
        // Keep the pale sky behind the distant ridge out of the white shoulder.
        hill*=mix(vec3(1.),vec3(.47,.67,1.),smoothstep(.42,.91,slope.b));
        vec3 blue=mix(vec3(.48,.64,.85),vec3(.11,.29,.63),smoothstep(.21,.76,d.y));
        gl_FragColor=vec4(mix(hill,blue*.53+clouds*.54,high),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),i=new oc(new hf(1,48,24),r);i.frustumCulled=!1,i.renderOrder=10,e.add(i)}(e,_,g),e.environmentIntensity=.27,e.fog=new ra(0xcfd6cd,.912/rb);let y=new Tm(0xffe9cf,4.1);if(y.target.position.set(n?7:0,cb(o),-o),J){let e=T6(0,o);y.target.position.set(e.right,cb(o),-e.forward)}y.position.set(-33,22,-16),nb===`four`&&y.position.set(-21,25,27),J&&y.position.set(-88,49,30),f7.copy(y.position).normalize(),y.position.add(y.target.position),y.castShadow=!0,Object.assign(y.shadow.camera,{left:-44,right:44,top:n?37:o-10,bottom:n?-37:10-o,near:.5,far:90}),J&&Object.assign(y.shadow.camera,{left:-122,right:122,top:42,bottom:-42,far:230}),y.shadow.camera.left-=nb===`four`?22:J?18:30,nb===`four`&&Object.assign(y.shadow.camera,{top:y.shadow.camera.top+8,far:112}),y.shadow.camera.updateProjectionMatrix();let b=J&&t.capabilities.maxTextureSize>=8192?8192:4096;y.shadow.mapSize.set(b,2048),y.shadow.radius=1.55,y.shadow.normalBias=.015,y.shadow.bias=-15e-5,e.add(y,y.target,new um(0xdceafb,9598035,.42)),u.colorSpace=f.colorSpace=p.colorSpace=h.colorSpace=_t;for(let e of[u,d,f,p,h])e.wrapS=e.wrapT=l,e.anisotropy=8;let x=new ep({map:u,normalMap:d,normalScale:new U(.85,.85),roughness:.9}),S=new G,C=new G;x.onBeforeCompile=e=>{Object.assign(e.uniforms,p7),e.uniforms.frontHub={value:S},e.uniforms.rearHub={value:C},e.uniforms.gravel={value:h},e.uniforms.sward={value:f},e.uniforms.rollers={value:J?new pr(...Eb):Eb.length&&!n?new pr(...Eb,-999,-999):new pr(-50,-50,-999,-999)},e.uniforms.crests={value:new pr(...ib.map(fb),...ib.length<4?[-999,-999]:[])},e.uniforms.shoulder={value:p},e.uniforms.finishAt={value:rb},e.vertexShader=`varying vec3 ground, dirtWorld;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 dirtWorld=position;ground=vec3(uv.x,0.,-uv.y)/.35;`),J&&(e.vertexShader=`#define RELIEF
attribute float bare; varying float bareGround;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 bareGround=bare;`)),e.fragmentShader=(J?`#define RELIEF
varying float bareGround;
`:``)+m7+`varying vec3 ground, dirtWorld; uniform vec3 frontHub,rearHub; uniform sampler2D gravel, sward, shoulder; uniform vec4 crests; uniform vec4 rollers; uniform float finishAt;
`+e.fragmentShader.replace(`#include <lights_fragment_begin>`,Ch.lights_fragment_begin.replaceAll(`RE_Direct( directLight`,`directLight.color*=riderLight(dirtWorld);
		RE_Direct( directLight`)).replace(`#include <map_fragment>`,`
        vec2 st = ground.xz;
        vec3 fine=texture2D(map,st*.35).rgb;
        vec3 broad=texture2D(map,st*.081).rgb;
        vec3 chip=texture2D(gravel,st*.52).rgb;
        float detail=texture2D(map,st*1.63).r;
        float side=abs(st.x);
        // Behind the finish the dirt opens into a pad, then the grass closes it.
        float past=-st.y-finishAt;
        #ifndef RELIEF
          side=max(0.,side-3.4*smoothstep(1.5,9.,past)*(1.-smoothstep(38.,45.,past)));
        #endif
        side+=3.2*smoothstep(39.,46.,past+.7*sin(st.x*1.7));
        #ifdef RELIEF
          // Dug faces stay bare further out than the trodden strip.
          side=max(0.,side-bareGround);
        #endif
        float ax=side+.16*sin(.77*st.y+st.x)+.09*sin(2.51*st.y-.5*st.x);
        float roughEdge=ax+.53*(chip.r-.12)+2.4*(broad.r-.16)+1.2*(fine.r-.16);
        float loose=smoothstep(.94,2.4,roughEdge);
        float turf=smoothstep(2.45,3.01,roughEdge);
        float grit=clamp(2.9*(chip.r-.09),-.28,.85);
        vec3 clay=(fine*.68+broad*.32)*vec3(1.48,1.1,.84);
        clay*=.72+detail*1.7 + grit*.39;
        // Pale hardpack surrounded by darker, coarser gravel carried off the riding line.
        vec3 soilColor=mix(clay,chip*vec3(1.52,1.14,.86),.08+.68*loose);
        soilColor*=.84+.23*exp(-ax*ax*.53);
        // Uneven contact tracks. Break up each impression and fade the tread into the distance.
        float weave=.21*sin(.54*st.y)+.07*sin(1.23*st.y);
        float rut=min(abs(st.x-.34-weave),abs(st.x+.46+.17*sin(.82*st.y)));
        rut=min(rut,abs(st.x+.037+.09*cos(.61*st.y)));
        float tread=abs(fract(st.y*14.5+rut*9.)-.5);
        float weight=clamp(1.45-4.*fine.r,0.,1.);
        float pattern=smoothstep(.16,.3,tread)*(1.-smoothstep(.022,.047,rut));
        pattern*=1.-smoothstep(.018,.064,fwidth(st.y));
        soilColor*=1.-weight*(.27*pattern+.22*exp(-rut*rut*141.)-.09*exp(-pow(abs(rut-.12)*27.,2.)));
        vec3 grass=mix(texture2D(shoulder,st*.36).rgb*.58,texture2D(sward,st*.17).rgb*vec3(.39,.65,.38),smoothstep(2.6,4.0,ax));
        float patches=.78+.12*sin(st.x*.97+sin(st.y*.62))+.14*cos(st.y*.65-st.x*.35);
        diffuseColor.rgb=mix(soilColor,grass*(.67+fine.r*2.)*patches,turf);
        #ifndef RELIEF
        // Contact shadow where each fence post meets the dirt.
        vec2 nearPost=vec2(side-3.48,mod(-st.y+7.2,2.4)-1.2);
        diffuseColor.rgb*=1.-.33*exp(-dot(nearPost,nearPost)*43.)*step(past,1.);
        #endif
        side=abs(st.x);
        // Chalk across the finish.
        float over=(1.-smoothstep(.055,.085,abs(past+grit*.02)))*(1.-smoothstep(2.3,2.42,side));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9,.86,.74),over*clamp(.52+2.4*detail-grit*.27,.3,.96));
        // Faded chevrons painted directly onto the receiving slope.
        vec4 distances=vec4(-st.y)-crests;
        float run=distances.x;
        for(int i=1;i<4;i++)if(abs(distances[i])<abs(run))run=distances[i];
        // Two chalk lines follow the actual terrain. Wear the edges with the soil texture.
        float stripe=abs(abs(run-.105+grit*.019)-.095);
        float chalkBand=(1.-smoothstep(.032,.068,stripe))*(1.-smoothstep(2.23,2.35,side));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9,.84,.69),chalkBand*clamp(.49+2.6*detail-grit*.27,.26,.98));
        float mark=abs(fract((run+.4*(side-1.6))/.96)-.5);
        float paint=(1.-smoothstep(.055,.078,mark))*(1.-smoothstep(.24,.28,abs(side-1.79)));
        paint*=smoothstep(.35,.8,run)*(1.-smoothstep(4.4,4.7,run));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.82,.77,.57),paint*clamp(detail*4.+.39,0.,.94));
        // A pair of chalk ticks on each shoulder marks the crown of the roller.
        if(rollers.x<0.){
          float gate=(1.-smoothstep(.055,.078,abs(st.y-13.62)))*(1.-smoothstep(1.78,1.81,side));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.87,.86,.64),gate*clamp(detail*4.+.55,0.,.85));
        }
        vec4 rollerDelta=abs(vec4(-st.y)-rollers);
        float crest=min(min(rollerDelta.x,rollerDelta.y),min(rollerDelta.z,rollerDelta.w));
        float tick=abs(crest-.115-.24*(side-1.6));
        float chalk=(1.-smoothstep(.045,.071,tick))*(1.-smoothstep(.27,.29,abs(side-1.66)));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.87,.86,.64),chalk*clamp(detail*4.+.31,0.,.85));
        // A contact shadow on the terrain, centred beneath the actual wheels.
        vec3 a=dirtWorld-frontHub, b=dirtWorld-rearHub;
        float gap=max(0.,min(dot(a,a),dot(b,b))-.346*.346);
        diffuseColor.rgb*=1.-.52*exp(-gap*65.)-.19*exp(-gap*9.);
        #ifndef RELIEF
        diffuseColor.rgb*=1.-.22*exp(-abs(ax-3.44)*3.1);
        #endif
      `)};let w=rb+72,T=J?f5():new df(90,w,140,w*6),E=T.attributes.position,D=T.attributes.uv;for(let e=0;e<E.count&&!J;e++){let t=E.getX(e)/45,r=6*t+39*t*t*t,a=E.getY(e)+w/2-21;if(n){let t=T6(r>11?11+7*(1-Math.exp((11-r)/7)):r,a);E.setXYZ(e,t.right,i(r,a),-t.forward)}else E.setXYZ(e,r,i(r,a),-a);D.setXY(e,r*.35,a*.35)}T.computeVertexNormals();let O=1;for(;D.getY(O)===D.getY(0);)O++;let k=l9(T,{rows:E.count/O,columns:O,station:e=>D.getY(e*O)/.35,across:e=>D.getX(e)/.35},r);for(let{mesh:e}of k.stretches)e.material=x,e.receiveShadow=!0;e.add(k.group),rx(e,m,i,n),J&&t9(e,m,S,C),r9(e,i,n);let A=new c5((e,t)=>n?E6(e,-t).d:-t);e.add(A.group);for(let t of[...e.children])if(t instanceof al&&(t.userData.speck||t.userData.far)){e.remove(t);let n=Math.ceil(t.count/4);t.userData.speck?A.pebbles(t,Math.min(n,80),t.userData.speck):A.solid(t,n,t.userData.far,7)}let j=new xi;if(d5(j,i,v),n){let e=new vr,t=new vr;for(let n of j.children)if(n instanceof al)for(let r=0;r<n.count;r++){n.getMatrixAt(r,e);let i=e.elements[12],a=-e.elements[14],o=T6(i>11&&!J?11+7*(1-Math.exp((11-i)/7)):i,a);e.premultiply(t.makeRotationY(-v6(a))),e.setPosition(o.right,e.elements[13],-o.forward),n.setMatrixAt(r,e)}}for(let e of j.children){let t=e.userData.thin;t?A.plants(e,t):e.userData.speck?A.pebbles(e,270):A.solid(e,64,e.userData.far,22)}let M=new rs;M.setAttribute(`position`,new go([-.5,0,0,.5,0,0,-.25,.62,.12,.25,.62,.12,0,1,.43],3)),M.setIndex([0,2,1,1,2,3,2,4,3]),M.computeVertexNormals();let N=new rs;N.setAttribute(`position`,new go([-.5,0,0,.5,0,0,0,1,.43],3)),N.setIndex([0,2,1]),N.computeVertexNormals();let ee=new np({side:2});ee.onBeforeCompile=e=>{bx(e,.5,.12),e.vertexShader=`varying float bladeLight;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      bladeLight=.27+.81*position.y;
      transformed.x+=.45*position.y*position.y*sin(instanceMatrix[3].z*2.);
    `),e.fragmentShader=`varying float bladeLight;
`+e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
 diffuseColor.rgb*=bladeLight;`).replace(`#include <emissivemap_fragment>`,`
        #include <emissivemap_fragment>
        totalEmissiveRadiance+=diffuseColor.rgb*.14*bladeLight;
      `)};let P=new bi,te=new al(r?N:M,ee,J?12e4:72e3),ne=new ta;for(let e=0;e<te.count;e+=5){let t=n&&!J?c()*111-16:a?c()*(rb+41)-16:c()*101-6,r=e%2?1:-1,o=r*(2.68+c()**1.72*5.2-.15*Math.sin(.77*t-r*2.7));o+=J?r*(J.jumps.some(e=>t>e.lip-e.ramp-1&&t<e.lip+e.deck+e.landing)?1.15:t<2&&t>-11?.7:J.tread(t)-1.5):r*o4(t-rb);let s=i(o,t)-.018,l=.152+c()*.094,u=.19+c()*.17,d=.12+c()**2*.3,f=c()*6.28;for(let r=0;r<5;r++){let i=n?T6(o,t):{right:o,forward:t};P.position.set(i.right+.047*(c()-.5),s,-i.forward+.047*(c()-.5)),P.rotation.set(0,f+r*2.4,.15+c()*.69,`YXZ`),P.scale.set(.011+c()*.013,d*(.58+.55*c()),.09),P.updateMatrix(),te.setMatrixAt(e+r,P.matrix),te.setColorAt(e+r,ne.setHSL(l,.27+c()*.22,u+.04*c()))}}te.castShadow=te.receiveShadow=!0,A.plants(te,{unit:5,per:1600,near:26,least:.04,grow:`width`,grass:!0,far:N,swap:.4});let F=new wl,re=new uf(1.08),ie=r?re:new lf(1,0),I=new El(.032,.039,1,r?6:10),L=new Map;function ae(e,t,r,i,a,o,s,c,l=0,u=0){let d=n?T6(r,a):{right:r,forward:a};P.position.set(d.right,i,-d.forward),P.scale.set(o,s,c),P.rotation.set(u,l-(n?v6(a):0),0,`YXZ`),P.updateMatrix(),L.has(e)||L.set(e,[]),L.get(e).push({matrix:P.matrix.clone(),color:new ta(t)})}for(let e of[-1,1]){for(let t=0;t<4800;t++){let n=sb(c()*100-4),r=e*((t<3e3?1.15+c()*1.75:2.4+c()**1.5*6.6)+o4(n-rb)),a=(.009+c()**3*.027)*Math.max(.29,r*e-o4(n-rb)-1.16);J?.built(r,n)||ae(ie,[9732462,6904396,0xa48d76,6050116][t%4],r,i(r,n),n,a,.54*a,1.27*a,c()*6,c())}for(let t of ib)for(let[n,r]of[[t,0xff5414],[fb(t),0xf0ffdc]]){let t=e*(J?2.62:2.39),a=J?i(t,n)-.05:n8(n);ae(F,2369321,t,a+.63,n,.052,1.26,.052),ae(F,r,t+e*.115,a+.9,n,.245,.74,.032);for(let r of[.69,.84])ae(F,2106147,t+e*.115,a+r,n,.248,.055,.036)}ae(F,1515813,e*2.66,n8(rb)+2.28,rb,.22,4.75,.22),ae(F,0xed5718,e*2.66,n8(rb)+.74,rb,.26,1.52,.26)}if(!n||J)for(let e of[-1,1])for(let t of Eb)for(let n of J?[-4.75,-4.05]:[-5.35,-4.65]){let r=t+n,a=J?i(e*2.39,r):n8(r);ae(F,2631974,e*2.39,a+.28,r,.077,.59,.077),ae(F,0xcefa36,e*2.39,a+.47,r,.081,.15,.081)}if(a&&!J)for(let e of[-1,1]){let t=e*1.83,n=-13.62,r=i(t,n);ae(I,2371891,t,r+.31,n,1.45,.69,1.45),ae(I,0xc0e633,t,r+.66,n,1.55,.14,1.55),ae(I,0xf6f2de,t,r+.49,n,1.55,.052,1.55)}if(n&&!J){for(let t of[33.8,37.4,41,44.6]){let n=-3.89,r=i(-3.17,t)+1.4,a=new xi,o=T6(n,t);a.position.set(o.right,r,-o.forward),a.rotation.y=.72-v6(t);let s=new oc(new wl(.83,.74,.065),new ep({color:1384225}));a.add(s);for(let e of[-1,1]){let t=new oc(new wl(.46,.129,.03),new hs({color:0xffce36}));t.position.set(0,e*.136,.043),t.rotation.z=-e*.71,a.add(t)}e.add(a),ae(F,3485997,n,r-.54,t,.075,1.14,.075)}for(let[e,t]of[[32.4,3795194],[45.4,0xc3ff29]])for(let n of[-1,1]){let r=e>40,a=(r?3.53:2.57)*n,o=i(a,e),s=r?1.52:1.02;ae(F,1515813,a,o+s*.5,e,.1,s,.1),ae(F,t,a,o+s-.04,e,.145,.49,.13),ae(F,t,a,o+s-.45,e,.133,.085,.12)}}for(let e of[-1,1])for(let t=2;t<rb;t+=3.5){if((!n||J)&&Eb.some(e=>Math.abs(e-5-t)<1.45)||n&&!J&&t>29&&t<49||J?.jumps.some(e=>t>e.lip-e.ramp-1&&t<e.lip+e.deck+e.landing+.5)||ib.some(e=>Math.abs(e-t)<1.25||Math.abs(fb(e)-t)<1.25))continue;let r=e*(J?2.7:2.39),a=J?i(r,t):n8(t);ae(I,3157288,r,a+.18,t,1,.43,1),ae(I,0xf5eddb,r,a+.327,t,1.08,.083,1.08)}for(let e=0;e<72;e++){let t=Math.floor(e/24);ae(F,(e+t)%2?1450024:0xfff7f1,(e%24-11.5)*.23,n8(rb)+4+t*.23,rb,.23,.23,.25)}for(let[t,n]of L){let r=new al(t,new ep({roughness:.86,flatShading:t===ie}),n.length);n.forEach((e,t)=>{r.setMatrixAt(t,e.matrix),r.setColorAt(t,e.color)}),r.castShadow=r.receiveShadow=!0,t===ie?A.pebbles(r,600,1,re,14):e.add(r)}let oe=(e,t)=>{e.getWorldPosition(S),t.getWorldPosition(C)},R=1;return{shade:oe,quality:(e,n,r,i=1)=>{A.set(i,n),R=i,t.toneMappingExposure=1.05*r;let a=e===`low`?b/2:b;y.castShadow=e!==`off`,f9(y.shadow,a,J?a/b*2048:a/2,y.castShadow),t.shadowMap.needsUpdate=!0},look:e=>{e.updateMatrixWorld(),A.look(e,t.shadowMap.needsUpdate&&y.castShadow),d9(k.stretches,e,R)}}}function _S(e){let t=new DataView(e),n=t.getUint32(0,!0),{count:r,base:i}=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,n))),a=new Float32Array(r*3),o=new Int8Array(r*3),s=new Uint16Array(r*2),c=new Float32Array(r*3),l=new Uint8Array(r*4),u=new Uint8Array(r*4),d=4+n;for(let e=0;e<r;e++,d+=19){for(let n=0;n<3;n++)a[e*3+n]=t.getInt16(d+n*2,!0)*1e-4,o[e*3+n]=t.getInt8(d+6+n),c[e*3+n]=(t.getUint8(d+13+n)/255)**2.2;for(let n=0;n<2;n++)s[e*2+n]=t.getUint16(d+9+n*2,!0),l[e*4+n]=t.getUint8(d+16+n);u[e*4]=t.getUint8(d+18),u[e*4+1]=255-u[e*4]}let f=new rs;return f.setAttribute(`position`,new po(a,3)),f.setAttribute(`normal`,new po(o,3,!0)),f.setAttribute(`uv`,new po(s,2,!0)),f.setAttribute(`color`,new po(c,3)),f.setAttribute(`skinIndex`,new po(l,4)),f.setAttribute(`skinWeight`,new po(u,4,!0)),f.setIndex(new po(new Uint16Array(e.slice(d)),1)),{geo:f,base:i}}var vS=new G(1,1,1),yS=new G,bS=new G,xS=new G,SS=new W,CS=new vr,wS=class{bone=new yc;start;axis;length;constructor(e,[t,n]){this.bone.name=e,this.bone.matrixAutoUpdate=!1,this.start=new G(...t),this.axis=new G(...n).sub(this.start),this.length=this.axis.length(),this.axis.normalize()}place(e,t,n,r=!0){let i=this.bone.matrixWorld;if(n){yS.subVectors(n,e);let a=r?yS.length()/this.length-1:0;if(SS.setFromUnitVectors(bS.copy(this.axis).applyQuaternion(t),yS.normalize()).multiply(t),i.compose(e,SS,vS),a){let{x:e,y:t,z:n}=this.axis;CS.set(1+a*e*e,a*e*t,a*e*n,0,a*t*e,1+a*t*t,a*t*n,0,a*n*e,a*n*t,1+a*n*n,0,0,0,0,1),i.multiply(CS)}}else i.compose(e,t,vS);i.setPosition(xS.copy(this.start).negate().applyMatrix4(i))}},TS=new G,ES=class{mesh;links={};constructor(e,t){let{geo:n,base:r}=_S(e),i=Object.entries(r).map(([e,t])=>(this.links[e]=new wS(e,t)).bone);t.colorSpace=vt;let a=new ep({map:t,vertexColors:!0,side:2,roughness:.72}),o=this.mesh=new vc(n,a);o.bind(new Cc(i),new vr),o.name=`Rider B`,o.frustumCulled=!1,o.visible=!1}pose(e,t,n){let r=this.links;r.pelvis.place(e.pelvis,e.pelvisTurn,e.waist),r.back.place(e.waist,e.chestTurn,e.chest),r.chest.place(e.chest,e.chestTurn,e.neck),r.neck.place(e.neck,e.chestTurn,e.head),r.head.place(e.head,e.headTurn);for(let i=0;i<2;i++){let a=i?`1`:`-1`;r[`thigh`+a].place(e.hips[i],e.pelvisTurn,e.knees[i]),r[`calf`+a].place(e.knees[i],e.pelvisTurn,e.ankles[i]),r[`foot`+a].place(e.ankles[i],e.toes[i]),r[`arm`+a].place(e.shoulders[i],e.chestTurn,e.elbows[i]),r[`fore`+a].place(e.elbows[i],e.chestTurn,e.wrists[i]),TS.lerpVectors(t.previousPalms[i],t.palms[i],n),r[`hand`+a].place(e.wrists[i],e.chestTurn,TS,!1)}}},eC=[`roll`,`early`,`lip`,`late`],tC=.45,nC=class{pitch=-.146;pitchRate=0;roll=0;balance=0;look=0;eyes;eyeRate=0;headYaw=0;load=0;impact=0;constructor(e=0){this.eyes=e+1.745}rig=0;steady=!1;movement=1;glance=0;rise=0;spotting=0;spotRate=0;tip=0;tipRate=0;headRate=0;lift=0;get headPitch(){return this.pitch+.2*this.lift-.325-this.spotting-.62*this.tip-.55*this.glance}get aim(){let e=Math.max(0,-this.headPitch-.55*this.glance-.471),t=this.steady?0:.192*(1-this.glance)/(1+18*e*e);return this.headPitch-t}update(e){let t=e.pitch;if(e.flight?.lip)t=.8*Math.atan2(e.vy-.35*lb,Math.max(1,e.along));else if(!e.flight){let n=ib.find(t=>t>e.d)??1/0,r=Math.min(e.d+Math.max(0,e.along)*.3,n-.05),i=e.curved&&!J&&x6(r);t=.3*e.pitch+.7*(i?0:Math.atan(r8(r)))}let n=((this.steady?-.146:-.146+Y(t,-.6,.65)*tC*this.movement)-this.pitch)*110-19*this.pitchRate;this.pitchRate=Y(this.pitchRate+n*q,-.72,.72),this.pitch=Y(this.pitch+this.pitchRate*q,-.4,.1),this.rise+=((this.steady?0:.25*e.stroke)-this.rise)*.3;let r=!this.steady&&e.flight?.lip?-.087*e.airPitch:0;this.spotRate+=((r-this.spotting)*95-20*this.spotRate)*q,this.spotting+=this.spotRate*q;let i=!e.flight&&!this.steady&&e.front.lever>.1?Y(e.front.angle-e.pitch-.12,0,.9):0;this.tipRate+=((i-this.tip)*190-26*this.tipRate)*q,this.tip+=this.tipRate*q,this.balance+=(e.bikeLean-this.balance)*.17,this.roll+=((this.steady?0:this.balance*.115)-this.roll)*.13;let a=e.curved&&!this.steady?Y(v6(e.d+6)-e.direction,J?-.35:0,.35)*.48:0,o=Y((e.speed-4)/8,0,1),s=Y((Math.abs(e.lean)-.1)/.4,0,1),c=this.steady?0:a+Y(e.bikeLean*(.11+.045*o*s),-.155,.155);if(e.ending){let{still:t}=e.ending,n=Y(t/1.1,0,1),r=e.yaw+c+e.turned*((this.steady?.55:.74)+.1*n*n*(3-2*n));this.headRate=Y(this.headRate+((r-this.headYaw)*58-15*this.headRate)*q,-1.35,1.35),this.headYaw+=this.headRate*q,this.lift+=(+(t>.15)-this.lift)*q*2.2}else this.headYaw+=(e.yaw+c-this.headYaw)*.15;this.look=this.headYaw-e.yaw,this.load+=(e.load-this.load)*.155,this.impact+=(e.compression-this.impact)*.21;let l=e.y+1.745-this.impact*.25,u=this.steady?13:19,d=(l-this.eyes)*u**2+(e.vy-this.eyeRate)*2*u-(e.flight?lb:0);this.eyeRate+=d*q,this.eyes+=this.eyeRate*q,this.rig+=(e.pitch-this.rig)*.16}};function rC(e,t,n){let r=new U,i=matchMedia(`(prefers-reduced-motion: reduce)`),a=e.extensions.has(`EXT_color_buffer_float`),o=new hr(1,1,{type:T,depthTexture:new xl(1,1),samples:2}),s=new aa,c=new Cm(-1,1,1,-1,0,1),l={frameMap:{value:o.texture},depthMap:{value:o.depthTexture},limits:{value:new U(n.near,n.far)},scale:{value:new U},earlier:{value:new vr},open:{value:0},occlusion:{value:1},cockpit:{value:n.far*(1.3-n.near)/(1.3*(n.far-n.near))}},u=new Tf({uniforms:l,depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec2 coord;
      void main(){coord=uv; gl_Position=vec4(position.xy,0.,1.);}
    `,fragmentShader:`
      varying vec2 coord;
      uniform sampler2D frameMap,depthMap;
      uniform vec2 limits,scale;
      uniform mat4 earlier;
      uniform float open,cockpit,occlusion;
      vec3 viewPoint(vec2 at) {
        // Reconstruct from the actual depth texel centre, not the warped
        // destination pixel. Adjacent output pixels may share a depth texel.
        vec2 size=vec2(textureSize(depthMap,0));
        at=(floor(at*size)+.5)/size;
        float z=texture2D(depthMap,at).x;
        return vec3((2.*at-1.)/scale,-1.)*limits.x*limits.y/mix(limits.y,limits.x,z);
      }
      // Estimate short-range obscurance from the hemisphere above the local surface.
      float contact(vec3 p,vec2 uv) {
        float metres=-p.z;
        if(metres>28.) return 1.;
        // Build tangents on the unwarped source grid. Pick the nearer
        // neighbour at silhouettes so the ground doesn't shade the frame.
        vec2 px=1./vec2(textureSize(depthMap,0));
        vec3 a=viewPoint(uv+vec2(px.x,0.))-p;
        vec3 b=p-viewPoint(uv-vec2(px.x,0.));
        vec3 c=viewPoint(uv+vec2(0.,px.y))-p;
        vec3 d=p-viewPoint(uv-vec2(0.,px.y));
        vec3 N=cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d);
        N*=inversesqrt(max(1.e-20,dot(N,N)));
        float radius=min(.5,.083*metres);
        vec2 stepUV=scale*radius/(metres*2.);
        vec2 axis=vec2(.937,.349);
        float sum=0.;
        for(int i=0;i<10;i++){
          vec2 offset=axis*stepUV*(.105+.078*float(i));
          vec3 q=viewPoint(uv+offset)-p;
          float d2=max(dot(q,q),1.e-9);
          float angle=max(dot(N,q)*inversesqrt(d2)-.13,0.);
          sum+=angle*(1.-smoothstep(.025,1.,d2/(radius*radius)));
          axis=mat2(-.73737,.67549,-.67549,-.73737)*axis;
        }
        return 1.-min(.36,sum*.13)*(1.-smoothstep(14.,28.,metres));
      }
      void main(){
        // Inverse radial mapping for a mild wide action-camera lens.
        // Measure radii in camera space so circles stay round at any aspect.
        // The entire output maps inside the rectilinear render, including corners.
        vec2 ray=(coord-.5)*2./scale;
        float r2=dot(ray,ray)/dot(1./scale,1./scale);
        vec2 uv=.5+(coord-.5)*(.92+.08*r2);
        vec3 p=viewPoint(uv);
        float shade=occlusion>0. ? contact(p,uv) : 1.;
        float metres=-p.z;
        // Where this point of the world was on screen when the shutter opened.
        // The bike and hands move with the rider and stay outside this pass.
        vec4 before=earlier*vec4(p,1.);
        vec2 streak=before.w>.05 ? uv-(.5+.5*before.xy/before.w) : vec2(0.);
        streak*=open*smoothstep(1.25,2.2,metres);
        // Keep the longest smear under 5% of the frame width.
        float smear=length(streak);
        streak*=min(1.,.05/max(smear,1.e-6));
        vec3 col=texture2D(frameMap,uv).rgb;
        if(smear>.0007){
          // Jitter the sample phase per pixel to trade banding for fine noise.
          float phase=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
          float weight=1.;
          for(int i=0;i<9;i++){
            vec2 at=uv+streak*((float(i)+.5+phase)/9.-.5);
            // Do not drag the sharp cockpit into the scenery behind it.
            // Compare raw depth, which is far cheaper than a full position.
            float w=step(cockpit,texture2D(depthMap,at).x);
            col+=texture2D(frameMap,at).rgb*w;
            weight+=w;
          }
          col/=weight;
        }
        float vignette=1.-.145*smoothstep(.18,.68,length(coord-.5));
        gl_FragColor=vec4(col*shade*vignette,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `});s.add(new oc(new df(2,2),u));let d=new vr,f=new G(1,1,1);return(u,p=!0,m=1)=>{if(l.occlusion.value=+p,!a){e.render(t,n);return}e.getDrawingBufferSize(r),o.setSize(Math.round(r.x*m),Math.round(r.y*m));let h=n.projectionMatrix.elements;l.scale.value.set(h[0],h[5]);let{fromEye:g,fromGaze:_,toEye:v,toGaze:y}=u;l.open.value=i.matches||g.distanceToSquared(v)>1?0:u.open,d.compose(g,_,f).invert(),l.earlier.value.compose(v,y,f).premultiply(d).premultiply(n.projectionMatrix),e.setRenderTarget(o),e.render(t,n),e.setRenderTarget(null),e.render(s,c)}}var iC={classic:{teeth:36,pawls:3,level:.87,modes:[[890,.7,.11],[1850,.95,.19],[2450,1.1,.38],[2780,1.7,.88],[4030,1.12,.36],[4880,1.32,.69],[7480,.75,.45],[9020,1.24,.94]]},quiet:{teeth:24,pawls:3,level:.56,modes:[[580,1,.17],[1130,1.4,.22],[1930,1.3,.67],[2630,1.04,.84],[3750,1.1,.54],[5520,.78,.32],[7600,.52,.15]]},loud:{teeth:54,pawls:4,level:1.12,modes:[[1180,.65,.17],[2270,1.3,.47],[2880,1.45,.77],[3850,.92,.44],[4900,1.1,.73],[6280,.85,.39],[7560,.68,.48],[8990,1.1,.92]]}},aC=(e,t)=>e/(2*Math.PI)*iC[t].teeth,oC=2048,sC=16,cC=32;function lC(e,t){let n=e.sampleRate,r=e.createGain(),i=Math.round(n*.009);r.gain.value=0,r.connect(t);let a=4211,o=()=>(a=a*16807%0x7fffffff)/0x7fffffff;function s(e,t,r,i,a){let o=2*Math.PI*r/n;if(o>2.8)return;let s=Math.exp(-1e3/(i*n)),c=2*s*Math.cos(o),l=-s*s,u=a*Math.sin(o),d=0,f=0;for(let n=0;n<e.length;n++){let r=c*f+l*d+u*t[n];e[n]+=r,d=f,f=r}}let c={};function l(e){let t=iC[e],r=[],a=new Float32Array(i);for(let e=0;e<cC;e++){let e=new Float32Array(i);a.fill(0);for(let e=0;e<t.pawls;e++){let t=e?Math.round((85e-6+25e-5*o())*n):0,r=e?.22+.34*o():1;a[t]+=r,a[t+Math.round(n*(36e-5+4e-4*o()))]+=r*(.1+.2*o());for(let e=1;e<n*65e-5;e++)a[t+e]+=.29*r*(o()*2-1)*Math.exp(-e/(n*28e-5))}for(let[n,r,i]of t.modes)s(e,a,n*(.996+.008*o()),r,i);let c=0;for(let t=0;t<i;t++)e[t]*=Math.min(1,(i-1-t)/(i*.2)),c+=e[t]**2;let l=.226*t.level/Math.sqrt(c/(n*.001)+1e-12);for(let t=0;t<i;t++)e[t]=.74*Math.tanh(l*e[t]/.74);r.push(e)}let l=Array.from({length:t.teeth},(e,n)=>[(o()-.5)*.036,.86+.22*o()+.15*Math.sin(n/t.teeth*2*Math.PI)]);return c[e]={clicks:r,ring:l}}let u=Array.from({length:sC},()=>e.createBuffer(1,oC,n)),d=new Float32Array(oC+i+16),f=0,p=0,m=0,h=0,g=0,_=0,v=.017;function y(e,t,r){let{clicks:a,ring:s}=c[r]??l(r);d.copyWithin(0,oC,oC+i),d.fill(0,i);for(let r=0;r<oC;r++){if((g+=(e+(t-e)*r/oC)/n)<1)continue;--g,_=(_+1)%s.length;let[c,l]=s[_],u=l*(.82+.36*o())*Math.sqrt(150/Math.max(150,t));g-=c-(_?s[_-1]:s[s.length-1])[0]+(o()-.5)*.005;let f=a[Math.floor(o()*cC)];for(let e=0;e<i;e++)d[r+e]+=f[e]*u}}let b=e.createBuffer(1,Math.round(n*.13),n);{let e=b.getChannelData(0),t=new Float32Array(e.length);for(let[e,r]of[[0,1],[.008,.26],[.016,.12]])for(let i=0;i<n*.008;i++)t[Math.round(e*n)+i]+=r*(o()*2-1)*Math.min(1,i/(n*4e-4))*Math.exp(-i/(n*.0014));for(let[n,r,i]of[[192,8,.6],[412,5,.65],[825,3,.54],[1540,1.8,.42],[2350,1.2,.22]])s(e,t,n,r,i);let r=1e-6;for(let t of e)r=Math.max(r,Math.abs(t));for(let t=0;t<e.length;t++)e[t]*=.29/r}let x=-1/0;return{update:function(t,i,a,o){t>m&&(v=Math.max(t-m>.5?.017:t-m,v*.98)),m=t;let s=aC(i,o);if(r.gain.setTargetAtTime(s<.5?0:a,t,a?.015:.006),!a||s<.5){p<t&&(p=0,d.fill(0),h=0);return}p<t&&(p=Math.ceil((t+.003)*n)/n,h=s,d.fill(0));let c=Y(2.2*v,.05,.25);for(;p<t+c;){y(h,s,o),h=s;let t=u[f=(f+1)%sC],i=e.createBufferSource();t.getChannelData(0).set(d.subarray(0,oC)),i.buffer=t,i.connect(r),i.start(p),p+=oC/n}},engage:function(n,r){if(!r||n-x<.12)return;x=n;let i=e.createBufferSource(),a=e.createGain();i.buffer=b,a.gain.value=r,i.connect(a).connect(t),i.start(n)}}}function uC(e,t){e.fill(.19);let n=e.length/112;for(let r=0;r<112;r++){let i=Math.floor((r+.06*t())*n),a=.07+.38*t()**2;for(let t=0;t<n*.62;t++)e[(i+t)%e.length]+=a*Math.min(1,t/(n*.07))*Math.exp(-t/(n*.18))}}function dC(e,t,n){let r=[[158,.038,.49],[294,.055,.69],[428,.048,.53],[572,.039,.26],[662,.012,.81],[736,.013,.93],[822,.055,.48],[1080,.011,.39],[1170,.009,.29],[1720,.006,.32],[1920,.005,.28]];e.fill(0);let i=0;for(let[i,a,o]of r){let r=2*Math.PI*i*(n?.962:1.021)/t,s=Math.exp(-1/(t*a)),c=2*Math.cos(r)*s,l=Math.floor(t*(i<600?.003:4e-4)*(1+Math.sin(i))),u=0,d=o*Math.sin(r);for(let t=l;t<e.length;t++){e[t]+=d;let n=c*d-s*s*u;u=d,d=n}}for(let t of e)i=Math.max(i,Math.abs(t));for(let n=0;n<e.length;n++)e[n]*=Math.min(1,(e.length-1-n)/(.02*t))/i}function fC(e){let t=e.createGain(),n=e.createDynamicsCompressor();t.gain.value=0,n.threshold.value=-9,n.ratio.value=8,n.attack.value=.002,n.release.value=.12,t.connect(n).connect(e.destination);let r=9173,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff;function a(t,n){let r=e.createBuffer(1,Math.round(e.sampleRate*t),e.sampleRate);return n(r.getChannelData(0)),r}let o=a(3,e=>{for(let t=0;t<e.length;t++)e[t]=i()*2-1});function s(t,n){return a(5,r=>{for(let a=0;a<t;a++){let t=Math.floor(i()*r.length),a=i()**2,o=Math.round(e.sampleRate*n*.001*(.4+i())),s=(.23+.77*a)*(.72+.28*Math.sin(t*10*Math.PI/r.length));for(let e=0;e<o;e++){let n=e/o;r[(t+e)%r.length]+=(i()*2-1)*s*Math.min(1,12*n)*(1-n)**2}}})}let c=s(1350,32),l=s(590,12);function u(n,r,i,a,o=0,s){let c=e.createBufferSource(),l=e.createBiquadFilter(),u=e.createGain(),d=e.createStereoPanner(),f=c.playbackRate;if(s){let t=e.createGain(),n=e.createBufferSource();t.gain.value=0,n.buffer=s,n.loop=!0,n.connect(t.gain),n.start(0),f=n.playbackRate,c.connect(t).connect(l)}else c.connect(l);return c.buffer=n,c.loop=!0,l.type=r,l.frequency.value=i,u.gain.value=0,d.pan.value=o,l.connect(u).connect(d).connect(t),c.start(0,a),{tone:l,rate:f,level:u.gain}}let d=[u(o,`bandpass`,700,0,-.75),u(o,`bandpass`,700,1.3,.75)],f=u(o,`lowpass`,170,2),p=u(c,`bandpass`,360,0,-.08),m=u(l,`bandpass`,1500,1.7,.1),h=u(c,`bandpass`,130,2.6,.06),g=lC(e,t),_=Math.sqrt(48e3/Math.max(e.sampleRate,48e3));p.tone.Q.value=.75,h.tone.Q.value=1.15;let v=u(l,`bandpass`,980,.6),y=u(o,`bandpass`,2900,.9);v.tone.Q.value=.6,y.tone.Q.value=5;function b(t,n,r){return a(t,t=>{let i=Float32Array.from(t,(e,t)=>r(t)),a=1e-6;for(let[r,a,o]of n){let n=Math.exp(-1/(a*e.sampleRate)),s=2*n*Math.cos(2*Math.PI*r/e.sampleRate),c=-n*n,l=o*Math.sin(2*Math.PI*r/e.sampleRate),u=0,d=0;for(let e=0;e<2;e++)for(let n=0;n<i.length;n++){let r=s*u+c*d+i[n]*l;d=u,u=r,e&&(t[n]+=r)}}for(let e of t)a=Math.max(a,Math.abs(e));for(let e=0;e<t.length;e++)t[e]*=.9/a})}let x=e=>()=>(i()*2-1)*(i()<e?7:.5),S=b(3,[[92,.008,.4],[146,.007,.75],[231,.006,1],[395,.005,.9],[760,.003,.6]],x(.012)),C=b(3,[[78,.02,.65],[187,.03,.7],[431,.04,.65],[689,.04,.55],[1130,.03,.36],[1810,.02,.2]],x(.006)),w=a(3,e=>{let t=e.length/120;for(let n=0;n<120;n++){let r=Math.floor((n+.08*i())*t),a=.07+.93*i()**5;for(let n=0;n<t*.6;n++)e[r+n]=a*Math.min(1,n/(.06*t))*Math.exp(-5*n/t)}}),T=u(S,`lowpass`,800,.3),E=u(o,`bandpass`,410,0,0,w),D=u(C,`lowpass`,1800,.8);function O(t,n,r){let a=0;return()=>--a>0?(i()*2-1)*r:(a=e.sampleRate/t*(.8+.4*i()),n*(.6+.8*i()))}let k=u(b(2,[[205,.012,1],[410,.009,.7],[760,.005,.6],[1350,.002,.5]],O(142,7,.9)),`lowpass`,2800,0),A=u(b(2,[[431,.05,.4],[905,.03,1],[1810,.02,.7],[2715,.012,.35]],O(226,7,.3)),`lowpass`,3600,.4),j=u(o,`bandpass`,1140,2.3,.14,a(2,e=>uC(e,i)));j.tone.Q.value=1.25;function M(n,r,a,s,c,l,u=0){let d=e.createBufferSource(),f=e.createBiquadFilter(),p=e.createGain(),m=e.createStereoPanner();d.buffer=o,f.type=r,f.frequency.value=a,f.Q.value=s,m.pan.value=u,p.gain.setValueAtTime(0,n),p.gain.linearRampToValueAtTime(c,n+.004),p.gain.exponentialRampToValueAtTime(8e-4,n+l),d.connect(f).connect(p).connect(m).connect(t),d.start(n,i()*2,l+.05)}function N(n,r,i,a,o){let s=e.createOscillator(),c=e.createGain();s.frequency.setValueAtTime(r,n),s.frequency.exponentialRampToValueAtTime(i,n+o*.6),c.gain.setValueAtTime(0,n),c.gain.linearRampToValueAtTime(a,n+.005),c.gain.exponentialRampToValueAtTime(8e-4,n+o),s.connect(c).connect(t),s.start(n),s.stop(n+o+.02)}let ee=[!1,!0].map(t=>a(.27,n=>dC(n,e.sampleRate,t)));function P(n,r,a){let o=a?.06:-.06,s=e.createBufferSource(),c=e.createGain(),l=e.createStereoPanner();s.buffer=ee[+a],s.playbackRate.value=.984+.032*i(),c.gain.value=.4*r,l.pan.value=o,s.connect(c).connect(l).connect(t),s.start(n),M(n,`bandpass`,a?101:133,1.15,1.6*r,.15,o),M(n,`bandpass`,1350,.72,.56*r,.042,o),M(n+.009,`bandpass`,920,.85,.34*r,.14,o),M(n+.024,`bandpass`,1800,1.1,.16*r,.12,-o)}function te(e,t,n){if(t===`wood`)M(e,`bandpass`,145,1.8,2.1*n,.14),M(e,`bandpass`,276,2.2,1.1*n,.09),M(e,`bandpass`,760,1.8,.4*n,.055);else if(t===`metal`){M(e,`bandpass`,95,1.5,2.15*n,.23);for(let[t,r,i]of[[187,1.3,.26],[431,.9,.29],[689,.65,.24],[1130,.34,.18]])M(e,`bandpass`,t,12,r*n,i)}}let ne,F=!1,re=!0,ie=!0,I=!1,L=`coasting`,ae=[!1,!0].map(()=>({on:`dirt`,left:-1,lifted:!1}));return{ctx:e,update:function(n,r,a=1,o=`classic`,s=1,c=e.currentTime){if(ne!==n){ne=n,F=I=!1,L=n.feet,re=ie=!0;for(let[e,t]of[n.front,n.rear].entries())ae[e].on=t.on,ae[e].left=-1,ae[e].lifted=!1}t.gain.setTargetAtTime(r?0:.95*a,c,.012);let l=n.state===`riding`||!!n.ending,u=l?Y(n.speed/12,0,1.8):0,b=e=>l?Y(((n.front.on===e?n.front.load:0)+(n.rear.on===e?n.rear.load:0))/9.81,0,3):0,x=b(`dirt`),S=Math.min(1.25,Math.sqrt(b(`wood`))),C=Math.min(1.3,Math.sqrt(b(`metal`))),w=Y((Math.abs(n.x)-1.1)/1.3,0,1),O=Y(Math.abs(n.lean)/.6,0,1),ee=x>0?Math.sqrt(x):0,oe=1+.16*Math.sin(c*2.3)+.11*Math.sin(c*5.9+1);for(let[e,t]of d.entries())t.tone.frequency.setTargetAtTime(295+350*u,c,.1),t.level.setTargetAtTime(.155*u**2.2*(e?oe:2-oe),c,.08);f.level.setTargetAtTime(.36*u**2.6,c,.1);let R=Math.min(1.18,u)*ee;p.rate.setTargetAtTime(.32+.68*u,c,.03),p.tone.frequency.setTargetAtTime(245+190*u,c,.05),p.level.setTargetAtTime(.27*R,c,ee?.035:.009),h.rate.setTargetAtTime(.27+.77*u,c,.03),h.level.setTargetAtTime(.54*R,c,ee?.035:.009),m.rate.setTargetAtTime(.4+.68*u,c,.03),m.level.setTargetAtTime(R*(.16+.36*w+.19*O),c,ee?.024:.009),T.level.setTargetAtTime(.23*Math.min(1.1,u)*S,c,.025),E.rate.setTargetAtTime(Y(n.along/(J?.plank??.14)/40,.05,2.4),c,.02),E.level.setTargetAtTime(.33*Math.min(1,u*1.5)*S,c,S?.015:.018),D.level.setTargetAtTime(.24*Math.min(1.1,u)*C,c,C?.018:.065);let se=l&&!r&&s>0?n.overrun:0,ce=Y(n.timeInAir/.12,0,1),le=(.078-.036*ce*(2-ce))*(1-.18*Y((n.speed-9)/6,0,1));g.update(c,se,se?le*s*_:0,o);let ue=l&&n.feet===`driving`&&!n.flight&&n.rear.ground;j.rate.setTargetAtTime(Y(n.crankRate/(2*Math.PI)*28/56,.1,2),c,.03);let de=.26+.74*Math.cos(n.crank)**2;j.level.setTargetAtTime(ue?.14*n.cranking*Math.min(1,n.crankRate/4)*de:0,c,ue?.035:.014),!r&&l&&s>0&&L!==`driving`&&n.feet===`driving`&&!n.flight&&g.engage(c,(.045+.09*Math.min(1,n.speed/9))*s*_),L=n.feet;let fe=e=>l?Math.sqrt(((n.front.skid&&n.front.on===e?n.front.load:0)+(n.rear.skid&&n.rear.on===e?n.rear.load:0))/9.81)*Math.min(1,n.speed/3):0,pe=fe(`dirt`),me=fe(`wood`),he=fe(`metal`);v.rate.setTargetAtTime(.7+.7*u,c,.03),v.tone.frequency.setTargetAtTime(700+620*u,c,.04),v.level.setTargetAtTime(.78*pe,c,pe?.018:.03),k.rate.setTargetAtTime(.8+.3*u,c,.05),k.level.setTargetAtTime(.18*me,c,me?.015:.025),A.rate.setTargetAtTime(.85+.2*u,c,.05),A.level.setTargetAtTime(.13*he,c,he?.015:.04);let ge=l?Math.max(n.front.lever*Math.min(1,n.front.spin/4),n.rear.lever*Math.min(1,n.rear.spin/4),n.braking*Math.min(1,n.speed/4)):0;if(y.level.setTargetAtTime(.1*ge,c,.03),r)return;if(l)for(let[e,t]of[n.front,n.rear].entries()){let r=ae[e];if(!t.ground){r.left<0&&(r.left=c),r.lifted||=!!n.balance.mode;continue}let i=r.left<0?0:c-r.left;if(!F&&t.on!==r.on&&t.on!==`dirt`&&te(c,t.on,.5*Math.min(1,n.speed/7)),i>.1&&!n.flight&&!F&&(r.lifted||J||t.normalSpeed<-1.2)){let n=Y(Math.max(-t.normalSpeed/5,t.load/42),.1,.9);t.on===`dirt`?P(c,.76*n,e===1):te(c,t.on,.8*n)}r.on=t.on,r.left=-1,r.lifted=!1}n.flight&&n.timeInAir>.09&&(F=!0);let _e=n.landings.at(-1);if(F&&!n.flight){let e=Y((_e?.impact??2)/6,.12,1.2);if(n.front.ground&&!re&&(n.front.on===`dirt`?P(c,e,!1):te(c,n.front.on,e),re=!0),n.rear.ground&&!ie){n.rear.on===`dirt`?P(c,1.15*e,!0):te(c,n.rear.on,1.15*e);for(let[t,n]of[[.022,1],[.061,.48],[.107,.22]])M(c+t,`bandpass`,1650+500*i(),2.5,.17*e*n,.028,.2);ie=!0}re&&ie&&(F=!1)}if(n.flight&&(re=ie=!1),n.state===`crash`&&!I){I=!0;let e=Y(n.speed/10,.15,1.1);N(c,120,38,.9*e,.3),M(c,`lowpass`,520,.7,1.1*e,.2),M(c+.05,`bandpass`,900,.6,.6*e,.95);for(let t=0;t<5;t++)M(c+.05+.15*t+.09*i(),`bandpass`,1700+1900*i(),5,.3*e*(1-.16*t),.06,i()-.5)}}}}var pC=class{sound;unavailable=!1;muted=!1;volume=1;hub=`classic`;freewheel=1;unlock(){if(!(this.unavailable||this.muted))try{if(!this.sound){let e=new AudioContext;this.sound={ctx:e,update:fC(e).update}}this.sound.ctx.state!==`running`&&this.sound.ctx.resume().catch(()=>{})}catch{this.unavailable=!0}}update(e,t){this.sound?.update(e,this.muted||t||e.state===`ready`||(e.ending?.still??0)>1.2,this.volume,this.hub,this.freewheel)}},mC=new G(-120,-4,-54),hC=e=>-.335*e;function gC(e){return new G(76,0,-3).applyAxisAngle(new G(0,1,0),hC(e)).add(mC)}var _C=class{moving;nodes;prev;guide;lengths;delta=new G;constructor(e,t){this.moving=t,this.guide=new uu(e).getSpacedPoints(18),this.nodes=this.guide.map(e=>e.clone()),this.prev=this.guide.map(e=>e.clone()),this.lengths=this.guide.slice(1).map((e,t)=>e.distanceTo(this.guide[t]))}update(e,t,n,r){let i=this.nodes.length-1,a=this.delta,o=this.nodes,s=this.moving?e:0,c=this.moving?i-2:i;for(let e=c;e<=i;e++)o[e].copy(this.guide[e]),o[e].y+=s*E5.y,o[e].z+=s*.5;for(let e=1;e<c;e++){let i=o[e],l=this.guide[e],u=(e/c)**3*s,d=this.moving?H.smoothstep(e,8,c):0;a.subVectors(i,this.prev[e]).multiplyScalar(.82-.59*d),this.prev[e].copy(i),a.x+=(l.x-i.x)*(.066+.21*d)+Y(n,-3,3)*.44*(1-d),a.y+=(l.y+u*E5.y-i.y)*(.062+.21*d)-Y(t,0,5)*.49*(1-d),a.z+=(l.z+u*.5-i.z)*(.061+.21*d)+Y(r,-2,2)*.42*(1-d),i.add(a)}for(let e=0;e<16;e++){for(let e=1;e<c;e++)a.addVectors(o[e-1],o[e+1]).multiplyScalar(.5),o[e].lerp(a,.12);for(let t=0;t<c;t++){let n=e%2?c-1-t:t,r=o[n],i=o[n+1];a.subVectors(i,r),a.multiplyScalar((1-this.lengths[n]/Math.max(.001,a.length()))*(n===0||n===c-1?1:.5)),n>0&&r.add(a),n<c-1&&i.sub(a)}if(this.moving)for(let e=1;e<c;e++){let t=o[e],n=Math.abs(t.x);if(n<51){let e=w5.y+E5.y*s,r=w5.z+.5*s,i=Math.sqrt(Math.max(0,378**2-(t.z-r)**2));t.y=Math.max(t.y,e+i-1.6*Math.max(0,n-32))}}}}},vC=(e,t,n)=>new G(e,t,n),yC=class{lead;pullFront=0;pullRear=0;get pull(){return Math.max(this.pullFront,this.pullRear)}spin=0;spinRear=0;crank=0;constructor(e=1){this.lead=e,e<0&&(this.crank=Math.PI)}roll=0;sway=0;heave=0;tuck=0;tuckRate=0;pumping=!1;press=0;lastTick=0;lastTurn=0;front=new _C([vC(-144.19,-348.81,-607.42),vC(-118,-358,-641),vC(-106,-382,-701),vC(-91,-418,-753),vC(-77,-468,-776),vC(-80,-523,-768),i7],!0);rear=new _C([vC(144.19,-348.81,-607.42),vC(109,-360,-627),vC(53,-383,-626),vC(-10,-394,-621),vC(-42,-412,-612),t7(552).add(vC(-26,0,0))],!1);step(e,t){e.ending&&(t=e.ending.control);let n=Math.max(t.brake,t.front??0),r=Math.max(t.brake,t.rear??0);if(this.pullFront+=(n-this.pullFront)*(n>this.pullFront?.27:.2),this.pullRear+=(r-this.pullRear)*(r>this.pullRear?.27:.2),this.pumping=(!!t.pump||e.pumping)&&e.state===`riding`&&!e.flight,this.press+=(+!!this.pumping-this.press)*.31,e.tick+e.after===this.lastTick)return;this.lastTick=e.tick+e.after;let i=e.flight?H.smoothstep(e.timeInAir,.035,.23)*H.smoothstep(e.contactIn,.13,.42):0;this.tuckRate+=((i-this.tuck)*400-40*this.tuckRate)*q,this.tuck+=this.tuckRate*q;let a=(e.front.load+e.rear.load)/lb,o=e.forkTurn,s=(o-this.lastTurn)*54+e.lean;this.lastTurn=o;let c=-this.pull-e.pitch+.28*e.omega,l=(e.front.compression-e.front.sag)*1e3;this.front.update(l,a,s,c),this.rear.update(0,a,s,c),this.spin+=e.front.spin/.346*q,this.spinRear+=e.rear.spin/.346*q;let u=(e.flight?0:e.cranking)*Math.min(1,a)*Math.min(1,e.speed/4)*(1-this.pullRear);this.crank=e.crank+(this.lead<0?Math.PI:0);let d=this.crank;this.roll+=(.022*Math.sin(d)*u-this.roll)*.13,this.sway+=(Math.sin(d)*.009*u-.031*e.lean*e.finishBlend-this.sway)*.15,this.heave+=(.004*u*Math.sin(d*2)-this.heave)*.36}},bC={thermal:`vec3(.017,.017,.021)`,sleeve:`vec3(.66,.59,.48)`,canvas:`vec3(.14,.064,.029)`,worn:`vec3(.31,.17,.082)`,jersey:0xe3d6c1,binding:0xc9baa1,suede:2433832,sole:0xeddfc9};function xC(){let e=g5.full?2:g5.slack<.5?4:6,t=Math.ceil(144/e),n=Math.ceil(128/e),r=Math.ceil(236/e),i=t*n,a=new Float32Array(i*r).fill(60);function o(o,s,c=4,l=1){let[u,d,f,p]=o,m=s[0]-u,h=(s[1]-d)/l,g=s[2]-f,_=m*m+h*h+g*g||1,v=Math.max(p,s[3])+c+5,y=(t,n,r)=>[Math.max(0,Math.floor((Math.min(o[t],s[t])-v+n)/e)),Math.min(r,Math.ceil((Math.max(o[t],s[t])+v+n)/e))],[b,x]=y(0,72,t),[S,C]=y(1,52,n),[w,T]=y(2,94,r);for(let n=w;n<T;n++)for(let r=S;r<C;r++)for(let o=b;o<x;o++){let v=o+t*r+i*n,y=o*e-72-u,b=(r*e-52-d)/l,x=n*e-94-f,S=Math.max(0,Math.min(1,(y*m+b*h+x*g)/_)),C=Math.sqrt((y-S*m)**2+(b-S*h)**2+(x-S*g)**2)-p-(s[3]-p)*S,w=a[v],T=Math.max(0,c-Math.abs(C-w));a[v]=Math.min(w,C)-T*T/(4*c)}}function s(e,t=3,n=1){for(let r=1;r<e.length;r++)o(e[r-1],e[r],t,n)}s([[16,9,101,28],[11,14,76,27],[6,19,45,32]],9,.66),o([-21,20,33,21],[21,20,32,20],9,.71),o([-12,17,54,20],[-28,13,28,17],8,.77),s([[-22,14,41,16],[-36,5,28,13],[-43,-9,21,11.8],[-44,-20,8,11],[-40,-25,-9,9.3],[-32,-22,-19,8.4]],6);for(let e=0;e<4;e++){let t=[-31,-9,12,31][e],n=[31,35,32,26][e],r=[4,-1,4,10][e],i=[10.8,11.4,10.6,9.35][e];s([[t*.64+6,25,53,i+2.6],[t*.86+2,n-2,21,i+1.55],[t,n,r,i]],7),e&&s([[t,n,r,i],[t-1,23-e*1.6,-17+e,i*.89],[t-2,11,-24,i*.92],[t-3,-5,-26,i*.8],[t-4,-21,-16,i*.79],[t-6,-24,5-e*2,i*.76]],2.9)}let c=gC(0);s([[-31,31,4,10.8],[-34,29,-14,9.6],[-38,24,-33,9.5],[c.x+2,16,c.z+6,8.6],[c.x,c.y+12,c.z-4,8.1],[c.x-1,c.y+5,c.z-11,7.6]],3.6);let l=[1,t,i],u=new Int32Array(a.length),d=[],f=[];for(let o=1;o<r-1;o++)for(let r=1;r<n-1;r++)for(let n=1;n<t-1;n++){let s=n+r*t+o*i,c=a[s]<0,p=0;for(let e=1;e<8;e++)a[s+(e&1)+(e>>1&1)*t+(e>>2)*i]<0!==c&&(p|=1<<e);if(!p)continue;let m=0,h=0,g=0,_=0;for(let e=0;e<3;e++){let n=1<<e;for(let r=0;r<8;r++){if(r&n)continue;let o=s+(r&1)+(r>>1&1)*t+(r>>2)*i,c=a[o],u=a[o+l[e]];if(c<0==u<0)continue;let d=c/(c-u);m+=(r&1)+(e===0?d:0),h+=(r>>1&1)+(e===1?d:0),g+=(r>>2)+(e===2?d:0),_++}}let v=u[s]=d.length/3;d.push((n+m/_)*e-72,(r+h/_)*e-52,(o+g/_)*e-94);for(let e=0;e<3;e++){if(!(p&1<<(1<<e)))continue;let t=l[(e+1)%3],n=l[(e+2)%3],r=u[s-t],i=u[s-t-n],a=u[s-n];c?f.push(v,r,i,v,i,a):f.push(v,a,i,v,i,r)}}let p=new rs;p.setIndex(f);let m=new go(d,3);p.setAttribute(`position`,m),p.computeVertexNormals();let h=m.clone(),g=m.clone(),_=gC(1).sub(c);for(let e=0;e<m.count;e++){let t=m.getX(e),n=m.getY(e),r=m.getZ(e),i=1-H.smoothstep(t,-26,-19),a=i*H.smoothstep(-r,3,56),o=Math.sin(Math.PI*a);h.setXYZ(e,t+a*_.x-3*o,n+a*_.y+3*o,r+a*_.z-2*o);let s=H.smoothstep,c=Math.atan2(-r,n);c<0&&n<0&&(c+=Math.PI*2);let l=(1-i)*(1-s(r,8,19))*s(c,0,.84),u=c*25;g.setXYZ(e,t+l*(t-9)*.13-i*6*s(-n,0,20),n+l*(Math.hypot(n,r)-n+4-.12*u)+a*(22-n),r+l*(-u-r)-a*4)}let v=new rs;v.setIndex(p.index),v.setAttribute(`position`,h),v.computeVertexNormals();let y=new rs;return y.setIndex(p.index),y.setAttribute(`position`,g),y.computeVertexNormals(),p.morphAttributes.position=[h,g],p.morphAttributes.normal=[v.getAttribute(`normal`),y.getAttribute(`normal`)],p}var SC=`
  uniform vec3 cuff,first,second,axis;uniform vec2 reach;uniform mat3 aim;
  vec3 armTurn(vec3 p,float a){ return p*cos(a)+cross(axis,p)*sin(a)+axis*dot(axis,p)*(1.-cos(a)); }
  vec4 armAt(float f){
    float along=f*(reach.x+reach.y),r=72.;
    float t=clamp((along-reach.x+r)/(2.*r),0.,1.);
    vec3 p=cuff+first*min(along,reach.x-r)+(first*(t-.5*t*t)+second*.5*t*t)*2.*r+second*max(0.,along-reach.x-r);
    return vec4(p,t);
  }
`;function CC(e){let t=h5(0xffffff,0,.8);return t.customProgramCacheKey=()=>e?`jersey`:`glove`,t.onBeforeCompile=t=>{e?(Object.assign(t.uniforms,e),t.vertexShader=SC+t.vertexShader.replace(`#include <beginnormal_vertex>`,`
        float armPart=(position.z-88.)/330.;
        vec4 armPath=armAt(min(armPart,1.));
        float armBend=armPath.w*acos(clamp(dot(first,second),-1.,1.));
        vec3 objectNormal=armTurn(aim*normal,armBend);
      `).replace(`#include <begin_vertex>`,`
        // Rings past the shoulder close the end, measured from its centre.
        vec3 armCentre=vec3(14.+96.*min(armPart,1.),12.-87.*min(armPart,1.),min(position.z,418.));
        vec3 transformed=armPath.xyz+armTurn(aim*(position-armCentre),armBend);
      `),t.vertexShader=`centroid varying vec3 panelPoint;
`+t.vertexShader.replace(`vec3 transformed=`,`panelPoint=position;vec3 transformed=`)):t.vertexShader=`centroid varying vec3 panelPoint;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
panelPoint=position;`),t.fragmentShader=`centroid varying vec3 panelPoint;
`+t.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      vec3 p=panelPoint;
      float x=p.x,y=p.y,z=p.z;
      vec3 ink=vec3(.012,.017,.024), orange=vec3(.7,.058,.009), bone=vec3(.82,.78,.62);
      float t=z*.93+x*.31;
      vec3 cloth=ink;
      ${e?`
        cloth=mix(${bC.thermal},${bC.sleeve},smoothstep(315.,318.,t));
        if(t<135.) cloth=ink;
        if(t>310. && t<315.) cloth*=.56;
        if(abs(t-128.)<.85 && fract(x*.24)>.4) cloth=vec3(.22);
      `:`
        // Woven back, reinforced palm and rolled edge binding in glove space.
        float panel=y-14.-.29*abs(x-1.)-.15*max(0.,z-40.);
        float seam=z+.26*x-62.+.008*x*x;
        float back=min(panel,-seam);
        vec3 suede=vec3(.029,.033,.036);
        cloth=mix(ink,suede,smoothstep(-6.,16.,y));
        float stripe=z+.35*x;
        vec3 textile=mix(vec3(.44,.044,.009),vec3(.86,.137,.016),smoothstep(23.,44.,y));
        textile*=.84+.16*smoothstep(-2.,4.,back);
        float side=min(36.-abs(x-.1*z),stripe-9.);
        float boundary=min(back,side);
        cloth=mix(cloth,textile,smoothstep(-.8,.8,boundary));
        if(abs(boundary-2.)<.55) cloth*=.44;
        if(y>14. && abs(seam+4.)<.58 && fract(x*.205)>.44) cloth=mix(cloth,bone,.52);
        // Knuckle reinforcement and individual flex grooves.
        if(z<16. && x> -21. && y>8.) {
          float f=mod(x+19.5,20.5)-10.25;
          float pad=min(8.-abs(f),7.-abs(z-4.)-.24*abs(f));
          float rib=.5+.5*cos(z*1.56);
          cloth=mix(cloth,ink*(1.8+1.25*rib),smoothstep(-1.,1.,pad));
          if(abs(z-11.)<.7 && abs(f)<6.) cloth=orange;
        }
        if(x< -21. && z<2. && y>4.) {
          cloth=mix(ink,orange,smoothstep(-44.,-40.,z));
          if(abs(z+31.)<1.6 || abs(z+37.)<1.1) cloth=bone;
        }
        if(y>27. && z>19. && z<42.) {
          float u=x+.46*z-15.;
          float symbol=min(6.5-abs(z-31.),min(16.-abs(u),2.65-abs(mod(u+4.,8.)-4.)));
          cloth=mix(cloth,bone,smoothstep(-.55,.55,symbol));
        }
        if(y>14. && seam>1.) {
          float strap=abs(z+.18*x-78.);
          cloth=mix(ink,vec3(.046,.052,.059),1.-smoothstep(8.,10.,strap));
          if(strap<3. && abs(x-10.)<12.) cloth=orange;
        }
        cloth*=.47+.53*smoothstep(-12.,36.,y);
      `}
      float fade=1.-smoothstep(.42,1.9,max(length(dFdx(p)),length(dFdy(p))));
      float weave=sin((x+y*.52+z)*1.7)*cos((x-z)*1.7);
      diffuseColor.rgb*=cloth*(.96+.045*weave*fade);
    `)},t}function wC(){let e=new rs,t=[],n=[],r=!g5.full&&g5.slack>.5,i=r?24:36,a=r?76:108;for(let e=0;e<=a;e++){let r=e/a,o=88+r*330;for(let a=0;a<i;a++){let s=a*2*Math.PI/i,c=Math.sin(o*.29+Math.sin(3*s+o*.09)*1.5)+.6*Math.cos(.19*o+2*s),l=(e,t)=>Math.exp(-(((r-e)/t)**2)),u=31+H.smoothstep(o,109,128)*(6+1.6*c)+15*l(.29,.145)+21*l(.665,.162)+44*l(.946,.17);if(t.push(14+r*96+u*Math.cos(s),12-r*87+(.91+.14*l(.66,.16))*u*Math.sin(s),o),!e)continue;let d=e*i+a,f=e*i+(a+1)%i;n.push(d-i,f-i,d,d,f-i,f)}}for(let e=1;e<i-1;e++)n.push(0,e+1,e);let o=a*i,s=t.slice(o*3);for(let e=1;e<=6;e++){let r=e*Math.PI/12;for(let o=0;o<i;o++){t.push(110+(s[o*3]-110)*Math.cos(r),-75+(s[o*3+1]+75)*Math.cos(r),418+66*Math.sin(r));let c=(a+e)*i+o,l=(a+e)*i+(o+1)%i;n.push(c-i,l-i,c,c,l-i,l)}}return e.setIndex(n),e.setAttribute(`position`,new go(t,3)),e.computeVertexNormals(),e}function TC(){let e=xC(),t=wC(),n=CC();return r=>{let i={cuff:{value:new G(14,12,88)},first:{value:new G},second:{value:new G},axis:{value:new G(1,0,0)},reach:{value:new U(270,340)},aim:{value:new Tn}},a=y5(r,t,CC(i)),o=y5(r,e,n);a.name=`sleeve`,a.frustumCulled=!1;let s=new G(96,-87,330).normalize(),c=i.first.value,l=i.second.value,u=new G,d=new G,f=new W,p=new vr;return{reach:e=>{r.worldToLocal(u.copy(e.elbow)),r.worldToLocal(d.copy(e.shoulder)),c.subVectors(u,i.cuff.value),l.subVectors(d,u),i.reach.value.set(c.length(),l.length()),c.normalize(),l.normalize(),i.axis.value.crossVectors(c,l),i.axis.value.lengthSq()<1e-8&&i.axis.value.set(1,0,0),i.axis.value.normalize(),i.aim.value.setFromMatrix4(p.makeRotationFromQuaternion(f.setFromUnitVectors(s,c)))},squeeze:(e,t=0)=>{o.morphTargetInfluences[0]=e*(1-t),o.morphTargetInfluences[1]=t}}}}var EC={0:[68,`M18 0H50L68 18V82L50 100H18L0 82V18Z`],D:[70,`M0 0H46L70 24V76L46 100H0Z`],A:[84,`M0 100L36 0H48L84 100M12 69H72`],Y:[80,`M0 0L40 52V100M40 52L80 0`],S:[68,`M68 0H0V50H68V100H0`],C:[68,`M68 0H0V100H68`],H:[70,`M0 0V100M0 50H70M70 0V100`],R:[70,`M0 100V0H54L70 15V43L54 58H0M38 58 70 100`],E:[64,`M64 0H0V100H64M0 50H54`],F:[64,`M64 0H0V100M0 50H54`],"-":[46,`M0 50H46`]},ew=27,tw=44,nw=e=>[...e].reduce((e,t)=>e+EC[t][0]+tw,-44);function rw(e,t){e.save(),e.lineWidth=ew,e.lineJoin=`miter`,e.miterLimit=3;let n=0;for(let r of t){let[t,i]=EC[r];e.save(),e.translate(n,0),e.stroke(new Path2D(i)),e.restore(),n+=t+tw}let r=n-tw+ew/2;e.clearRect(-27,70,r+54,8),e.translate(r+24,0),e.fill(new Path2D(`M0 112V96Q74 92 100 14L112 22V112ZM250 112V96Q176 92 150 14L138 22V112Z`)),e.restore()}var iw=h5(2632496,.56,.36),aw=h5(1250584,0,.79),ow=h5(0xbabbb9,.84,.29),sw=h5(5856096,.76,.35),cw=new tp({color:0xffdb14,metalness:.18,roughness:.36,clearcoat:.6,clearcoatRoughness:.24});cw.onBeforeCompile=e=>{e.vertexShader=`varying vec3 enamel;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 enamel=position;`),e.fragmentShader=`
    varying vec3 enamel;
    float spatter(vec3 p,float seed){
      vec3 cell=floor(p);
      vec3 n=fract((cell+seed)*vec3(.1031,.1030,.0973));
      n+=dot(n,n.yzx+33.33);
      vec3 r=fract((n.xxy+n.yxx)*n.zyx);
      vec3 delta=fract(p)-(.22+.56*r);
      float rad=.127+.173*fract(dot(r,vec3(19.2,9.3,1.8)));
      float aa=clamp(.53*length(fwidth(p)),.01,.35);
      return (1.-smoothstep(rad-aa,rad+aa,length(delta)))*(1.-smoothstep(.42,.85,aa*2.));
    }
  `+e.fragmentShader.replace(`#include <color_fragment>`,`
    #include <color_fragment>
    float fleck=max(spatter(enamel/8.,.51),spatter(enamel/3.2,6.17));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.004),fleck);
  `)};function lw(e,t,n=!1){let r=new xi;r.name=`wheel`,r.position.copy(t),e.add(r);let i=(e,t,n,i=0)=>y5(r,new gf(e,t,_5(t,t>10?24:8),_5(e,128)),n,Z(i)).rotation.y=Math.PI/2;i(314,30,h5(2301726,0,.89)),i(281,15,iw),i(279,11,sw);for(let e of[-1,1]){i(310,1.3,h5(5854285,0,.89),e*29),i(296,1.7,aw,e*24),i(285,1.1,sw,e*14.7);for(let t=0;t<16;t++){let n=(t+(e===1?.5:0))*Math.PI/8,i=n+(t%2?.84:-.84),a=Z(0,269*Math.cos(n),269*Math.sin(n));Q(r,Z(e*35,18*Math.cos(i),18*Math.sin(i)),a,.99,sw,.99,6),Q(r,a.clone().multiplyScalar(.976),a,1.8,ow,1.8,6)}}Q(r,Z(0,0,247),Z(0,0,272),3,aw),Q(r,Z(0,0,242),Z(0,0,250),4,iw),Q(r,Z(0,0,265),Z(0,0,268),5,ow,5,6);let a=n?-54:-43,o=y5(r,new ff(67,80,_5(80,96)),ow,Z(a));o.rotation.y=Math.PI/2,ow.side=2;for(let e=0;e<6;e++){let t=e*Math.PI/3,n=(e,n,r=a)=>Z(r,e*Math.cos(t+n),e*Math.sin(t+n));Q(r,n(18,0),n(71,.46),3.7,sw,4.7,8),Q(r,n(18,0,a-3),n(18,0,a+3),3.7,ow,3.7,6);for(let e=0;e<5;e++)Q(r,n(73,e*.209,a-.3),n(73,e*.209,a+.3),2.6,iw,2.6,8)}Q(r,Z(a-1),Z(a+1),22,sw),S5(r);let s=new al(new wl(8,2.6,10),h5(2630946,0,.91),730),c=s.geometry.index.array;s.geometry.setIndex([...c.slice(0,18),...c.slice(24)]);let l=new bi;for(let e=0;e<s.count;e++){let t=e%5-2,n=(Math.floor(e/5)+.37*Math.abs(t))*Math.PI/73,r=314+Math.sqrt(900-(t*9)**2)+.32;l.position.set(9*t,r*Math.cos(n),r*Math.sin(n)),l.rotation.set(n,.19*t,-.31*t),l.updateMatrix(),s.setMatrixAt(e,l.matrix)}return r.add(s),r}var uw=$(0,-24,700),dw=$(0,265,771);function fw(e){let t=new xi;t.name=`cranks`,t.position.copy(uw),e.add(t);let n=[],r=(t,n,r,i,a,o=32)=>Q(e,t.clone().add(Z(n)),t.clone().add(Z(r)),i,a,i,o);r(uw,-41,41,23,cw),r(uw,-48,48,18,iw),r(a7,-67,67,13,iw);for(let e of[-1,1]){r(a7,e*30,e*38,21,iw),r(a7,e*67,e*81,10,sw,6),r(a7,e*81,e*84,5,ow);let i=(e,n,r,i,a=32,o=Z())=>Q(t,o.clone().add(Z(e)),o.clone().add(Z(n)),r,i,r,a);i(e*46,e*79,10,sw),i(e*72,e*79,7,ow,6);let a=$(e*72,-24,700-165*e);a.sub(uw),y5(t,x5([Z(68*e),$(e*70,-24,700-45*e).sub(uw),a],[16,12,11],20,16),iw),i(-9*e,115*e,7,sw,32,a);let o=new xi;o.position.copy(a),o.rotation.x=C5,t.add(o),o.name=e<0?`pedalLeft`:`pedalRight`,n[e<0?0:1]=o;for(let t of[-43,0,43])b5(o,Z(e*65,0,t),101,15,12,4,iw);for(let t of[19,65,111]){b5(o,Z(e*t),11,14,92,3,iw);for(let n of[-43,43])Q(o,Z(e*t,-10,n),Z(e*t,10,n),2,ow)}S5(o)}r(a7,44,55,23,sw);let i=y5(t,new ff(43,56,_5(56,64)),iw,Z(52));i.rotation.y=Math.PI/2,iw.side=2;for(let e=0;e<5;e++){let n=2*Math.PI*e/5;Q(t,Z(52),Z(52,47*Math.cos(n),47*Math.sin(n)),7,iw)}let a=(t,n,r,i)=>{for(let a=0;a<i;a++){let o=r+Math.PI*a/i,s=b5(e,t.clone().add(Z(52,n*Math.cos(o),n*Math.sin(o))),7,7,13,1.5,sw);s.rotation.x=o}};a(uw,57,Math.PI,14),a(a7,24,0,6);for(let t of[-1,1]){let n=uw.clone().add(Z(52,t*57)),r=a7.clone().add(Z(52,t*24));Q(e,n,r,3.3,iw);for(let t=0;t<=30;t++)Q(e,n.clone().lerp(r,t/31),n.clone().lerp(r,(t+.83)/31),4,sw,4,6)}return S5(t),{cranks:t,pedals:n}}function pw(){if(typeof document>`u`)return cw;let e=cw.clone(),t=document.createElement(`canvas`);t.width=2048,t.height=768;let n=t.getContext(`2d`);n.fillStyle=n.strokeStyle=`#111216`;let r=`CRASH-FREE`,i=1.4;for(let e of[-1,1])n.save(),n.translate(1024,384-e*192),n.scale(-e,e),n.scale(i,i),n.translate(-(nw(r)+286)/2,-50),rw(n,r),n.restore();return n.globalCompositeOperation=`destination-over`,n.fillStyle=`white`,n.fillRect(0,0,2048,768),e.onBeforeCompile=cw.onBeforeCompile,e.map=new bl(t),e.map.colorSpace=_t,e.map.anisotropy=8,e.map.wrapT=l,e}function mw(e){let t=$(0,287,801);b5(e,t,26,13,16,3,iw).rotation.x=.45,Q(e,t.clone().add(Z(-15)),t.clone().add(Z(15)),4.5,sw),Q(e,t.clone().add(Z(15)),t.clone().add(Z(16)),2.6,aw,2.6,6)}function hw(e){Q(e,t7(480),t7(599),34,cw,26),Q(e,t7(599),t7(605),27,iw,24),y5(e,x5([t7(573),$(0,490,300),$(0,416,454),$(0,305,685),dw],[27,25,23,22,22],52,32,.94),cw);let t=x5([t7(511),$(0,377,301),$(0,242,423),$(0,34,632),uw],[33,32,31,29,27],48,48,1.1).toNonIndexed(),n=t.attributes.uv,r=t.attributes.position,i=t7(511),a=uw.clone().sub(i);for(let e=0;e<r.count;e++){let t=Z().fromBufferAttribute(r,e).sub(i).dot(a)/a.lengthSq();n.setX(e,t)}for(let e=0;e<r.count;e+=3)if(Math.max(n.getY(e),n.getY(e+1),n.getY(e+2))>.95)for(let t=e;t<e+3;t++)n.getY(t)===0&&n.setY(t,1);y5(e,t,pw()),y5(e,x5([uw,$(0,85,711),$(0,172,736),dw,$(0,285,779)],[19,17,16,16,16],40,24),cw);for(let t of[-1,1]){let n=$(t*70,0,1090);y5(e,x5([$(t*24,-24,700),$(t*35,-23,765),$(t*51,-13,893),n],[14,11,11,10],32,20,1.4),cw),y5(e,x5([$(9*t,250,766),$(t*43,216,813),$(t*55,137,919),n],[14,12,11,10],32,20,1.28),cw),Q(e,$(t*66,0,1090),$(t*75,0,1090),16,cw),Q(e,$(t*67,8,1077),$(t*75,8,1077),14,cw)}b5(e,$(-58,55,1040),23,32,52,7,iw).rotation.x=.88,Q(e,t7(552).add(Z(-23)),t7(552).add(Z(-32)),6,aw,4),y5(e,x5([$(-58,-9,883),$(-63,-5,940),$(-68,21,987),$(-67,47,1040)],[2.65],32,10),aw),Q(e,$(0,281,778),$(0,294,783),19,iw),mw(e),Q(e,$(0,287,781),$(0,351,805),13.6,iw);for(let t of[-1,1])y5(e,x5([$(10*t,441,704),$(19*t,364,765),$(19*t,332,834),$(37*t,339,869)],[4],26,10),sw);y5(e,x5([$(0,449,667),$(0,448,683),$(0,409,770),$(0,369,851),$(0,365,891),$(0,369,908),$(0,372,918)],[0,25,37,63,57,38,0],56,32,.4),aw);let o=fw(e);return S5(e),o}var gw=class{spans=0;parts=new Float64Array;fit(e){let t=e.length-1;this.spans=t,this.parts.length<t*12&&(this.parts=new Float64Array(t*12));for(let n=0;n<t;n++){let r=e[n],i=e[n+1],a=n?e[n-1]:void 0,o=n<t-1?e[n+2]:void 0,s=a?a.x:2*r.x-i.x,c=a?a.y:2*r.y-i.y,l=a?a.z:2*r.z-i.z,u=o?o.x:2*i.x-r.x,d=o?o.y:2*i.y-r.y,f=o?o.z:2*i.z-r.z,p=((s-r.x)**2+(c-r.y)**2+(l-r.z)**2)**.25,m=((r.x-i.x)**2+(r.y-i.y)**2+(r.z-i.z)**2)**.25,h=((i.x-u)**2+(i.y-d)**2+(i.z-f)**2)**.25;m<1e-4&&(m=1),p<1e-4&&(p=m),h<1e-4&&(h=m),this.span(n*12,s,r.x,i.x,u,p,m,h),this.span(n*12+4,c,r.y,i.y,d,p,m,h),this.span(n*12+8,l,r.z,i.z,f,p,m,h)}}span(e,t,n,r,i,a,o,s){let c=((n-t)/a-(r-t)/(a+o)+(r-n)/o)*o,l=((r-n)/o-(i-n)/(o+s)+(i-r)/s)*o;this.parts[e]=n,this.parts[e+1]=c,this.parts[e+2]=-3*n+3*r-2*c-l,this.parts[e+3]=2*n-2*r+c+l}at(e,t,n){let r=e*this.spans,i=Math.min(this.spans-1,Math.floor(r)),a=r-i,o=i*12,s=this.parts;t.set(s[o]+a*(s[o+1]+a*(s[o+2]+a*s[o+3])),s[o+4]+a*(s[o+5]+a*(s[o+6]+a*s[o+7])),s[o+8]+a*(s[o+9]+a*(s[o+10]+a*s[o+11]))),n?.set(s[o+1]+a*(2*s[o+2]+3*a*s[o+3]),s[o+5]+a*(2*s[o+6]+3*a*s[o+7]),s[o+9]+a*(2*s[o+10]+3*a*s[o+11])).normalize()}},_w=new Map;function vw(e){let t=_w.get(e);return t||(t=new ep({vertexColors:!0,side:e,roughness:1,metalness:1}),t.onBeforeCompile=e=>{e.vertexShader=`attribute vec2 finish;varying vec2 surface;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
surface=finish;`),e.fragmentShader=`varying vec2 surface;
`+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor*=surface.x;`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor*=surface.y;`)},t.customProgramCacheKey=()=>`fused`,_w.set(e,t),t)}var yw=e=>e.type===`MeshStandardMaterial`&&!Object.hasOwn(e,`onBeforeCompile`)&&!e.map&&!e.bumpMap&&!e.transparent&&!e.vertexColors;function bw(e){let t=new Map,n=[],r=[],i=(e,a)=>{for(let o of e.children){o.updateMatrix();let e=a.clone().multiply(o.matrix);if(!(o instanceof oc)){o.name?r.push(o):i(o,e);continue}if(o instanceof al||o.morphTargetInfluences||!o.frustumCulled||o.name||o.children.length||!yw(o.material))continue;let{color:s,roughness:c,metalness:l,side:u}=o.material,d=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();for(let e of Object.keys(d.attributes))e!==`position`&&e!==`normal`&&d.deleteAttribute(e);d.applyMatrix4(e);let f=d.attributes.position.count,p=new Float32Array(f*3),m=new Float32Array(f*2);for(let e=0;e<f;e++)s.toArray(p,e*3),m[e*2]=c,m[e*2+1]=l;if(e.determinant()<0)for(let e of[d.attributes.position,d.attributes.normal])for(let t=0;t<f;t+=3)for(let n=0;n<3;n++){let r=e.array[t*3+3+n];e.array[t*3+3+n]=e.array[t*3+6+n],e.array[t*3+6+n]=r}d.setAttribute(`color`,new po(p,3)),d.setAttribute(`finish`,new po(m,2)),t.has(u)||t.set(u,[]),t.get(u).push(d),n.push(o)}};i(e,new vr);for(let e of n)e.removeFromParent(),e.geometry.dispose();for(let[n,r]of t)e.add(new oc(p5(r),vw(n)));r.forEach(bw)}var xw=new W().setFromAxisAngle(new G(1,0,0),-C5),Sw=t7(599).sub(w5.clone().lerp(a7,.5)).multiplyScalar(.001).applyQuaternion(xw),Cw=E5.clone().applyQuaternion(xw),ww=new W,Tw=new G;function Ew(e,t,n,r,i,a,o){let s=t.lift(n);if(!s)return;let c=n===t.clearanceSide,l=r!==t.clearanceSide,u=Math.abs(t.angle),d=c?0:Math.sin(Math.min(Math.PI,u*3.2)),f=c?1-H.smoothstep(u,.54,1.55):H.smoothstep(u,4.1,5.35),p=H.smoothstep(s,0,c?.96:.76),m=c?.18*Math.sin(s*Math.PI)*f:0;e.addScaledVector(i,n*(.18*s+m)+t.clearanceSide*(.13*d-.04*s)).addScaledVector(a,H.lerp((c?.49:.23)*s,.575*p,f)).addScaledVector(o,s*(l?c?.065:-.2:c?-.23:-.04))}function eT(e,t){!t||Math.abs(t)>=2*Math.PI||(Tw.copy(Sw).applyQuaternion(e.rotation).add(e.position),ww.setFromAxisAngle(Cw,t),e.rotation.multiply(ww),e.position.copy(Sw).applyQuaternion(e.rotation).negate().add(Tw),e.steer+=t)}var tT=new G,nT=new G,rT=new W,iT=new W,aT=new W,oT=new G;function sT(e,t,n){let r=t.tricks.flip,i=t.tricks.turn,a=i.side&&i.phase>0&&i.phase<1;if(Number.isInteger(r)&&!a)return;let o=t.position;nT.set(o.right,t.y+.856,-o.forward),tT.set(Math.cos(t.yaw),0,Math.sin(t.yaw)),a?(oT.set(-Math.sin(t.yaw),0,Math.cos(t.yaw)),rT.setFromAxisAngle(vT,-i.yaw).multiply(aT.setFromAxisAngle(oT,-i.bank)),iT.setFromAxisAngle(vT,-i.yaw-i.lead).multiply(aT.setFromAxisAngle(oT,-.37*i.bank))):(rT.setFromAxisAngle(tT,2*Math.PI*r),iT.copy(rT)),e.tumble.copy(rT);let s=e=>e.sub(nT).applyQuaternion(rT).add(nT);s(e.position),s(e.eye),e.rotation.premultiply(rT),e.gaze.premultiply(iT);for(let e of[`pelvis`,`waist`,`chest`,`neck`,`head`,`eye`,`bars`])s(n[e]);for(let e of[`shoulders`,`elbows`,`wrists`,`hips`,`knees`,`ankles`,`balls`])s(n[e][0]),s(n[e][1]);for(let e of[n.pelvisTurn,n.chestTurn,n.barsTurn,...n.toes])e.premultiply(rT);n.headTurn.premultiply(iT)}var cT=t7(599),lT=new G,uT=new vr,dT=new vr,fT=H.smoothstep;function pT(e){if(e<0)return-pT(-e);let t=.22,n=e<t?e*e/(2*t):e>.78?.78-(1-e)**2/(2*t):e-t/2;return 2*Math.PI*n/.78}function mT(e,t){return e<0?mT(-e,1-t):t?fT(e,.26,.38)*(1-fT(e,.84,1)):fT(e,0,.12)*(1-fT(e,.71,.86))}var hT=[-1,1].map(e=>r7.clone().add(new G(e*311,10,20))),gT=new G,_T=new W,vT=new G(0,1,0),yT=new vr().makeScale(-1,1,1);function bT(e,t){if(e<0)return bT(-e,1-t).premultiply(yT).multiply(yT);if(e<=0||e>=1)return dT.identity();let n=pT(e),r=hT[t],i=t?fT(e,.27,.39)*(1-fT(e,.77,.99)):fT(e,0,.15)*(1-fT(e,.55,.77)),a=t?-Math.min(n,Math.PI*.5):(2*Math.PI-n)*fT(e,.55,.77),o=t?fT(e,.32,.5)*(1-fT(e,.5,.9)):0;return rT.setFromAxisAngle(E5,a),gT.copy(r).sub(cT).applyQuaternion(rT).add(cT),t?(gT.lerp(r,fT(e,.34,.92)),gT.x-=85*o,gT.y+=72*i+134*o,gT.z+=65*i,rT.setFromAxisAngle(E5,a*(1-fT(e,.27,.59)))):(gT.x-=65*i,gT.y-=22*i,gT.z+=225*i),_T.setFromAxisAngle(vT,(t?.32:-.32)*i+.58*o).multiply(rT),lT.copy(r).applyQuaternion(_T).negate().add(gT),dT.makeRotationFromQuaternion(_T).setPosition(lT)}function xT(e){let t=e.map(e=>{let t=e.parent,n=t.parent;t.updateMatrix(),n.updateMatrix();let r=new vr().multiplyMatrices(n.matrix,t.matrix);return{grip:t,rest:r,inverse:r.clone().invert()}});return n=>{for(let r=0;r<e.length;r++){let i=e[r],{grip:a,rest:o,inverse:s}=t[r];i.parent===a&&(!n||Math.abs(n)>=1?(i.position.setScalar(0),i.quaternion.identity()):(rT.setFromAxisAngle(E5,pT(n)),lT.copy(cT).applyQuaternion(rT).negate().add(cT),uT.makeRotationFromQuaternion(rT).setPosition(lT).multiply(bT(n,r)).multiply(o).premultiply(s).decompose(i.position,i.quaternion,i.scale)))}}}var ST=h5(2633012,.63,.36),CT=h5(1317148,.54,.39),wT=h5(790546,.08,.82),TT=h5(0xc3c7c9,.88,.25),ET=h5(2303274,.55,.3),eE=h5(1513755,.49,.33);eE.onBeforeCompile=e=>{e.vertexShader=`varying vec3 barPoint;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
barPoint=position;`),e.fragmentShader=`varying vec3 barPoint;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
    #include <color_fragment>
    float x=barPoint.x,y=barPoint.y+349.,z=barPoint.z+565.;
    float satin=1.+.045*sin(x*2.7)*clamp(1.-fwidth(x),0.,1.);
    diffuseColor.rgb*=satin;
    float mark=x+.62*z;
    if(mark>151. && mark<174. && abs(y-14.)<3.2 && mod(mark,6.)<3.2)
      diffuseColor.rgb=vec3(.71,.71,.67);
  `)};var tE=h5(0xe6e1d3,.25,.5),nE=h5(1579547,.11,.44);function rE(e,t,n,r,i=4){Q(e,Z(t,n-2,r),Z(t,n,r),i+.7,CT),Q(e,Z(t,n,r),Z(t,n+1,r),i,TT,i-.4),Q(e,Z(t,n+1,r),Z(t,n+1.15,r),i*.56,wT,i*.56,6)}function iE(e,t,n,r){let i=[Z(0,-349,-565),Z(49,-349,-565),Z(74,-349,-565),Z(101,-347,-564),Z(137,-344,-561),Z(174,-343,-558),Z(245,-341,-551),Z(311,-339,-545),Z(380,-337,-539)];y5(e,x5(i,[15.9,15.9,15.5,14.4,13.2,12.4,11.1,11.1,11.1],82,32),eE);for(let t of[30,33])Q(e,Z(t,-349,-565),Z(t+.8,-349,-565),16,ST);let a=new xi;a.position.copy(i[7]),a.rotation.set(0,-.091,.028,`YXZ`),e.add(a),Q(a,Z(-65),Z(70),15.6,wT);let o=!g5.full&&g5.slack>.5?24:49,s=o===49?2.6:5.2;for(let e=0;e<o;e++)Q(a,Z(-59+e*s),Z(-59+e*s+s/2.6),16.1,nE,16.3,18);for(let e of[-68,65])Q(a,Z(e),Z(e+6),17,CT),Q(a,Z(e),Z(e+1.4),17.2,ET),rE(a,e+3,17,0,2.4);Q(a,Z(70),Z(74),16,wT,13),Q(a,Z(-101),Z(-89),15.5,CT),b5(a,Z(-99,-3,-23),20,22,44,6,ST),b5(a,Z(-120,-5,-47),67,18,24,7,CT),b5(a,Z(-124,4,-47),52,3,17,1.4,ST),b5(a,Z(-124,6,-47),28,1,7,.4,ST);for(let e of[-145,-103])rE(a,e,6,-47,2.7);rE(a,-95,15,-9,3),Q(a,Z(-152,-5,-47),Z(-164,-5,-47),6,TT,5,6),Q(a,Z(-164,-5,-47),Z(-172,-5,-47),4.8,wT,3.8);let c=new xi;c.name=`blade`,c.position.copy(mC),a.add(c),y5(c,x5([Z(),Z(19,0,-8),Z(37,0,-9),Z(57,0,-6),Z(76,0,-3),Z(90,1,-5),Z(96,2,-10),Z(97,2,-11)],[7,6,5.6,5.2,5,5.3,4,0],32,12,.81),ST),Q(a,mC.clone().add(Z(0,-9,0)),mC.clone().add(Z(0,12,0)),8,ST),rE(a,-120,9,-54),S5(a);let l=new xi;r&&(a.add(l),t.push(l));let u=r?.(l);return u&&n.push(u.reach),(e,t)=>{u?.squeeze(e,t),c.rotation.y=hC(e)}}function aE(e){let t=new xi;t.position.copy(n7),t.rotation.x=T5,Q(t,Z(0,-20),Z(0,20),21.5,CT,20.5,40),b5(t,Z(0,0,-17),41,33,36,6,ST),b5(t,Z(0,0,18),30,36,13,4,CT),b5(t,Z(0,0,24),1.7,35,3,.6,wT);for(let e of[-1,1]){let n=17*e;Q(t,Z(-15,e*9,19),Z(15,e*9,19),5,ST),Q(t,Z(15*e,e*9,19),Z(17*e,e*9,19),4.3,TT),Q(t,Z(17*e,e*9,19),Z(17.2*e,e*9,19),2.3,wT,2.3,6),Q(t,Z(n-6,0,-35),Z(n+6,0,-35),21,CT),b5(t,Z(n,0,-47),12,43,13,4,ST);for(let e of[-16,16])Q(t,Z(n,e,-50),Z(n,e,-54),5.4,CT),Q(t,Z(n,e,-54),Z(n,e,-56),4.3,TT),Q(t,Z(n,e,-56),Z(n,e,-56.1),2.5,wT,2.5,6)}b5(t,Z(0,0,-53),32,18,6,2.5,ST);for(let e=-1;e<=1;e++)b5(t,Z(e*4.8,0,-56),2.4,8,.6,.25,tE).rotation.z=-.42;for(let[e,n,r]of[[20,18,CT],[22,16,ET],[24,14,ST]])Q(t,Z(0,e),Z(0,e+2),n,r,n-1,36);Q(t,Z(0,26),Z(0,28),5,TT,4.5),Q(t,Z(0,28),Z(0,28.2),2.6,wT,2.6,6),t.updateMatrix();for(let n of[...t.children])n.applyMatrix4(t.matrix),e.add(n)}var oE=64,sE=-34,cE=new tp({color:2106155,roughness:.31,metalness:.36,clearcoat:.56,clearcoatRoughness:.22,envMapIntensity:2.1}),lE=h5(2631466,.76,.14);lE.envMapIntensity=2.6;var uE=h5(1268429,.68,.21);uE.envMapIntensity=2;var dE=new tp({color:0xb1b5b9,metalness:.63,roughness:.31,clearcoat:.56,clearcoatRoughness:.23,envMapIntensity:1.75}),fE=h5(1645345,.24,.31);fE.side=2;function pE(e,t){let n=[],r=[],i=[];for(let e=0;e<=30;e++){let a=t*(e/30-.5)*2.57;for(let i of[77,280]){let o=19.5+(i-76)*3.3/208;n.push(...e7(t*(oE+(o+.34)*Math.cos(a)),i,sE+(o+.34)*Math.sin(a)).toArray()),r.push(+(i===77),e/30)}let o=e*2;e&&i.push(o-2,o-1,o,o,o-1,o+1)}let a=new rs;if(a.setAttribute(`position`,new go(n,3)),a.setAttribute(`uv`,new go(r,2)),a.setIndex(i),a.computeVertexNormals(),typeof document>`u`){y5(e,a,fE);return}let o=document.createElement(`canvas`);o.width=1024,o.height=256;let s=o.getContext(`2d`);s.fillStyle=s.strokeStyle=`#101316`;let c=`0DAYS`,l=1.23;s.translate(512-l*(nw(c)+286)/2,128-l*50),s.scale(l,l),rw(s,c);let u=fE.clone();u.map=new bl(o),u.map.anisotropy=8,u.alphaTest=.42,y5(e,a,u)}function mE(e,t,n){let r=n*oE,i=(e,t=sE)=>e7(r,e,t),a=(t,n,r,a,o,s=a,c=40)=>Q(t,i(t===e?n-20:n),i(t===e?r-20:r),a,o,s,c),o=x5([Z(),Z(.4*r,0,-1),Z(.75*r,0,-4),Z(r,0,-6)],[28,26,22,21],28,32,.48);if(o.rotateX(T5),y5(e,o,cE,t7(463)),a(e,444,448,19,cE,22),a(e,448,471,22,cE,21),a(e,471,475,21,cE,18.5),a(e,475,476,17.8,lE,17),a(e,476,477,16,wT),a(e,477,480,15,ST,14.4,12),n>0){a(e,480,484,14.8,uE),a(e,484,486,14.8,uE,12.5),a(e,486,487,10.5,ET,9),a(e,487,488,4.2,ST,3.8),a(e,488,488.3,2.1,wT,2.1,6);for(let t=0;t<8;t++){let n=t*Math.PI/4,r=Z(12.4*Math.cos(n),6.2*Math.sin(n),-10.74*Math.sin(n));Q(e,i(461).add(r),i(465).add(r),3.1,uE,2.2,12)}Q(e,i(466.25).add(Z(10)),i(466.25).add(Z(13)),.65,tE)}else{a(e,480,486,13.8,CT,13,32),a(e,486,488,13,lE,10.6),a(e,488,488.4,5.2,ST,5,6),a(e,488.4,488.6,3.7,wT,3.7,6);for(let t of[-5,5])Q(e,i(468).add(Z(t)),i(468).add(Z(t*1.7)),.56,TT)}a(e,190,446,17.5,lE),n<0&&a(e,431,433,18.3,h5(0xb53818,.12,.58)),a(t,323,329,21.6,wT,18.4),a(t,323,325,22.2,ET,21.4),a(t,316,323,23.1,dE,22.6),a(t,313,316,23.6,ST,23.1),a(t,284,313,22.8,dE,23.6),a(t,76,284,19.5,dE,22.8),a(t,32,76,17.6,dE,19.5),pE(t,n),y5(t,x5([i(62),i(38,-33),i(23,-22),i(10,-6),i(0,0)],[19,18.5,17.5,16,15],24,24),dE),a(t,18,35,17.6,dE,17.8),a(t,13,18,14,CT,17),a(t,8,13,10,n===1?h5(0xc53723,.46,.29):wT);let s=(e,r,i,a,o=i,s=28)=>Q(t,e7(e*n,0),e7(r*n,0),i,a,o,s);s(0,41,12,ST,14),s(35,40,22,ST),s(40,52,10,ET),s(50,81,16,dE,14),s(81,84,11,lE,10),s(84,84.5,5,wT,5,6),n<0&&(s(84,90,8,ST),y5(t,x5([e7(-87,0),e7(-91,1,-17),e7(-91,6,-46),e7(-90,8,-61)],[7,4,5,1.8],22,12,.8),CT))}function hE(e,t){Q(e,t7(451),t7(469),23,cE,30,40),Q(e,t7(469),t7(474),30,cE,31,40),Q(e,t7(474),t7(478),31,ET,32,40),Q(e,t7(478),t7(480),32,wT,32,40);for(let n of[-1,1])mE(e,t,n);y5(t,x5([[-64,287,-34],[-64,308,-20],[-59,336,1],[-48,354,19],[-31,362,26],[0,364,29],[31,362,26],[48,354,19],[59,336,1],[64,308,-20],[64,287,-34]].map(([e,t,n])=>e7(e,t,n)),[18,16,14,13,12,12,12,13,14,16,18],72,28,.58),dE);for(let e of[-1,1])y5(t,x5([e7(64*e,254,-29),e7(64*e,309,-15),e7(56*e,339,9),e7(42*e,356,23)],[8,11,6,3],26,16,.63),dE);let n=i7;b5(t,n,11,14,15,3,ST).rotation.x=T5;let r=e7(-53,57,-56);b5(t,r,23,48,31,7,ST).rotation.x=T5,y5(t,x5([n,e7(-87,265,-39),e7(-83,136,-44),e7(-71,85,-57),r],[2.5],32,10),nE),S5(t)}function gE(e){let t=g5.full?48:36,n=g5.full?8:6,r=x5([Z(),Z(1,0,0)],[2.65],t,n,1,!0),i=y5(e,r,nE);i.frustumCulled=!1;let a=r.attributes.position,o=r.attributes.normal,s=new gw,c=Z(),l=Z(),u=Z(),d=Z(),f=Z();return e=>{s.fit(e),c.set(0,1,0);for(let e=0;e<=t;e++){s.at(e/t,u,d),l.crossVectors(d,c).normalize(),c.crossVectors(l,d).normalize();for(let t=0;t<n;t++){let r=t*Math.PI*2/n;f.copy(c).multiplyScalar(Math.cos(r)).addScaledVector(l,Math.sin(r));let i=e*n+t;o.setXYZ(i,f.x,f.y,f.z),a.setXYZ(i,u.x+f.x*2.65,u.y+f.y*2.65,u.z+f.z*2.65)}}a.needsUpdate=o.needsUpdate=!0}}function _E(e=!0){g5.full=!e,g5.slack=ox()?.9:.33;let t=new xi,n=new xi,r=new xi,i=new xi,a=e?TC():void 0;t.scale.setScalar(.001),t.add(i,n,r),i.name=`frame`,n.name=`body`,r.name=`lowers`;let o=[],s=[],c=r7.clone().sub(Z(0,-349,-565)),l=[-1,1].map(e=>{let t=new xi;t.position.copy(c),t.scale.x=e,n.add(t);let r=iE(t,o,s,a);return S5(t),r});o.forEach((e,t)=>{e.name=t?`handRight`:`handLeft`}),aE(n),hE(n,r);let{cranks:u,pedals:d}=hw(i),f=lw(r,w5),p=lw(t,a7,!0);S5(n);let m=gE(n),h=gE(n),g=Z(),_=t7(599),v=[],y=[],b=xT(o);return e&&bw(t),{bike:t,animate:(e,t,i=0,a=0)=>{let o=pT(a);b(a),n.quaternion.setFromAxisAngle(E5,-i-o),n.position.copy(_).applyQuaternion(n.quaternion).negate().add(_),l[0](e.pullFront,mT(a,0)),l[1](e.pullRear,mT(a,1)),r.quaternion.copy(n.quaternion),r.position.copy(n.position).addScaledVector(E5,t*1e3),f.rotation.x=-e.spin,p.rotation.x=-e.spinRear,u.rotation.x=-e.crank;for(let t of d)t.rotation.x=C5+e.crank;for(let t=0;t<e.front.nodes.length;t++)y[t]??=Z(),y[t].copy(e.front.nodes[t]).addScaledVector(c,1-H.smoothstep(t,0,9));let s=H.smoothstep(t,.025,.077);for(let t=3;t<y.length-3;t++){let n=e.front.nodes;g.addVectors(n[t-2],n[t+2]).add(n[t-1]).add(n[t+1]).multiplyScalar(.25),y[t].lerp(g.addScaledVector(c,1-H.smoothstep(t,0,9)),.79*s)}m(y);let x=Math.sin(i);for(let t=0;t<e.rear.nodes.length;t++){let n=H.smoothstep(t,7,e.rear.nodes.length-1);v[t]??=Z(),v[t].copy(e.rear.nodes[t]).addScaledVector(c,1-H.smoothstep(t,0,9)).sub(_).applyAxisAngle(E5,t===e.rear.nodes.length-1?i+o:x*n).add(_)}h(v)},hands:o,sleeves:s,tire:f,rearWheel:p,pedals:d}}var vE=class{queue=[];held=new Set;pressed=new Set;tapped(e){return this.pressed.has(e)}steering(){let e=0;for(let t of this.held)(t===`KeyA`||t===`ArrowLeft`)&&(e=-1),(t===`KeyD`||t===`ArrowRight`)&&(e=1);return e}record(e,t,n){this.queue.push({code:e,down:t,at:n})}clear(){this.queue.length=0,this.held.clear(),this.pressed.clear()}at(e){for(this.pressed.clear();this.queue.length&&this.queue[0].at<=e+1e-6;){let{code:e,down:t}=this.queue.shift();t?(this.held.add(e),this.pressed.add(e)):this.held.delete(e)}return this.held}},yE=6,bE=4;function xE(e){if(e.flight?.lip)return;let t=J?.bends.find(t=>e.d>t.from-yE&&e.d<t.to+1);if(!t)return;let n=t.radius>0?1:-1;return e.d<t.from-1?{side:n,phase:`soon`}:e.d<t.to-bE?{side:n,phase:`hold`}:ib.some(t=>t>e.d&&t-e.d<8)?void 0:{side:n,phase:`release`}}function SE({side:e,phase:t},n){let r=e>0?`right`:`left`,i=e>0?`D`:`A`;return t===`release`?[{keys:`RELEASE `+i,pad:`CENTER STICK`,thumb:`LET GO`,tilt:`LEVEL OUT`}[n],``]:[r.toUpperCase()+` BEND`,t===`soon`?``:{keys:`Hold `+i,pad:`Hold the stick `+r,thumb:`Slide `+r+` and hold`,tilt:`Tilt `+r}[n]]}var CE={back:.165,neck:.125,collar:.17,upperArm:.345,forearm:.275,hip:.095,thigh:.45,shin:.43,foot:Math.hypot(.105,.115)},wE=(e=0,t=0,n=0)=>new G(e,t,n),TE=()=>[wE(),wE()],EE=[`pelvis`,`waist`,`chest`,`neck`,`head`,`eye`,`bars`],eD=[`shoulders`,`elbows`,`wrists`,`hips`,`knees`,`ankles`,`balls`],tD=[`pelvisTurn`,`chestTurn`,`headTurn`,`barsTurn`],nD=class{pelvis=wE();waist=wE();chest=wE();neck=wE();head=wE();eye=wE();bars=wE();shoulders=TE();elbows=TE();wrists=TE();hips=TE();knees=TE();ankles=TE();balls=TE();pelvisTurn=new W;chestTurn=new W;headTurn=new W;barsTurn=new W;toes=[new W,new W];blend(e,t,n){for(let r of EE)this[r].lerpVectors(e[r],t[r],n);for(let r of tD)this[r].slerpQuaternions(e[r],t[r],n);for(let r=0;r<2;r++){for(let i of eD)this[i][r].lerpVectors(e[i][r],t[i][r],n);this.toes[r].slerpQuaternions(e.toes[r],t.toes[r],n)}return this}},rD=new W().setFromAxisAngle(wE(1),-C5),iD=w5.clone().lerp(a7,.5),aD=$(0,-24,700),oD=[-1,1].map(e=>$(e*72,-24,700-165*e).sub(aD)),sD=[-1,1].map(e=>{let t=wE(14,12,88).applyEuler(new ti(0,-.091,.028,`YXZ`)).add(wE(311,-339,-545));return t.setX(t.x*e).add(r7).sub(wE(0,-349,-565))}),cD=t7(599),lD=wE(0,1,0),uD=wE(1),dD=wE(),fD=wE(),pD=wE(),mD=wE(),hD=wE(),gD=wE(),_D=wE(),vD=wE(),yD=wE(),bD=[0,0],xD=wE(),SD=wE(),CD=wE(),wD=wE(),TD=wE(),ED=wE(),eO=wE(),tO=TE(),nO=TE(),rO=new W,iO=new W,aO=new ti(0,0,0,`YXZ`),oO=new vr,sO=(e,t)=>e>8*t?e:t*Math.log1p(Math.exp(e/t)),cO=H.smoothstep;function lO(e,t,n,r,i,a){let o=dD.subVectors(t,e),s=o.length(),c=r+i-1e-4,l=Math.min(s,c);o.divideScalar(s||1);let u=(r*r-i*i+l*l)/(2*l),d=Math.sqrt(Math.max(0,r*r-u*u));return a.copy(n).addScaledVector(o,-n.dot(o)).normalize().multiplyScalar(d).addScaledVector(o,u).add(e),s>c&&t.copy(e).addScaledVector(o,l),Math.max(0,s-c)}function uO(e,t,n){return xD.copy(n).addScaledVector(t,-n.dot(t)).normalize(),SD.crossVectors(xD,t),e.setFromRotationMatrix(oO.makeBasis(xD,t,SD))}function dO(e,t){if(!t)return p9(e.x,-e.z,!1);let n=E6(e.x,-e.z);return p9(n.x,n.d,!0)}var fO=class{speed;damping;x;rate;constructor(e,t,n){this.speed=t,this.damping=n,this.x=Array(e).fill(0),this.rate=Array(e).fill(0)}set(e,t){this.x[e]=t,this.rate[e]=0}step(e,t){return this.rate[e]+=((t-this.x[e])*this.speed*this.speed-2*this.damping*this.speed*this.rate[e])*q,this.x[e]+=this.rate[e]*q}},pO=class{now=new nD;was=new nD;drawn=new nD;slip=0;fresh=!0;pinch=0;torso=new fO(3,20,.62);hang=new fO(3,12,.66);twist=new fO(6,12,.6);bikeTurn=new W;bikeAt=wE();planted;aside=0;back={lean:0,rate:0,late:!1};reset(){this.fresh=!0,this.planted=void 0,this.back.late=!1}blend(e){return this.drawn.blend(this.was,this.now,e)}onBike(e){return e.multiplyScalar(.001).applyQuaternion(this.bikeTurn).add(this.bikeAt)}step(e,t,n,r){let i=this.was;this.was=this.now,this.now=i,this.slip=0,this.bikeTurn.copy(e.rotation).multiply(rD),this.bikeAt.copy(iD).multiplyScalar(-.001).applyQuaternion(this.bikeTurn).add(e.position);let a=this.now;if(r&&a.blend(r,r,0),rO.setFromAxisAngle(E5,-e.steer-pT(e.bar)),this.onBike(a.bars.copy(r7).sub(cD).applyQuaternion(rO).add(cD)),a.barsTurn.copy(this.bikeTurn).multiply(rO).multiply(iO.copy(rD).invert()),!r){rO.setFromAxisAngle(E5,-e.steer);for(let t=0;t<2;t++)this.onBike(a.wrists[t].copy(sD[t]).applyMatrix4(bT(e.bar,t)).sub(cD).applyQuaternion(rO).add(cD));this.ride(e,t,n),eT(e,t.tricks.tail.angle),sT(e,t,a)}this.fresh&&=(this.was.blend(a,a,0),!1)}ride(e,t,n){let r=this.now,i=gk(t),{fresh:a}=this;this.over=!t.flight&&t.front.lever>.1&&t.front.angle-t.pitch>.2,mD.set(Math.sin(e.facing),0,-Math.cos(e.facing)),hD.set(-mD.z,0,mD.x),gD.set(1,0,0).applyQuaternion(e.rotation),_D.set(0,1,0).applyQuaternion(e.rotation);let o=aO.setFromQuaternion(e.rotation).x;rO.setFromAxisAngle(uD,-n.crank);for(let e=0;e<2;e++)this.onBike(r.balls[e].copy(oD[e]).applyQuaternion(rO).add(aD)),r.balls[e].addScaledVector(gD,e?.062:-.062).addScaledVector(_D,.008),Ew(r.balls[e],t.tricks.tail,e?1:-1,n.lead,hD,lD,mD);vD.lerpVectors(r.balls[0],r.balls[1],.5);let s=_k(t,n.lead)>0?0:1;this.plant(t,i,s);for(let t=0;t<2;t++)tO[t].set(0,.105,.115).applyQuaternion(e.rotation).add(r.balls[t]);let c=(t.front.load+t.rear.load)/9.81;r.headTurn.copy(e.head).multiply(iO.setFromAxisAngle(uD,.3)),r.head.set(0,.02,-.1).applyQuaternion(r.headTurn).negate().add(e.eye);let l=this.hang.x[0],u=l+(Math.PI/2-l)*.55;TD.copy(r.head).addScaledVector(lD,-CE.neck*Math.sin(u)).addScaledVector(mD,-CE.neck*Math.cos(u)).addScaledVector(mD,-.5*t.hipShift),this.within(TD,a),TD.sub(e.position),a&&(this.torso.set(0,TD.x),this.torso.set(1,TD.y),this.torso.set(2,TD.z)),r.neck.set(this.torso.step(0,TD.x),this.torso.step(1,TD.y),this.torso.step(2,TD.z)).add(e.position),dD.subVectors(r.neck,vD);let d=dD.dot(_D)+.4*Math.abs(dD.dot(gD)),f=Y(.78+.3*o+.55*(d-1)-1.2*t.hipShift-.6*Math.min(0,t.stroke)+.12*i,.2,1.3),p=Y(.3+.16*(c-1)+(t.flight?.12:0)-1.4*t.stroke,.05,1);if(a){this.hang.set(1,p);for(let e=0;e<3;e++)this.twist.set(e+3,hD.getComponent(e))}let m=.2+.36*Y(this.hang.step(1,p),0,1),h=CE.back*(1+2*Math.cos(m));eO.set(this.twist.x[3],this.twist.x[4],this.twist.x[5]);let g=.09*i*(s?1:-1),_=this.lean(r,f,h,g,.845,.45);a&&(this.hang.set(0,_),this.hang.set(2,0));let v=Y(this.hang.step(0,_),.05,1.5);yD.subVectors(r.wrists[1],r.wrists[0]).normalize();for(let e=0;e<3;e++){let t=H.lerp(hD.getComponent(e),yD.getComponent(e),.45),n=H.lerp(hD.getComponent(e),gD.getComponent(e),.4);a&&this.twist.set(e,t),ED.setComponent(e,this.twist.step(e,t)),eO.setComponent(e,this.twist.step(e+3,n))}for(let e=0;e<4;e++){if(this.seat(r,v,h,g),this.spine(r),uO(r.chestTurn,this.ribs(r),ED),this.shoulders(r),e===3){this.back.rate=(this.leaned-this.back.lean)/q,this.back.lean=this.leaned;break}for(let e=0;e<2;e++){let t=r.shoulders[e].distanceTo(r.wrists[e]);bD[e]=t-sO(t-.612,.006),nO[e].subVectors(r.shoulders[e],r.neck)}this.pull(r.neck)}r.head.copy(r.neck).addScaledVector(lD,CE.neck*Math.sin(u)).addScaledVector(mD,CE.neck*Math.cos(u)),this.see(r),this.arms(r);let y=this.hang.step(2,a?0:Y(c-1.3,0,1.5));a&&(this.pinch=0),this.pinch+=((e.bar&&Math.abs(e.bar)<1?1:0)-this.pinch)*.27;for(let n=0;n<2;n++){let a=n?1:-1,o=n===s?i:0,c=.03+.25*Y(t.hipShift,-.1,.2)+.12*y*(1-o),l=c-1.5*sO(this.ankle(r,n,c,e.rotation,e.facing,o)-.835,.02);this.ankle(r,n,l,e.rotation,e.facing,o),fD.copy(mD).addScaledVector(hD,a*(.38-.36*this.pinch)),this.slip=Math.max(this.slip,lO(r.hips[n],r.ankles[n],fD,CE.thigh,CE.shin,r.knees[n]));let u=1.7-dD.subVectors(r.knees[n],r.ankles[n]).angleTo(pD.subVectors(r.balls[n],r.ankles[n]));u>-.3&&!o&&(this.ankle(r,n,l-1.15*sO(u,.06),e.rotation,e.facing,0),this.slip=Math.max(this.slip,lO(r.hips[n],r.ankles[n],fD,CE.thigh,CE.shin,r.knees[n])))}}within(e,t){for(let t=0;t<2;t++){pD.subVectors(e,tO[t]);let n=pD.length();e.addScaledVector(pD,-sO(n-1.27,.03)/n)}if(!t){for(let t=0;t<2;t++){nO[t].subVectors(this.was.shoulders[t],this.was.neck);let n=pD.addVectors(e,nO[t]).distanceTo(this.now.wrists[t]);bD[t]=n-sO(n-.588,.02)}this.pull(e)}}pull(e){for(let t=0;t<6;t++)for(let t=0;t<2;t++){fD.subVectors(this.now.wrists[t],e).sub(nO[t]);let n=fD.length();if(n<=bD[t])continue;let r=fD.y*.35;e.addScaledVector(fD.set(fD.x,r,fD.z),(n-bD[t])*n/(fD.x*fD.x+fD.z*fD.z+r*r/.35))}}ankle(e,t,n,r,i,a){let o=t?1:-1,s=e.toes[t];return s.copy(r).multiply(iO.setFromEuler(aO.set(n,-o*.13,0,`YXZ`))),a&&s.slerp(iO.setFromEuler(aO.set(-.5*Math.sin(Math.PI*a),-i-o*.25,0,`YXZ`)),a),e.ankles[t].set(0,.105,.115).applyQuaternion(s).add(e.balls[t]).distanceTo(e.hips[t])}plant(e,t,n){if(t===0){this.planted=void 0;return}if(!this.planted||(e.ending?!e.stopped:!e.gate)){let t=(this.planted??wE()).copy(vD).addScaledVector(hD,(n?1:-1)*.3).addScaledVector(mD,.13),r=(t.x-e.position.right)*Math.cos(e.yaw)+e.x;t.y=e.ending?dO(t,e.curved):p9(r,e.position.forward,e.curved),this.planted=t}let r=this.now.balls[n];fD.copy(this.planted),fD.y+=Math.sin(Math.PI*t)*.12,r.lerp(fD,t)}lean(e,t,n,r,i,a){this.aside=Y(.45*dD.subVectors(vD,e.neck).dot(hD)+r,-.2,.2);let o=Math.sqrt(n*n-this.aside**2),s=dD.copy(eO).normalize().multiplyScalar(CE.hip),c=-1,l=3;for(let t=0;t<2;t++){pD.subVectors(tO[t],e.neck).addScaledVector(hD,-this.aside).addScaledVector(s,t?-1:1);let n=-pD.y,r=-pD.dot(mD),u=Math.hypot(n,r),d=Math.atan2(n,r),f=pD.lengthSq()+o*o,p=Math.acos(Y((f-i*i)/(2*o*u),-1,1)),m=Math.acos(Y((f-a*a)/(2*o*u),-1,1));c+=sO(d-p-c,.03),l-=sO(l-Math.min(d+p,m>0?d-m:3),.03)}return c>l?(c+l)/2:(t=c+sO(t-c,.05),l-sO(l-t,.05))}seat(e,t,n,r){let i=this.leaned=this.settle(this.lean(e,t,n,r,.858,.4)),a=Math.sqrt(n*n-this.aside**2);e.pelvis.copy(e.neck).addScaledVector(hD,this.aside).addScaledVector(lD,-a*Math.sin(i)).addScaledVector(mD,-a*Math.cos(i)),uO(e.pelvisTurn,pD.subVectors(e.neck,e.pelvis).normalize(),eO);for(let t=0;t<2;t++)e.hips[t].copy(xD).multiplyScalar(t?CE.hip:-CE.hip).add(e.pelvis)}leaned=0;over=!1;settle(e){let{lean:t,rate:n}=this.back,r=2.8;if(this.fresh||!this.back.late&&(!this.over||Math.abs(e-t)<=r*.008333333333333333))return e;let i=n+Y(Y((e-t)*22,-2.8,r)-n,-60*q,60*q);return this.back.late=Math.abs(e-t)>.004,this.back.late?t+i*q:e}spine(e){wD.subVectors(e.neck,e.pelvis);let t=wD.length();wD.divideScalar(t);let n=Y((t/CE.back-1)/2,-1,1),r=Math.sqrt(1-n*n);CD.copy(lD).sub(mD),CD.addScaledVector(wD,-CD.dot(wD)).normalize(),e.waist.copy(e.pelvis).addScaledVector(wD,CE.back*n).addScaledVector(CD,CE.back*r),e.chest.copy(e.waist).addScaledVector(wD,CE.back)}ribs(e){return dD.subVectors(e.neck,e.waist).normalize().addScaledVector(wD,1.5).normalize()}shoulders(e){for(let t=0;t<2;t++){let n=t?1:-1;fD.set(0,-.05,-.035).applyQuaternion(e.chestTurn).add(e.neck);let r=.08+.42*cO(fD.distanceTo(e.wrists[t]),.45,.72);e.shoulders[t].set(n*Math.cos(r)*CE.collar,0,-Math.sin(r)*CE.collar).applyQuaternion(e.chestTurn).add(fD)}}arms(e,t=-.2){for(let n=0;n<2;n++)fD.set(n?1:-1,-.42,.12).applyQuaternion(e.chestTurn),fD.y+=t,this.slip=Math.max(this.slip,lO(e.shoulders[n],e.wrists[n],fD,CE.upperArm,CE.forearm,e.elbows[n]))}see(e){e.eye.set(0,.02,-.1).applyQuaternion(e.headTurn).add(e.head)}},mO=()=>new G,hO=mO(),gO=mO(),_O=mO(),vO=mO(),yO=mO(),bO=mO(),xO=mO(),SO=new vr,CO=new W,wO=new W;function TO(e,t,n,r){return{p:e.clone(),old:e.clone(),v:mO().subVectors(e,t).divideScalar(q),mass:n,w:1/n,r,floor:mO(),normal:mO(),hit:!1}}function EO({a:e,b:t,min:n,max:r}){let i=hO.subVectors(t.p,e.p).length();i<1e-8||i>=n&&i<=r||(hO.multiplyScalar((1-(i<n?n:r)/i)/(e.w+t.w)),e.p.addScaledVector(hO,e.w),t.p.addScaledVector(hO,-t.w))}function ek(e,t,n,r,i){let a=gO.subVectors(n.p,e.p).normalize();if(r.addScaledVector(a,-a.dot(r)),r.lengthSq()<.05)return;r.normalize();let o=hO.subVectors(t.p,e.p).dot(r);if(o>=i)return;let s=(i-o)/(t.w+.25*(e.w+n.w));t.p.addScaledVector(r,s*t.w),e.p.addScaledVector(r,-.5*s*e.w),n.p.addScaledVector(r,-.5*s*n.w)}function tk(e,t,n){return t.normalize(),n.addScaledVector(t,-n.dot(t)).normalize(),e.setFromRotationMatrix(SO.makeBasis(n,t,vO.crossVectors(n,t)))}function nk(e,t,n){t.sub(e).setLength(n).add(e)}function rk(e,t,n,r,i){let a=hO.subVectors(t.p,e.p).dot(n),o=(Math.max(r,Math.min(i,a))-a)/(e.w+t.w);e.p.addScaledVector(n,-o*e.w),t.p.addScaledVector(n,o*t.w)}var ik=class{ground;boundary;pose=new nD;palms=[mO(),mO()];previousPalms=[mO(),mO()];parts=[];links=[];limbs;spine;age=0;quiet=0;gaze=new W;chestBind=new W;pelvisBind=new W;velocity=mO();get asleep(){return this.quiet>.24}constructor(e,t,n,r,i,a){this.ground=i,this.boundary=a,this.pose.blend(e,e,0),this.gaze.copy(e.chestTurn).invert().multiply(e.headTurn);let o=(e,t,n,r)=>{let i=TO(e,t,n,r);return this.parts.push(i),i},s=(e,t,n=e.p.distanceTo(t.p),r=n)=>this.links.push({a:e,b:t,min:n,max:r}),c=(n,r,i)=>o(e[n],t[n],r,i),l=c(`pelvis`,8,.129),u=c(`waist`,8,.126),d=c(`chest`,11,.159),f=c(`neck`,4,.103),p=c(`head`,5.5,.161);this.spine={pelvis:l,waist:u,chest:d,neck:f,head:p},s(l,u,CE.back),s(u,d,CE.back),s(d,f,CE.back),s(f,p,CE.neck),s(l,d,.288,.33),s(u,f,.294,.33),s(l,f,.405,.495),s(d,p,.224,.29),this.limbs=[0,1].map(n=>{let r=(r,i,a)=>o(e[r][n],t[r][n],i,a),i=r(`shoulders`,2.2,.087),a=r(`elbows`,1.45,.055),c=r(`wrists`,.55,.048),m=e=>mO().subVectors(e.wrists[n],e.elbows[n]).setLength(.092).add(e.wrists[n]),h=o(m(e),m(t),.42,.053);this.palms[n].copy(h.p),this.previousPalms[n].copy(h.p),s(c,h),s(a,h,.309,.367);let g=r(`hips`,4.4,.103),_=r(`knees`,5.6,.077),v=r(`ankles`,2.4,.073),y=r(`balls`,.86,.046);s(i,f),s(i,d),s(i,u),s(g,l,CE.hip),s(g,u),s(g,d),s(g,i,.352,.545),s(i,a,CE.upperArm),s(a,c,CE.forearm),s(g,_,CE.thigh),s(_,v,CE.shin),s(v,y,CE.foot),s(i,c,.196,.619),s(g,v,.276,.878),s(_,y,.455,.588),s(u,_,.314,.62);for(let e of[a,c,h,_,v,y])for(let t of[p,d,u,l])s(e,t,e.r+t.r,1/0);return s(_,c,.14,1/0),s(_,h,.14,1/0),{shoulder:i,elbow:a,wrist:c,palm:h,hip:g,knee:_,ankle:v,toe:y}});let[m,h]=this.limbs;tk(this.chestBind,gO.subVectors(f.p,u.p),yO.subVectors(h.shoulder.p,m.shoulder.p)).invert().multiply(e.chestTurn),tk(this.pelvisBind,gO.subVectors(u.p,l.p),yO.subVectors(h.hip.p,m.hip.p)).invert().multiply(e.pelvisTurn),s(m.shoulder,h.shoulder),s(m.hip,h.hip),s(m.shoulder,h.hip,.475,.635),s(h.shoulder,m.hip,.475,.635);for(let e of[m.knee,m.ankle,m.toe,m.wrist,m.elbow])for(let t of[h.knee,h.ankle,h.toe,h.wrist,h.elbow])s(e,t,e.r+t.r,1/0);this.mean(`p`,bO),this.mean(`v`,xO),n??=xO.clone();for(let e of this.parts)e.v.sub(xO).clampLength(0,4).multiplyScalar(.78),e.v.add(hO.subVectors(e.p,bO).cross(r).negate());this.mean(`v`,xO).sub(n);for(let e of this.parts)e.v.sub(xO);this.velocity.copy(n)}mean(e,t=new G){let n=0;t.setScalar(0);for(let r of this.parts)n+=r.mass,t.addScaledVector(r[e],r.mass);return t.divideScalar(n)}step(){if(this.previousPalms.forEach((e,t)=>e.copy(this.palms[t])),this.asleep)return;let e=0;for(let t of this.parts)e=Math.max(e,t.v.length());let t=Math.max(2,Math.ceil(e*q/.033));for(let e=0;e<t;e++)this.solve(q/t);if(this.mean(`v`,this.velocity),this.quiet=this.parts.some(e=>e.hit)&&this.parts.every(e=>e.v.lengthSq()<.012)?this.quiet+q:0,this.asleep){for(let e of this.parts)e.v.setScalar(0);this.velocity.setScalar(0)}this.age+=q,this.read()}solve(e){this.mean(`v`,xO);let t=this.parts.some(e=>e.hit),n=0,r=!1;for(let r of this.parts){let{p:i,old:a,v:o,normal:s,floor:c,r:l}=r;a.copy(i),o.lerp(xO,1-Math.exp(-(t?11:2.5)*e)),n+=r.mass*(o.lengthSq()+lb*e*(lb*e-2*o.y)),i.addScaledVector(o,e),i.y-=.5*lb*e*e,r.hit=!1;let{x:u,y:d,z:f}=i,p=this.ground(u,f,d);if(c.set(u,p,f),s.set(0,1,0),d-p<l+.14){let e=.022;s.set(this.ground(u-e,f,d)-this.ground(u+e,f,d),2*e,this.ground(u,f-e,d)-this.ground(u,f+e,d)).normalize(),s.y<.45&&s.set(0,1,0)}}let[i,a]=this.limbs;for(let e=0;e<10;e++){for(let e of this.links)EO(e);yO.subVectors(a.hip.p,i.hip.p).normalize();for(let e of this.limbs){let{hip:t,knee:n,ankle:r,toe:o,shoulder:s,elbow:c,wrist:l}=e,u=e===i?-1:1,{neck:d,pelvis:f}=this.spine;vO.subVectors(d.p,f.p).normalize(),_O.crossVectors(vO,yO).normalize(),rk(t,n,gO.copy(_O).multiplyScalar(.927).addScaledVector(vO,-.375),0,.45),rk(t,n,gO.copy(_O).multiplyScalar(.469).addScaledVector(vO,-.883),0,.45),rk(t,n,gO.copy(yO).multiplyScalar(u),-.1,.29),rk(n,r,gO,-.205,.235),rk(t,r,gO,-.155,.49),rk(r,o,gO,-.082,.105),_O.subVectors(t.p,r.p).cross(yO),ek(t,n,r,_O,.013),_O.subVectors(a.shoulder.p,i.shoulder.p).normalize().multiplyScalar(u),ek(s,c,l,_O,-.035)}for(let e of this.parts){let{p:t,normal:n,floor:i,r:a}=e;if(this.boundary){let e=this.boundary(t,a,gO);e>0&&(t.addScaledVector(gO,-e),r=!0)}let o=a-hO.subVectors(t,i).dot(n);o<=0||(e.hit=r=!0,t.addScaledVector(n,o),hO.subVectors(t,e.old).projectOnPlane(n).clampLength(0,.64*o),t.sub(hO))}}let o=0;for(let t of this.parts)t.v.subVectors(t.p,t.old).divideScalar(e),t.v.y-=.5*lb*e,t.hit&&t.v.addScaledVector(t.normal,-t.v.dot(t.normal)),o+=t.mass*t.v.lengthSq();if(o>n+1e-8){xO.y-=lb*e,r&&xO.setScalar(0);let t=0;for(let e of this.parts)t+=e.mass*xO.lengthSq();let i=Math.sqrt(Math.max(0,n-t)/Math.max(1e-10,o-t));for(let e of this.parts)e.v.lerp(xO,1-i)}}read(){let e=this.pose,{pelvis:t,waist:n,chest:r,neck:i,head:a}=this.spine,[o,s]=this.limbs;e.pelvis.copy(t.p),e.waist.copy(n.p),e.chest.copy(r.p),e.neck.copy(i.p),e.head.copy(a.p),nk(e.pelvis,e.waist,CE.back),nk(e.waist,e.chest,CE.back),nk(e.chest,e.neck,CE.back),nk(e.neck,e.head,CE.neck),tk(e.pelvisTurn,gO.subVectors(e.waist,e.pelvis),yO.subVectors(s.hip.p,o.hip.p)).multiply(this.pelvisBind),tk(e.chestTurn,gO.subVectors(e.neck,e.waist),yO.subVectors(s.shoulder.p,o.shoulder.p)).multiply(this.chestBind),_O.subVectors(e.head,e.neck).normalize(),gO.set(0,1,0).applyQuaternion(e.chestTurn),CO.setFromUnitVectors(gO,_O).multiply(e.chestTurn),e.headTurn.copy(e.chestTurn).multiply(this.gaze).slerp(CO,1-Math.exp(-this.age*6)),e.eye.set(0,.02,-.1).applyQuaternion(e.headTurn).add(e.head);for(let[t,{shoulder:n,elbow:r,wrist:i,palm:a,hip:o,knee:s,ankle:c,toe:l}]of this.limbs.entries())if(this.palms[t].copy(a.p),e.shoulders[t].copy(n.p),e.elbows[t].copy(r.p),e.wrists[t].copy(i.p),e.hips[t].copy(o.p),e.knees[t].copy(s.p),e.ankles[t].copy(c.p),e.balls[t].copy(l.p),nk(e.shoulders[t],e.elbows[t],CE.upperArm),nk(e.elbows[t],e.wrists[t],CE.forearm),nk(e.hips[t],e.knees[t],CE.thigh),nk(e.knees[t],e.ankles[t],CE.shin),nk(e.ankles[t],e.balls[t],CE.foot),gO.set(0,-.105,-.115).normalize().applyQuaternion(e.toes[t]),wO.setFromUnitVectors(gO,_O.subVectors(e.balls[t],e.ankles[t]).normalize()),e.toes[t].premultiply(wO).normalize(),gO.subVectors(e.balls[t],e.ankles[t]).normalize(),yO.set(1,0,0).applyQuaternion(e.toes[t]),_O.subVectors(e.knees[t],e.ankles[t]).cross(gO).negate().normalize(),_O.lengthSq()>.9){let n=Math.atan2(vO.crossVectors(yO,_O).dot(gO),yO.dot(_O));e.toes[t].premultiply(wO.setFromAxisAngle(gO,n*.18))}}},ak=(e=0,t=0,n=0)=>new G(e,t,n),ok=(e,t,n,r)=>({arm:ak(e,t,n),radius:r}),sk=[ok(0,.34,.23,.076)];for(let e of[-1,1]){sk.push(ok(e*.38,.56,-.3,.025),ok(e*.17,-.024,.155-.165*e,.045));for(let t=0;t<16;t++){let n=t*Math.PI/8;sk.push(ok(0,.31*Math.cos(n),e*.545+.31*Math.sin(n),.04))}}var ck=[ok(0,0,0,.285)];function lk(e,t,n,r){return{position:e.clone(),rotation:t.clone(),velocity:n,omega:r,quiet:0}}var uk=class{doll;bike;rider;time=0;spin=0;wheelRate;curved;constructor(e,t,n,r,i,a){this.curved=e.curved;let o=ak(e.lateral,e.vy,-e.vx),s=Math.hypot(e.lateral,e.vx),c=e.yaw,l=ak(Math.cos(c),0,Math.sin(c)),u=ak(Math.sin(c),0,-Math.cos(c)),d=e.thrown===`front`||e.thrown===`rear`?e.lean:0,f=Math.sign(d||e.x||e.lean||e.airYaw||1),p=ak(Math.cos(e.direction),0,Math.sin(e.direction)).multiplyScalar(f),m=e.railHit?Math.max(0,o.dot(p)):0,h=Math.min(1,o.length()/10);this.wheelRate=Math.max(0,o.dot(u))/.346;let g=o.clone().addScaledVector(p,-1.34*m),_=o.clone().addScaledVector(p,-1.09*m);e.railHit&&(g.y+=.36*m);let v=e.struck||e.astray||!e.curved&&Math.abs(e.x)>2.35,y=e.landings.at(-1)?.grade===`crash`;if(e.railHit||(v||y)&&!e.flight){let t=e.railHit?.49:.64;_.x*=t,_.z*=t}e.struck&&(g.x*=-.18,g.z*=-.18);let b=e.thrown===`bars`;if(b){let t=Math.abs(e.omega);_.addScaledVector(u,t*.72),_.y-=t*.3,g.addScaledVector(u,-.35*s)}else e.thrown&&!e.flight&&(_.addScaledVector(l,f*.9),_.multiplyScalar(.86));let x=l.clone().multiplyScalar(e.omega-.53*m).addScaledVector(u,f*(b?.5:1.9+.18*s+.37*m));x.y=f*(.45*m+h),this.bike=lk(t,n,g,x);let S=e.railHit?Math.sin(e.offsetAngle)*2.3:0,C=u.clone().multiplyScalar(f*(.72+3.1*h**2)).addScaledVector(l,-.18-.51*h);C.y=S,b&&C.copy(l).multiplyScalar(-1.1*Math.abs(e.omega)).addScaledVector(u,f*.6),this.rider=lk(r,i,_,C),a&&(this.doll=new ik(a.now,a.was,b?void 0:_,b?ak():C,(e,t,n)=>this.ground(e,t,n),(e,t,n)=>{if(J||!this.curved&&Math.abs(e.x)<2.9)return 0;let{x:r,d:i}=this.at(e.x,e.z),a=Math.abs(r)+t-3.23;if(a>0){let e=this.curved?v6(i):0;n.set(Math.cos(e),0,Math.sin(e)).multiplyScalar(Math.sign(r))}return a}))}at(e,t){return this.curved?E6(e,-t):{x:e,d:-t}}ground(e,t,n=1/0){let r=this.at(e,t);if(J){let e=J.ground(r.x,r.d);return n<e-.3?J.soil(r.x,r.d):e}return p9(r.x,r.d,this.curved)}advance(e,t){if(e.quiet>.24)return;let n=e===this.bike,{position:r,rotation:i,velocity:a,omega:o}=e;r.addScaledVector(a,t),r.y-=.5*lb*t*t,a.y-=lb*t;let s=o.length();s>0&&i.premultiply(new W().setFromAxisAngle(o.clone().normalize(),s*t)).normalize(),o.multiplyScalar(Math.exp(-(n?.29:1.98)*t));let{x:c,d:l}=this.at(r.x,r.z),u=Math.abs(c)-(J?12:n?3.02:3.03);if(u>0){let e=this.curved?v6(l):0,t=ak(Math.cos(e),0,Math.sin(e)).multiplyScalar(Math.sign(c));r.addScaledVector(t,-u),a.addScaledVector(t,-1.19*Math.max(0,a.dot(t)))}let d=ak(),f=ak(),p=0;for(let e of n?sk:ck){d.copy(e.arm).applyQuaternion(i);let t=this.ground(r.x+d.x,r.z+d.z,r.y+d.y)+e.radius-r.y-d.y;t>p&&(p=t,f.copy(d))}if(!p){e.quiet=0;return}r.y+=p;let m=r.x+f.x,h=r.z+f.z,g=r.y+f.y,_=ak(this.ground(m-.03,h,g)-this.ground(m+.03,h,g),.06,this.ground(m,h-.03,g)-this.ground(m,h+.03,g)).normalize(),v=n?3.2:0,y=()=>ak().crossVectors(o,f).add(a),b=(e,t,n=1/0)=>{let r=ak().crossVectors(f,e),i=Math.min(n,t/(1+v*r.lengthSq()));return a.addScaledVector(e,i),o.addScaledVector(r,i*v),i},x=Math.max(0,-y().dot(_)),S=b(_,x*(1+(x<1?0:n?.27:.14))),C=y().projectOnPlane(_),w=C.length();w>0&&b(C.normalize().negate(),w,S*(n?.53:.84)),o.multiplyScalar(Math.exp(-(n?2.5:5)*t)),a.lengthSq()<.014&&o.lengthSq()<.025?(e.quiet+=t,e.quiet>.24&&(a.setScalar(0),o.setScalar(0))):e.quiet=0}step(){let e=this.bike.velocity.length()+this.bike.omega.length(),t=Math.max(2,Math.ceil(Math.max(e,this.rider.velocity.length())*q/.03));for(let e=0;e<t;e++)this.advance(this.bike,q/t),this.doll||this.advance(this.rider,q/t);this.doll&&(this.doll.step(),this.rider.position.copy(this.doll.pose.eye),this.rider.velocity.copy(this.doll.velocity),this.rider.rotation.copy(this.doll.pose.headTurn).multiply(new W().setFromAxisAngle(ak(1),-.3))),this.spin+=this.wheelRate*q,this.wheelRate*=Math.exp(-1.6*q),this.time+=q}},dk=w5.clone().lerp(a7,.5).multiplyScalar(.001),fk=new W().setFromAxisAngle(new G(1,0,0),-C5),pk=new G,mk=new ti(0,0,0,`YXZ`);function hk(){return{eye:new G,gaze:new W,head:new W,position:new G,rotation:new W,facing:0,fork:0,steer:0,reach:0,bar:0,tumble:new W}}var gk=e=>e.ending?H.smoothstep(e.ending.foot,0,1):1-H.smoothstep(e.tick*q,0,.74),_k=(e,t=e.lead)=>e.ending?e.ending.stand:e.plantedSide?-e.plantedSide:t;function vk(e,t,n,r){e.tumble.identity();let i=e.facing=t.yaw+t.turned,a=Math.sin(i),o=Math.cos(i),s=t.unspent,{right:c,forward:l}=t.position,u={right:c+t.lateral*s,forward:l+t.vx*s},d=t.y+t.vy*s,f=t.tick*q,p=gk(t),m=t.gate&&!n.steady?.026*Math.sin(2*Math.PI*f*1.52)*H.smoothstep(f,0,.35)*(1-H.smoothstep(f,.7,1.52)):0,h=p*_k(t,r.lead),g=t.ending?t.ending.body*Math.abs(Math.sin(t.drift)):0,_=Y(Math.abs(t.airBank)/.41,0,1),v=t.tricks.turn.flat?t.tricks.turn.fold:0,y=t.tricks.tail,b=t.pitch,x=n.glance,S=(1-g)*H.smoothstep(t.speed,3,9),C=H.lerp(-.285*h+m+(.105+.12*g)*t.bikeLean+.43*S*n.balance+.18*t.airYaw,-.49,x),w=.068-.055*Math.sin(n.rig)+.01*p+.035*n.rise+.075*t.airPitch-.03*x-.3*n.tip-.24*g*Math.min(1,Math.abs(t.steering));e.eye.set(u.right-a*w+o*C,d+1.615+n.rise+.085*Math.tanh((n.eyes-t.y-1.745)/.17)-.11*p-.11*_-.08*x-.12*g*Math.abs(t.lean),-u.forward+o*w+a*C),e.eye.y-=.14*v,e.eye.x+=.1*a*v,e.eye.z-=.1*o*v,e.head.setFromEuler(mk.set(n.headPitch-.035*p-.065*_-(n.steady?0:.115*r.tuck*n.movement),-t.yaw-n.look-.014*h-.35*x,-n.roll+.026*h,`YXZ`)),mk.x+=n.aim-n.headPitch,e.gaze.setFromEuler(mk);let T=t.front.compression-t.front.sag,E=H.lerp(.84+.16*S,.51+.48*S,t.finishBlend),D=r.roll-t.bikeLean*E-t.airBank+.13*h-.22*t.drift*Y(t.speed/4,0,1),O=t.flight&&!t.flight.lip&&t.flight.boost>0?Math.sin(Math.PI*Y(t.timeInAir/.26,0,1)):0,k=y.pitch(b-.075*_+.155*O-.15*v);e.rotation.setFromEuler(mk.set(k,-t.frameYaw+t.airYaw,D,`YXZ`));let A=(t.front.rx+t.rear.rx)*.5-.035*_+.04*r.tuck+y.pull,j=H.lerp(.346,.18+.166*(g+S),t.finishBlend),M=r.sway-.3*Math.sin(t.drift-t.turned)+.31*t.airYaw-j*(1-.82*_)*Math.sin(D)+y.recoil,N=d+.856+(t.front.ry+t.rear.ry+t.front.compression+t.rear.compression)*.5-.346*g*(1-Math.cos(D));e.position.set(u.right+a*A+o*M,N-.43*T+r.heave+.026*O-.045*_+.05*r.tuck+.035*t.tricks.compact,-u.forward-o*A+a*M),e.fork=T,e.steer=t.forkTurn,e.bar=t.tricks.bar*t.tricks.barSide,e.reach=_}function yk(e,t,n,r,i){t.position.lerpVectors(n.eye,r.eye,i),t.quaternion.slerpQuaternions(n.gaze,r.gaze,i),e.quaternion.slerpQuaternions(n.rotation,r.rotation,i).multiply(fk),e.position.lerpVectors(n.position,r.position,i).sub(pk.copy(dk).applyQuaternion(e.quaternion))}var bk=class{crash;startEye;startLook;eyeOffset;steer;spin;spinRear;travel;free;constructor(e,t,n,r,i,a){this.startEye=t.eye.clone(),this.startLook=t.gaze.clone(),this.eyeOffset=t.eye.clone().sub(a.now.eye),this.crash=new uk(e,t.position,t.rotation,t.eye,t.gaze,a),this.spin=n.spin,this.spinRear=n.spinRear;let o=t.steer+pT(t.bar);this.steer=Math.atan2(Math.sin(o),Math.cos(o)),this.travel=t.fork,this.free=i.map(e=>{let t=e.parent;return r.attach(e),{grip:t,wrist:e,rotation:e.getWorldQuaternion(new W)}})}get body(){return this.crash.doll.pose}gloves(e,t,n){let r=this.crash.doll,i=t.quaternion.clone().invert();this.free.forEach(({wrist:a,rotation:o},s)=>{let c=pk.set(14,12,88).multiply(a.scale),l=new G().lerpVectors(r.previousPalms[s],r.palms[s],n).sub(e.wrists[s]).normalize().negate(),u=c.clone().normalize().applyQuaternion(o),d=new W().setFromUnitVectors(u,l);a.quaternion.copy(i).multiply(d.slerp(new W,Math.exp(-this.crash.time*18))).multiply(o),a.position.subVectors(e.wrists[s],t.position).applyQuaternion(i).sub(c.applyQuaternion(a.quaternion))})}reset(){for(let{grip:e,wrist:t}of this.free)e.add(t),t.position.setScalar(0),t.quaternion.identity(),t.scale.setScalar(1)}step(e,t,n){e.tumble.identity();let r=this.crash;r.time<5&&r.step(),e.eye.copy(n?this.startEye:r.rider.position),n||e.eye.addScaledVector(this.eyeOffset,Math.exp(-r.time*17)),e.gaze.copy(n?this.startLook:r.rider.rotation),e.head.copy(e.gaze),e.position.copy(r.bike.position),e.rotation.copy(r.bike.rotation),this.steer+=(-.45*Math.sign(r.bike.omega.z)-this.steer)*q*5,this.travel+=(-.02-this.travel)*q*21,e.steer=this.steer,e.bar=0,e.fork=this.travel,e.reach=0,t.pullFront*=.87,t.pullRear*=.87,t.spin=this.spin+r.spin,t.spinRear=this.spinRear+r.spin}},xk={type:`change`},Sk={type:`start`},Ck={type:`end`},wk=new ms,Tk=new ss,Ek=Math.cos(70*H.DEG2RAD),eA=new G,tA=2*Math.PI,nA={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},rA=1e-6,iA=class extends mh{constructor(e,t=null){super(e,t),this.state=nA.NONE,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:o.ROTATE,MIDDLE:o.DOLLY,RIGHT:o.PAN},this.touches={ONE:s.ROTATE,TWO:s.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=``,this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new W,this._lastTargetPosition=new G,this._quat=new W().setFromUnitVectors(e.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ph,this._sphericalDelta=new ph,this._scale=1,this._panOffset=new G,this._rotateStart=new U,this._rotateEnd=new U,this._rotateDelta=new U,this._panStart=new U,this._panEnd=new U,this._panDelta=new U,this._dollyStart=new U,this._dollyEnd=new U,this._dollyDelta=new U,this._dollyDirection=new G,this._mouse=new U,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=oA.bind(this),this._onPointerDown=aA.bind(this),this._onPointerUp=sA.bind(this),this._onContextMenu=mA.bind(this),this._onMouseWheel=uA.bind(this),this._onKeyDown=dA.bind(this),this._onTouchStart=fA.bind(this),this._onTouchMove=pA.bind(this),this._onMouseDown=cA.bind(this),this._onMouseMove=lA.bind(this),this._interceptControlDown=hA.bind(this),this._interceptControlUp=gA.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=``}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=nA.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this._cursorStyle===`grab`&&(this.domElement.style.cursor=``)}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(xk),this.update(),this.state=nA.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;eA.copy(t).sub(this.target),eA.applyQuaternion(this._quat),this._spherical.setFromVector3(eA),this.autoRotate&&this.state===nA.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=tA:n>Math.PI&&(n-=tA),r<-Math.PI?r+=tA:r>Math.PI&&(r-=tA),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(eA.setFromSpherical(this._spherical),eA.applyQuaternion(this._quatInverse),t.copy(this.target).add(eA),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=eA.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new G(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new G(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=eA.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(wk.origin.copy(this.object.position),wk.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(wk.direction))<Ek?this.object.lookAt(this.target):(Tk.setFromNormalAndCoplanarPoint(this.object.up,this.target),wk.intersectPlane(Tk,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>rA||8*(1-this._lastQuaternion.dot(this.object.quaternion))>rA||this._lastTargetPosition.distanceToSquared(this.target)>rA?(this.dispatchEvent(xk),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?tA/60/60*this.autoRotateSpeed:tA/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){eA.setFromMatrixColumn(t,0),eA.multiplyScalar(-e),this._panOffset.add(eA)}_panUp(e,t){this.screenSpacePanning===!0?eA.setFromMatrixColumn(t,1):(eA.setFromMatrixColumn(t,0),eA.crossVectors(this.object.up,eA)),eA.multiplyScalar(e),this._panOffset.add(eA)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;eA.copy(r).sub(this.target);let i=eA.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(tA*this._rotateDelta.x/t.clientHeight),this._rotateUp(tA*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(tA*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-tA*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(tA*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-tA*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(tA*this._rotateDelta.x/t.clientHeight),this._rotateUp(tA*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new U,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function aA(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function oA(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function sA(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(Ck),this.state=nA.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function cA(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case o.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=nA.DOLLY;break;case o.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=nA.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=nA.ROTATE}break;case o.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=nA.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=nA.PAN}break;default:this.state=nA.NONE}this.state!==nA.NONE&&this.dispatchEvent(Sk)}function lA(e){switch(this.state){case nA.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case nA.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case nA.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function uA(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===nA.NONE&&(e.preventDefault(),this.dispatchEvent(Sk),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Ck))}function dA(e){this.enabled!==!1&&this._handleKeyDown(e)}function fA(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case s.ROTATE:if(this.enableRotate===!1){this.state=nA.NONE;break}this._handleTouchStartRotate(e),this.state=nA.TOUCH_ROTATE;break;case s.PAN:if(this.enablePan===!1){this.state=nA.NONE;break}this._handleTouchStartPan(e),this.state=nA.TOUCH_PAN;break;default:this.state=nA.NONE}break;case 2:switch(this.touches.TWO){case s.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=nA.TOUCH_DOLLY_PAN;break;case s.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=nA.TOUCH_DOLLY_ROTATE;break;default:this.state=nA.NONE}break;default:this.state=nA.NONE}this.state!==nA.NONE&&this.dispatchEvent(Sk)}function pA(e){switch(this._trackPointer(e),this.state){case nA.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case nA.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case nA.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case nA.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=nA.NONE}}function mA(e){this.enabled!==!1&&e.preventDefault()}function hA(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function gA(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var _A=260,vA=90,yA=150,bA=500,xA=new G(9,3.2,14),SA=(e,t,n,r,i)=>e.y+Y((r-e.x)*t.x+(i-e.z)*t.z,-2,4)*n-.02,CA=class{curved;points;position=new Float32Array(bA*3);look=new Float32Array(bA*4);velocity=new Float32Array(bA*3);life=new Float32Array(bA);span=new Float32Array(bA);peak=new Float32Array(bA);nextPuff=0;nextGrain=0;seed=4021;landings=0;owed=0;scraped=0;material;enabled=!0;under=new G;ahead=new G;grade=0;constructor(e,t){this.curved=t;let n=new rs;n.setAttribute(`position`,new po(this.position,3).setUsage(Ct)),n.setAttribute(`look`,new po(this.look,4).setUsage(Ct)),this.material=new Tf({transparent:!0,depthWrite:!1,uniforms:{pixels:{value:500}},vertexShader:`
        attribute vec4 look;
        uniform float pixels;
        varying vec3 tone;
        varying float alpha,soft,seed;
        void main(){
          vec4 p=modelViewMatrix*vec4(position,1.);
          gl_Position=projectionMatrix*p;
          float size=look.x*pixels/max(.05,-p.z);
          // Never smaller than a pixel. Trade the lost area for opacity.
          gl_PointSize=clamp(size,1.2,420.);
          alpha=look.y*min(1.,size*size/1.44)*smoothstep(.18,.7,-p.z);
          // Soil from shaded clods to sunlit fines, with pale pollen on its own.
          tone=look.z>.95 ? vec3(.74,.66,.5) : mix(vec3(.15,.075,.042),vec3(.47,.285,.17),look.z);
          seed=look.z*91.7;
          soft=look.w;
        }
      `,fragmentShader:`
        varying vec3 tone;
        varying float alpha,soft,seed;
        float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
        float cloud(vec2 p){
          float sum=0.,gain=.55;
          for(int i=0;i<3;i++){
            vec2 c=floor(p),f=fract(p);
            f*=f*(3.-2.*f);
            sum+=gain*mix(mix(hash(c),hash(c+vec2(1.,0.)),f.x),mix(hash(c+vec2(0.,1.)),hash(c+1.),f.x),f.y);
            gain*=.5;p=p*2.13+7.7;
          }
          return sum;
        }
        void main(){
          vec2 q=gl_PointCoord*2.-1.;
          float r=dot(q,q);
          if(r>1.||alpha<.004)discard;
          float cover=1.-smoothstep(.55,1.,r);
          if(soft>.9){
            // Wear the disc into a ragged wisp, thinner toward the rim.
            float n=cloud(q*2.1+seed);
            cover=smoothstep(.26+.5*r,.86,n+.24*(1.-r))*(1.-r);
          }
          gl_FragColor=vec4(tone*(.82+.3*q.y*-soft),alpha*cover);
        }
      `}),this.points=new _l(n,this.material),this.points.frustumCulled=!1,this.points.renderOrder=5,e.add(this.points);for(let e=0;e<_A;e++){this.look.set([.0035+.004*this.random(),.42+.4*this.random(),1,.3],e*4);for(let t=0;t<3;t++)this.position[e*3+t]=xA.getComponent(t)*(this.random()-.5)}}random(){return(this.seed=this.seed*16807%0x7fffffff)/0x7fffffff}spread(e){return(this.random()+this.random()-1)*e}emit(e,t,n,r,i,a){let o=e===`puff`,s=o?_A+this.nextPuff++%vA:350+this.nextGrain++%yA;this.position.set([t.x,t.y,t.z],s*3),this.velocity.set([n,r,i],s*3),this.life[s]=0,this.span[s]=o?.7+.8*this.random():.9,this.peak[s]=o?.2+.34*a:.92,this.look.set(o?[.16+.13*a,0,.55+.38*this.random(),1]:[.004+.009*this.random()**2,.9,.1+.5*this.random(),0],s*4)}reset(){this.landings=0,this.owed=0;for(let e=_A;e<bA;e++)this.life[e]=9,this.span[e]=1,this.look[e*4+1]=0}step(e,t){if(!this.enabled)return;let n=e.position,r=Math.sin(e.yaw),i=Math.cos(e.yaw),a=e.yaw+(e.ending?e.drift:0),o=Math.sin(a),s=Math.cos(a),c=t=>{let r=n.right+t.rx*o,i=-n.forward-t.rx*s;return new G(r,e.y+.856+t.ry-.346+t.compression*.5,i)};if(e.landings.length>this.landings){let t=Y((e.landings.at(-1).impact-1.6)/4.5,0,1);for(let n of[e.front,e.rear])for(let a=0;n.on===`dirt`&&a<Math.round(6+18*t);a++){let a=this.random()<.5?-1:1,o=a*(.7+2.6*this.random()*this.random()),s=e.along*(.45+.5*this.random());this.emit(`puff`,c(n).add(new G(i*a*.3*this.random()+r*.5*this.random(),.04,r*a*.3*this.random()-i*.5*this.random())),r*s+i*o,.25+1.1*this.random()*t,-i*s+r*o,t)}for(let n=0;e.front.on===`dirt`&&n<Math.round(44*t);n++)this.throwGrain(e,c(e.front),1.3)}if(this.landings=e.landings.length,J&&(this.under.copy(c(e.front)),this.grade=Math.tan(e.front.ground?e.front.angle:0),this.ahead.set(r,0,-i)),e.moving&&e.front.ground&&e.front.on===`dirt`){let t=Y((Math.abs(e.x)-1.2)/1.2,0,1),n=Y(Math.abs(e.lean)/.55,0,1);for(this.owed+=q*Math.min(1.2,e.along/9)*(2.5+34*t+21*n*n+15*Y(e.front.load/9.81-.9,0,1.5));this.owed>1;)this.owed--,this.throwGrain(e,c(e.front),1)}for(let t of[e.front,e.rear])if(e.moving&&t.skid&&t.ground&&t.on===`dirt`)for(this.scraped+=q*e.speed*(e.ending?5.5:t.front?6:9);this.scraped>1;){this.scraped--;let n=e.ending?Math.abs(Math.sin(e.drift)):0,a=e.along*(.35+.4*n*this.random()),l=this.spread(1.1)-Math.sin(e.drift)*1.6*(1-n),u=(this.random()-.5)*.4*n;this.emit(`puff`,c(t).add(new G(o*u+r*.12*n,.03+.05*n,-s*u-i*.12*n)),r*a+i*l,.25+(.5+.7*n)*this.random(),-i*a+r*l,.35+1.35*n);for(let r=0;r<1+3*n;r++)this.throwGrain(e,c(t),1.25)}for(let e=_A;e<bA;e++){if(this.life[e]>=this.span[e]){this.look[e*4+1]=0;continue}this.life[e]+=q;let t=e*3,n=e<350,r=this.life[e]/this.span[e],i=Math.exp(-(n?3.1:.35)*q);this.velocity[t]*=i,this.velocity[t+2]*=i,this.velocity[t+1]=(this.velocity[t+1]-(n?.25:lb)*q)*i;for(let e=0;e<3;e++)this.position[t+e]+=this.velocity[t+e]*q;if(n)this.look[e*4]+=q*(.55-.3*r),this.look[e*4+1]=this.peak[e]*Math.min(1,r*9)*(1-r)**1.6;else{let n=this.floor(this.position[t],this.position[t+2]);this.position[t+1]<n+.006&&this.velocity[t+1]<0&&(this.position[t+1]=n+.006,this.velocity[t+1]*=-.27,this.velocity[t]*=.45,this.velocity[t+2]*=.45),this.look[e*4+1]=this.peak[e]*(1-Y((r-.7)/.3,0,1))}}for(let e=0;e<_A;e++)for(let n=0;n<3;n++){let a=xA.getComponent(n),o=t.getComponent(n)+(n===2?-5*i:n===0?5*r:.1),s=this.position[e*3+n]-o;Math.abs(s)>a/2&&(this.position[e*3+n]=o+((s/a+.5)%1+1)%1*a-a/2)}}floor(e,t){return J?SA(this.under,this.ahead,this.grade,e,t):this.curved?-1e3:p9(e,-t,!1)}throwGrain(e,t,n){let r=Math.sin(e.yaw),i=Math.cos(e.yaw),a=e.along*(.72+.5*this.random()),o=this.spread(1.9*n)+e.lean*1.1;t.x+=i*this.spread(.05),t.z+=r*this.spread(.05),this.emit(`grain`,t,r*a+i*o,(.5+2.1*this.random()**2)*n,-i*a+r*o,1)}upload(e,t){this.points.visible=this.enabled,this.enabled&&(this.material.uniforms.pixels.value=e*t*.5,this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.look.needsUpdate=!0)}},wA=class{phase;at=new G;angle=new G;time=0;settle=new G;rate=new G;fast=0;slow=0;landings=0;gaze=0;moving=0;breathing=0;rested=0;constructor(e=0){this.phase=e}drift(e,t){let n=this.time*e+this.phase*7+t*13.7;return .55*Math.sin(n)+.3*Math.sin(n*1.93+t)+.15*Math.sin(n*3.71+t*2.1)}step(e,t,n){this.time+=q,this.moving+=((e.state===`riding`||e.ending?Y(e.speed/5,0,1):0)-this.moving)*.02,e.stopped&&(this.rested+=(1-this.rested)*q/2.6);let r=e.ending?(1-this.rested)*(1-this.moving):0,i=1-.8*this.rested,a=(1-this.moving)*(e.ending?.3:1),o=(1-.6*this.moving)*i;this.breathing+=q*(1.65+1.5*r);let s=Math.sin(this.breathing+this.phase),c=(.6+.8*this.moving+1.1*r)*(1-.35*this.rested),l=(e.front.load+e.rear.load)/lb;this.fast+=(l-this.fast)*.5,this.slow+=(l-this.slow)*.06;let u=e.flight?0:Y(this.fast-this.slow,-1.2,1.2)*this.moving;if(e.landings.length!==this.landings){let t=e.landings.at(-1);if(this.landings=e.landings.length,t){let e=this.landings%2?1:-1;this.rate.x-=.17*t.impact,this.rate.z+=.05*t.impact*e,this.rate.y+=.03*t.impact*e}}for(let e of[`x`,`y`,`z`])this.rate[e]+=(-this.settle[e]*230-15*this.rate[e])*q,this.settle[e]+=this.rate[e]*q;this.rate.x-=u*.05,this.rate.z+=u*.02*Math.sin(this.time*23),this.gaze+=((e.flight?0:Y(e.steering*1.1,-.07,.07))-this.gaze)*.03;let d=e.flight?0:e.cranking*Y(e.speed/4,0,1),f=Math.sin(t.crank);this.at.set(.016*this.drift(.55,1)*(.45+.75*a)*i+.014*f*d,.0035*s*c+.006*this.drift(.8,2)*o-.009*Math.cos(2*t.crank)*d,.013*this.drift(.47,3)*(.4+.8*a)*i).multiplyScalar(n),this.angle.set(.004*s*c+.017*this.drift(.62,4)*o+this.settle.x+.006*Math.cos(2*t.crank)*d,.034*this.drift(.43,5)*(.25+.75*a)*i-this.gaze+this.settle.y,.012*this.drift(.5,6)*o+this.settle.z+.014*f*d).multiplyScalar(n)}},TA=new ti(0,0,0,`YXZ`),EA=new W,ej=new ti(0,0,0,`YXZ`),tj=new G,nj=new G(0,1,0);function rj(e,t,n,r,i,a,o,s,c){let l=tj.set(a.side,a.up,a.back),u=a.tilt,d=a.turn,f=a.roll;n&&i&&(l.x+=H.lerp(i.at.x,n.at.x,r),l.y+=H.lerp(i.at.y,n.at.y,r),l.z+=H.lerp(i.at.z,n.at.z,r),u+=H.lerp(i.angle.x,n.angle.x,r),d+=H.lerp(i.angle.y,n.angle.y,r),f+=H.lerp(i.angle.z,n.angle.z,r)),s.copy(t),ej.setFromQuaternion(c?EA.copy(c).invert().multiply(t):t),l.applyAxisAngle(nj,ej.y),c&&l.applyQuaternion(c),o.copy(e).add(l),s.multiply(EA.setFromEuler(TA.set(u,d,f)))}var ij=class{extra=0;step(e,t,n){let r=t*H.smoothstep(e,4,13);return this.extra+=(r-this.extra)*(1-Math.exp(-n*2.6)),this.extra}reset(){this.extra=0}apply(e,t){let n=Math.min(124,t+this.extra);Math.abs(e.fov-n)<.01||(e.fov=n,e.updateProjectionMatrix())}},aj=[[-.19,0,0,.004],[-.16,.124,.091,.006],[-.08,.165,.124,.017],[.015,.169,.128,.028],[.12,.154,.115,.043],[.31,.137,.107,.049],[.48,.149,.118,.053],[.66,.174,.129,.054],[.775,.186,.126,.05],[.875,.191,.112,.045],[.935,.166,.094,.035],[.98,.123,.082,.026],[1.035,.079,.068,.018],[1.13,.061,.061,.014],[1.24,.058,.06,.012]],oj=[[0,.061,.059],[.04,.094,.105],[.15,.095,.105],[.27,.086,.099],[.395,.072,.085],[.466,.067,.077],[.51,.072,.081],[.57,.062,.066],[.67,.065,.077],[.725,.065,.073],[.84,.054,.059],[.94,.049,.056],[.98,.053,.058],[1,.048,.051]];function sj(e){let t=(t,n)=>Math.exp(-(((e-t)/n)**2));return .011*t(.31,.1)+.012*t(.51,.056)-.014*t(.693,.097)}var cj=(e=0,t=0,n=0)=>new G(e,t,n),lj=30,uj=30;function dj(e,t){let n=1;for(;n<aj.length-1&&aj[n][0]<e;)n++;let r=aj[n-1],i=aj[n],a=H.smoothstep(e,r[0],i[0]);return r[t]+(i[t]-r[t])*a}var fj=aj[0][0],pj=aj[aj.length-1][0],mj=cj(),hj=cj(),gj=cj(),_j=cj(),vj=cj(),yj=cj();function bj(e,t=28,n=!0){let r=[],i=[];if(e.forEach(([e,n,a,o,s],c)=>{for(let l=0;l<t;l++){let u=l/t*Math.PI*2,d=Math.sin(u),f=Math.cos(u);if(r.push(n*d,e,s-(f>0?a:o)*f),!c)continue;let p=c*t+l,m=c*t+(l+1)%t;i.push(p-t,p,m-t,m-t,p,m)}}),n)for(let[n,r]of[[0,!0],[e.length-1,!1]])for(let e=1;e<t-1;e++){let a=n*t;i.push(...r?[a,a+e,a+e+1]:[a,a+e+1,a+e])}let a=new rs;return a.setAttribute(`position`,new go(r,3)),a.setIndex(i),a.computeVertexNormals(),a}function xj(e,t,n,r=26,i=12){let a=new uu(e),o=[],s=[],c=cj(),l=cj(),u=cj(),d=cj(0,1,0);for(let e=0;e<=r;e++){a.getPoint(e/r,c),a.getTangent(e/r,l),u.crossVectors(l,d).normalize();let f=Math.min(1,Math.sin(Math.PI*e/r)*4+.05);for(let r=0;r<i;r++){let a=r/i*Math.PI*2,l=Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.6,d=Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**.6;if(o.push(c.x+u.x*l*t*f,c.y+d*n*f,c.z+u.z*l*t*f),!e)continue;let p=e*i+r,m=e*i+(r+1)%i;s.push(p-i,m-i,p,m-i,m,p)}}let f=new rs;return f.setAttribute(`position`,new go(o,3)),f.setIndex(s),f.computeVertexNormals(),f}function Sj(){let e=new xi,t=new xi;e.add(t);let n=new ep({color:0xe31520,roughness:.34,metalness:.14}),r=new ep({color:0xfff5dc,roughness:.43}),i=new ep({color:724496,roughness:.85}),a=(t,n)=>{let r=new oc(t,n);return r.frustumCulled=!1,e.add(r),r};a(bj([[.05,.121,.128,.152,0],[.08,.124,.142,.158,0],[.12,.119,.142,.15,0],[.155,.103,.124,.128,0],[.18,.078,.094,.096,0],[.196,.045,.055,.056,0],[.201,.01,.012,.012,0]]),n),a(bj([[-.105,.07,.075,.09,0],[-.06,.104,.098,.122,.006],[0,.114,.108,.142,.004],[.055,.118,.118,.149,.002]]),i),a(xj([cj(-.104,-.052,.035),cj(-.112,-.068,-.05),cj(-.085,-.082,-.132),cj(0,-.086,-.168),cj(.085,-.082,-.132),cj(.112,-.068,-.05),cj(.104,-.052,.035)],.013,.036),n),a(xj([cj(-.06,-.066,-.158),cj(0,-.068,-.183),cj(.06,-.066,-.158)],.006,.008,16),r);let o=a(xj([cj(-.088,.128,-.09),cj(-.082,.148,-.165),cj(-.05,.156,-.2),cj(0,.158,-.212),cj(.05,.156,-.2),cj(.082,.148,-.165),cj(.088,.128,-.09)],.007,.0045,30,10),r),s=[],c=[];for(let e=0;e<=8;e++)for(let t=0;t<=12;t++){let n=e/8,r=t/6-1,i=.088-.006*n,a=1-Math.abs(r)**2.6;if(s.push(r*i,.128+.03*n*(.55+.45*a)+.006*a,-.09-n*(.075+.047*a)),e&&t){let n=e*13+t;c.push(n-14,n-13,n-1,n-1,n-13,n)}}let l=new rs,u=[],d=(e,t,n,r)=>{let i=new wu;u.push(i),i.moveTo(e,t),i.lineTo(e,t+r),i.lineTo(e+n,t+r),i.lineTo(e+n,t),i.lineTo(e,t)};d(-.048,.107,.029,.006),d(-.037,.082,.007,.026),d(-.014,.082,.007,.031),d(-.008,.082,.019,.006),d(.016,.082,.007,.031),d(.022,.082,.018,.006),d(.022,.107,.018,.006),d(.039,.086,.007,.023);let f=new pf(u),p=f.attributes.position;for(let e=0;e<p.count;e++){let t=p.getX(e),n=p.getY(e);p.setZ(e,.161-5*t*t-.21*(n-.08))}a(f,r);for(let e of[-1,1]){a(xj([cj(.065*e,.14,-.098),cj(.059*e,.173,-.043),cj(.049*e,.193,.018),cj(.059*e,.172,.074),cj(.07*e,.125,.11)],.009,.004),i),a(xj([cj(.112*e,.123,-.041),cj(.119*e,.1,.036),cj(.098*e,.07,.092),cj(.045*e,.057,.146)],.005,.009),r),a(xj([cj(.105*e,.032,-.059),cj(.121*e,.029,.012),cj(.1*e,.035,.086),cj(.018*e,.035,.148)],.006,.016),i),a(xj([cj(.103*e,-.056,.034),cj(.104*e,.003,.051),cj(.102*e,.057,.064)],.016,.01),n),a(xj([cj(.088*e,-.071,-.125),cj(.061*e,-.083,-.163),cj(.027*e,-.084,-.18)],.005,.009),i);let t=a(new El(.013,.013,.008,18),r);t.rotation.z=Math.PI/2,t.position.set(.128*e,.094,-.012)}l.setAttribute(`position`,new go(s,3)),l.setIndex(c),l.computeVertexNormals();let m=n.clone();return m.side=2,t.add(a(l,m),o),{group:e,visor:t}}function Cj(e,t,n,r,i=1){let a=e.attributes.position.array,o=e.attributes.normal.array;for(let e=0;e<=t;e++){let s=Math.max(0,e-1)*r,c=Math.min(t,e+1)*r;for(let t=0;t<r;t++){let l=t%n,u=(e*r+(l+n-1)%n)*3,d=(e*r+(l+1)%n)*3,f=(s+l)*3,p=(c+l)*3,m=(e*r+t)*3,h=a[d]-a[u],g=a[d+1]-a[u+1],_=a[d+2]-a[u+2],v=a[p]-a[f],y=a[p+1]-a[f+1],b=a[p+2]-a[f+2],x=y*_-b*g,S=b*h-v*_,C=v*g-y*h,w=i/(Math.sqrt(x*x+S*S+C*C)||1);o[m]=x*w,o[m+1]=S*w,o[m+2]=C*w}}e.attributes.position.needsUpdate=e.attributes.normal.needsUpdate=!0}var wj=class{group=new xi;body;outline=new Float32Array(1860);helmet=Sj();points=Array.from({length:6},()=>cj());curve=new gw;constructor(e){let t=this.body=new rs,n=[],r=new Float32Array(2790),i=new ta(bC.jersey),a=new ta(bC.binding),o=new ta;for(let e=0;e<=lj;e++)for(let t=0;t<uj;t++){let s=fj+(pj-fj)*e/lj,c=e*uj+t;o.copy(s<.02||s>1.05?a:i),s>.98&&s<1.05&&o.lerp(a,.6),o.toArray(r,c*3);let l=t/uj*Math.PI*2,u=Math.sin(l),d=Math.cos(l),f=1/(Math.abs(u)**2.5+Math.abs(d)**2.5)**.4+(s>.02&&s<.75?.014*Math.sin(s*46+2.4*Math.sin(2*l))*Math.sin(l*3+s*9):0);if(this.outline.set([u*f,d*f],c*2),e){let r=e*uj+(t+1)%uj;n.push(c-uj,c,r-uj,r-uj,c,r)}}t.setAttribute(`position`,new po(new Float32Array(2790),3).setUsage(Ct)),t.setAttribute(`normal`,new po(new Float32Array(2790),3).setUsage(Ct)),t.setAttribute(`color`,new po(r,3)),t.setIndex(n);let s=new oc(t,new ep({vertexColors:!0,roughness:.85}));s.frustumCulled=!1,this.group.add(s,this.helmet.group),this.group.visible=!1,e.add(this.group)}peak(e){this.helmet.visor.visible=e}update(e){if(!this.group.visible)return;this.helmet.group.position.copy(e.head),this.helmet.group.quaternion.copy(e.headTurn);let t=this.points;t[1].copy(e.pelvis),t[2].copy(e.waist),t[3].copy(e.chest),t[4].copy(e.neck),t[5].copy(e.head),t[0].subVectors(e.pelvis,e.waist).multiplyScalar(.6).add(e.pelvis),this.curve.fit(t);let n=this.body.attributes.position.array;vj.set(1,0,0).applyQuaternion(e.pelvisTurn),yj.set(1,0,0).applyQuaternion(e.chestTurn);for(let e=0;e<=lj;e++){let t=fj+(pj-fj)*e/lj,r=t<0?1+t/.2:t<1?1+3*t:4+(t-1)/.25;this.curve.at(H.clamp(r/5,0,1),mj,hj),gj.lerpVectors(vj,yj,H.smoothstep(t,.05,.85)),gj.addScaledVector(hj,-gj.dot(hj)).normalize(),_j.crossVectors(hj,gj),mj.addScaledVector(_j,dj(t,3));let i=dj(t,1),a=dj(t,2);for(let t=0;t<uj;t++){let r=e*uj+t,o=this.outline[r*2]*i,s=this.outline[r*2+1]*a;n[r*3]=mj.x+gj.x*o+_j.x*s,n[r*3+1]=mj.y+gj.y*o+_j.y*s,n[r*3+2]=mj.z+gj.z*o+_j.z*s}}Cj(this.body,lj,uj,uj)}},Tj=(e=0,t=0,n=0)=>new G(e,t,n),Ej=Tj(),eM=Tj(),tM=Tj(),nM=Tj(),rM=Tj(),iM=Tj(),aM=Tj(),oM=Tj(),sM=34,cM=22,lM=new gw;function uM(e,t){let n=1;for(;n<oj.length-1&&oj[n][0]<e;)n++;let r=oj[n-1],i=oj[n],a=H.smoothstep(e,r[0],i[0]);return r[t]+(i[t]-r[t])*a}function dM(){let e=new ep({color:0xffffff,roughness:.93});return e.onBeforeCompile=e=>{e.vertexShader=`attribute vec2 weave;varying vec2 thread;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
thread=weave;`),e.fragmentShader=`varying vec2 thread;
`+e.fragmentShader.replace(`#include <color_fragment>`,`
      #include <color_fragment>
      // Worn canvas. Distance down the leg and around it, in metres.
      float along=thread.x*.88,around=thread.y*.46;
      float fade=1.-smoothstep(.0004,.0022,max(fwidth(along),fwidth(around)));
      float twill=sin((along+around*.8)*2600.)*.5+.5;
      float worn=smoothstep(.16,.0,abs(thread.x-.5))*smoothstep(.2,.0,abs(thread.y-.5))+.45*smoothstep(.2,.04,abs(thread.x-.22))*smoothstep(.17,.0,abs(thread.y-.5));
      // Folds rub pale on top and stay dark in between.
      float crease=sin(along*62.+5.*sin(around*13.)+2.*sin(along*17.))*sin(around*27.+along*21.);
      vec3 dye=mix(${bC.canvas},${bC.worn},clamp(.16+.55*worn+.13*crease,0.,1.));
      dye*=.9+.2*twill*fade;
      // Double-stitched outer seam and hem.
      float seam=min(abs(thread.y-.25),abs(thread.y-.75))*.46;
      dye*=1.-.45*(1.-smoothstep(.0012,.0032,seam));
      float stitch=step(.42,fract(along*210.))*(1.-smoothstep(.0007,.0013,abs(seam-.0052)));
      stitch=max(stitch,step(.42,fract(around*210.))*(1.-smoothstep(.0008,.0016,abs(along-.848))));
      dye=mix(dye,vec3(.3,.2,.1),stitch*fade*.8);
      diffuseColor.rgb*=dye;
    `)},e}function fM(e,t){let n=[],r=[];e.forEach(([e,i,a,o],s)=>{for(let c=0;c<26;c++){let l=c/26*Math.PI*2,u=Math.cos(l),d=Math.sin(l),f=d<0?.28:t;if(n.push(i*Math.sign(u)*Math.abs(u)**f,a+(o-a)*(d<0?0+.12*(1-Math.abs(d)**.3):.12+.88*Math.abs(d)**(d>0?.85:1)),e),!s)continue;let p=s*26+c,m=s*26+(c+1)%26;r.push(p-26,p,m-26,m-26,p,m)}});for(let[t,n]of[[0,!1],[e.length-1,!0]])for(let e=1;e<25;e++){let i=t*26;r.push(...n?[i,i+e+1,i+e]:[i,i+e,i+e+1])}let i=new rs;return i.setAttribute(`position`,new go(n,3)),i.setIndex(r),i.computeVertexNormals(),i}function pM(e){let t=new xi,n=new ep({color:bC.suede,roughness:.95}),r=new ep({color:bC.sole,roughness:.72}),i=new ep({color:0xd9d3c3,roughness:.8}),a=new ep({color:1381914,roughness:.9}),o=t=>e*.008*H.smoothstep(-t,.02,.16),s=(e,n)=>{let r=e.attributes.position;for(let e=0;e<r.count;e++)r.setX(e,r.getX(e)-o(r.getZ(e)));let i=new oc(e,n);return t.add(i),i};s(fM([[.075,.022,-.1,-.074],[.066,.034,-.1,-.072],[.03,.039,-.1,-.072],[-.04,.039,-.1,-.074],[-.11,.049,-.1,-.074],[-.16,.05,-.1,-.074],[-.195,.041,-.1,-.074],[-.215,.022,-.098,-.076]],.42),r),s(fM([[.074,.024,-.088,-.068],[.064,.0355,-.088,-.066],[.03,.0405,-.088,-.066],[-.04,.0405,-.088,-.067],[-.11,.0505,-.088,-.067],[-.16,.0515,-.088,-.066],[-.195,.0425,-.088,-.064],[-.217,.024,-.087,-.068]],.42),i),s(fM([[.07,.022,-.075,0],[.058,.034,-.075,.018],[.02,.038,-.075,.012],[-.03,.038,-.075,-.004],[-.07,.041,-.075,-.022],[-.12,.047,-.075,-.038],[-.165,.047,-.075,-.044],[-.195,.038,-.075,-.05],[-.21,.02,-.075,-.062]],.72),n),s(fM([[-.012,.017,-.02,.024],[-.05,.019,-.03,.005],[-.095,.02,-.045,-.022],[-.115,.016,-.05,-.034]],.6),a);for(let e=0;e<5;e++){let n=-.03-.017*e,r=.0135-.0108*e,a=new oc(new Tl(.0026,(.026+.002*e)*2,3,8),i);a.rotation.z=Math.PI/2,a.position.set(-o(n),r,n),t.add(a)}return bw(t),t}var mM=class{group=new xi;tubes=[];constructor(e){let t=dM();for(let e of[-1,1]){let n=new rs,r=new Float32Array(1610),i=[];for(let e=0;e<=sM;e++)for(let t=0;t<=cM;t++){let n=e*23+t;r.set([e/sM,t/cM],n*2),e&&t&&i.push(n-cM-2,n-cM-1,n-1,n-1,n-cM-1,n)}n.setAttribute(`position`,new po(new Float32Array(2415),3).setUsage(Ct)),n.setAttribute(`normal`,new po(new Float32Array(2415),3).setUsage(Ct)),n.setAttribute(`weave`,new po(r,2)),n.setIndex(i);let a=new oc(n,t);a.frustumCulled=!1,a.receiveShadow=!0;let o=new Float32Array(3220),s=e<0?0:1;for(let e=0;e<=sM;e++)for(let t=0;t<=cM;t++){let n=e/sM,r=t%cM/cM*Math.PI*2,i=-Math.cos(r),a=-Math.sin(r),c=.0034*H.smoothstep(n,.8,.95)*Math.sin(n*105+2*a+s)+.0036*Math.sin(n*31+3*r+s*2)*Math.sin(2*r+n*9)+.0028*Math.sin(n*58+2.6*Math.sin(3*r+n*11)+s);o.set([i,a,n<.02?0:c,n<.02?0:.0035*Math.exp(-(((n-.52)/.1)**2))*(1-i)*Math.sin(n*130+1.5*a)],(e*23+t)*4)}let c=pM(e);this.group.add(a,c),this.tubes.push({geo:n,shoe:c,folds:o,points:Array.from({length:7},()=>Tj())})}e.add(this.group)}update(e){this.group.visible&&this.tubes.forEach(({geo:t,shoe:n,points:r,folds:i},a)=>{let o=e.hips[a],s=e.knees[a],c=e.ankles[a];n.position.copy(c),n.quaternion.copy(e.toes[a]),Ej.subVectors(s,o),eM.subVectors(c,s),tM.copy(Ej).normalize(),oM.copy(eM).normalize();let l=Y(1-tM.dot(oM),0,1.6);tM.sub(oM),tM.lengthSq()<1e-5&&tM.set(0,0,-1),tM.normalize(),r[0].copy(o),r[1].copy(o).addScaledVector(Ej,.4),r[2].copy(o).addScaledVector(Ej,.82),r[3].copy(s).addScaledVector(tM,-.012*l),r[4].copy(s).addScaledVector(eM,.2),r[5].copy(s).addScaledVector(eM,.6),r[6].copy(c).addScaledVector(oM,.012),lM.fit(r);let u=t.attributes.position.array;for(let e=0;e<=sM;e++){let t=e/sM;lM.at(t,nM,rM),iM.copy(tM).addScaledVector(rM,-tM.dot(rM)).normalize(),aM.crossVectors(rM,iM);let n=uM(t,1),r=uM(t,2);nM.addScaledVector(iM,sj(t));for(let t=0;t<=cM;t++){let a=(e*23+t)*4,o=i[a+2]+l*i[a+3],s=i[a]*(r+o),c=i[a+1]*(n+o),d=a/4*3;u[d]=nM.x+iM.x*s+aM.x*c,u[d+1]=nM.y+iM.y*s+aM.y*c,u[d+2]=nM.z+iM.z*s+aM.z*c}}Cj(t,sM,cM,23,-1)})}},hM={head:`Helmet`,chest:`Chest`,bars:`Handlebar`},gM=[{name:`Helmet`,on:`head`,up:21,ahead:21,side:0,tilt:-20,turn:0},{name:`Chin`,on:`head`,up:-8,ahead:25,side:0,tilt:-10,turn:0},{name:`Chest`,on:`chest`,up:0,ahead:27,side:0,tilt:21,turn:0},{name:`Shoulder`,on:`chest`,up:24,ahead:12,side:19,tilt:25,turn:-4},{name:`Handlebar`,on:`bars`,up:11,ahead:-2,side:0,tilt:-10,turn:0}],_M=(e,t)=>t===`head`?e.head:t===`chest`?e.chest:e.bars,vM=(e,t)=>t===`head`?e.headTurn:t===`chest`?e.chestTurn:e.barsTurn,yM={head:[[0,.06,0,.155,.175,.19],[0,-.075,-.07,.15,.08,.165],[0,.148,-.15,.125,.042,.09]],chest:[[0,-.03,-.05,.21,.5,.172],[0,-.22,0,.21,.25,.2],[0,.115,-.07,.27,.112,.112]],bars:[[0,0,0,.3,.06,.06]]},bM=.42;function xM(e,t){t.length()>bM&&t.setLength(bM);for(let n=0;n<2;n++)for(let[n,r,i,a,o,s]of yM[e]){let e=(t.x-n)/a,c=(t.y-r)/o,l=(t.z-i)/s,u=Math.hypot(e,c,l);u>=1||(u<.05?t.z=i-s:t.set(n+e/u*a,r+c/u*o,i+l/u*s))}return t}var SM=new G,CM=new G,wM=new G,TM=new W,EM=new W,eN=new ti(0,0,0,`YXZ`),tN=new G,nN=new G,rN=new G;function iN(e,t,n,r){CM.subVectors(n,t);let i=Y(wM.subVectors(e,t).dot(CM)/CM.lengthSq(),0,1);wM.copy(e).sub(t).addScaledVector(CM,-i);let a=wM.length(),o=(r-a)/.02;o>-6&&a>1e-4&&e.addScaledVector(wM,.02*(o>8?o:Math.log1p(Math.exp(o)))/a)}var aN=28*Math.PI/180,oN=class{now=new W;was=new W;slow=new W;rate=new G;on;reset(){this.on=void 0}step(e,t,n){let r=vM(e,t);if(this.was.copy(this.now),this.on!==t||n<=0){this.now.copy(r),this.slow.copy(r),this.on!==t&&this.was.copy(r),this.on=t,this.rate.setScalar(0);return}TM.copy(this.slow).invert().premultiply(r),TM.w<0&&TM.set(-TM.x,-TM.y,-TM.z,-TM.w);let i=Math.hypot(TM.x,TM.y,TM.z),a=2*Math.atan2(i,TM.w),o=i>1e-9?a/i:2,s=44*(3.6/44)**n;CM.set(TM.x,TM.y,TM.z).multiplyScalar(o),this.rate.addScaledVector(CM.multiplyScalar(s*s).addScaledVector(this.rate,-2*s),q);let c=this.rate.length()*q;c>1e-9&&this.slow.premultiply(TM.setFromAxisAngle(CM.copy(this.rate).normalize(),c)).normalize();let l=this.slow.angleTo(r),u=aN*(.5+.5*n);this.now.copy(this.slow),l>1e-6&&this.now.slerp(r,1-u*Math.tanh(l/u)/l)}};function sN(e,t,n,r,i,a,o,s){let c=vM(e,n.on),l=n.on===`head`?1:n.on===`chest`?.3:0;xM(n.on,SM.set(n.side,n.up,-n.ahead));let u=n.tilt,d=n.turn,f=0;r&&i&&l&&(SM.x+=l*H.lerp(i.at.x,r.at.x,a),SM.y+=l*H.lerp(i.at.y,r.at.y,a),SM.z+=l*H.lerp(i.at.z,r.at.z,a),u+=l*H.lerp(i.angle.x,r.angle.x,a),d+=l*H.lerp(i.angle.y,r.angle.y,a),f+=l*H.lerp(i.angle.z,r.angle.z,a)),o.copy(SM).applyQuaternion(c).add(_M(e,n.on));for(let t=0;t<2;t++){iN(o,e.head,e.neck,.12),iN(o,e.neck,e.chest,.195),iN(o,e.chest,e.waist,.21),iN(o,e.waist,e.pelvis,.21),n.on!==`head`&&iN(o,e.head,e.eye,.2);for(let t=0;t<2;t++)iN(o,e.hips[t],e.knees[t],.14),iN(o,e.knees[t],e.ankles[t],.115),iN(o,e.shoulders[t],e.elbows[t],.12),iN(o,e.elbows[t],e.wrists[t],.11)}if(s.copy(t).multiply(EM.setFromEuler(eN.set(u,0,0))).multiply(EM.setFromEuler(eN.set(0,d,f))),n.smooth>0){rN.set(0,0,1).applyQuaternion(s);let e=Math.hypot(rN.x,rN.z);tN.set(rN.z,0,-rN.x).divideScalar(e||1),nN.set(1,0,0).applyQuaternion(s);let t=Math.atan2(nN.y,nN.dot(tN));t*=1-H.smoothstep(Math.abs(t),.9,2),s.multiply(EM.setFromAxisAngle(nN.set(0,0,1),-t*.6*n.smooth*H.smoothstep(e,.15,.5)))}s.multiply(EM.setFromAxisAngle(nN.set(0,0,1),n.roll))}function cN(){let e=new E8,t=new yC,n=new nC(e.y),r=hk(),i=new pO;e.tick=200;for(let a=0;a<240;a++)vk(r,e,n,t),i.step(r,e,t);return{bones:i.now,pose:r}}var lN=class{bones;middle;pitch={};constructor(){let{bones:e,pose:t}=cN();this.bones=e,this.middle=t.position.clone();for(let t of[`head`,`chest`,`bars`])this.pitch[t]=new ti().setFromQuaternion(vM(e,t),`YXZ`).x}flat(e){return[this.middle.z-e.z,e.y-this.middle.y]}place(e){let t=e.mountOn,n=this.pitch[t],[r,i]=this.flat(_M(this.bones,t)),a=e.mountUp/100,o=e.mountAhead/100;return{x:r+o*Math.cos(n)-a*Math.sin(n),y:i+o*Math.sin(n)+a*Math.cos(n),angle:n*180/Math.PI+e.mountTilt}}nearest(e,t){let n=`head`,r=1/0;for(let[i,a]of[[`head`,.15],[`chest`,.17],[`bars`,.03]]){let[o,s]=this.flat(_M(this.bones,i)),c=Math.hypot(e-o,t-s)-a;c<r&&(r=c,n=i)}return n}move(e,t,n,r,i=this.nearest(e,t)){let a=this.pitch[i],[o,s]=this.flat(_M(this.bones,i)),c=e-o,l=t-s,u=xM(i,new G(r/100,l*Math.cos(a)-c*Math.sin(a),-(c*Math.cos(a)+l*Math.sin(a))));return{mountOn:i,mountUp:Math.round(u.y*100),mountAhead:Math.round(-u.z*100),mountTilt:this.tilt(n,i)}}tilt(e,t){let n=e-this.pitch[t]*180/Math.PI;return Math.round(Math.max(-90,Math.min(90,(n+540)%360-180)))}},uN=`
  #settings .mount{margin:10px -6px 0}
  #settings .mount svg{display:block;width:100%;height:auto;background:#142a30;border-radius:8px;touch-action:none;cursor:crosshair;user-select:none}
  #settings .mount [role=slider]{cursor:grab;outline:none} #settings .mount [role=slider]:active{cursor:grabbing}
  #settings .mount .ring{opacity:0} #settings .mount [role=slider]:focus-visible .ring{opacity:1}
  #settings .mount .presets{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
  #settings .mount .presets button{padding:7px 10px;font-size:13px;flex:1 0 auto}
  #settings .mount .presets button[aria-pressed=true]{background:#ffcf14;color:#0b1b20}
  #settings .mount p{margin-top:10px}
  #settings .mount .read{display:flex;justify-content:space-between;gap:12px;margin-top:8px;font-size:12.5px;font-weight:600;color:#b9c9c4;font-variant-numeric:tabular-nums}
`,dN=160,fN=-.98,pN=1.62,mN=360,hN=292,gN;function _N(e,t){gN??=new lN;let n=gN,{bones:r}=n;document.getElementById(`mount-style`)||document.head.append(Object.assign(document.createElement(`style`),{id:`mount-style`,textContent:uN}));let i=e=>(e-fN)*dN,a=e=>(pN-e)*dN,o=e=>{let[t,r]=n.flat(e);return`${i(t).toFixed(1)} ${a(r).toFixed(1)}`},s=new W().setFromEuler(new ti(-Math.PI/20,0,0)),c=w5.clone().lerp(a7,.5),l=e=>{let t=e.clone().sub(c).applyQuaternion(s).multiplyScalar(.001);return`${i(-t.z).toFixed(1)} ${a(t.y).toFixed(1)}`},u=e=>`M`+e.join(`L`),d=(e,t,n)=>`<path d="${e}" stroke="${t}" stroke-width="${n}"/>`,f=(e,t,n)=>{let i=new G(0,-.085,-.17).applyQuaternion(r.toes[e]).add(r.ankles[e]),a=new G(0,-.085,.04).applyQuaternion(r.toes[e]).add(r.ankles[e]);return d(u([o(a),o(i)]),n,11)+d(u([o(r.hips[e]),o(r.knees[e]),o(r.ankles[e])]),t,20)},p=(e,t,n)=>{let i=new G(0,-.005,-.09).applyQuaternion(r.barsTurn).add(r.wrists[e]);return d(u([o(r.wrists[e]),o(i)]),n,12)+d(u([o(r.shoulders[e]),o(r.elbows[e]),o(r.wrists[e])]),t,15)},m=e=>e.map(([e,t])=>o(new G(0,t,-e).applyQuaternion(r.headTurn).add(r.head))),h=`#6f8487`,g=$(0,-24,700),_=$(0,265,771),v=t7(500),y=t7(420),b=m([[-.1,-.1],[-.155,.02],[-.14,.13],[-.06,.195],[.05,.19],[.125,.125],[.14,.06],[.1,-.01],[.17,-.05],[.185,-.11],[.09,-.125]]),x=m([[.09,.15],[.215,.17],[.12,.12]]),S=document.createElement(`div`);S.className=`mount`,S.innerHTML=`
    <svg viewBox="0 0 ${mN} ${hN}" aria-label="Rider from the side. Drag the camera to move it and the arrow to aim it.">
      <defs><clipPath id="mount-frame"><rect width="${mN}" height="${hN}" rx="8"/></clipPath></defs>
      <g clip-path="url(#mount-frame)" fill="none" stroke-linecap="round" stroke-linejoin="round" pointer-events="none">
        <path d="M0 ${a(-.346).toFixed(1)}H${mN}" stroke="#6b4a37" stroke-width="3"/>
        <g stroke="#40555a" stroke-width="7"><circle cx="${i(.545)}" cy="${a(0)}" r="${.325*dN}"/><circle cx="${i(-.545)}" cy="${a(0)}" r="${.325*dN}"/></g>
        ${f(0,`#28333b`,`#5d4a3c`)}${p(0,`#1c5750`,`#8a4a22`)}
        ${d(u([l(a7),l(g),l(y),l(v),l(_),l(a7)]),h,5)}${d(u([l(g),l(_)]),h,5)}
        ${d(u([l(w5),l(e7(0,300)),l(t7(600)),l(r7)]),`#93a5a6`,6)}
        ${d(u([o(r.balls[0]),l(g),o(r.balls[1])]),`#93a5a6`,4)}
        ${f(1,`#3b4953`,`#8a6d55`)}
        ${d(`M${o(r.pelvis)}C${o(r.waist)} ${o(r.chest)} ${o(r.neck)}`,`#2f7f75`,40)}
        ${d(u([o(r.neck),o(r.head)]),`#1b2429`,18)}
        ${p(1,`#3a9487`,`#e0732e`)}
        <path d="M${b.join(`L`)}Z" fill="#dfe6e2" stroke="#dfe6e2" stroke-width="5"/>
        <path d="M${x.join(`L`)}Z" fill="#dfe6e2" stroke="#dfe6e2" stroke-width="3"/>
        <path d="M${m([[.142,.075],[.06,.07],[.055,-.005],[.115,-.012]]).join(`L`)}Z" fill="#26343a" stroke="#26343a" stroke-width="3"/>
        <path class="cone" fill="#ffcf14" opacity=".2"/>
      </g>
      <g class="aim" role="slider" tabindex="0" aria-label="Camera angle" aria-valuemin="-180" aria-valuemax="180">
        <path class="stem" stroke="#ffcf14" stroke-width="2.5"/><circle class="grab" r="20" fill="transparent"/>
        <circle class="ring" r="13" fill="none" stroke="#fff" stroke-width="2"/><path class="tip" d="M-7 -8L9 0L-7 8Z" fill="#ffcf14" stroke="#0b1b20" stroke-width="1.5" stroke-linejoin="round"/>
      </g>
      <g class="dot" role="slider" tabindex="0" aria-label="Camera position" aria-valuemin="-42" aria-valuemax="42">
        <circle r="22" fill="transparent"/><circle class="ring" r="15" fill="none" stroke="#fff" stroke-width="2"/>
        <circle r="9" fill="#ffcf14" stroke="#0b1b20" stroke-width="2"/><circle r="3.4" fill="#0b1b20"/>
      </g>
    </svg>
    <div class="read"><span class="where"></span><span class="angle"></span></div>
    <div class="presets"></div>
    <p>Drag the camera to move it and the arrow to aim it. With the keyboard, use Tab and the arrow keys, with Shift for bigger steps.</p>`;let C=S.querySelector(`svg`),w=S.querySelector(`.dot`),T=S.querySelector(`.aim`),E=e=>S.querySelector(e);function D(){let{x:t,y:r,angle:o}=n.place(e),s=o*Math.PI/180,c=i(t),l=a(r),u=Math.min(80,e.fov/2)*Math.PI/180,d=e=>`${(c+130*Math.cos(e)).toFixed(1)} ${(l-130*Math.sin(e)).toFixed(1)}`;E(`.cone`).setAttribute(`d`,`M${c.toFixed(1)} ${l.toFixed(1)}L${d(s+u)}A130 130 0 0 1 ${d(s-u)}Z`),w.setAttribute(`transform`,`translate(${c.toFixed(1)} ${l.toFixed(1)})`),T.setAttribute(`transform`,`translate(${c.toFixed(1)} ${l.toFixed(1)}) rotate(${(-o).toFixed(1)}) translate(58 0)`),E(`.stem`).setAttribute(`d`,`M-49 0H-6`);let f=Math.round(o),p=`${e.mountUp<0?`${-e.mountUp} cm below`:`${e.mountUp} cm above`}, ${e.mountAhead<0?`${-e.mountAhead} cm behind`:`${e.mountAhead} cm in front`}`,m=f===0?`Level`:f<0?`${-f}° down`:`${f}° up`;E(`.where`).textContent=`On the ${hM[e.mountOn].toLowerCase()} · ${e.mountUp} cm up · ${e.mountAhead} cm forward`,E(`.angle`).textContent=m,w.setAttribute(`aria-valuenow`,String(e.mountUp)),w.setAttribute(`aria-valuetext`,`${hM[e.mountOn]}, ${p}`),T.setAttribute(`aria-valuenow`,String(f)),T.setAttribute(`aria-valuetext`,m),S.querySelectorAll(`button`).forEach((t,n)=>{let r=gM[n];t.setAttribute(`aria-pressed`,String(r.on===e.mountOn&&r.up===e.mountUp&&r.ahead===e.mountAhead&&r.side===e.mountSide&&r.tilt===e.mountTilt&&r.turn===e.mountTurn))})}let O=e=>{t(e),D()};for(let e of gM){let t=Object.assign(document.createElement(`button`),{type:`button`,textContent:e.name});t.onclick=()=>O({mountOn:e.on,mountUp:e.up,mountAhead:e.ahead,mountSide:e.side,mountTilt:e.tilt,mountTurn:e.turn}),E(`.presets`).append(t)}let k=e=>{let t=C.getBoundingClientRect(),n=mN/t.width;return{x:(e.clientX-t.left)*n,y:(e.clientY-t.top)*n}},A,j={x:0,y:0};function M(t){let r=k(t),o=n.place(e);A===`dot`?O(n.move((r.x-j.x)/dN+fN,pN-(r.y-j.y)/dN,o.angle,e.mountSide)):Math.hypot(r.x-i(o.x),r.y-a(o.y))>6&&O({mountTilt:n.tilt(Math.atan2(a(o.y)-r.y,r.x-i(o.x))*180/Math.PI,e.mountOn)})}C.addEventListener(`pointerdown`,t=>{if(t.button)return;let r=k(t),o=n.place(e),s=o.angle*Math.PI/180,c=i(o.x),l=a(o.y),u=Math.hypot(r.x-c,r.y-l),d=Math.hypot(r.x-c-58*Math.cos(s),r.y-l+58*Math.sin(s));A=d<26&&d<u?`aim`:`dot`,j=A===`dot`&&u<26?{x:r.x-c,y:r.y-l}:{x:0,y:0},C.setPointerCapture(t.pointerId),(A===`aim`?T:w).focus({preventScroll:!0}),t.preventDefault(),(A===`aim`||u>=26)&&M(t)}),C.addEventListener(`pointermove`,e=>{A&&M(e)});for(let e of[`pointerup`,`pointercancel`])C.addEventListener(e,()=>{A=void 0});let N={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]};return w.addEventListener(`keydown`,t=>{let r=N[t.key];if(!r)return;t.preventDefault();let i=n.place(e),a=t.shiftKey?5:1,o=[e.mountOn,e.mountUp,e.mountAhead].join();for(let t=1;t<4;t++){let s=n.move(i.x+r[0]*.01*a*t,i.y+r[1]*.01*a*t,i.angle,e.mountSide);if([s.mountOn,s.mountUp,s.mountAhead].join()!==o){O(s);break}}}),T.addEventListener(`keydown`,t=>{let n=N[t.key];n&&(t.preventDefault(),O({mountTilt:Math.max(-90,Math.min(90,e.mountTilt+(n[0]<0||n[1]>0?1:-1)*(t.shiftKey?5:1)))}))}),S.addEventListener(`refresh`,D),D(),S}var vN=420,yN=.021,bN=class{curved;mesh;position=new Float32Array(vN*4*3);strength=new Float32Array(vN*4);next=0;last=[void 0,void 0];constructor(e,t){this.curved=t;let n=new rs,r=[],i=new Float32Array(vN*4);for(let e=0;e<vN;e++){let t=e*4;r.push(t,t+2,t+1,t+1,t+2,t+3),i.set([-1,1,-1,1],t)}n.setAttribute(`position`,new po(this.position,3).setUsage(Ct)),n.setAttribute(`strength`,new po(this.strength,1).setUsage(Ct)),n.setAttribute(`across`,new po(i,1)),n.setIndex(r),this.mesh=new oc(n,new Tf({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:2,vertexShader:`
        attribute float strength,across;varying float dark,edge;varying vec3 at;
        void main(){dark=strength;edge=across;at=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
      `,fragmentShader:`
        varying float dark,edge;varying vec3 at;
        float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
        void main(){
          float grain=hash(floor(at.xz*170.));
          float side=1.-smoothstep(.55+.3*grain,1.,abs(edge));
          gl_FragColor=vec4(vec3(.055,.031,.018),dark*side*(.5+.35*grain));
        }
      `})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,e.add(this.mesh)}reset(){this.strength.fill(0),this.next=0,this.last=[void 0,void 0],this.mesh.geometry.attributes.strength.needsUpdate=!0}step(e){let t=e.position,n=e.yaw+e.drift;for(let[r,i]of[e.front,e.rear].entries()){if(!i.skid||!i.ground||i.on!==`dirt`||e.speed<.5){this.last[r]=void 0;continue}let a=t.right+i.rx*Math.sin(n),o=t.forward+i.rx*Math.cos(n),s=e.x+i.rx*Math.sin(n-e.direction),c=i.d,l=this.last[r];if(l){let t=a-l.right,n=o-l.forward,u=Math.hypot(t,n);if(u<.05)continue;let d=yN*(1+1.4*Math.abs(Math.sin(r||e.ending?e.drift:0))),f=n/u*d,p=-t/u*d,m=this.next++%vN*4,h=(e,t,n,r,i,a)=>this.position.set([t+r*f,p9(i,a,this.curved)+.004,-(n+r*p)],(m+e)*3);h(0,l.right,l.forward,-1,l.x,l.d),h(1,l.right,l.forward,1,l.x,l.d),h(2,a,o,-1,s,c),h(3,a,o,1,s,c);let g=Math.min(1,i.load/4)*Math.min(1,e.speed/2.5);this.strength.fill(g,m,m+4),this.mesh.geometry.attributes.position.needsUpdate=!0,this.mesh.geometry.attributes.strength.needsUpdate=!0}this.last[r]={right:a,forward:o,x:s,d:c}}}},xN={stance:`Rider setup`,pedal:`Bike controls`,pop:`Jumps & landings`,back:`Braking`,hints:`On the trail`,slowAngle:`Steering limits`,steer:`Response & traction`,berm:`Line assists`,hubEnabled:`Drivetrain`,pixels:`Rendering`,touchSense:`Adjustments`},SN=[`stance`,`foot`,`pedal`,`keys`,`pump`,`whip`,`nose`,`pop`,`land`,`flipAssist`,`trim`,`back`,`squeeze`,`hints`];function CN(e,t){let n=Array.from(e.querySelectorAll(`fieldset`)),r=e=>e.querySelector(`input`).name;t===`Riding`&&(n.sort((e,t)=>SN.indexOf(r(e))-SN.indexOf(r(t))),e.append(...n));for(let e of n){let t=r(e),n=xN[t];if(n){let t=document.createElement(`h3`);t.textContent=n,t.className=`division`,e.before(t)}let i=e.querySelector(`legend`),a=e.querySelector(`p`),o=e.querySelector(`.picks`);if(a){let n=document.createElement(`button`);n.type=`button`,n.className=`help`,n.textContent=`?`,n.setAttribute(`aria-label`,`About `+i.textContent),n.setAttribute(`aria-controls`,a.id=`explain-`+t),n.setAttribute(`aria-expanded`,`false`),n.onclick=()=>{a.hidden=!a.hidden,n.setAttribute(`aria-expanded`,String(!a.hidden))},a.hidden=!0,e.append(a),i.append(n)}let s=o.querySelector(`input[type=range]`);if(s)for(let e of[-1,1]){let t=document.createElement(`button`);t.className=`nudge`,t.type=`button`,t.textContent=e<0?`−`:`+`,t.setAttribute(`aria-label`,(e<0?`Decrease `:`Increase `)+i.firstChild.textContent),t.onclick=()=>{s.stepUp(e),s.dispatchEvent(new Event(`input`,{bubbles:!0}))},e<0?o.prepend(t):o.append(t)}else o.textContent.length>18&&e.classList.add(`wide`)}let i=e.querySelector(`nav`);i.onkeydown=e=>{if(![`ArrowLeft`,`ArrowRight`,`Home`,`End`].includes(e.key))return;e.preventDefault();let t=Array.from(i.querySelectorAll(`button`)),n=t.indexOf(e.target);t[e.key===`Home`?0:e.key===`End`?t.length-1:(n+t.length+(e.key===`ArrowRight`?1:-1))%t.length].click()}}var wN=`
#settings{width:min(100vw,500px);max-width:100vw;height:100dvh;background:#101d21fa;color:#f6faf8;overscroll-behavior:contain;
  --pad:20px;--gold:#ffcf14;--line:#ffffff16;scroll-padding:102px 0 74px;box-shadow:-12px 0 48px #07111640;
  padding-right:env(safe-area-inset-right);scrollbar-width:thin;scrollbar-color:#466062 transparent}
#settings::backdrop{background:#07141833}
#settings header,#settings footer{background:#122429;z-index:3}
#settings header{padding:calc(18px + env(safe-area-inset-top)) var(--pad) 0}
#settings h2{border-left:5px solid var(--gold);padding-left:10px;font-size:22px;text-transform:uppercase;letter-spacing:-.03em}
#settings nav{justify-content:space-between;gap:4px;flex-wrap:wrap}
#settings nav button{font-size:13px;border-radius:0;padding:10px 0;letter-spacing:0}
#settings nav button:hover{color:white}
#settings h3.division{display:flex;align-items:center;gap:12px;padding:20px var(--pad) 4px;font-size:11px;letter-spacing:.14em}
#settings h3.division:after{content:'';height:1px;flex:1;background:#ffffff20}
#settings fieldset{margin:0 var(--pad);padding:9px 0;border-bottom:1px solid var(--line);display:flow-root}
#settings fieldset legend{width:44%;font-size:14px;min-height:40px;display:flex;align-items:center;line-height:1.2}
#settings fieldset.wide legend,#settings fieldset:has(.slide) legend{width:100%;min-height:30px}
#settings fieldset .picks{clear:none;margin:0 0 0 45%;gap:2px;background:#ffffff0b;box-shadow:inset 0 0 0 1px var(--line);border-radius:8px}
#settings fieldset.wide .picks,#settings fieldset .slide{clear:both;margin:0}
#settings fieldset .picks label{font-size:13px;padding:8px 4px;line-height:18px;border-radius:5px;color:#c4d3d5}
#settings .picks label:has(:checked){background:var(--gold);color:#142329}
#settings .picks label:hover:not(:has(:checked)){background:#ffffff10}
#settings fieldset .slide{gap:12px;background:none;box-shadow:none;padding:3px 0}
#settings .slide input{height:32px;cursor:pointer;width:100%}
#settings output{color:var(--gold);font-size:14px}
#settings button.help,#settings button.nudge{display:inline-grid;place-items:center;flex:none;padding:0;line-height:1}
#settings button.help{font-size:12px;margin-left:6px;border-radius:50%;width:24px;height:24px;color:#c0d0d2;background:transparent;border:1px solid #ffffff35}
#settings button.help[aria-expanded=true]{color:var(--gold);border-color:var(--gold)}
#settings button.nudge{width:36px;height:34px;font-size:19px}
#settings p{font-size:13px;line-height:1.42;padding:8px 4px 2px 0;color:#ccdadb}
#settings footer{position:sticky;bottom:0;padding:12px var(--pad) calc(12px + env(safe-area-inset-bottom));gap:12px;margin-top:8px}
#settings footer button{padding:12px 16px}
#settings footer .done{flex:1;font-weight:800}
@media(max-width:440px){
  #settings{--pad:14px}
  #settings nav button{font-size:12px}
  #settings fieldset legend{font-size:13px;width:40%}
  #settings fieldset .picks{margin-left:41%}
  #settings fieldset .picks label{font-size:12px;white-space:normal;padding-inline:3px}
}
@media(max-height:500px){
  #settings{--pad:16px;scroll-padding:54px 0 60px}
  #settings header{padding-top:env(safe-area-inset-top)}
  #settings h2{position:absolute;clip-path:inset(100%)}
  #settings h3.division{padding-top:12px}
  #settings fieldset{padding:6px 0}
  #settings footer{padding-block:6px max(6px,env(safe-area-inset-bottom))}
  #settings footer button{padding-block:10px}
}
.touch #settings{width:min(100vw,calc(470px + env(safe-area-inset-right)))}
.touch #settings header{padding-top:env(safe-area-inset-top)}
.touch #settings nav{display:grid;grid-template-columns:repeat(6,auto);gap:2px;overflow:visible}
.touch #settings nav button{padding:14px 0;font-size:clamp(11px,3vw,13px)}
.touch #settings fieldset .picks label{padding:11px 3px}
.touch #settings button.help{width:30px;height:30px}
.touch #settings button.nudge{height:40px;width:40px}
.touch #settings footer{padding:8px var(--pad) max(8px,env(safe-area-inset-bottom))}
.touch #settings footer button{padding:12px}
`,TN=[{key:`stance`,group:`Riding`,label:`Forward foot`,note:`Goofy leads with the right foot. Regular leads with the left. Changes during a run apply on reset.`,options:[[`right`,`Right · Goofy`],[`left`,`Left · Regular`]]},{key:`flipAssist`,group:`Riding`,label:`Flip assist`,note:`Adjusts your tuck near landing. Hold to spin faster or release to slow down.`,options:[[`off`,`Off`],[`on`,`On`]]},{key:`hints`,group:`Riding`,label:`Center hints`,note:`Show jump, pump and turn reminders on the trail.`,options:[[`off`,`Off`],[`on`,`On`]]},{key:`pop`,group:`Riding`,label:`Pop timing`,note:`Assisted extends the legs at the right moment if you are loaded. On release extends them exactly when you let go of Space.`,options:[[`assisted`,`Assisted`],[`manual`,`On release`]]},{key:`land`,group:`Riding`,label:`Landing`,note:`Assisted tips the bike to match the slope before touchdown. Manual leaves the angle to your nose keys.`,options:[[`assisted`,`Assisted`],[`manual`,`Manual`]]},{key:`pump`,group:`Riding`,label:`Pumping`,note:`Automatic pushes through every dip. You still time the pop.`,options:[[`manual`,`Hold Shift`],[`auto`,`Automatic`]]},{key:`pedal`,group:`Riding`,label:`Pedalling`,note:`Toggle keeps pedalling after one tap. Brake or tap again to stop.`,options:[[`hold`,`Hold`],[`toggle`,`Toggle`]]},{key:`keys`,group:`Riding`,label:`Steering keys`,note:`Smooth eases each key press in over a tenth of a second.`,options:[[`direct`,`Direct`],[`smooth`,`Smooth`]]},{key:`nose`,group:`Riding`,label:`Nose keys`,note:`Also flips the right stick.`,options:[[`push`,`I down, K up`],[`pull`,`I up, K down`]]},{key:`trim`,group:`Riding`,label:`Nose keys at landing`,note:`Held keeps your angle to the ground, so let go in time. Eased brings the bike level just before touchdown.`,options:[[`held`,`Held`],[`eased`,`Eased`]]},{key:`back`,group:`Riding`,label:`Back key brakes`,note:`S, Down and LT. Q always works the front brake alone and E the rear alone. On a pad those are X and B.`,options:[[`both`,`Both`],[`rear`,`Rear`],[`front`,`Front`]]},{key:`squeeze`,group:`Riding`,label:`Both brakes`,note:`Controlled stops just short of a skid. Full pulls both levers to the bar, with everything that follows.`,options:[[`modulated`,`Controlled`],[`full`,`Full`]]},{key:`foot`,group:`Riding`,label:`Foot down at start`,note:`Choose which foot rests on the dirt at the gate. This does not change your forward foot.`,options:[[`right`,`Right`],[`left`,`Left`],[`random`,`Random`]]},{key:`whip`,group:`Riding`,label:`Whip direction`,note:`Which way the tail swings when you press right in the air.`,options:[[`right`,`Tail right`],[`left`,`Tail left`]]},{key:`camera`,group:`Camera`,label:`View`,note:`C switches while riding. Ride is the rider’s own eyes. Rider is a camera strapped to the rider. Steady holds the horizon.`,options:[[`ride`,`Ride`],[`rider`,`Rider`],[`steady`,`Steady`]]},{key:`head`,group:`Camera`,view:`ride`,label:`Head follows the bike`,note:`Natural follows helmet footage. Calm halves the nod. Steady view ignores it.`,options:[[`natural`,`Natural`],[`calm`,`Calm`]]},{key:`mountOn`,group:`Camera`,view:`rider`,drawn:!0,label:`Fixed to`,note:``,options:[[`head`,`Helmet`],[`chest`,`Chest`],[`bars`,`Handlebar`]]},{key:`quality`,group:`Graphics`,label:`Quality`,note:`Sets resolution, shadows, contact shading, grass and scenery distance together. None is marked once you mix your own.`,options:[[`full`,`Full`],[`balanced`,`Balanced`],[`fast`,`Fast`]]},{key:`blur`,group:`Graphics`,label:`Motion blur`,note:`Natural matches a half-open shutter at 60 frames per second.`,options:[[`natural`,`Natural`],[`light`,`Light`],[`off`,`Off`]]},{key:`dust`,group:`Graphics`,label:`Dust and grit`,note:``,options:[[`on`,`On`],[`off`,`Off`]]},{key:`legs`,group:`Graphics`,label:`Rider legs`,note:``,options:[[`on`,`On`],[`off`,`Off`]]},{key:`shadows`,group:`Graphics`,label:`Shadows`,note:``,options:[[`high`,`High`],[`low`,`Low`],[`off`,`Off`]]},{key:`contact`,group:`Graphics`,label:`Contact shading`,note:`Soft darkening where surfaces meet.`,options:[[`on`,`On`],[`off`,`Off`]]},{key:`fps`,group:`Graphics`,label:`Frame rate counter`,note:``,options:[[`off`,`Off`],[`on`,`On`]]},{key:`adapt`,group:`Graphics`,label:`Resolution: Auto`,note:`Draws fewer pixels while frames run slow and more again when there is room. The Resolution slider sets the most.`,options:[[`off`,`Off`],[`on`,`On`]]},{key:`hubEnabled`,group:`Sound`,label:`Rear hub`,note:`Press H to switch the hub on or off while riding. Wind, tires and landings stay on.`,options:[[`on`,`On`],[`off`,`Off`]]},{key:`hub`,group:`Sound`,label:`Hub sound`,note:`Classic has a soft mechanical tick. Quiet clicks less often. Loud has a faster, brighter ratchet.`,options:[[`classic`,`Classic`],[`quiet`,`Quiet`],[`loud`,`Loud`]]},{key:`steering`,group:`Touch`,label:`Steering`,note:`Hold sideways at the lip for a 360 or diagonally down for a flatspin. Swipe down on the right grip to barspin or the left for opposite. Swipe across the bottom to tailwhip, left for opposite.`,options:[[`slide`,`Stick`],[`tilt`,`Tilt`]]},{key:`touchPedal`,group:`Touch`,label:`Pedalling`,note:`Automatic keeps pedalling unless you brake. Tap Pedal to coast.`,options:[[`auto`,`Automatic`],[`hold`,`Hold`]]},{key:`touchSide`,group:`Touch`,label:`Hop and brake buttons`,note:``,options:[[`right`,`Right`],[`left`,`Left`]]}],EN=[{key:`fov`,group:`Camera`,label:`Field of view`,note:``,min:80,max:112,step:2,unit:`°`,initial:106},{key:`rush`,group:`Camera`,label:`Extra width at speed`,note:`Added gradually from 15 to 45 km/h.`,min:0,max:20,step:1,unit:`°`,initial:7},{key:`life`,group:`Camera`,label:`Small head movements`,note:`Breathing, looking around, pedalling and shocks. Also while standing.`,min:0,max:200,step:10,unit:`%`,initial:100},{key:`camUp`,group:`Camera`,view:`ride`,label:`Height`,note:``,min:-40,max:25,step:1,unit:` cm`,initial:0},{key:`camBack`,group:`Camera`,view:`ride`,label:`Back / forward`,note:`Below zero is forward.`,min:-45,max:18,step:1,unit:` cm`,initial:0},{key:`camSide`,group:`Camera`,view:`ride`,label:`Left / right`,note:``,min:-30,max:30,step:1,unit:` cm`,initial:0},{key:`camTilt`,group:`Camera`,view:`ride`,label:`Look up / down`,note:``,min:-30,max:30,step:1,unit:`°`,initial:0},{key:`camTurn`,group:`Camera`,view:`ride`,label:`Turn`,note:``,min:-30,max:30,step:1,unit:`°`,initial:0},{key:`camRoll`,group:`Camera`,view:`ride`,label:`Roll`,note:``,min:-15,max:15,step:1,unit:`°`,initial:0},{key:`mountUp`,group:`Camera`,view:`rider`,drawn:!0,label:`Height`,note:``,min:-42,max:42,step:1,unit:` cm`,initial:21},{key:`mountAhead`,group:`Camera`,view:`rider`,drawn:!0,label:`Forward`,note:``,min:-42,max:42,step:1,unit:` cm`,initial:21},{key:`mountTilt`,group:`Camera`,view:`rider`,drawn:!0,label:`Look up / down`,note:``,min:-90,max:90,step:1,unit:`°`,initial:-20},{key:`mountSide`,group:`Camera`,view:`rider`,label:`Left / right`,note:``,min:-30,max:30,step:1,unit:` cm`,initial:0},{key:`mountTurn`,group:`Camera`,view:`rider`,label:`Turn`,note:``,min:-60,max:60,step:1,unit:`°`,initial:0},{key:`mountRoll`,group:`Camera`,view:`rider`,label:`Roll`,note:``,min:-15,max:15,step:1,unit:`°`,initial:0},{key:`mountSmooth`,group:`Camera`,view:`rider`,label:`Steadying`,note:`0 is raw, exactly as strapped on. 100 is the smoothest an action camera gets.`,min:0,max:100,step:5,unit:`%`,initial:70},{key:`slowAngle`,group:`Physics`,label:`Steering angle at 10 km/h`,note:`Approximate fork angle at full input on flat dirt. The bars still turn freely at a stop.`,min:10,max:35,step:1,unit:`°`,initial:20},{key:`midAngle`,group:`Physics`,label:`Steering angle at 25 km/h`,note:`The bike blends between these three settings as you change speed.`,min:5,max:15,step:.5,unit:`°`,initial:10},{key:`fastAngle`,group:`Physics`,label:`Steering angle at 40 km/h`,note:`Higher angles add cornering grip for tighter turns. Braking and loose dirt still limit the turn.`,min:2,max:7,step:.5,unit:`°`,initial:4.5},{key:`steer`,group:`Physics`,label:`Steering strength at speed`,note:`Scales the angle targets above walking pace. Grip limits how tightly you can turn.`,min:70,max:180,step:5,unit:`%`,initial:100},{key:`response`,group:`Physics`,label:`Steering response`,note:`How quickly the bars and the lean follow your keys. Lower is calmer.`,min:50,max:180,step:5,unit:`%`,initial:100},{key:`grip`,group:`Physics`,label:`Grip`,note:`How hard the tires hold in turns and under the brakes. Low feels like loose dirt.`,min:70,max:160,step:5,unit:`%`,initial:100},{key:`berm`,group:`Physics`,label:`Berm hold`,note:`Hold the key and the berm carries you around. At 0% you time every press yourself.`,min:0,max:100,step:10,unit:`%`,initial:100},{key:`help`,group:`Physics`,label:`Line help`,note:`Gently straightens the bike along the trail when you let go of steering.`,min:0,max:100,step:10,unit:`%`,initial:0},{key:`pixels`,group:`Graphics`,label:`Resolution`,note:`The strongest lever on frame rate.`,min:40,max:150,step:5,unit:`%`,initial:100},{key:`grass`,group:`Graphics`,label:`Grass`,note:``,min:0,max:100,step:10,unit:`%`,initial:100},{key:`reach`,group:`Graphics`,label:`Scenery distance`,note:`How far away plants, stones and ground keep their full detail.`,min:20,max:100,step:5,unit:`%`,initial:100},{key:`exposure`,group:`Graphics`,label:`Exposure`,note:``,min:60,max:150,step:5,unit:`%`,initial:100},{key:`volume`,group:`Sound`,label:`Volume`,note:``,min:0,max:100,step:5,unit:`%`,initial:100},{key:`freewheel`,group:`Sound`,label:`Freewheel loudness`,note:``,min:0,max:150,step:10,unit:`%`,initial:100},{key:`touchSense`,group:`Touch`,label:`Steering sensitivity`,note:`Higher needs less thumb travel or tilt.`,min:50,max:200,step:10,unit:`%`,initial:100},{key:`touchSize`,group:`Touch`,label:`Button size`,note:``,min:80,max:125,step:5,unit:`%`,initial:100}];function eP(){let e={};for(let t of TN)e[t.key]=t.options[0][0];for(let t of EN)e[t.key]=t.initial;return e}function tP(e,t=eP()){let n={...t};if(!e||typeof e!=`object`)return n;let r=e;r.camera===void 0&&r.head===`steady`&&(n.camera=`steady`);for(let e of TN)e.options.some(t=>t[0]===r[e.key])&&(n[e.key]=r[e.key]);for(let e of EN){let t=r[e.key];typeof t==`number`&&Number.isFinite(t)&&(n[e.key]=Math.min(e.max,Math.max(e.min,t)))}return n}var nP=`1moreline.settings`,rP={},iP=()=>({...eP(),...rP});function aP(e={}){rP=e;try{let e=localStorage.getItem(nP);return e?tP(JSON.parse(e),iP()):iP()}catch{return iP()}}function oP(e){try{localStorage.setItem(nP,JSON.stringify(e))}catch{}}var sP=`
  #settings{position:fixed;inset:0 0 0 auto;z-index:20;border:0;padding:0;margin:0;width:min(100vw,400px);height:100vh;max-height:none;overflow:auto;background:#0d1c21f2;color:#eef5f1;font:600 14px/1.4 Arial,sans-serif}
  #settings::backdrop{background:none}
  #settings header,#settings footer{position:sticky;left:0;right:0;background:#0d1c21;pointer-events:auto;z-index:1}
  #settings header{top:0;display:block;padding:16px 20px 0;border-bottom:1px solid #ffffff1f}
  #settings footer{bottom:0;padding:12px 20px;display:flex;justify-content:space-between;border-top:1px solid #ffffff1f}
  #settings h2{margin:0 0 10px;font:italic 900 21px/1 'Arial Black',Arial,sans-serif}
  #settings nav{display:flex;gap:18px}
  #settings nav button{background:none;border-radius:0;padding:8px 0 10px;color:#b9c9c4;border-bottom:3px solid transparent}
  #settings nav button[aria-selected=true]{color:#ffcf14;border-color:#ffcf14}
  #settings fieldset{border:0;margin:0;padding:11px 20px;min-width:0}
  #settings legend{float:left;width:100%;padding:0;font-size:14px}
  #settings p{clear:both;margin:0;padding:1px 0 0;font-weight:400;font-size:12.5px;color:#b9c9c4}
  #settings .picks{clear:both;display:flex;margin-top:7px;background:#ffffff14;border-radius:6px;padding:3px}
  #settings .picks.slide{background:none;padding:0;align-items:center}
  #settings .picks label{flex:1;text-align:center;padding:6px 8px;border-radius:4px;cursor:pointer;white-space:nowrap;font-size:13px}
  #settings .picks input[type=radio]{position:absolute;opacity:0;pointer-events:none}
  #settings .picks label:has(:checked){background:#ffcf14;color:#0b1b20}
  #settings .picks label:has(:focus-visible){outline:2px solid #fff;outline-offset:1px}
  #settings input[type=range]{accent-color:#ffcf14;flex:1;min-width:0;margin:0} #settings output{min-width:7ch;text-align:right;font-variant-numeric:tabular-nums}
  #settings section{border-top:1px solid #ffffff1f;margin-top:8px;padding:14px 20px 4px}
  #settings h3{margin:0;font-size:12px;letter-spacing:.09em;text-transform:uppercase;color:#ffcf14}
  #settings button,#open-settings{font:inherit;border:0;border-radius:5px;padding:9px 16px;cursor:pointer;background:#ffffff1c;color:#eef5f1}
  #settings button.done{background:#ffcf14;color:#0b1b20}
  #settings button:focus-visible,#open-settings:focus-visible{outline:2px solid #fff;outline-offset:2px}
  #open-settings{position:fixed;left:3vw;bottom:calc(4vh + 78px);font-size:13px;background:#0b1b20e0;z-index:6}
`;function cP(e,t,n,r=()=>!1){document.head.append(Object.assign(document.createElement(`style`),{textContent:sP+wN}));let i=document.createElement(`dialog`);i.id=`settings`,i.setAttribute(`aria-labelledby`,`settings-title`);let a=[...TN,...EN],o=[...new Set(a.map(e=>e.group))],s=o[0];function c(){i.innerHTML=`<header><h2 id="settings-title">Settings</h2><nav role="tablist"></nav></header>`;let u=i.querySelector(`nav`);for(let e of o){if(e===`Touch`&&!r())continue;let t=Object.assign(document.createElement(`button`),{type:`button`,textContent:e});t.setAttribute(`role`,`tab`),t.setAttribute(`aria-selected`,String(e===s)),t.onclick=()=>{s=e,c(),i.scrollTop=0,i.querySelector(`[aria-selected=true]`).focus()},u.append(t)}{let r=e.camera===`rider`?`rider`:`ride`,o=a.filter(e=>e.group===s&&(!e.view||e.view===r)&&!e.drawn),u=o.filter(e=>e.view),d=o.filter(e=>!e.view);for(let a of u.length?[d[0],...u,...d.slice(1)]:d){if(u.length&&a===d[1]){let e=document.createElement(`section`);e.append(Object.assign(document.createElement(`h3`),{textContent:`All views`})),i.append(e)}if(a===u[0]){let a=document.createElement(`section`);a.append(Object.assign(document.createElement(`h3`),{textContent:r===`rider`?`Rider camera`:`Ride and Steady views`})),r===`rider`&&n&&a.append(n(e,n=>{Object.assign(e,n),oP(e),t(e);for(let[e,t]of Object.entries(n)){let n=i.querySelector(`input[type=range][name=${e}]`);n&&(n.value=String(t),n.dispatchEvent(new Event(`shown`)))}})),i.append(a)}let o=document.createElement(`fieldset`),s=document.createElement(`div`);if(o.append(Object.assign(document.createElement(`legend`),{textContent:a.label})),a.note&&o.append(Object.assign(document.createElement(`p`),{textContent:a.note})),`options`in a){s.className=`picks`;for(let[t,n]of a.options){let r=document.createElement(`label`),o=document.createElement(`input`);Object.assign(o,{type:`radio`,name:a.key,value:t,checked:(a.key===`quality`?ax(e):e[a.key])===t}),o.onchange=()=>{if(l(a.key,t),a.key===`camera`||a.key===`quality`){let e=i.scrollTop;c(),i.scrollTop=e,i.querySelector(`input[name=${a.key}]:checked`).focus()}},r.append(o,n),s.append(r)}}else{s.className=`picks slide`;let t=document.createElement(`input`),n=document.createElement(`output`);Object.assign(t,{type:`range`,name:a.key,min:a.min,max:a.max,step:a.step,value:String(e[a.key])}),t.setAttribute(`aria-label`,a.label);let r=()=>{n.textContent=t.value+a.unit};t.oninput=()=>{l(a.key,Number(t.value)),r()},t.addEventListener(`shown`,r),r(),s.append(t,n)}o.append(s),i.append(o)}}CN(i,s);let d=document.createElement(`footer`),f=Object.assign(document.createElement(`button`),{type:`button`,textContent:`Reset `+s.toLowerCase()}),p=Object.assign(document.createElement(`button`),{type:`button`,textContent:`Done`,className:`done`});f.onclick=()=>{let n=iP();for(let t of a)t.group===s&&Object.assign(e,{[t.key]:n[t.key]});oP(e),t(e),c()},p.onclick=()=>i.close(),d.append(f,p),i.append(d)}function l(n,r){Object.assign(e,{[n]:r},n===`quality`?ix[r]:{});let a=ax(e);a&&(e.quality=a);for(let e of i.querySelectorAll(`input[name=quality]`))e.checked=e.value===a;oP(e),t(e),i.querySelector(`.mount`)?.dispatchEvent(new Event(`refresh`))}for(let e of[`keydown`,`keyup`])i.addEventListener(e,e=>e.stopPropagation());let u=Object.assign(document.createElement(`button`),{id:`open-settings`,type:`button`,textContent:`O · Settings`});document.body.append(i,u);let d=()=>{i.open||(s===`Touch`&&!r()&&(s=o[0]),c(),i.showModal())};return u.onclick=()=>{u.blur(),d()},{open:d,button:u,dialog:i,get visible(){return i.open}}}function lP(e,t,n){let r=Math.PI/180,i=e*r,a=t*r,o=n*r,s=-Math.cos(i)*Math.sin(a),c=Math.sin(i);return{right:s*Math.cos(o)-c*Math.sin(o),up:s*Math.sin(o)+c*Math.cos(o)}}var uP=class{now={right:0,up:1};zero=0;flip=1;seen=!1;active=!1;get ready(){return this.active&&this.seen}read(e,t,n){e!==null&&t!==null&&(this.now=lP(e,t,n),this.seen||(this.seen=!0,this.centre()))}get roll(){return Math.asin(Y(-this.now.right*this.flip,-1,1))}centre(){this.flip=this.now.up<-.1?-1:1,this.zero=this.roll}steer(e=1){let t=(this.roll-this.zero)*180/Math.PI*e;return Math.sign(t)*Y((Math.abs(t)-1.5)/22.5,0,1)}},dP=e=>{e.active||(e.active=!0,window.addEventListener(`deviceorientation`,t=>e.read(t.beta,t.gamma,screen.orientation?.angle??window.orientation??0)))};async function fP(e){if(e.active)return!0;if(typeof DeviceOrientationEvent>`u`)return!1;let t=DeviceOrientationEvent.requestPermission;if(t)try{if(await t.call(DeviceOrientationEvent)!==`granted`)return!1}catch{return!1}return dP(e),!0}function pP(e,t){return Math.abs(e)<=t?0:Math.sign(e)*Y((Math.abs(e)-t)/(.72-t),0,1)**1.3}var mP=class{queue=[];held=new Map;swipes=new Map;left={x:NaN,y:NaN};right={x:NaN,y:NaN};bar=0;tail=0;rolling=!1;auto=!0;sensitivity=1;grips(e,t,n,r){this.left.x=e,this.left.y=t,this.right.x=n,this.right.y=r}swipe(e,t,n,r,i,a){let o=(e,a)=>{let o=e.x>=0&&e.x<=r&&e.y>=0&&e.y<=i;return Math.hypot(t-(o?e.x:a*r),n-(o?e.y:.62*i))},s=o(this.left,.32),c=o(this.right,.68),l=Math.min(s,c)>Y(.15*i,48,100)?0:s<c?-1:1,u=n>=i*.76;return!l&&!u?!1:(this.swipes.set(e,{x:t,y:n,at:a,grip:l,bottom:u,travel:Y(.105*i,32,64)}),!0)}drag(e,t,n,r){let i=this.swipes.get(e);if(!i)return;let a=Math.abs(t-i.x),o=n-i.y;Math.max(a,Math.abs(o))<i.travel||(this.swipes.delete(e),r-i.at>550||(i.grip&&o>1.3*a?this.queue.push({at:r,run:()=>{this.bar=i.grip}}):i.bottom&&a>1.3*Math.abs(o)&&this.queue.push({at:r,run:()=>{this.tail=Math.sign(t-i.x)}})))}down(e,t,n,r,i){this.queue.push({at:i,run:()=>{this.held.set(e,{act:t,x:n,y:r}),this.auto&&t===`go`&&(this.rolling=!0),this.auto&&t===`pedal`&&(this.rolling=!this.rolling)}})}move(e,t,n,r){this.queue.push({at:r,run:()=>{let r=this.held.get(e);r&&(r.x=t,r.y=n)}})}up(e,t){this.swipes.delete(e),this.queue.push({at:t,run:()=>{this.held.delete(e)}})}clear(){this.queue.length=0,this.held.clear(),this.swipes.clear(),this.bar=this.tail=0}read(e=1/0){for(;this.queue.length&&this.queue[0].at<=e+1e-6;)this.queue.shift().run();let t={steer:0,steering:!1,trim:0,front:0,rear:0,pedal:0,hop:!1,pump:!1,barspin:!!this.bar,tailwhip:!!this.tail,oppoBar:this.bar<0,oppoTail:this.tail<0};this.bar=this.tail=0;for(let e of this.held.values())e.act===`steer`?(t.steering=!0,t.steer=pP(e.x*this.sensitivity,.1),t.trim=pP(e.y,.16)):e.act===`hop`?t.hop=!0:e.act===`pump`?t.pump=!0:e.act===`front`?t.front=1:e.act===`rear`?t.rear=1:this.auto||(t.pedal=1);return this.auto&&this.rolling&&!t.front&&!t.rear&&(t.pedal=1),t}},hP=e=>!(e.pedal||e.brake||e.front||e.rear||e.hop||e.pump||e.trim||e.steer),gP=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,_P={pause:gP(`<path d="M8 5v14M16 5v14"/>`),reset:gP(`<path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v5h5"/>`),settings:gP(`<path d="M4 7h9M18 7h2M4 17h2M11 17h9"/><circle cx="15.5" cy="7" r="2.4"/><circle cx="8.5" cy="17" r="2.4"/>`),line:gP(`<path d="M3 17q5 0 7-7M14 10q2 7 7 7M10 5h7m-3-3 3 3-3 3"/>`),full:gP(`<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>`)},vP=`
  body.touch,body.touch canvas{touch-action:none}
  body.touch{position:fixed;inset:0;overscroll-behavior:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;
    --t:max(10px,env(safe-area-inset-top));--l:max(16px,env(safe-area-inset-left));--r:max(16px,env(safe-area-inset-right));--b:max(16px,env(safe-area-inset-bottom))}
  #touch,#turn{display:none}
  .touch #touch{display:block;position:fixed;inset:0;z-index:4;color:#fff;font:800 13px/1 Arial,sans-serif;letter-spacing:.6px}
  #touch [data-act]{position:absolute;display:flex;align-items:center;justify-content:center;border-radius:99px;background:#0b1b20b8;border:2px solid #ffffffd9;text-shadow:0 1px 2px #000}
  #touch{--u:clamp(.78px,min(calc(1px*var(--k)),.29vh,.19vw),1.25px)}
  #touch .down{background:#ffcf14;color:#0b1b20;border-color:#0b1b20;text-shadow:none}
  #touch .steer{left:var(--l);bottom:var(--b);width:calc(152*var(--u));aspect-ratio:1;border:1.5px solid #ffffffaa;background:radial-gradient(circle,#0b1b2044 36%,#0b1b2088 37%,#0b1b2099 100%);box-shadow:0 2px 6px #0003,inset 0 0 0 5px #0b1b2022}
  #touch .steer svg{width:100%;height:100%;stroke:#fff;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
  #touch .steer i{position:absolute;width:34%;aspect-ratio:1;border-radius:50%;background:#ffffffe6;border:2px solid #0b1b20;box-shadow:0 2px 5px #0004}
  #touch .steer.on{border-color:#ffcf14} #touch .steer.on i{background:#ffcf14}
  #touch .hop,#touch .go{right:var(--r);bottom:calc(var(--b) + 60*var(--u));width:calc(100*var(--u));height:calc(100*var(--u));font-size:20px}
  #touch .go{width:calc(150*var(--u));bottom:var(--b);background:#ffcf14;color:#0b1b20;border-color:#0b1b20;text-shadow:none;font-size:22px}
  #touch .go.down{background:#fff}
  #touch :is(.front,.rear,.pump,.pedal){width:calc(88*var(--u));height:max(44px,calc(50*var(--u)));border-radius:16px;font-size:12px}
  #touch .front,#touch .rear{bottom:var(--b);width:calc(99*var(--u))}
  #touch .front{right:calc(var(--r) + 109*var(--u))}
  #touch .rear{right:var(--r)}
  #touch .pump,#touch .pedal{right:calc(var(--r) + 120*var(--u))}
  #touch .pump{bottom:calc(var(--b) + 60*var(--u))}
  #touch .pedal{bottom:calc(var(--b) + 120*var(--u));flex-direction:column;gap:3px}
  #touch .pedal small{font-size:11px;color:#ffcf14} #touch .pedal.down small{color:inherit} #touch .pedal[data-rolling=false] small{color:#ffb489}
  #touch nav{position:absolute;top:var(--t);right:var(--r);display:flex;gap:10px}
  #touch nav [data-tap]{width:48px;height:48px;border-radius:12px;background:#0b1b20b8;border:2px solid #ffffffa6;display:grid;place-items:center} #touch nav svg{width:24px}
  #touch[data-side=left] .steer{left:auto;right:var(--r)}
  #touch[data-side=left] :is(.hop,.go,.front){right:auto;left:var(--l)}
  #touch[data-side=left] .rear{right:auto;left:calc(var(--l) + 109*var(--u))}
  #touch[data-side=left] :is(.pump,.pedal){right:auto;left:calc(var(--l) + 120*var(--u))}
  #touch:not([data-mode=riding]) :is(.hop,.front,.rear,.pump,.pedal,[data-tap=pause]),#touch[data-mode=riding] :is(.go,[data-tap=settings],[data-tap=full]),
  #touch:not([data-mode=ready]) [data-tap=line],#touch:is([data-mode=ready],[data-mode=done]) [data-tap=reset],#touch:is([data-mode=paused],[data-mode=done]) .steer,#touch[data-pump=auto] .pump{display:none}
  .touch #open-settings,.touch #audio,.touch #trim,.touch #progress{display:none!important}
  .touch header{top:var(--t);left:var(--l);right:auto;display:block} .touch header .panel{padding:0;background:none;box-shadow:none;text-shadow:0 1px 4px #000,0 0 14px #000}
  .touch header .logo{width:clamp(72px,10vw,112px)} .touch header .panel>.tag{display:none} .touch header .brand .tag{display:block}
  .touch[data-state=riding] header .brand{display:none} .touch:not([data-state=riding]) header .panel:last-child,.touch:not([data-state=riding]) footer .panel:first-child{display:none}
  .touch footer{position:static} .touch footer .panel{position:fixed;text-shadow:0 1px 4px #000,0 0 14px #000}
  .touch footer .panel:first-child{top:calc(var(--t) + 22px);left:var(--l)}
  .touch #report{top:var(--t);left:50%;transform:translateX(-50%);white-space:nowrap;text-align:center;background:none;padding:0;box-shadow:none}
  .touch #prompt{top:calc(var(--t) + 26px);max-width:calc(100vw - 360px);z-index:3} .touch:not([data-state=riding]) #prompt{top:calc(var(--t) + 58px);max-width:min(420px,60vw)}
  .touch #meter{bottom:38%} .touch #credits{bottom:max(1px,calc(env(safe-area-inset-bottom)*.5));padding:0 8px;border-radius:4px} .touch #credits button::after{content:'';position:absolute;inset:-24px -10px -6px -6px} .touch #fps{top:calc(var(--t) + 66px);left:var(--l);right:auto}
  .touch #settings{touch-action:pan-y;height:100%;width:min(100vw,calc(400px + env(safe-area-inset-right)));padding-right:env(safe-area-inset-right);-webkit-overflow-scrolling:touch}
  .touch #settings nav{gap:4px;overflow-x:auto;touch-action:pan-x;scrollbar-width:none} .touch #settings nav button{padding:12px 9px;flex:none}
  .touch #settings header{padding-top:10px} .touch #settings h2{display:none} .touch #settings .picks label{padding:12px 8px} .touch #settings input[type=range]{height:40px;touch-action:none} .touch #settings footer{padding:8px 20px} .touch #settings footer button{padding:12px 20px}
  @media(orientation:portrait){
    .touch #turn{position:fixed;inset:0;z-index:90;display:grid;place-content:center;justify-items:center;gap:18px;padding:32px;text-align:center;background:radial-gradient(ellipse at 50% 40%,#203639,#091517);color:#fff;font:600 16px/1.45 Arial,sans-serif}
    #turn svg{width:150px;color:#ffcf14} #turn b{font:italic 900 24px/1.1 'Arial Black',Arial,sans-serif} #turn p{margin:0;max-width:300px;color:#ccdad5} #turn button{font:inherit;border:0;border-radius:8px;padding:15px 24px;background:#ffcf14;color:#0b1b20}
  }
`,yP=class{settings;hooks;thumbs=new mP;tilt=new uP;on=!1;root=document.createElement(`div`);acts=new Map;pressed=new Map;mode=``;ride;busy=!1;tilting=!1;drawn={x:NaN,y:NaN,rolling:``};constructor(e,t){this.settings=e,this.hooks=t,document.head.append(Object.assign(document.createElement(`style`),{textContent:vP})),this.root.id=`touch`;let n=(e,t)=>`<div data-tap="${e}" role="button" aria-label="${t}">${_P[e]}</div>`;this.root.innerHTML=`<div class="steer" data-act="steer" aria-label="Steer and pitch">
        <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M45 13l5-5 5 5M87 45l5 5-5 5M55 87l-5 5-5-5M13 55l-5-5 5-5"/></svg><i></i>
      </div>
      <div class="pedal" data-act="pedal" role="button">PEDAL<small></small></div><div class="pump" data-act="pump" role="button">PUMP</div>
      <div class="front" data-act="front" role="button">FRONT</div>
      <div class="rear" data-act="rear" role="button">REAR</div>
      <div class="hop" data-act="hop" role="button">HOP</div><div class="go" data-act="go" role="button">RIDE</div>
      <nav>${hx()?n(`full`,`Full screen`):``}${n(`line`,`Next line`)}${n(`settings`,`Settings`)}${n(`reset`,`Start again`)}${n(`pause`,`Pause`)}</nav>`;for(let e of this.root.querySelectorAll(`[data-act]`))this.acts.set(e.dataset.act,e);let r=document.createElement(`div`);r.id=`turn`,r.innerHTML=`<svg viewBox="0 0 150 100" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="10" y="12" width="42" height="78" rx="8" opacity=".4"/><rect x="66" y="48" width="78" height="42" rx="8"/><path d="M66 18Q98 14 106 36M96 28l10 9 7-11"/></svg><b>Turn your phone sideways</b><p>0 Days Crash-Free plays in landscape. If the picture stays upright, switch off rotation lock.</p>${hx()?`<button type="button">Go full screen</button>`:``}`,r.querySelector(`button`)?.addEventListener(`click`,()=>this.fill(!0)),document.body.append(this.root,r),this.root.addEventListener(`pointerdown`,e=>this.down(e)),this.root.addEventListener(`pointermove`,e=>this.move(e));for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])this.root.addEventListener(e,e=>this.up(e));this.root.addEventListener(`touchend`,e=>{e.cancelable&&e.preventDefault()},{passive:!1}),window.addEventListener(`pointerdown`,e=>{if(e.pointerType!==`touch`||this.on)return;let t=e.target.closest?.(`dialog[open]`);t?t.addEventListener(`close`,()=>this.show(!0),{once:!0}):this.show(!0)},!0),window.addEventListener(`pointerup`,()=>t.unlock()),window.addEventListener(`keydown`,e=>{e.isTrusted&&e.code&&this.show(!1)},!0);for(let e of[`contextmenu`,`selectstart`,`gesturestart`,`dblclick`])document.addEventListener(e,e=>{this.on&&e.preventDefault()});document.addEventListener(`visibilitychange`,()=>{document.hidden&&t.interrupt()}),matchMedia(`(orientation:portrait)`).addEventListener(`change`,e=>{e.matches&&this.on&&t.interrupt(),this.tilt.centre()}),ox()&&this.show(!0),this.apply()}apply(){let e=this.settings;this.root.style.setProperty(`--k`,String(e.touchSize/100)),this.root.dataset.side=e.touchSide,this.root.dataset.pump=e.pump,this.thumbs.sensitivity=e.touchSense/100,this.thumbs.auto!==(e.touchPedal===`auto`)&&(this.thumbs.auto=e.touchPedal===`auto`,this.thumbs.rolling=!1);let t=e.steering===`tilt`;t&&!this.tilting&&this.askTilt(),this.tilting=t}async askTilt(){navigator.userActivation?.isActive!==!1&&(this.refused=!await fP(this.tilt))}refused=!1;show(e){e!==this.on&&(this.on=e,document.body.classList.toggle(`touch`,e),e||this.clear())}clear(){this.thumbs.clear();for(let e of this.pressed.values())e.part.classList.remove(`down`);this.pressed.clear()}fill(e){try{sessionStorage.setItem(`1moreline.full`,e?`1`:``)}catch{}gx(e)}grips(e,t,n,r){this.thumbs.grips(e,t,n,r)}within(e,t){let n=t.getBoundingClientRect();return{x:(e.clientX-n.left)/n.width*2-1,y:(e.clientY-n.top)/n.height*2-1,inside:e.clientX>n.left-12&&e.clientX<n.right+12&&e.clientY>n.top-12&&e.clientY<n.bottom+12}}down(e){let t=e.target.closest(`[data-act],[data-tap]`);e.preventDefault();let n=performance.now();if(!t){this.mode===`riding`&&this.thumbs.swipe(e.pointerId,e.clientX,e.clientY,innerWidth,innerHeight,n)&&this.root.setPointerCapture(e.pointerId);return}let r=t.dataset.act??t.dataset.tap;if([...this.pressed.values()].some(e=>e.part===t)||(this.root.setPointerCapture(e.pointerId),this.pressed.set(e.pointerId,{part:t,act:r,mode:this.mode}),r!==`steer`&&t.classList.add(`down`),t.dataset.tap||r===`go`&&this.mode!==`ready`))return;(r===`go`||r===`steer`&&this.settings.steering===`tilt`)&&this.tilt.centre();let{x:i,y:a}=this.within(e,t);this.thumbs.down(e.pointerId,r,i,a,n)}move(e){let t=this.pressed.get(e.pointerId);if(!t)return this.thumbs.drag(e.pointerId,e.clientX,e.clientY,performance.now());if(t.act!==`steer`)return;let{x:n,y:r}=this.within(e,t.part);this.thumbs.move(e.pointerId,n,r,performance.now())}up(e){let t=this.pressed.get(e.pointerId),n=performance.now();if(!t&&e.type===`pointerup`&&this.thumbs.drag(e.pointerId,e.clientX,e.clientY,n),this.thumbs.up(e.pointerId,n),!t||(this.pressed.delete(e.pointerId),t.part.classList.remove(`down`),e.type!==`pointerup`))return;let{act:r,mode:i}=t;if(r===`go`&&i===`ready`){this.settings.steering===`tilt`&&this.askTilt();try{hx()&&sessionStorage.getItem(`1moreline.full`)&&!document.fullscreenElement&&gx(!0)}catch{}}else i===this.mode&&this.within(e,t.part).inside&&(r===`go`&&this.hooks.press(i===`paused`?`Escape`:`KeyR`),r===`pause`&&this.hooks.press(`Escape`),r===`reset`&&this.hooks.press(`KeyR`),r===`settings`&&this.hooks.press(`KeyO`),r===`line`&&this.hooks.press(`KeyL`),r===`full`&&this.fill(!document.fullscreenElement))}mix(e,t,n){t!==this.ride&&(this.ride=t,this.thumbs.rolling=!1);let r=!hP(e);if(r&&!this.busy&&this.show(!1),this.busy=r,!this.on)return e;let i=this.thumbs.read(n),a=i.steer;this.settings.steering===`tilt`&&this.tilt.ready&&(a=this.tilt.steer(this.settings.touchSense/100)),this.shown=a,t.flight&&this.settings.whip===`left`&&(a=-a);let o=this.settings.nose===`pull`?-i.trim:i.trim;return{...e,steer:e.steer||a,trim:e.trim||o,pedal:Math.max(e.pedal,i.pedal),flip:e.flip||(Math.abs(i.steer)>.52&&i.trim>.43?1:o),balance:e.balance||o,barspin:e.barspin||i.barspin,tailwhip:e.tailwhip||i.tailwhip,oppoBar:i.barspin?i.oppoBar:e.oppoBar,oppoTail:i.tailwhip?i.oppoTail:e.oppoTail,front:Math.max(e.front??0,i.front),rear:Math.max(e.rear??0,i.rear),hop:e.hop||i.hop,pump:e.pump||i.pump}}shown=0;draw(e,t){if(px(e.moving&&!t),!this.on)return;let n=t?`paused`:e.state===`ready`?`ready`:e.moving?`riding`:`done`;n!==this.mode&&(this.mode=this.root.dataset.mode=n,this.acts.get(`go`).textContent={ready:`RIDE`,paused:`RESUME`,riding:``,done:`AGAIN`}[n]);let r=this.thumbs.read(-1/0),i=this.thumbs.auto?String(this.thumbs.rolling):``;if(this.drawn.rolling!==i||!this.acts.get(`pedal`).dataset.rolling){this.drawn.rolling=i;let e=this.acts.get(`pedal`);e.dataset.rolling=i||`hold`,e.lastElementChild.textContent=i?i===`true`?`ON`:`OFF`:`HOLD`}let a=this.acts.get(`steer`);a.classList.toggle(`on`,r.steering);let o=Math.max(1,Math.hypot(this.shown,r.trim)),s=94*this.shown/o,c=94*r.trim/o;(s!==this.drawn.x||c!==this.drawn.y)&&(a.lastElementChild.style.transform=`translate(${s}%,${c}%)`,this.drawn.x=s,this.drawn.y=c)}get gate(){return(this.settings.steering===`tilt`&&!this.refused?`Tilt to steer`:`Stick ↔ steer`)+`   ·   ↕ pitch / manual   ·   Release HOP to jump`}},bP=[1,.9,.8,.71,.63,.56,.5],xP=.5,SP=19,CP=17.6,wP=100,TP=class{level=2;time=0;frames=0;slowRuns=0;calm=0;wait=bP.map(()=>5);sinceRaise=1/0;entry;hold=0;holdFor=60;get scale(){return bP[this.level]}step(e){return!(e>0)||e>wP||(this.time+=e/1e3,this.frames++,this.time>=xP&&(this.judge(this.time*1e3/this.frames,this.time),this.time=this.frames=0)),this.scale}judge(e,t){if(this.sinceRaise+=t,this.hold=Math.max(0,this.hold-t),e>SP){if(this.calm=0,this.hold||++this.slowRuns<2)return;this.slowRuns=0;let t=this.sinceRaise<10;if(this.sinceRaise=1/0,t){this.wait[this.level]=Math.min(120,this.wait[this.level]*2.5),this.level++;return}this.entry??={level:this.level,mean:e},this.level<bP.length-1?this.level=Math.min(bP.length-1,this.level+(e>30?2:1)):e>.8*this.entry.mean&&(this.level=this.entry.level,this.entry=void 0,this.hold=this.holdFor,this.holdFor=Math.min(480,this.holdFor*2))}else this.slowRuns=0,e>CP?this.calm=0:(this.entry=void 0,this.calm+=t,this.sinceRaise>=10&&this.sinceRaise<1/0&&(this.wait[this.level]=5),this.level&&this.calm>=this.wait[this.level-1]&&(this.level--,this.calm=this.sinceRaise=0))}},EP=(e,t)=>`<a href="https://polyhaven.com/a/${t}" target="_blank" rel="noopener">${e}</a>`,eF=`
  #all-credits{width:min(94vw,620px);max-height:88vh;overflow:auto;overscroll-behavior:contain;border:0;border-radius:6px;padding:20px 24px;background:#0d1c21;color:#eef5f1;font:400 14px/1.5 Arial,sans-serif;touch-action:pan-y}
  #all-credits::backdrop{background:#0008}
  #all-credits h2{margin:0;font:italic 900 21px/1 'Arial Black',Arial,sans-serif}
  #all-credits h3{margin:18px 0 4px;font-size:14px;color:#ffcf14} #all-credits p{margin:0 0 6px}
  #all-credits a{color:#ffcf14} #all-credits pre{white-space:pre-wrap;font:12px/1.45 monospace;color:#b9c9c4}
  #all-credits summary{cursor:pointer;padding:8px 0}
  #all-credits form{position:sticky;bottom:-20px;margin:12px -24px -20px;padding:12px 24px;background:#0d1c21;text-align:right}
  #all-credits form button{font:600 14px Arial,sans-serif;border:0;border-radius:5px;padding:11px 20px;cursor:pointer;background:#ffcf14;color:#0b1b20}
`,tF=()=>`<h2 id="credits-title">Credits</h2>
  <h3>0 Days Crash-Free</h3>
  <p>Whip wordmark created with OpenAI image generation.</p>
  <p>Rider B uses the <a href="https://www.blender.org/download/demo-files/" target="_blank" rel="noopener">Blender Studio Human Base Meshes</a> fitting form (CC0).</p>
  <h3>Mountains</h3>
  <p><a href="https://commons.wikimedia.org/wiki/File:Панорама_Чорногірського_хребта_зі_схилів_села_Дземброня.jpg" target="_blank" rel="noopener">Chornohora ridge from Dzembronia, Ukraine</a>, photo © Nickolay Khoroshkov, licensed under <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>.</p>
  <p>We resized it, changed its colours and blended it into the sky. Our version is available under the same licence${cS.startsWith(`data:`)?`.`:`: <a href="${cS}" target="_blank" rel="noopener">open the picture</a>.`}</p>
  <h3>Sky and ground</h3>
  <p>From Poly Haven, released under <a href="https://polyhaven.com/license" target="_blank" rel="noopener">CC0</a>: ${[EP(`Alps Field`,`alps_field`)+` by Andreas Mischok`,EP(`Dirt Aerial 03`,`dirt_aerial_03`)+` and `+EP(`Grass Path 2`,`grass_path_2`)+` by Rob Tuytel`,EP(`Leafy Grass`,`leafy_grass`)+` by Charlotte Baglioni`,EP(`Gravel`,`gravel`)+` by Dimitrios Savva`,EP(`Weathered Planks`,`weathered_planks`)+` by Dario Barresi and Dimitrios Savva`,EP(`Pine Tree 01`,`pine_tree_01`)+` by Rico Cilliers and Rob Tuytel`].join(`, `)}.</p>
  <h3>Code</h3>
  <p>Drawn with Three.js and built with Vite, both under the MIT licence.</p>
  <details><summary>Licence texts</summary><pre></pre></details>
  <form method="dialog"><button>Done</button></form>`;function nF(){let e=document.getElementById(`show-credits`),t;e.onclick=()=>{if(!t){t=document.createElement(`dialog`),t.id=`all-credits`,t.setAttribute(`aria-labelledby`,`credits-title`),t.innerHTML=`<style>${eF}</style>`+tF(),t.querySelector(`pre`).textContent=`Three.js

The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.


Vite

Vite is released under the MIT license:

MIT License

Copyright (c) 2019-present, VoidZero Inc. and Vite contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`;for(let e of[`keydown`,`keyup`])t.addEventListener(e,e=>e.stopPropagation());document.body.append(t)}e.blur(),t.showModal()}}[`#bike`,`#pine-bike`,`#practice-bike`,`#four-bike`].includes(location.hash)?await async function(){await r(`Setting up the bike stand`);for(let e of document.querySelectorAll(`body > :not(script, #boot)`))e.remove();let e=new aa,t=new Sm(26,1,.01,24),n=new n2({antialias:!0}),a=n.domElement;document.body.append(a),n.toneMapping=4,n.shadowMap.enabled=!0,n.shadowMap.type=1,await dS([`sky`]);let o=await hS();o.mapping=303,e.environment=o,e.environmentIntensity=.68,e.background=new ta(0xe4e9e9),e.fog=new ia(0xe4e9e9,5,12);let s=new oc(new df(30,30),new ep({color:0xb8c1c1,roughness:.89}));s.rotation.x=-Math.PI/2,s.position.y=-.346,s.receiveShadow=!0,e.add(s);let c=new Tm(0xfff8ef,2.4);c.position.set(1.7,4,1.3),c.castShadow=!0,Object.assign(c.shadow.camera,{left:-1.6,right:1.6,bottom:-1.6,top:1.6,near:.1,far:8}),c.shadow.mapSize.set(2048,2048),c.shadow.normalBias=.001,c.shadow.bias=-15e-5,c.shadow.radius=4;let l=new Tm(0xe2efff,2);l.position.set(-2,1,-2),e.add(c,l,new um(0xffffff,6579818,.74));let{bike:u,animate:d}=_E(!1),f=new yC,p=new E8().front;u.rotation.x=-C5,u.position.copy(w5).multiplyScalar(-.001).applyQuaternion(u.quaternion),u.traverse(e=>{e instanceof oc&&(e.castShadow=e.receiveShadow=!0)});let m=new xi;m.add(u),e.add(m);let h=new iA(t,a);h.minDistance=.16,h.maxDistance=7,h.maxPolarAngle=Math.PI*.52;let g=new URLSearchParams(location.search),_=document.createElement(`section`);_.innerHTML=`<style>
    section {position:fixed;inset:0;pointer-events:none;color:#142022}
    section .logo {position:absolute;top:4%;left:4%}
    section nav {position:absolute;bottom:4%;left:50%;transform:translateX(-50%);display:flex;
      justify-content:center;align-items:center;gap:14px;max-width:94%;width:max-content;padding:14px 20px;
      border-radius:12px;background:#102022ed;color:#fff;pointer-events:auto;font:600 13px Arial;flex-wrap:wrap}
    section label {display:flex;align-items:center;gap:6px}
    section input {width:86px;accent-color:#ffcf14}
    section button {border:none;border-radius:6px;cursor:pointer;background:#334244;color:white;padding:8px 14px;font:inherit}
    section button:last-child {color:#102022;background:#ffcf14}
    section aside {position:absolute;top:4%;right:4%;font:600 13px Arial;text-align:right;line-height:1.5}
    @media(max-width:620px){section aside {max-width:40%;font-size:11px}}
  </style><div class="logo"></div><aside>Drag to orbit · Scroll to zoom<br>Right-drag to pan</aside>
  <nav><button>Side</button><button>Front</button><button>Fork</button>
    <label>Travel <input type="range" min="0" max="100" value="21"><output>21 mm</output></label>
    <label>Steer <input type="range" min="-40" max="40" value="0"></label>
    <button>Ride</button></nav>`,document.body.append(_);let[v,y,b,x]=_.querySelectorAll(`button`),[S,C]=_.querySelectorAll(`input`),w=()=>n.render(e,t),T=()=>{let e=S.valueAsNumber,t=e-p.sag*1e3;_.querySelector(`output`).textContent=e+` mm`,m.rotation.x=-Math.atan2(t*Math.cos(21*Math.PI/180),1090-t*Math.sin(21*Math.PI/180)),m.position.y=1.09*Math.sin(m.rotation.x),m.position.z=1.09*(1-Math.cos(m.rotation.x));for(let e=0;e<32;e++)f.front.update(t,1,0,0);d(f,t/1e3,C.valueAsNumber*Math.PI/180),w()},E=()=>{n.setPixelRatio(Math.min(2,devicePixelRatio)),n.setSize(innerWidth,innerHeight),t.aspect=innerWidth/innerHeight,t.updateProjectionMatrix()},D=e=>{let n=e===`fork`,r=n?new G(0,.29,.12):new G(0,.119,.545),i=e===`front`?[.05,.34,-3]:e===`rear`?[-1.85,.81,2.58]:n?[-.86,.75,-1.77]:e===`three`?[2.36,.74,-2.16]:[3.04,.07,0];t.position.set(...i).multiplyScalar(Math.max(1,1.47/t.aspect)).add(r),h.target.copy(r),h.update(),w()};E(),h.addEventListener(`change`,w),window.addEventListener(`resize`,()=>{E(),w()}),S.oninput=C.oninput=T,v.onclick=()=>D(`side`),y.onclick=()=>D(`front`),b.onclick=()=>D(`fork`);let O=()=>{location.hash=location.hash.slice(1).replace(/-?bike$/,``),location.reload()};x.onclick=O,window.addEventListener(`keydown`,e=>{(e.code===`KeyB`||e.code===`Escape`)&&O()}),T(),D(g.get(`angle`)??`three`),i(),document.body.dataset.state=`stand`}():await async function(){let e=new URLSearchParams(location.search),t=eC.find(t=>t===e.get(`replay`)),n=location.hash.slice(1),a=n===`four`||e.has(`four`)?`four`:n===`slope`||e.has(`slope`)?`slope`:n===`pine`||e.has(`bend`)?`pine`:n===`practice`||t?`timber`:`slope`;ob(a);let o=a===`pine`||a===`slope`,s=a!==`timber`,c={slope:`Slopestyle`,pine:`Switch Pine`,timber:`Timber Run`,four:`Four Pack`}[a];document.title=`0 Days Crash-Free • `+c,document.querySelector(`#boot .tag`).textContent=c,await r(`Building `+c);let l=dS(),u=new n2({antialias:!ox()}),d=new aa,f=new Sm(106,1,.05,480),{bike:p,animate:m,hands:h,sleeves:g,tire:_,rearWheel:v}=_E(),y=new bi;d.add(p,f,y),await l;let b=Promise.all([mS(),pS(`kit`)]),{shade:x,quality:S,look:C}=await gS(d,u,o);await r(`Rendering first frame`);let w=rC(u,d,f),T=new CA(d,o),E=new h7(p),D=new mM(d),O=new wj(d),k=new pO,A=new oN,j=new ES(...await b);d.add(j.mesh);let M=new bN(d,o);document.body.append(u.domElement);let N=aP(ox()?sx:{}),ee=new TP,P=1,te=N.pixels;function ne(){u.setPixelRatio(N.pixels/100*Math.min(1.5,devicePixelRatio,Math.sqrt(3e6/(innerWidth*innerHeight)))),u.setSize(innerWidth,innerHeight),f.aspect=innerWidth/innerHeight,f.updateProjectionMatrix()}ne(),window.addEventListener(`resize`,ne);let F=e=>document.getElementById(e);document.querySelector(`header .tag`).textContent=c;let re=s?15:0,ie=e=>(e+re)/(rb+re);for(let e of ib){let t=document.createElement(`i`);t.style.left=ie(e)*100+`%`,F(`progress`).append(t)}let{ride:I,rig:L}=z(),ae=new a8,oe=performance.now(),R=!1,se=new nC(I.y),ce=new pC,le={natural:1,light:.5,off:0};window.addEventListener(`pointerdown`,()=>ce.unlock());let ue=!1,de=!1,fe=new vE,pe=matchMedia(`(prefers-reduced-motion: reduce)`),me,he=new ij,ge=new wA(t?0:Math.random()*9),_e={at:new G,angle:new G},ve={up:0,back:0,side:0,tilt:0,turn:0,roll:0},ye={on:`head`,side:0,up:0,ahead:0,tilt:0,turn:0,roll:0,smooth:0},be=!1,xe=!1,Se=!1,Ce=0,we=``,Te=new yP(N,{press:e=>window.dispatchEvent(new KeyboardEvent(`keydown`,{code:e})),unlock:()=>ce.unlock(),interrupt:at});(function(e,t){e.domElement.addEventListener(`webglcontextlost`,t),e.domElement.addEventListener(`webglcontextrestored`,()=>{e.shadowMap.needsUpdate=!0})})(u,at),nF();let Ee=0;function et(e,t=!1){ce.volume=e.volume/100,ce.hub=e.hub,ce.freewheel=e.hubEnabled===`on`?e.freewheel/100:0;let n=F(`audio`);clearTimeout(Ee);let r=()=>{n.textContent=ce.muted?`M · SOUND OFF`:ce.freewheel?`M · SOUND ON`:`H · HUB OFF`,n.dataset.muted=String(ce.muted)};t&&!ce.muted?(n.textContent=ce.freewheel?`H · HUB ON`:e.hubEnabled===`off`?`H · HUB OFF`:`H · HUB AT 0%`,n.dataset.muted=`true`,Ee=window.setTimeout(r,1300)):r()}function tt(e){Object.assign(I.assist,{pop:e.pop,land:e.land,pump:e.pump,trim:e.trim,brake:e.squeeze,flip:e.flipAssist}),Object.assign(I.tune,{steer:e.steer/100,response:e.response/100,grip:e.grip/100,berm:e.berm/100,help:e.help/100,slowAngle:e.slowAngle,midAngle:e.midAngle,fastAngle:e.fastAngle}),se.steady=e.camera===`steady`,be=e.camera===`rider`,se.movement=e.head===`calm`&&!be?.5:1,et(e),T.enabled=e.dust===`on`,D.group.visible=e.legs===`on`;let t=Math.PI/180;Object.assign(ve,{up:e.camUp/100,back:e.camBack/100,side:e.camSide/100,tilt:e.camTilt*t,turn:-e.camTurn*t,roll:-e.camRoll*t}),Object.assign(ye,{on:e.mountOn,side:e.mountSide/100,up:e.mountUp/100,ahead:e.mountAhead/100,tilt:e.mountTilt*t,turn:-e.mountTurn*t,roll:-e.mountRoll*t,smooth:e.mountSmooth/100}),O.group.visible=be,O.peak(ye.on!==`head`||ye.ahead>.2||ye.up<.1);let n=[e.shadows,e.grass,e.exposure,e.reach].join();n!==we&&(we=n,S(e.shadows,e.grass/100,e.exposure/100,e.reach/100)),te!==e.pixels&&(te=e.pixels,ne()),F(`fps`).hidden=e.fps===`off`,e.adapt===`off`&&(P=1,ee=new TP),Te.apply(),xe=!1}let nt=N.foot,rt=cP(N,e=>{let t=nt!==e.foot||I.lead!==(e.stance===`right`?1:-1);nt=e.foot,I.state===`ready`&&t&&({ride:I,rig:L}=z(),lt()),tt(e)},_N,()=>Te.on);tt(N),rt.button.addEventListener(`click`,()=>fe.clear());function z(){let n=t?`right`:N.foot===`random`?Math.random()<.5?`left`:`right`:N.foot,r=new E8(o);return r.plantedSide=n===`left`?-1:1,r.lead=(t?e.get(`stance`):N.stance)===`left`?-1:1,{ride:r,rig:new yC(r.lead)}}function it(){Te.clear(),me?.reset(),me=void 0,{ride:I,rig:L}=z(),ae=new a8,se=new nC(I.y),T.reset(),M.reset(),he.reset(),ge=new wA(t?0:Math.random()*9),tt(N),Ce=0,fe.clear(),R=!1,lt()}window.addEventListener(`keydown`,e=>{e.repeat||rt.visible||(e.code===`KeyB`&&I.state===`ready`?(location.hash={slope:`bike`,pine:`pine-bike`,timber:`practice-bike`,four:`four-bike`}[a],location.reload()):e.code===`KeyL`&&I.state===`ready`?(location.hash={slope:`pine`,pine:`practice`,timber:`four`,four:``}[a],location.reload()):(e.code===`KeyM`&&(ce.muted=!ce.muted,et(N)),e.code===`KeyH`&&(N.hubEnabled=N.hubEnabled===`on`?`off`:`on`,oP(N),et(N,!0)),ce.unlock(),e.code===`KeyO`?(I.moving&&(R=!0),fe.clear(),rt.open()):e.code===`KeyC`?(N.camera={ride:`rider`,rider:`steady`,steady:`ride`}[N.camera],oP(N),tt(N)):e.code===`KeyR`?it():e.code===`Escape`?R=!R:e.code===`Enter`&&R?R=!1:fe.record(e.code,!0,performance.now())))}),window.addEventListener(`keyup`,e=>fe.record(e.code,!1,performance.now()));function at(){fe.clear(),Te.clear(),I.moving&&(R=!0),ce.update(I,!0)}window.addEventListener(`blur`,at),window.addEventListener(`gamepaddisconnected`,at);function ot(e){let t=fe.at(e),n=Array.from(navigator.getGamepads?.()??[]).find(e=>e?.mapping===`standard`),r=e=>n?.buttons[e]?.value??0,i=!!r(3);i&&!de&&it(),de=i;let a=n?.axes[0]??0,o=Math.abs(a)>.52&&(n?.axes[1]??0)>.43,s=n?.axes[3]??0;n&&!ue&&ce.unlock(),ue=!!n,R&&r(9)&&(R=!1);let c=fe.steering();Ce+=Y(c-Ce,-q/.1,q/.1);let l=(N.keys===`smooth`?Ce:c)||(Math.abs(a)>.13?a:0);I.flight&&N.whip===`left`&&(l=-l);let u=N.nose===`pull`?-1:1,d=t.has(`KeyW`)||t.has(`ArrowUp`),f=t.has(`KeyS`)||t.has(`ArrowDown`)?1:r(6),p=Math.max(+t.has(`KeyQ`),r(2),N.back===`front`?f:0),m=Math.max(+t.has(`KeyE`),r(1),N.back===`rear`?f:0),h=N.back===`both`?f:0;N.pedal===`toggle`&&(d&&!Se&&(xe=!xe),h||p||m)&&(xe=!1),Se=d;let g=u*(t.has(`KeyI`)?-1:t.has(`KeyK`)?1:Math.abs(s)>.14?s:0);return Te.mix({pedal:N.pedal===`toggle`?+xe:d?1:r(7),brake:h,front:p,rear:m,steer:l,trim:g,balance:g,flip:o?1:g,barspin:t.has(`KeyF`)||fe.tapped(`KeyF`)||r(5)>.5,tailwhip:t.has(`KeyG`)||fe.tapped(`KeyG`)||r(15)>.5,oppoBar:t.has(`KeyZ`),oppoTail:t.has(`KeyZ`),throwFlip:t.has(`KeyU`)||fe.tapped(`KeyU`)||r(12)>.5?-1:t.has(`KeyJ`)||fe.tapped(`KeyJ`)||r(13)>.5?1:0,glance:t.has(`KeyV`)||!!r(11),pump:t.has(`ShiftLeft`)||t.has(`ShiftRight`)||!!r(4),hop:t.has(`Space`)||!!r(0)},I,e)}let B=hk(),st=hk(),ct=B;function lt(){vk(B,I,se,L),vk(st,I,se,L),k.reset(),A.reset(),k.step(st,I,L),ut(),A.step(k.now,ye.on,ye.smooth)}function ut(){if(be)return;let e=k.now.eye,t=st.eye.distanceTo(e);t>.08&&st.eye.lerp(e,1-.08/t),I.flight&&I.tricks.compact&&(mt.set(0,.012,-.066).applyAxisAngle(ht,-st.facing).applyQuaternion(st.tumble),st.eye.addScaledVector(mt,I.tricks.compact));let n=I.tricks.turn;if(I.flight&&n.side){let e=Math.abs(n.lead)/1.67;mt.set(.265*n.side,.025,-.075).applyAxisAngle(ht,-st.facing).applyQuaternion(st.tumble),st.eye.addScaledVector(mt,e)}}function dt(e){let t=B;B=st,ct=B,st=t,_e.at.copy(ge.at),_e.angle.copy(ge.angle),me?(me.step(st,L,se.steady||pe.matches),k.step(st,I,L,me.body),A.step(k.now,ye.on,pe.matches?1:ye.smooth)):(I.step(e),L.step(I,e),se.glance+=(+!!e.glance-se.glance)*.105,se.update(I),vk(st,I,se,L),k.step(st,I,L),ut(),A.step(k.now,ye.on,pe.matches?1:ye.smooth),ge.step(I,L,se.steady||pe.matches?0:N.life/100),T.step(I,st.eye),M.step(I),I.state===`crash`&&I.speed>.25&&(yk(p,y,st,st,1),m(L,st.fork,st.steer,st.bar),me=new bk(I,st,L,y,h,k)))}let ft=new W,pt=new W,mt=new G,ht=new G(0,1,0),gt={elbow:new G,shoulder:new G},_t=[new G,new G];function vt(){let e=f.aspect**2;for(let t=0;t<2;t++){let n=h[t].parent.getWorldPosition(_t[t]).project(f),r=1/(.92+.08*((e*n.x*n.x+n.y*n.y)/(1+e)));n.set((1+r*n.x)*innerWidth/2,(1-r*n.y)*innerHeight/2,n.z)}let[t,n]=_t;Te.grips(t.x,t.y,n.x,n.y)}let yt=new G,bt=new G,xt=new W,St=new W,Ct=new G;function wt(e=0){let t=ae.blend;yk(p,y,B,st,t);let n=Math.abs(st.bar)<Math.abs(B.bar)||st.bar*B.bar<0?st.bar:H.lerp(B.bar,st.bar,t),r=st.steer-B.steer,s=B.steer+Math.atan2(Math.sin(r),Math.cos(r))*t;m(L,H.lerp(B.fork,st.fork,t),s,n);let c=B===st?1:t,l=k.blend(c);me?.gloves(l,y,c),y.updateMatrixWorld(),g.forEach((e,t)=>{gt.elbow.copy(l.elbows[t]),gt.shoulder.copy(l.shoulders[t]),e(gt)});let d=!!me&&me.crash.time>=.14&&!be;j.mesh.visible=d,d&&j.pose(l,me.crash.doll,c);for(let e of h)e.visible=!d;if(O.group.visible=be,O.peak(d||ye.on!==`head`||ye.ahead>.2||ye.up<.1),D.group.visible=!d&&N.legs===`on`,D.update(l),O.update(l),be?(sN(l,ft.slerpQuaternions(A.was,A.now,c),ye,ge,_e,c,f.position,f.quaternion),me&&(f.position.y=Math.max(f.position.y,dO(f.position,o)+.12))):rj(y.position,y.quaternion,ge,t,_e,ve,f.position,f.quaternion,pt.slerpQuaternions(B.tumble,st.tumble,t)),he.step(me||!I.moving?0:I.speed,pe.matches?0:N.rush,e),he.apply(f,N.fov),d){Ct.lerpVectors(l.chest,l.pelvis,.4);let e=I.x>0?-1:1;f.position.set(e*1.35,1.08,1.85).applyAxisAngle(ht,-I.yaw).add(Ct),f.position.y=Math.max(f.position.y,dO(f.position,o)+.7),f.lookAt(Ct),f.fov=70,f.updateProjectionMatrix()}x(_,v);let b=I.flight;N.shadows!==`off`&&E.render(u,l,me?0:I.y-n8(I.d),me?l.waist:void 0),C(f),T.upload(u.domElement.height*P,f.projectionMatrix.elements[5]),be?(sN(k.was,A.was,ye,ge,_e,0,yt,xt),sN(k.now,A.now,ye,ge,_e,1,bt,St)):(rj(ct.eye,ct.gaze,ge,0,_e,ve,yt,xt,ct.tumble),rj(st.eye,st.gaze,ge,1,_e,ve,bt,St,st.tumble)),w({fromEye:yt,fromGaze:xt,toEye:bt,toGaze:St,open:!d&&!R&&!se.steady&&(I.moving||me)?le[N.blur]*(1-.65*I.tricks.turn.fold):0},N.contact===`on`,P),Te.on&&I.moving&&!me&&vt(),Te.draw(I,R),i();let S=I.state===`finished`,M=I.state===`ready`,ee=(ib.find(e=>e>I.d)??1/0)-I.d,te=Te.on,ne=te?`PEDAL`:ue?`RT`:`W`,oe=te?`HOP`:ue?`A`:`Space`,ce=te?`AGAIN`:ue?`Y`:`R`;F(`cam`).textContent={ride:`Ride`,rider:`Rider`,steady:`Steady`}[N.camera];let de=N.pump===`manual`&&(a===`timber`||a===`slope`)&&!b&&Eb.some((e,t)=>t%2==0&&I.d>e-8&&I.d<Eb[t+1]+1),fe=e8(I.d),xe=te?`PUMP`:ue?`LB`:`Shift`;F(`clock`).textContent=(I.tick*q).toFixed(2)+` s`,F(`bar`).style.width=Math.min(100,ie(I.d)*100)+`%`,F(`speed`).textContent=M?`0`:String(Math.round((me?me.crash.rider.velocity.length():I.speed)*3.6)),F(`meter`).hidden=I.load===0||!!me,F(`charge`).style.transform=`scaleX(`+I.load+`)`,F(`power`).textContent=Math.round(I.load*100)+`%`;let Se=I.landings.filter(e=>e.lip>0),Ce=Se.at(-1),we=I.landings.at(-1),Ee=we&&(we.lip>0||we.trick&&I.sinceLanding<1.6)?we:void 0,et=Ee&&(Ee.lip>0?`J`+(ib.indexOf(Ee.lip)+1):Ee.lip<0?`DROP`:`HOP`),tt=ue?`Right stick ↑ / ↓`:`I / K`,nt=ue?`RB`:`F`,z=F(`report`),it=Ee?et+`   /   `+Ee.grade.toUpperCase()+`   ·   `+Ee.amplitude.toFixed(2)+` m   ·   `+Ee.air.toFixed(2)+` s`:``;if(z.textContent=me?te?``:ce+`  ·  Reset`:L.pumping?`↓  Pump pressed`:de?xe+`   ·   Push into dips, release uphill`:b?``:it||(te?``:ue?`Left stick   ·   LT brakes   ·   X front   ·   B rear`:`A / D  steer   ·   S  brakes   ·   Q front   ·   E rear   ·   O  settings`),z.removeAttribute(`data-trick`),!me&&!te){let e=b?I.tricks.name:Ee?.trick,t=ue?`D-pad ↑ / ↓`:`U / J`,n=ue?`D-pad →`:`G`,r=tt+` manual   ·   `+t+` flip   ·   `+nt+` in air to barspin   ·   `+n+` tailwhip`,i=I.tricks.direction?`Hold to tuck · release to slow`:I.tricks.tail.active?`Catch the pedals`:I.tricks.thrown?``:nt+` barspin   ·   `+n+` tailwhip`,a=!!e&&!b&&I.sinceLanding<.85;if(M||R||!b&&ee<8&&!a)z.textContent=r;else if(e&&(b||a||!de&&!L.pumping)){let t=b?i:it;if(z.dataset.trick=``,z.textContent=e,t){let e=document.createElement(`small`);e.textContent=` · `+t,z.append(e)}}else b&&(z.textContent=(ue?`Left stick`:`A / D`)+`  whip   ·   `+t+` flip`+(i?`   ·   `+i:``))}te&&!me&&!R&&I.moving&&(b?z.textContent=I.tricks.name||`Stick ↔ whip  ·  ↕ pitch`:Ee?.trick&&I.sinceLanding<1.6&&(z.textContent=Ee.trick+` · `+Ee.grade.toUpperCase())),rt.button.hidden=!(M||R||S||I.state===`crash`),!I.balance.mode||me||S||R||b||(z.textContent=I.balance.mode,z.dataset.trick=``),F(`credits`).hidden=I.state===`riding`&&!R,F(`trim`).hidden=!(M||R||b)||!!me,F(`trim`).textContent=N.nose===`push`?ue?`Right stick ↑ nose down   ·   ↓ nose up`:`I  nose down   ·   K  nose up`:ue?`Right stick ↑ nose up   ·   ↓ nose down`:`I  nose up   ·   K  nose down`,(M||R)&&(F(`trim`).textContent+=ue?`   ·   Ground manuals   ·   R3  tire view`:`   ·   Ground manuals   ·   V  tire view`);let at=a===`pine`&&I.d>22&&I.d<50,ot=xE(I),lt=te?N.steering===`tilt`&&Te.tilt.ready?`tilt`:`thumb`:ue?`pad`:`keys`,ut=te&&lt===`tilt`?`TILT RIGHT`:te||ue?`STICK RIGHT`:`D`,dt=I.d<30.7,mt=I.x<-1.65,_t=I.x>1.65,wt=mt||_t,Tt=dt?[`RIGHT BERM`,`Steer at the cyan posts`]:I.d>=43.7&&I.d<47.7?[te?`LET GO`:ue?`CENTER STICK`:`RELEASE D`,``]:wt?[mt?`WIDE · STEER RIGHT`:`INSIDE · STEER LEFT`,`Loose shoulder · Ease off `+ne]:I.d<43.7?[ut+` · TURN RIGHT`,``]:[``,``],[Et,en]=R?[`PAUSED`,te?`Tap RESUME to ride on`:ue?`Start to resume`:`Enter to resume`]:M?[{slope:`WOODEN DROP   /   4 JUMPS   /   4 BENDS   /   `+Math.round(rb+re)+` M`,pine:`2 JUMPS   /   RIGHT BERM   /   91 M`,timber:`PRACTICE   /   2 JUMPS   /   2 ROLLERS`,four:`4 LINKED JUMPS   /   128 M   /   10 M DROP`}[a],te?Te.gate:`Hold `+ne+` to ride   ·   Hold `+oe+` to load   ·   L next line   ·   B inspect bike`]:I.tricks.turn.missed?[`SHORT ROTATION`,`More airtime needed   ·   `+ce+` to reset`]:I.tricks.missed?[I.tricks.underrotated?`UNDERROTATED`:I.tricks.overrotated?`OVERROTATED`:`MISSED THE CATCH`,(I.tricks.overrotated?`Release earlier to slow the flip`:I.tricks.underrotated?`Hold the tuck longer or pop higher`:`Pop higher or start earlier`)+`   ·   `+ce+` to reset`]:I.struck?[`HIT THE SIDE`,`Line up with the middle of the boards   ·   `+ce+` to reset`]:I.astray?[`OFF THE TRAIL`,(I.x<0?`Steer right`:`Steer left`)+` sooner   ·   `+ce+` to reset`]:I.railHit?[I.x<0?`LEFT RAIL`:`RIGHT RAIL`,(I.x<0?`Steer right sooner`:`Ease off right earlier`)+`   ·   `+ce+` to reset`]:I.thrown?[{bars:`OVER THE BARS`,front:`FRONT WASHED OUT`,rear:`TAIL CAME AROUND`}[I.thrown],{bars:`Ease the front brake or use both`,front:`Release the front brake to steer`,rear:`Release the rear brake to straighten`}[I.thrown]+`   ·   `+ce+` to reset`]:S||I.state===`crash`?[S?`LINE COMPLETE`:I.speed===0?`STALLED`:`CRASH`,(S?(I.tick*q).toFixed(2)+` s   ·   `:``)+Se.filter(e=>e.grade===`clean`).length+` / `+ib.length+` clean   ·   `+ce+` to reset`]:Ce?.grade===`short`&&I.d<Ce.lip+12?[a===`four`?`SHORT · IN THE GAP`:a===`slope`?`SHORT · ON THE DECK`:`SHORT · FLAT DECK`,a===`four`||a===`slope`?`Pop every lip to keep your speed`:`Carry more speed and release near the lip`]:at?Tt:I.propped?[`STOPPED`,`Hold `+ne+` to push on up`]:ot&&ot.phase!==`soon`?SE(ot,lt):de&&fe?[L.pumping?`PUMPING`:`HOLD `+xe.toUpperCase(),``]:de&&L.pumping?[`RELEASE `+xe.toUpperCase(),``]:ot?SE(ot,lt):!b&&ee<6.5?[ee/Math.max(.1,I.along)<(a===`pine`?.17:.41)?I.charge>0?`RELEASE NOW`:I.load?`LOADED`:`POP`:`HOLD `+oe.toUpperCase(),``]:[``,``];F(`prompt`).hidden=!Et||N.hints===`off`&&!R&&(M||I.state===`riding`),M&&!R&&!te&&N.hints===`off`&&(z.textContent=`Hold `+ne+` to ride   ·   L next line   ·   B inspect bike`),R&&!te&&(z.textContent=ue?`Left stick at lip   ·   Side 360   ·   Down diagonal flatspin`:`At lip   ·   A / D 360   ·   K + A / D flatspin   ·   Z + F / G opposite`),document.body.classList.toggle(`falling`,!!me&&me.crash.time<1.6&&!R),F(`action`).textContent=Et,F(`hint`).textContent=en,document.body.dataset.state=I.state,document.body.classList.toggle(`rolling`,S&&!I.stopped)}let Tt=0,Et=0;function en(e){let t=Y((e-oe)/1e3,0,.1);N.adapt===`on`&&!R&&(P=ee.step(e-oe)),oe=e,R?ot(e):ae.advance(t,t=>{dt(ot(e-1e3*t))}),!R&&!pe.matches&&(yx.windClock.value+=t),ce.update(I,R),wt(R?0:t),N.fps===`on`&&function(e){Tt++,e-Et<500||(F(`fps`).textContent=Math.round(Tt*1e3/(e-Et))+` fps`,Tt=0,Et=e)}(e),requestAnimationFrame(en)}lt(),requestAnimationFrame(en)}();