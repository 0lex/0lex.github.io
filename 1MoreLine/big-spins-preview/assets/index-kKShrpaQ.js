(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,j=1031,ee=1033,M=33776,N=33777,P=33778,F=33779,te=35840,I=35841,ne=35842,re=35843,ie=36196,ae=37492,oe=37496,L=37488,se=37489,ce=37490,le=37491,ue=37808,de=37809,fe=37810,pe=37811,me=37812,he=37813,ge=37814,_e=37815,ve=37816,ye=37817,be=37818,xe=37819,Se=37820,Ce=37821,we=36492,Te=36494,Ee=36495,et=36283,tt=36284,nt=36285,rt=36286,it=2300,R=2301,at=2302,ot=2303,st=2400,z=2401,ct=2402,lt=3200,ut=`srgb`,dt=`srgb-linear`,ft=`linear`,pt=`srgb`,mt=7680,ht=35044,gt=2e3;function _t(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function vt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function yt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function bt(){let e=yt(`canvas`);return e.style.display=`block`,e}var xt={};function St(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ct(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=Ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function wt(...e){e=Ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Tt(...e){let t=e.join(` `);t in xt||(xt[t]=!0,B(...e))}function Et(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var en={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},tn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},nn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),rn=1234567,an=Math.PI/180,on=180/Math.PI;function sn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(nn[e&255]+nn[e>>8&255]+nn[e>>16&255]+nn[e>>24&255]+`-`+nn[t&255]+nn[t>>8&255]+`-`+nn[t>>16&15|64]+nn[t>>24&255]+`-`+nn[n&63|128]+nn[n>>8&255]+`-`+nn[n>>16&255]+nn[n>>24&255]+nn[r&255]+nn[r>>8&255]+nn[r>>16&255]+nn[r>>24&255]).toLowerCase()}function cn(e,t,n){return Math.max(t,Math.min(n,e))}function ln(e,t){return(e%t+t)%t}function un(e,t,n){return(1-n)*e+n*t}function dn(e){return 2**Math.floor(Math.log2(e))}function fn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function pn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=fn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function mn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=fn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var hn={DEG2RAD:an,RAD2DEG:on,generateUUID:sn,clamp:cn,euclideanModulo:ln,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:un,damp:function(e,t,n,r){return un(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(ln(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(rn=e);let t=rn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*an},radToDeg:function(e){return e*on},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:dn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:mn,denormalize:pn},gn=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=cn(this.x,e.x,t.x),this.y=cn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=cn(this.x,e,t),this.y=cn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(cn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(cn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},V=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(cn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=cn(this.x,e.x,t.x),this.y=cn(this.y,e.y,t.y),this.z=cn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=cn(this.x,e,t),this.y=cn(this.y,e,t),this.z=cn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(cn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _n.copy(this).projectOnVector(e),this.sub(_n)}reflect(e){return this.sub(_n.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(cn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_n=new H,vn=new V,yn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Tt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(bn.makeScale(e,t)),this}rotate(e){return Tt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(bn.makeRotation(-e)),this}translate(e,t){return Tt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(bn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bn=new yn,xn=new yn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sn=new yn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Cn=function(){let e={enabled:!0,workingColorSpace:dt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=wn(e.r),e.g=wn(e.g),e.b=wn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Tn(e.r),e.g=Tn(e.g),e.b=Tn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ft:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[dt]:{primaries:t,whitePoint:r,transfer:ft,toXYZ:xn,fromXYZ:Sn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ut},outputColorSpaceConfig:{drawingBufferColorSpace:ut}},[ut]:{primaries:t,whitePoint:r,transfer:pt,toXYZ:xn,fromXYZ:Sn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ut}}}),e}();function wn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Tn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var En,er=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{En===void 0&&(En=yt(`canvas`)),En.width=e.width,En.height=e.height;let t=En.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=En}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=yt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=wn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(wn(t[e]/255)*255):t[e]=wn(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},tr=0,nr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=sn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(rr(r[t].image)):e.push(rr(r[t]))}else e=rr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function rr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?er.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var ir=0,ar=new H,or=class e extends tn{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ir++}),this.uuid=sn(),this.name=``,this.source=new nr(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new gn(0,0),this.repeat=new gn(1,1),this.center=new gn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ar).x}get height(){return this.source.getSize(ar).y}get depth(){return this.source.getSize(ar).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};or.DEFAULT_IMAGE=null,or.DEFAULT_MAPPING=300,or.DEFAULT_ANISOTROPY=1;var sr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=cn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=cn(this.x,e.x,t.x),this.y=cn(this.y,e.y,t.y),this.z=cn(this.z,e.z,t.z),this.w=cn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=cn(this.x,e,t),this.y=cn(this.y,e,t),this.z=cn(this.z,e,t),this.w=cn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(cn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cr=class extends tn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new sr(0,0,e,t),this.scissorTest=!1,this.viewport=new sr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new or({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new nr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},lr=class extends cr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ur=class extends or{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},dr=class extends or{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},U=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/fr.setFromMatrixColumn(e,0).length(),i=1/fr.setFromMatrixColumn(e,1).length(),a=1/fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mr,e,hr)}lookAt(e,t,n){let r=this.elements;return vr.subVectors(e,t),vr.lengthSq()===0&&(vr.z=1),vr.normalize(),gr.crossVectors(n,vr),gr.lengthSq()===0&&(Math.abs(n.z)===1?vr.x+=1e-4:vr.z+=1e-4,vr.normalize(),gr.crossVectors(n,vr)),gr.normalize(),_r.crossVectors(vr,gr),r[0]=gr.x,r[4]=_r.x,r[8]=vr.x,r[1]=gr.y,r[5]=_r.y,r[9]=vr.y,r[2]=gr.z,r[6]=_r.z,r[10]=vr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],P=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*ee+c*F,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*ee+f*F,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*ee+g*F,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*ee+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=fr.set(r[0],r[1],r[2]).length(),o=fr.set(r[4],r[5],r[6]).length(),s=fr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),pr.copy(this);let c=1/a,l=1/o,u=1/s;return pr.elements[0]*=c,pr.elements[1]*=c,pr.elements[2]*=c,pr.elements[4]*=l,pr.elements[5]*=l,pr.elements[6]*=l,pr.elements[8]*=u,pr.elements[9]*=u,pr.elements[10]*=u,t.setFromRotationMatrix(pr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=gt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=gt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},fr=new H,pr=new U,mr=new H(0,0,0),hr=new H(1,1,1),gr=new H,_r=new H,vr=new H,yr=new U,br=new V,xr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-cn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(cn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-cn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(cn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return br.setFromEuler(this),this.setFromQuaternion(br,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xr.DEFAULT_ORDER=`XYZ`;var Sr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Cr=0,wr=new H,Tr=new V,Er=new U,ei=new H,ti=new H,ni=new H,ri=new V,ii=new H(1,0,0),ai=new H(0,1,0),oi=new H(0,0,1),si={type:`added`},ci={type:`removed`},li={type:`childadded`,child:null},ui={type:`childremoved`,child:null},di=!0,fi=!0,pi=class e extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cr++}),this.uuid=sn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new xr,r=new V,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new U},normalMatrix:{value:new yn}}),this.matrix=new U,this.matrixWorld=new U,this.matrixAutoUpdate=di,this.matrixWorldAutoUpdate=fi,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(ii,e)}rotateY(e){return this.rotateOnAxis(ai,e)}rotateZ(e){return this.rotateOnAxis(oi,e)}translateOnAxis(e,t){return wr.copy(e).applyQuaternion(this.quaternion),this.position.add(wr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ii,e)}translateY(e){return this.translateOnAxis(ai,e)}translateZ(e){return this.translateOnAxis(oi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Er.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ei.copy(e):ei.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ti.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Er.lookAt(ti,ei,this.up):Er.lookAt(ei,ti,this.up),this.quaternion.setFromRotationMatrix(Er),r&&(Er.extractRotation(r.matrixWorld),Tr.setFromRotationMatrix(Er),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(wt(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null):wt(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Er.multiply(e.parent.matrixWorld)),e.applyMatrix4(Er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ti,e,ni),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ti,ri,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),di}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),di=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),fi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),fi=e}};pi.DEFAULT_UP=new H(0,1,0);var mi=class extends pi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},hi={type:`move`},gi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_i={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},vi={h:0,s:0,l:0},yi={h:0,s:0,l:0};function bi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var xi=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Cn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Cn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Cn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Cn.workingColorSpace){if(e=ln(e,1),t=cn(t,0,1),n=cn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=bi(i,r,e+1/3),this.g=bi(i,r,e),this.b=bi(i,r,e-1/3)}return Cn.colorSpaceToWorking(this,r),this}setStyle(e,t=ut){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){let n=_i[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wn(e.r),this.g=wn(e.g),this.b=wn(e.b),this}copyLinearToSRGB(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return Cn.workingToColorSpace(Si.copy(this),e),Math.round(cn(Si.r*255,0,255))*65536+Math.round(cn(Si.g*255,0,255))*256+Math.round(cn(Si.b*255,0,255))}getHexString(e=ut){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Cn.workingColorSpace){Cn.workingToColorSpace(Si.copy(this),t);let n=Si.r,r=Si.g,i=Si.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Cn.workingColorSpace){return Cn.workingToColorSpace(Si.copy(this),t),e.r=Si.r,e.g=Si.g,e.b=Si.b,e}getStyle(e=ut){Cn.workingToColorSpace(Si.copy(this),e);let t=Si.r,n=Si.g,r=Si.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(yi),vi.s===0&&(vi.h=yi.h),yi.s===0&&(yi.h=vi.h);let n=un(vi.h,yi.h,t),r=un(vi.s,yi.s,t),i=un(vi.l,yi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Si=new xi;xi.NAMES=_i;var Ci=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new xi(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},wi=class extends pi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xr,this.environmentIntensity=1,this.environmentRotation=new xr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ti=new H,Ei=new H,ea=new H,ta=new H,na=new H,ra=new H,ia=new H,aa=new H,oa=new H,sa=new H,ca=new sr,la=new sr,ua=new sr,da=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ti.subVectors(e,t),r.cross(Ti);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ti.subVectors(r,t),Ei.subVectors(n,t),ea.subVectors(e,t);let a=Ti.dot(Ti),o=Ti.dot(Ei),s=Ti.dot(ea),c=Ei.dot(Ei),l=Ei.dot(ea),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ta)!==null&&ta.x>=0&&ta.y>=0&&ta.x+ta.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ta)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ta.x),s.addScaledVector(a,ta.y),s.addScaledVector(o,ta.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ca.setScalar(0),la.setScalar(0),ua.setScalar(0),ca.fromBufferAttribute(e,t),la.fromBufferAttribute(e,n),ua.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ca,i.x),a.addScaledVector(la,i.y),a.addScaledVector(ua,i.z),a}static isFrontFacing(e,t,n,r){return Ti.subVectors(n,t),Ei.subVectors(e,t),Ti.cross(Ei).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Ti.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;na.subVectors(r,n),ra.subVectors(i,n),aa.subVectors(e,n);let s=na.dot(aa),c=ra.dot(aa);if(s<=0&&c<=0)return t.copy(n);oa.subVectors(e,r);let l=na.dot(oa),u=ra.dot(oa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(na,a);sa.subVectors(e,i);let f=na.dot(sa),p=ra.dot(sa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ra,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ia.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ia,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(na,a).addScaledVector(ra,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fa=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ma.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ma.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ma.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ma):ma.fromBufferAttribute(r,t),ma.applyMatrix4(e.matrixWorld),this.expandByPoint(ma);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ha.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ha.copy(e.boundingBox)),ha.applyMatrix4(e.matrixWorld),this.union(ha)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ma),ma.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Sa),Ca.subVectors(this.max,Sa),ga.subVectors(e.a,Sa),_a.subVectors(e.b,Sa),va.subVectors(e.c,Sa),!eo(Ea,ga,_a,va,Ca)))return!1;ya.subVectors(_a,ga),ba.subVectors(va,_a),xa.subVectors(ga,va);let t=[0,-ya.z,ya.y,0,-ba.z,ba.y,0,-xa.z,xa.y,ya.z,0,-ya.x,ba.z,0,-ba.x,xa.z,0,-xa.x,-ya.y,ya.x,0,-ba.y,ba.x,0,-xa.y,xa.x,0];return eo(t,ga,_a,va,Ca)?(wa.crossVectors(ya,ba),t=[wa.x,wa.y,wa.z],eo(t,ga,_a,va,Ca)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ma).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ma).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(pa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pa=[new H,new H,new H,new H,new H,new H,new H,new H],ma=new H,ha=new fa,ga=new H,_a=new H,va=new H,ya=new H,ba=new H,xa=new H,Sa=new H,Ca=new H,wa=new H,Ta=new H,Ea=[1,0,0,0,1,0,0,0,1];function eo(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ta.fromArray(e,a);let o=i.x*Math.abs(Ta.x)+i.y*Math.abs(Ta.y)+i.z*Math.abs(Ta.z),s=t.dot(Ta),c=n.dot(Ta),l=r.dot(Ta);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var to=new H,no=new gn,ro=0,io=class extends tn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ro++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ht,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:fn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXY(t,no.x,no.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXYZ(t,to.x,to.y,to.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix4(e),this.setXYZ(t,to.x,to.y,to.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyNormalMatrix(e),this.setXYZ(t,to.x,to.y,to.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.transformDirection(e),this.setXYZ(t,to.x,to.y,to.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.array):Math.round(e*t)}},ao=class extends io{constructor(e,t,n){super(new Uint16Array(e),t,n)}},oo=class extends io{constructor(e,t,n){super(new Uint32Array(e),t,n)}},so=class extends io{constructor(e,t,n){super(new Float32Array(e),t,n)}},co=new fa,lo=new H,uo=new H,fo=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?co.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);let t=lo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(lo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(uo)),this.expandByPoint(lo.copy(e.center).sub(uo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},po=0,mo=new U,ho=new pi,go=new H,_o=new fa,vo=new fa,yo=new H,bo=new H,xo=new H,So=class e extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:po++}),this.uuid=sn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(_t(e)?oo:ao)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new yn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mo.makeRotationFromQuaternion(e),this.applyMatrix4(mo),this}rotateX(e){return mo.makeRotationX(e),this.applyMatrix4(mo),this}rotateY(e){return mo.makeRotationY(e),this.applyMatrix4(mo),this}rotateZ(e){return mo.makeRotationZ(e),this.applyMatrix4(mo),this}translate(e,t,n){return mo.makeTranslation(e,t,n),this.applyMatrix4(mo),this}scale(e,t,n){return mo.makeScale(e,t,n),this.applyMatrix4(mo),this}lookAt(e){return ho.lookAt(e),ho.updateMatrix(),this.applyMatrix4(ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(go).negate(),this.translate(go.x,go.y,go.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new so(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)wt(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_o.setFromBufferAttribute(n),this.morphTargetsRelative?(bo.addVectors(this.boundingBox.min,_o.min),xo.addVectors(this.boundingBox.max,_o.max),this.boundingBox.expandByPoint(bo),this.boundingBox.expandByPoint(xo)):(this.boundingBox.expandByPoint(_o.min),this.boundingBox.expandByPoint(_o.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&wt(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)wt(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(_o.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vo.setFromBufferAttribute(n),this.morphTargetsRelative?(bo.addVectors(_o.min,vo.min),xo.addVectors(_o.max,vo.max),_o.expandByPoint(bo),_o.expandByPoint(xo)):(_o.expandByPoint(vo.min),_o.expandByPoint(vo.max))}_o.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)yo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(yo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)yo.fromBufferAttribute(a,t),o&&(go.fromBufferAttribute(e,t),yo.add(go)),r=Math.max(r,n.distanceToSquared(yo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&wt(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){wt(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new io(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new gn,p=new gn,m=new gn,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new io(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yo.fromBufferAttribute(e,t),yo.normalize(),e.setXYZ(t,yo.x,yo.y,yo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new io(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Co=new H,wo=new H,To=new yn,Eo=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Co.subVectors(n,t).cross(wo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Co),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||To.getNormalMatrix(e),r=this.coplanarPoint(Co).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},es=0,ts=class extends tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:es++}),this.uuid=sn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xi(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mt,this.stencilZFail=mt,this.stencilZPass=mt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xi().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Eo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new gn().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gn().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ns=new H,rs=new H,is=new H,as=new H,os=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ns)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ns.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ns.copy(this.origin).addScaledVector(this.direction,t),ns.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){rs.copy(e).add(t).multiplyScalar(.5),is.copy(t).sub(e).normalize(),as.copy(this.origin).sub(rs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(is),o=as.dot(this.direction),s=-as.dot(is),c=as.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(rs).addScaledVector(is,d),f}intersectSphere(e,t){if(e.radius<0)return null;ns.subVectors(e.center,this.origin);let n=ns.dot(this.direction),r=ns.dot(ns)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ns)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,P=C/w,F=1/w,te=T-N*D,I=E-P*D,ne=O-N*A,re=k-P*A,ie=j-N*M,ae=ee-P*M,oe=ie*re-ae*ne,L=te*ae-I*ie,se=ne*I-re*te;if(r){if(oe<0||L<0||se<0)return null}else if((oe<0||L<0||se<0)&&(oe>0||L>0||se>0))return null;let ce=oe+L+se;if(ce===0)return null;let le=F*(oe*D+L*A+se*M);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ss=class extends ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new xi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cs=new U,ls=new os,us=new fo,ds=new H,fs=new H,ps=new H,ms=new H,hs=new H,gs=new H,_s=new H,vs=new gn,ys=new gn,bs=new gn,xs=new sr,Ss=new sr,Cs=new H,ws=new H,Ts=class extends pi{constructor(e=new So,t=new ss){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Ss.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(xs.fromBufferAttribute(a[e],t),o?Ss.addScaledVector(xs,r):Ss.addScaledVector(xs.sub(n),r))}n.add(Ss)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),us.copy(n.boundingSphere),us.applyMatrix4(i),ls.copy(e.ray).recast(e.near),us.containsPoint(ls.origin)===!1&&(ls.intersectSphere(us,ds)===null||ls.origin.distanceToSquared(ds)>(e.far-e.near)**2)||(cs.copy(i).invert(),ls.copy(e.ray).applyMatrix4(cs),(n.boundingBox===null||ls.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ls)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ec(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ec(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ec(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ec(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Es(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ws.copy(s),ws.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ws);return c<n.near||c>n.far?null:{distance:c,point:ws.clone(),object:e}}function ec(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,fs),e.getVertexAttribute(`position`,c,ps),e.getVertexAttribute(`position`,l,ms);let u=Es(e,t,n,r,fs,ps,ms,Cs);if(u){let t=new H;da.getBarycoord(Cs,fs,ps,ms,t),i&&(e.getVertexAttribute(`uv`,s,vs),e.getVertexAttribute(`uv`,c,ys),e.getVertexAttribute(`uv`,l,bs),u.uv=new gn().addScaledVector(vs,t.x).addScaledVector(ys,t.y).addScaledVector(bs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,vs),e.getVertexAttribute(`uv1`,c,ys),e.getVertexAttribute(`uv1`,l,bs),u.uv1=new gn().addScaledVector(vs,t.x).addScaledVector(ys,t.y).addScaledVector(bs,t.z)),o&&(e.getVertexAttribute(`normal`,s,hs),e.getVertexAttribute(`normal`,c,gs),e.getVertexAttribute(`normal`,l,_s),u.normal=new H().addScaledVector(hs,t.x).addScaledVector(gs,t.y).addScaledVector(_s,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new H,materialIndex:0};da.getNormal(fs,ps,ms,n.normal),u.face=n,u.barycoord=t}return u}var tc=new sr,nc=new sr,rc=new sr,ic=new sr,ac=new sr,oc=new H,sc=new fo,cc=new U,lc=new os,uc=class extends Ts{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new U,this.bindMatrixInverse=new U,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new fa),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,oc),this.boundingBox.expandByPoint(oc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,oc),this.boundingSphere.expandByPoint(oc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sc.copy(this.boundingSphere),sc.applyMatrix4(r),e.ray.intersectsSphere(sc)!==!1&&(cc.copy(r).invert(),lc.copy(e.ray).applyMatrix4(cc),this.boundingBox===null||lc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,lc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(ac.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ac),n.x=ac.x,n.y=ac.y,n.z=ac.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new sr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():B(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;nc.fromBufferAttribute(r.attributes.skinIndex,e),rc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(tc.copy(t),t.set(0,0,0,0)):(tc.set(t.x,t.y,t.z,1),t.set(0,0,0)),tc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=rc.getComponent(e);if(r!==0){let i=nc.getComponent(e);ic.copy(tc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(ic,r)}}return t.isVector4&&(t.w=tc.w),t.applyMatrix4(this.bindMatrixInverse)}},dc=class extends pi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},fc=class extends or{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pc=new U,mc=new U,hc=class e{constructor(e=[],t=[]){this.uuid=sn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){B(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new U)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new U;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:mc;pc.multiplyMatrices(i,t[r]),pc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new fc(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(B(`Skeleton: No bone found with UUID:`,r),i=new dc),this.bones.push(i),this.boneInverses.push(new U().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},gc=new fo,_c=new gn(.5,.5),vc=new H,yc=class{constructor(e=new Eo,t=new Eo,n=new Eo,r=new Eo,i=new Eo,a=new Eo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gc)}intersectsSprite(e){return gc.center.set(0,0,0),gc.radius=.7071067811865476+_c.distanceTo(e.center),gc.applyMatrix4(e.matrixWorld),this.intersectsSphere(gc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(vc.x=r.normal.x>0?e.max.x:e.min.x,vc.y=r.normal.y>0?e.max.y:e.min.y,vc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bc=new U,xc=class e{constructor(){this.coordinateSystem=gt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];bc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new yc),n[e].setFromProjectionMatrix(bc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new yc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Sc=class extends or{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cc=class extends or{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wc=class extends Cc{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Tc=class extends or{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ec=class e extends So{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new so(c,3)),this.setAttribute(`normal`,new so(l,3)),this.setAttribute(`uv`,new so(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},el=class e extends So{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new so(p,3)),this.setAttribute(`normal`,new so(m,3)),this.setAttribute(`uv`,new so(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function tl(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(rl(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(rl(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function nl(e){let t={};for(let n=0;n<e.length;n++){let r=tl(e[n]);for(let e in r)t[e]=r[e]}return t}function rl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function il(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function al(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Cn.workingColorSpace}var ol={clone:tl,merge:nl},sl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ll=class extends ts{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sl,this.fragmentShader=cl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tl(e.uniforms),this.uniformsGroups=il(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new xi().setHex(r.value);break;case`v2`:this.uniforms[n].value=new gn().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new sr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new yn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new U().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ul=class extends ll{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},dl=class extends ts{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new xi(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xi(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new gn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fl=class extends dl{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gn(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new xi(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xi(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xi(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return cn(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Tt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Tt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},pl=class extends ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=lt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ml=class extends ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function gl(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var _l=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},vl=class extends _l{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:st,endingEnd:st}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case z:i=e,o=2*t-n;break;case ct:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case z:a=e,s=2*n-t;break;case ct:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},yl=class extends _l{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},bl=class extends _l{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},xl=class extends _l{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=wl(n,t,g,y,r);i[p]=Sl(x,o,_,b,m)}return i}};function Sl(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Cl(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function wl(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Sl(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Cl(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Tl=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=hl(t,this.TimeBufferType),this.values=hl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hl(e.times,Array),values:hl(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),gl(e.settings)&&(n.settings={inTangents:hl(e.settings.inTangents,Array),outTangents:hl(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case it:t=this.InterpolantFactoryMethodDiscrete;break;case R:t=this.InterpolantFactoryMethodLinear;break;case at:t=this.InterpolantFactoryMethodSmooth;break;case ot:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return it;case this.InterpolantFactoryMethodLinear:return R;case this.InterpolantFactoryMethodSmooth:return at;case this.InterpolantFactoryMethodBezier:return ot}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;gl(this.settings)&&(El(this.settings.inTangents,e),El(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;gl(this.settings)&&(eu(this.settings.inTangents,e),eu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(wt(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(wt(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){wt(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){wt(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&vt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){wt(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===at,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,gl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function El(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function eu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Tl.prototype.ValueTypeName=``,Tl.prototype.TimeBufferType=Float32Array,Tl.prototype.ValueBufferType=Float32Array,Tl.prototype.DefaultInterpolation=R;var tu=class extends Tl{constructor(e,t,n){super(e,t,n)}};tu.prototype.ValueTypeName=`bool`,tu.prototype.ValueBufferType=Array,tu.prototype.DefaultInterpolation=it,tu.prototype.InterpolantFactoryMethodLinear=void 0,tu.prototype.InterpolantFactoryMethodSmooth=void 0;var nu=class extends Tl{constructor(e,t,n,r){super(e,t,n,r)}};nu.prototype.ValueTypeName=`color`;var ru=class extends Tl{constructor(e,t,n,r){super(e,t,n,r)}};ru.prototype.ValueTypeName=`number`;var iu=class extends _l{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)V.slerpFlat(i,0,a,c-o,a,c,s);return i}},au=class extends Tl{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new iu(this.times,this.values,this.getValueSize(),e)}};au.prototype.ValueTypeName=`quaternion`,au.prototype.InterpolantFactoryMethodSmooth=void 0;var ou=class extends Tl{constructor(e,t,n){super(e,t,n)}};ou.prototype.ValueTypeName=`string`,ou.prototype.ValueBufferType=Array,ou.prototype.DefaultInterpolation=it,ou.prototype.InterpolantFactoryMethodLinear=void 0,ou.prototype.InterpolantFactoryMethodSmooth=void 0;var su=class extends Tl{constructor(e,t,n,r){super(e,t,n,r)}};su.prototype.ValueTypeName=`vector`;var cu={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(lu(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!lu(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function lu(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var uu=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},du=class{constructor(e){this.manager=e===void 0?uu:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};du.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var fu=new WeakMap,pu=class extends du{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=cu.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=fu.get(a);e===void 0&&(e=[],fu.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=yt(`img`);function s(){l(),t&&t(this);let n=fu.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}fu.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),cu.remove(`image:${e}`);let n=fu.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}fu.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),cu.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},mu=class extends du{constructor(e){super(e)}load(e,t,n,r){let i=new or,a=new pu(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},hu=class extends pi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new xi(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},gu=new U,_u=new H,vu=new H,yu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gn(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new U,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yc,this._frameExtents=new gn(1,1),this._viewportCount=1,this._viewports=[new sr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_u.setFromMatrixPosition(e.matrixWorld),t.position.copy(_u),vu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){gu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gu,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(gu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bu=new H,xu=new V,Su=new H,Cu=class extends pi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new U,this.projectionMatrix=new U,this.projectionMatrixInverse=new U,this.coordinateSystem=gt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bu,xu,Su),Su.x===1&&Su.y===1&&Su.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bu,xu,Su.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(bu,xu,Su),Su.x===1&&Su.y===1&&Su.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bu,xu,Su.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},wu=new H,Tu=new gn,Eu=new gn,ed=class extends Cu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=on*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(an*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return on*2*Math.atan(Math.tan(an*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wu.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wu.x,wu.y).multiplyScalar(-e/wu.z),wu.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wu.x,wu.y).multiplyScalar(-e/wu.z)}getViewSize(e,t){return this.getViewBounds(e,Tu,Eu),t.subVectors(Eu,Tu)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(an*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},td=class extends Cu{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nd=class extends yu{constructor(){super(new td(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rd=class extends hu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.target=new pi,this.shadow=new nd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},id=-90,ad=1,od=class extends pi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ed(id,ad,e,t);r.layers=this.layers,this.add(r);let i=new ed(id,ad,e,t);i.layers=this.layers,this.add(i);let a=new ed(id,ad,e,t);a.layers=this.layers,this.add(a);let o=new ed(id,ad,e,t);o.layers=this.layers,this.add(o);let s=new ed(id,ad,e,t);s.layers=this.layers,this.add(s);let c=new ed(id,ad,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},sd=class extends ed{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},cd=RegExp(`[\\[\\]\\.:\\/]`,`g`),ld=`[^\\[\\]\\.:\\/]`,ud=`((?:WC+[\\/:])*)`.replace(`WC`,ld),dd=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ld),fd=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ld),pd=RegExp(`^`+ud+`([^\\[\\]:\\/]+)?`+dd+fd+`$`),md=[`material`,`materials`,`bones`,`map`],hd=[`__proto__`,`constructor`,`prototype`],gd=class{constructor(e,t,n){let r=n||_d.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_d=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(cd,``)}static parseTrackName(e){let t=pd.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);md.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(hd.includes(r)||hd.includes(n.objectIndex)||hd.includes(i)||hd.includes(a)){wt(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){wt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){wt(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){wt(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){wt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){wt(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){wt(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){wt(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){wt(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){wt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){wt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){wt(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_d.Composite=gd,_d.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},_d.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},_d.prototype.GetterByBindingType=[_d.prototype._getValue_direct,_d.prototype._getValue_array,_d.prototype._getValue_arrayElement,_d.prototype._getValue_toArray],_d.prototype.SetterByBindingTypeAndVersioning=[[_d.prototype._setValue_direct,_d.prototype._setValue_direct_setNeedsUpdate,_d.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_d.prototype._setValue_array,_d.prototype._setValue_array_setNeedsUpdate,_d.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_d.prototype._setValue_arrayElement,_d.prototype._setValue_arrayElement_setNeedsUpdate,_d.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_d.prototype._setValue_fromArray,_d.prototype._setValue_fromArray_setNeedsUpdate,_d.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var vd=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function yd(e){Math.abs(e)>65504&&B(`DataUtils.toHalfFloat(): Value out of range.`),e=cn(e,-65504,65504),vd.floatView[0]=e;let t=vd.uint32View[0],n=t>>23&511;return vd.baseTable[n]+((t&8388607)>>vd.shiftTable[n])}function bd(e){let t=e>>10;return vd.uint32View[0]=vd.mantissaTable[vd.offsetTable[t]+(e&1023)]+vd.exponentTable[t],vd.floatView[0]}var xd=class{static toHalfFloat(e){return yd(e)}static fromHalfFloat(e){return bd(e)}};function Sd(e,t,n,r){let i=Cd(r);switch(n){case C:return e*t;case O:case k:return e*t/i.components*i.byteLength;case A:case j:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case ee:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case I:case re:return Math.max(e,16)*Math.max(t,8)/4;case te:case ne:return Math.max(e,8)*Math.max(t,8)/2;case ie:case ae:case L:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oe:case ce:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case we:case Te:case Ee:return Math.ceil(e/4)*Math.ceil(t/4)*16;case et:case tt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Cd(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function wd(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Td(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var Ed={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},ef=class extends lr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Sc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ec(5,5,5),i=new ll({name:`CubemapFromEquirect`,uniforms:tl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Ts(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new od(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},tf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new od(1,10,null),this._boxMesh=new Ts(new Ec(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=of(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=af(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=of(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=af(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nf(e,t,n){return new ef(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:dt,depthBuffer:n})}function rf(e,t,n){return new ll({name:e,uniforms:t,vertexShader:Ed.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function af(e){return rf(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function of(e){return rf(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var sf=256,cf=256,lf=512,uf=class{constructor(e){this._cubeMapGenerator=new tf(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(dn(6/i),16),sf),o=Math.min(2*a,cf),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=nf(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=df());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(dn(n),cf),lf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function df(){return rf(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var W={common:{diffuse:{value:new xi(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new yn},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yn}},envmap:{envMap:{value:null},envMapRotation:{value:new yn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yn},normalScale:{value:new gn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xi(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xi(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0},uvTransform:{value:new yn}},sprite:{diffuse:{value:new xi(0xffffff)},opacity:{value:1},center:{value:new gn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yn},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0}}},ff={basic:{uniforms:nl([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:Ed.meshbasic_vert,fragmentShader:Ed.meshbasic_frag},lambert:{uniforms:nl([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new xi(0)},envMapIntensity:{value:1}}]),vertexShader:Ed.meshlambert_vert,fragmentShader:Ed.meshlambert_frag},phong:{uniforms:nl([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new xi(0)},specular:{value:new xi(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ed.meshphong_vert,fragmentShader:Ed.meshphong_frag},standard:{uniforms:nl([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new xi(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ed.meshphysical_vert,fragmentShader:Ed.meshphysical_frag},toon:{uniforms:nl([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new xi(0)}}]),vertexShader:Ed.meshtoon_vert,fragmentShader:Ed.meshtoon_frag},matcap:{uniforms:nl([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:Ed.meshmatcap_vert,fragmentShader:Ed.meshmatcap_frag},points:{uniforms:nl([W.points,W.fog]),vertexShader:Ed.points_vert,fragmentShader:Ed.points_frag},dashed:{uniforms:nl([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ed.linedashed_vert,fragmentShader:Ed.linedashed_frag},depth:{uniforms:nl([W.common,W.displacementmap]),vertexShader:Ed.depth_vert,fragmentShader:Ed.depth_frag},normal:{uniforms:nl([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:Ed.meshnormal_vert,fragmentShader:Ed.meshnormal_frag},sprite:{uniforms:nl([W.sprite,W.fog]),vertexShader:Ed.sprite_vert,fragmentShader:Ed.sprite_frag},background:{uniforms:{uvTransform:{value:new yn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ed.background_vert,fragmentShader:Ed.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yn}},vertexShader:Ed.backgroundCube_vert,fragmentShader:Ed.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ed.cube_vert,fragmentShader:Ed.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ed.equirect_vert,fragmentShader:Ed.equirect_frag},distance:{uniforms:nl([W.common,W.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ed.distance_vert,fragmentShader:Ed.distance_frag},shadow:{uniforms:nl([W.lights,W.fog,{color:{value:new xi(0)},opacity:{value:1}}]),vertexShader:Ed.shadow_vert,fragmentShader:Ed.shadow_frag}};ff.physical={uniforms:nl([ff.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yn},clearcoatNormalScale:{value:new gn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new yn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yn},sheen:{value:0},sheenColor:{value:new xi(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yn},transmissionSamplerSize:{value:new gn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yn},attenuationDistance:{value:0},attenuationColor:{value:new xi(0)},specularColor:{value:new xi(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yn},anisotropyVector:{value:new gn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yn}}]),vertexShader:Ed.meshphysical_vert,fragmentShader:Ed.meshphysical_frag};var pf={r:0,b:0,g:0},mf=new U,hf=new yn;hf.set(-1,0,0,0,1,0,0,0,1);function gf(e,t,n,r,i,a){let o=new xi(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new uf(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(pf,al(e)),n.buffers.color.setClear(pf.r,pf.g,pf.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Ts(new Ec(1,1,1),new ll({name:`BackgroundCubeMaterial`,uniforms:tl(ff.backgroundCube.uniforms),vertexShader:ff.backgroundCube.vertexShader,fragmentShader:ff.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(mf.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(hf),l.material.toneMapped=Cn.getTransfer(i.colorSpace)!==pt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Ts(new el(2,2),new ll({name:`BackgroundMaterial`,uniforms:tl(ff.background.uniforms),vertexShader:ff.background.vertexShader,fragmentShader:ff.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Cn.getTransfer(i.colorSpace)!==pt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function _f(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function vf(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function yf(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function bf(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Eo,s=new yn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var xf=256,Sf=3,Cf=20,wf=256,Tf=16,Ef=3,ep=new H,tp=new xi,np=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tf(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ep}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(tp));let h=new od(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xf,dn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?xf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=nf(e,!1,!1),n=Math.log2(e)-Sf;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nf(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=rp(),this._integrationMaterial=ip());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Tf);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Ef)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(wf*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ap());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function rp(){return rf(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wf}u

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
	`)}function ip(){return rf(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tf}},`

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
	`)}function ap(){return rf(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cf}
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
	`)}function op(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ef(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new np(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new np(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function sp(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Tt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function cp(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?oo:ao)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function lp(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function up(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:wt(`WebGLInfo: Unknown draw mode:`,r)}}}}function dp(e,t,n){let r=new WeakMap,i=new sr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new ur(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new gn(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function fp(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var pp={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function mp(e,t,n,r,i,a){let o=new lr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new So;u.setAttribute(`position`,new so([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new so([0,2,0,0,2,0],2));let d=new ul({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ts(u,d),p=new td(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new lr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new lr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Cc(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Cn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=pp[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var hp=new or,gp=new Cc(1,1),_p=new wc(1),vp=new ur,yp=new dr,bp=new Sc,xp=[],Sp=[],Cp=new Float32Array(16),wp=new Float32Array(9),Tp=new Float32Array(4);function Ep(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=xp[i];if(a===void 0&&(a=new Float32Array(i),xp[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function em(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function tm(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function nm(e,t){let n=Sp[t];n===void 0&&(n=new Int32Array(t),Sp[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function rm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function im(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(em(n,t))return;e.uniform2fv(this.addr,t),tm(n,t)}}function am(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(em(n,t))return;e.uniform3fv(this.addr,t),tm(n,t)}}function om(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(em(n,t))return;e.uniform4fv(this.addr,t),tm(n,t)}}function sm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(em(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),tm(n,t)}else{if(em(n,r))return;Tp.set(r),e.uniformMatrix2fv(this.addr,!1,Tp),tm(n,r)}}function cm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(em(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),tm(n,t)}else{if(em(n,r))return;wp.set(r),e.uniformMatrix3fv(this.addr,!1,wp),tm(n,r)}}function lm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(em(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),tm(n,t)}else{if(em(n,r))return;Cp.set(r),e.uniformMatrix4fv(this.addr,!1,Cp),tm(n,r)}}function um(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function dm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(em(n,t))return;e.uniform2iv(this.addr,t),tm(n,t)}}function fm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(em(n,t))return;e.uniform3iv(this.addr,t),tm(n,t)}}function pm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(em(n,t))return;e.uniform4iv(this.addr,t),tm(n,t)}}function mm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function hm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(em(n,t))return;e.uniform2uiv(this.addr,t),tm(n,t)}}function gm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(em(n,t))return;e.uniform3uiv(this.addr,t),tm(n,t)}}function _m(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(em(n,t))return;e.uniform4uiv(this.addr,t),tm(n,t)}}function vm(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ym(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?vm(gp):hp,n.setTexture2D(t||a,i)}function bm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||yp,i)}function xm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?vm(_p):bp,n.setTextureCube(t||a,i)}function Sm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||vp,i)}function Cm(e){switch(e){case 5126:return rm;case 35664:return im;case 35665:return am;case 35666:return om;case 35674:return sm;case 35675:return cm;case 35676:return lm;case 5124:case 35670:return um;case 35667:case 35671:return dm;case 35668:case 35672:return fm;case 35669:case 35673:return pm;case 5125:return mm;case 36294:return hm;case 36295:return gm;case 36296:return _m;case 35678:case 36198:case 36298:case 36306:case 35682:return ym;case 35679:case 36299:case 36307:return bm;case 35680:case 36300:case 36308:case 36293:return xm;case 36289:case 36303:case 36311:case 36292:return Sm}}function wm(e,t){e.uniform1fv(this.addr,t)}function Tm(e,t){let n=Ep(t,this.size,2);e.uniform2fv(this.addr,n)}function Em(e,t){let n=Ep(t,this.size,3);e.uniform3fv(this.addr,n)}function eh(e,t){let n=Ep(t,this.size,4);e.uniform4fv(this.addr,n)}function th(e,t){let n=Ep(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function nh(e,t){let n=Ep(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function rh(e,t){let n=Ep(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ih(e,t){e.uniform1iv(this.addr,t)}function ah(e,t){e.uniform2iv(this.addr,t)}function oh(e,t){e.uniform3iv(this.addr,t)}function sh(e,t){e.uniform4iv(this.addr,t)}function ch(e,t){e.uniform1uiv(this.addr,t)}function lh(e,t){e.uniform2uiv(this.addr,t)}function uh(e,t){e.uniform3uiv(this.addr,t)}function dh(e,t){e.uniform4uiv(this.addr,t)}function fh(e,t,n){let r=this.cache,i=t.length,a=nm(n,i),o;em(r,a)||(e.uniform1iv(this.addr,a),tm(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?vm(gp):hp;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ph(e,t,n){let r=this.cache,i=t.length,a=nm(n,i);em(r,a)||(e.uniform1iv(this.addr,a),tm(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||yp,a[e])}function mh(e,t,n){let r=this.cache,i=t.length,a=nm(n,i),o;em(r,a)||(e.uniform1iv(this.addr,a),tm(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?vm(_p):bp;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function hh(e,t,n){let r=this.cache,i=t.length,a=nm(n,i);em(r,a)||(e.uniform1iv(this.addr,a),tm(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||vp,a[e])}function gh(e){switch(e){case 5126:return wm;case 35664:return Tm;case 35665:return Em;case 35666:return eh;case 35674:return th;case 35675:return nh;case 35676:return rh;case 5124:case 35670:return ih;case 35667:case 35671:return ah;case 35668:case 35672:return oh;case 35669:case 35673:return sh;case 5125:return ch;case 36294:return lh;case 36295:return uh;case 36296:return dh;case 35678:case 36198:case 36298:case 36306:case 35682:return fh;case 35679:case 36299:case 36307:return ph;case 35680:case 36300:case 36308:case 36293:return mh;case 36289:case 36303:case 36311:case 36292:return hh}}var _h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cm(t.type)}},vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gh(t.type)}},yh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},bh=/(\w+)(\])?(\[|\.)?/g;function xh(e,t){e.seq.push(t),e.map[t.id]=t}function Sh(e,t,n){let r=e.name,i=r.length;for(bh.lastIndex=0;;){let a=bh.exec(r),o=bh.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){xh(n,l===void 0?new _h(s,e,t):new vh(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new yh(s),xh(n,e)),n=e}}}var Ch=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Sh(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function wh(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Th=37297,Eh=0;function eg(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var tg=new yn;function ng(e){Cn._getMatrix(tg,Cn.workingColorSpace,e);let t=`mat3( ${tg.elements.map(e=>e.toFixed(4))} )`;switch(Cn.getTransfer(e)){case ft:return[t,`LinearTransferOETF`];case pt:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function rg(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+eg(e.getShaderSource(t),r)}return i}var ig={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},ag=new H;function og(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function sg(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function cg(e){return e!==``}function lg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ug(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dg=/^[ \t]*#include +<([\w\d./]+)>/gm;function fg(e){return e.replace(dg,pg)}function pg(e,t){let n=Ed[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return fg(n)}var mg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hg(e){return e.replace(mg,gg)}function gg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function _g(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var vg={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},yg={302:`ENVMAP_MODE_REFRACTION`},bg={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function xg(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return vg[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:yg[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:bg[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(cg).join(`
`),p=og(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cg).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cg).join(`
`)).length>0&&(g+=`
`)):(h=[_g(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(cg).join(`
`),g=[_g(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Ed.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ig[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Ed.colorspace_pars_fragment,function(e,t){let n=ng(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Cn.getLuminanceCoefficients(ag),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ag.x.toFixed(4)}, ${ag.y.toFixed(4)}, ${ag.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(cg).join(`
`)),o=fg(o),o=lg(o,n),o=ug(o,n),s=fg(s),s=lg(s,n),s=ug(s,n),o=hg(o),s=hg(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=wh(i,i.VERTEX_SHADER,v),x=wh(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=rg(i,b,`vertex`),n=rg(i,x,`fragment`);wt(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Ch(i,m),w=sg(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Th)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Eh++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Sg=0,Cg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wg(e),t.set(e,n)),n}},wg=class{constructor(e){this.id=Sg++,this.code=e,this.usedTimes=0}};function Tg(e,t,n,r,i,a){let o=new Sr,s=new Cg,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=ff[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,te=!!x,I=te&&x.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,L=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,Se=me&&!!i.iridescenceMap,Ce=me&&!!i.iridescenceThicknessMap,we=he&&!!i.sheenColorMap,Te=he&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,et=!!i.specularColorMap,tt=!!i.specularIntensityMap,nt=ge&&!!i.transmissionMap,rt=ge&&!!i.thicknessMap,it=!!i.gradientMap,R=!!i.alphaMap,at=i.alphaTest>0,ot=!!i.alphaHash,st=!!i.extensions,z=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(z=e.toneMapping);let ct=I?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,lt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Cn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:te,envMapMode:te&&x.mapping,envMapPMREM:I,envMapMaxLod:I?ct.length-1:null,envMapSize:I?ct[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:L,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:he,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:et,specularIntensityMap:tt,transmission:ge,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:R,alphaTest:at,alphaHash:ot,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:L&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:et&&p(i.specularColorMap.channel),specularIntensityMapUv:tt&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:R&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ae||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||R),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:z,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Cn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:L&&i.emissiveMap.isVideoTexture===!0&&Cn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:st&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(st&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=ff[t];n=ol.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new xg(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Eg(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function e_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function t_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function n_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||e_),r.length>1&&r.sort(t||t_),i.length>1&&i.sort(t||t_)}}}function r_(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new n_,e.set(t,[i])):n>=r.length?(i=new n_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function i_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new xi};break;case`SpotLight`:n={position:new H,direction:new H,color:new xi,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new xi,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new xi,groundColor:new xi};break;case`RectAreaLight`:n={color:new xi,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function a_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gn};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gn,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var o_=0;function s_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function c_(e){let t=new i_,n=a_(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,a=new U,o=new U;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(s_);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=o_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function l_(e){let t=new c_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function u_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new l_(e),t.set(n,[a])):r>=i.length?(a=new l_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var d_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f_=`uniform sampler2D shadow_pass;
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
}`,p_=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],m_=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],h_=new U,g_=new H,__=new H;function v_(e,t,n){let r=new yc,a=new gn,o=new gn,c=new sr,l=new pl,u=new ml,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new ll({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gn},radius:{value:4}},vertexShader:d_,fragmentShader:f_}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new So;y.setAttribute(`position`,new io(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ts(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){B(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new lr(a.x,a.y,{format:A,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Cc(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new ef(a.x),p.map.depthTexture=new wc(a.x,h)):(p.map=new lr(a.x,a.y),p.map.depthTexture=new Cc(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),g_.setFromMatrixPosition(d.matrixWorld),e.position.copy(g_),__.copy(e.position),__.add(p_[t]),e.up.copy(m_[t]),e.lookAt(__),e.updateMatrixWorld(),n.makeTranslation(-g_.x,-g_.y,-g_.z),h_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(h_,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new lr(a.x,a.y,{format:A,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function y_(e,t){let n=new function(){let t=!1,n=new sr,r=null,i=new sr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ie(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=en[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ie(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new xi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,N={},P=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),te=new sr().fromArray(P),I=new sr().fromArray(F);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let re={};re[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ie(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),ie(e.CULL_FACE),se(0);function ie(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ae(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let oe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};oe[103]=e.MIN,oe[104]=e.MAX;let L={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ae(e.BLEND),p=!1);else if(p===!1&&(ie(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:wt(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:wt(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:wt(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:wt(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(oe[n],oe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(L[r],L[i],L[o],L[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?ae(e.CULL_FACE):(ie(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(ie(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ae(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ie,disable:ae,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?ae(e.CULL_FACE):ie(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?ie(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||re[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){wt(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){wt(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){wt(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){wt(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){wt(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){wt(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){wt(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){wt(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){wt(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){wt(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new xi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function b_(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new gn,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):yt(`canvas`)}function O(e,t,n){let r=1,i=et(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.type===1015&&(u.has(`OES_texture_float_linear`)===!1||u.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function A(t){e.generateMipmap(t)}function j(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ee(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&((s=u.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?ft:Cn.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function te(e){ne(e.target)}function I(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,te),F(e),ie(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function re(e){e.removeEventListener(`dispose`,I),F(e),oe(e)}function ie(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ae(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ae(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function oe(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&ne(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let L=0;function se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ce(t,n){let r=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function le(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?ve(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let ue={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},de={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},fe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function pe(t,n){let r=n.magFilter,o=n.minFilter;if(n.type===1015&&n.format!==1026&&n.format!==1027&&u.has(`OES_texture_float_linear`)===!1&&((r!==1003||o!==1003&&o!==1004)&&Tt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),r=i,o=o!==1003&&o!==1006&&n.mipmaps.length>0?a:i),e.texParameteri(t,e.TEXTURE_WRAP_S,ue[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,ue[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,ue[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,de[r]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,de[o]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,fe[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function me(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te),P(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=se(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=he(r.start,n.width,4),c=he(t.start,n.width,4);r.start<=i+1&&s===c&&he(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function _e(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=me(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=Cn.getPrimaries(Cn.workingColorSpace),r=n.colorSpace===``?null:Cn.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let c=O(n.image,!1,p.maxTextureSize);c=Ee(n,c);let l=m.convert(n.format,n.colorSpace),u=m.convert(n.type),f=ee(n.internalFormat,l,u,n.normalized,n.colorSpace,n.isVideoTexture);pe(i,n);let h,g=n.mipmaps,_=n.isVideoTexture!==!0,v=s.__version===void 0||a===!0,y=o.dataReady,x=N(n,c);if(n.isDepthTexture)f=M(n.format===D,n.type),v&&(_?d.texStorage2D(e.TEXTURE_2D,1,f,c.width,c.height):d.texImage2D(e.TEXTURE_2D,0,f,c.width,c.height,0,l,u,null));else if(n.isDataTexture){if(g.length>0){_&&v&&d.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,u,h.data):d.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,l,u,h.data);n.generateMipmaps=!1}else _?(v&&d.texStorage2D(e.TEXTURE_2D,x,f,c.width,c.height),y&&ge(n,c,l,u)):d.texImage2D(e.TEXTURE_2D,0,f,c.width,c.height,0,l,u,c.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){_&&v&&d.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,c.depth);for(let t=0,r=g.length;t<r;t++)if(h=g[t],n.format!==1023){if(l!==null){if(_){if(y){if(n.layerUpdates.size>0){let r=Sd(h.width,h.height,n.format,n.type);for(let i of n.layerUpdates){let n=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,l,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,c.depth,l,h.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,c.depth,0,h.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,c.depth,l,u,h.data):d.texImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,c.depth,0,l,u,h.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{_&&v&&d.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],n.format===1023?_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,u,h.data):d.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,l,u,h.data):l===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,h.data):d.compressedTexImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,h.data)}}else if(n.isDataArrayTexture){if(_){if(v&&d.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,c.width,c.height,c.depth),y){if(n.layerUpdates.size>0){let t=Sd(c.width,c.height,n.format,n.type);for(let r of n.layerUpdates){let n=c.data.subarray(r*t/c.data.BYTES_PER_ELEMENT,(r+1)*t/c.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,c.width,c.height,1,l,u,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,c.width,c.height,c.depth,l,u,c.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,f,c.width,c.height,c.depth,0,l,u,c.data)}else if(n.isData3DTexture)_?(v&&d.texStorage3D(e.TEXTURE_3D,x,f,c.width,c.height,c.depth),y&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,c.width,c.height,c.depth,l,u,c.data)):d.texImage3D(e.TEXTURE_3D,0,f,c.width,c.height,c.depth,0,l,u,c.data);else if(n.isFramebufferTexture){if(v){if(_)d.texStorage2D(e.TEXTURE_2D,x,f,c.width,c.height);else{let t=c.width,n=c.height;for(let r=0;r<x;r++)d.texImage2D(e.TEXTURE_2D,r,f,t,n,0,l,u,null),t>>=1,n>>=1}}}else if(n.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let r=e.canvas,i;if(r.getAttribute(`content`)!==`drawable`&&r.setAttribute(`content`,`drawable`),c.hasAttribute(`drawable`)||c.setAttribute(`drawable`,``),c.parentNode!==r){r.appendChild(c),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}try{i=r.getElementImageDefaultSize(c)}catch(e){if(e.name!==`InvalidStateError`)throw e;r.requestPaint();return}let a=Math.ceil(i.width),o=Math.ceil(i.height);if(a===0||o===0)return;(v||t.__width!==a||t.__height!==o)&&(d.texImage2D(e.TEXTURE_2D,0,e.RGBA8,a,o,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=a,t.__height=o),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,c,{width:a,height:o}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=et(g[0]);d.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,l,u,h):d.texImage2D(e.TEXTURE_2D,t,f,l,u,h);n.generateMipmaps=!1}else if(_){if(v){let t=et(c);d.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}y&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,l,u,c)}else d.texImage2D(e.TEXTURE_2D,0,f,l,u,c);k(n)&&n.mipmapsAutoUpdate===!0&&A(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function ve(t,n,r){if(n.image.length!==6)return;let i=me(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=Cn.getPrimaries(Cn.workingColorSpace),s=n.colorSpace===``?null:Cn.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=O(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=Ee(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=ee(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=N(n,h),C;if(pe(e.TEXTURE_CUBE_MAP,n),n.isDepthTexture){if(v=M(n.format===D,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=et(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}k(n)&&n.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function ye(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=ee(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),Te(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,we(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function be(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Te(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=ee(a.internalFormat,o,s,a.normalized,a.colorSpace);Te(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xe(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?le(n.depthTexture,0):ce(n.depthTexture,0);let s=a.__webglTexture,c=we(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)Te(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)Te(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Se(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)xe(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?xe(n.__webglFramebuffer[0],t,0):xe(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),be(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),be(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let Ce=[];function we(e){return Math.min(p.maxSamples,e.samples)}function Te(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Ee(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Cn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):wt(`WebGLTextures: Unsupported texture color space:`,n)),t}function et(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=L;return e>=p.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),L+=1,e},this.resetTextureUnits=function(){L=0},this.getTextureUnits=function(){return L},this.setTextureUnits=function(e){L=e},this.setTexture2D=ce,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?_e(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?_e(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=le,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&ye(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&Se(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,I),P(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Te(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=ee(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=we(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),be(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),pe(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)ye(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else ye(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);k(n)?A(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),pe(s,i),ye(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),k(i)&&A(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),pe(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)ye(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else ye(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);k(n)?A(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&Se(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=j(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Te(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(Ce.length=0,Ce.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ce.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ce))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Te,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}C.clear(),b.clear()}}function x_(e,t){return{convert:function(n,r=``){let i,a=Cn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var S_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C_=`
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

}`,w_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Tc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ll({vertexShader:S_,fragmentShader:C_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ts(new el(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},T_=class extends tn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new w_,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new gn,k=null,A=null,j=new ed;j.viewport=new sr;let ee=new ed;ee.viewport=new sr;let M=[j,ee],N=new sd,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new gi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new gi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new gi,C[e]=t),t.getHandSpace()};function te(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function I(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,I),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}P=null,F=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,I),r.addEventListener(`inputsourceschange`,ne),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new lr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new Cc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new lr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=ee.near=j.near=t,N.far=ee.far=j.far=n,(P!==N.near||F!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,F=N.far),N.layers.mask=e.layers.mask|6,j.layers.mask=N.layers.mask&-5,ee.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;re(N,i);for(let e=0;e<a.length;e++)re(a[e],i);N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,N,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=on*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let ae=null,oe=new wd;oe.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new ed,o.layers.enable(n),o.viewport=new sr,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Tc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},E_=new U,e1=new yn;e1.set(-1,0,0,0,1,0,0,0,1);function t1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(E_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(e1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,al(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function n1(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var r1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),i1=null;function a1(){return i1===null&&(i1=new fc(r1,16,16,A,_),i1.name=`DFG_LUT`,i1.minFilter=s,i1.magFilter=s,i1.wrapS=n,i1.wrapT=n,i1.generateMipmaps=!1,i1.needsUpdate=!0),i1}var o1=class{constructor(e={}){let{canvas:t=bt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([ee,j,k]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,A=null,M=[],N=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,te=!1,I=null,ne=null,re=null,ie=null;this._outputColorSpace=ut;let ae=0,oe=0,L=null,se=-1,ce=null,le=new sr,ue=new sr,de=null,fe=new xi(0),pe=0,me=t.width,he=t.height,ge=1,_e=null,ve=null,ye=new sr(0,0,me,he),be=new sr(0,0,me,he),xe=!1,Se=new yc,Ce=new xc,we=!1,Te=!1,Ee=new U,et=new H,tt=new sr,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function it(){return L===null?ge:1}let R=n;function at(e,n){return t.getContext(e,n)}let ot,st,z,ct,lt,dt,ft,pt,mt,ht,_t,vt,yt,xt,Ct,Tt,en,tn,nn,rn,an,on,sn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,un,!1),t.addEventListener(`webglcontextrestored`,dn,!1),t.addEventListener(`webglcontextcreationerror`,fn,!1),R===null){let t=`webgl2`;if((R=at(t,e))===null)throw at(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}cn()}catch(e){throw t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),wt(`WebGLRenderer: `+e.message),e}function cn(){ot=new sp(R),ot.init(),an=new x_(R,ot),st=new yf(R,ot,e,an),z=new y_(R,ot),st.reversedDepthBuffer&&m&&z.buffers.depth.setReversed(!0),ne=R.createFramebuffer(),re=R.createFramebuffer(),ie=R.createFramebuffer(),ct=new up(R),lt=new Eg,dt=new b_(R,ot,z,lt,st,an,ct),ft=new op(F),pt=new Td(R),on=new _f(R,pt),mt=new cp(R,pt,ct,on),ht=new fp(R,mt,pt,on,ct),tn=new dp(R,st,dt),Ct=new bf(lt),_t=new Tg(F,ft,ot,st,on,Ct),vt=new t1(F,lt),yt=new r_,xt=new u_(ot),en=new gf(F,ft,z,ht,x,s),Tt=new v_(F,ht,st),sn=new n1(R,ct,st,z),nn=new vf(R,ot,ct),rn=new lp(R,ot,ct),ct.programs=_t.programs,F.capabilities=st,F.extensions=ot,F.properties=lt,F.renderLists=yt,F.shadowMap=Tt,F.state=z,F.info=ct}S!==1009&&(P=new mp(S,t.width,t.height,o,r,i));let ln=new T_(F,R);this.xr=ln,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=ot.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ot.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&e!==ge&&(ge=e,this.setSize(me,he,!1))},this.getSize=function(e){return e.set(me,he)},this.setSize=function(e,n,r=!0){ln.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(me=e,he=n,t.width=Math.floor(e*ge),t.height=Math.floor(n*ge),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(me*ge,he*ge).floor()},this.setDrawingBufferSize=function(e,n,r){me=e,he=n,ge=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)wt(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(le)},this.getViewport=function(e){return e.copy(ye)},this.setViewport=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),z.viewport(le.copy(ye).multiplyScalar(it()).round())},this.getScissor=function(e){return e.copy(be)},this.setScissor=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),z.scissor(ue.copy(be).multiplyScalar(it()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(e){z.setScissorTest(xe=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){ve=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(L!==null){let t=L.texture.format;e=C.has(t)}if(e){let e=L.texture.type,t=w.has(e),n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,R.clearBufferuiv(R.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,R.clearBufferiv(R.COLOR,0,E))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),I=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),P!==null&&P.dispose(),en.dispose(),yt.dispose(),xt.dispose(),dt.dispose(),lt.dispose(),ft.dispose(),ht.dispose(),mt.dispose(),on.dispose(),sn.dispose(),_t.dispose(),ln.dispose(),ln.removeEventListener(`sessionstart`,gn),ln.removeEventListener(`sessionend`,V),_n.stop()};function un(e){e.preventDefault(),St(`WebGLRenderer: Context Lost.`),te=!0}function dn(){St(`WebGLRenderer: Context Restored.`),te=!1;let e=ct.autoReset,t=Tt.enabled,n=Tt.autoUpdate,r=Tt.needsUpdate,i=Tt.type;cn(),ct.autoReset=e,Tt.enabled=t,Tt.autoUpdate=n,Tt.needsUpdate=r,Tt.type=i}function fn(e){wt(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pn(e){let t=e.target;t.removeEventListener(`dispose`,pn),function(e){(function(e){let t=lt.get(e).programs;t!==void 0&&(t.forEach(function(e){_t.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&_t.releaseShaderCache(e)})(e),lt.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=nt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=nr(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=mt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;on.setup(i,r,s,n,c);let h,g=nn;if(c!==null&&(h=pt.get(c),(g=rn).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*it()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*it()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(ot.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?pt.get(c).bytesPerElement:1,o=lt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function mn(e,t,n,r){I!==null&&e.isNodeMaterial&&I.setObject(r,e),we===!0&&Ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tn(e,t,r),e.side=0,e.needsUpdate=!0,Tn(e,t,r),e.side=2):Tn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),I!==null&&I.renderStart(e,t,n),A=xt.get(n),A.init(t),N.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),I!==null&&I.updateLights(A.state.lightsArray),Te=this.localClippingEnabled,(we=Ct.init(this.clippingPlanes,Te))===!0&&Ct.setGlobalState(this.clippingPlanes,t),I!==null&&Tt.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mn(o,n,t,e),r.add(o)}else mn(i,n,t,e),r.add(i)}}),A=N.pop(),I!==null&&I.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=lt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ot.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hn=null;function gn(){_n.stop()}function V(){_n.start()}let _n=new wd;_n.setAnimationLoop(function(e){hn&&hn(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){hn=e,ln.setAnimationLoop(e),e===null?_n.stop():_n.start()},ln.addEventListener(`sessionstart`,gn),ln.addEventListener(`sessionend`,V),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){wt(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;I!==null&&I.renderStart(e,t);let n=ln.enabled===!0&&ln.isPresenting===!0,r=P!==null&&(L===null||n)&&P.begin(F,L);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ln.enabled===!0&&ln.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ln.cameraAutoUpdate===!0&&ln.updateCamera(t),t=ln.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,L),A=xt.get(e,N.length),A.init(t),A.state.textureUnits=dt.getTextureUnits(),N.push(A),Ee.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ce.setFromArrayCamera(t):Se.setFromProjectionMatrix(Ee,gt,t.reversedDepth),Te=this.localClippingEnabled,we=Ct.init(this.clippingPlanes,Te),O=yt.get(e,M.length),O.init(),M.push(O),this.info.render.frame++,ln.enabled===!0&&ln.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,F.sortObjects)}vn(e,t,0,F.sortObjects),O.finish(),I!==null&&I.updateLights(A.state.lightsArray),F.sortObjects===!0&&O.sort(_e,ve),(rt=ln.enabled===!1||ln.isPresenting===!1||ln.hasDepthSensing()===!1)&&en.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),we===!0&&Ct.beginShadows();let i=A.state.shadowsArray;if(Tt.render(i,e,t),we===!0&&Ct.endShadows(),(r&&P.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);rt&&en.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(O,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),rt&&en.render(e),yn(O,e,t)}L!==null&&oe===0&&(dt.updateMultisampleRenderTarget(L),dt.updateRenderTargetMipmap(L)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),on.resetDefaultState(),se=-1,ce=null,N.pop(),N.length>0?(A=N[N.length-1],dt.setTextureUnits(A.state.textureUnits),we===!0&&Ct.setGlobalState(F.clippingPlanes,A.state.camera)):A=null,M.pop(),O=M.length>0?M[M.length-1]:null,I!==null&&I.renderEnd()};function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&tt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ee);let i=ht.update(e),a=e.material;a.visible&&O.push(e,i,a,n,tt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ht.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),tt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),tt.copy(e.boundingSphere.center)),tt.applyMatrix4(e.matrixWorld).applyMatrix4(Ee)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,tt.z,s,t)}}else a.visible&&O.push(e,i,a,n,tt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),we===!0&&Ct.setGlobalState(F.clippingPlanes,n),r&&z.viewport(le.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=ot.has(`EXT_color_buffer_half_float`)||ot.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new lr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,st.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Cn.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||le;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),c=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(fe),(pe=F.getClearAlpha())<1&&F.setClearColor(0xffffff,.5),F.clear(),rt&&en.render(n);let f=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),we===!0&&Ct.setGlobalState(F.clippingPlanes,r),xn(e,n,r),dt.updateMultisampleRenderTarget(a),dt.updateRenderTargetMipmap(a),ot.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(dt.updateMultisampleRenderTarget(a),dt.updateRenderTargetMipmap(a))}F.setRenderTarget(s,c,d),F.setClearColor(fe,pe),p!==void 0&&(r.viewport=p),F.toneMapping=f}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Sn(o,t,n,s,l,c)}}function Sn(e,t,n,r,i,a){I!==null&&i.isNodeMaterial&&I.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function wn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tn(e,t,n){t.isScene!==!0&&(t=nt);let r=lt.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=_t.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=_t.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ft.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return tr(e,s),d}else s.uniforms=_t.getUniforms(e),I!==null&&e.isNodeMaterial&&I.build(e,n,s),e.onBeforeCompile(s,F),d=_t.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ct.uniform),tr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wn(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function En(e,t,n,r,i){let a=lt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function er(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Ch.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function tr(e,t){let n=lt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function nr(e,t,n,r,i){t.isScene!==!0&&(t=nt),dt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=L===null?F.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Cn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ft.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(h=F.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=lt.get(r),y=A.state.lights;if(we===!0&&(Te===!0||e!==ce)){let t=e===ce&&r.id===se;Ct.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ct.numPlanes||v.numIntersection!==Ct.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===wn(A.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?En(r,t,i,s,h):Tn(r,t,i),I&&r.isNodeMaterial&&I.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(z.useProgram(S.program)&&(T=w=C=!0),r.id!==se&&(se=r.id,w=!0),C||ce!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(R,`projectionMatrix`,e.projectionMatrix),E.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(R,et.setFromMatrixPosition(e.matrixWorld)),st.logarithmicDepthBuffer&&E.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ce!==e&&(ce=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(R,`sunShadowMap`,y.state.sunShadowMap,dt),y.state.directionalShadowMap.length>0&&E.setValue(R,`directionalShadowMap`,y.state.directionalShadowMap,dt),y.state.spotShadowMap.length>0&&E.setValue(R,`spotShadowMap`,y.state.spotShadowMap,dt),y.state.pointShadowMap.length>0&&E.setValue(R,`pointShadowMap`,y.state.pointShadowMap,dt)),i.isSkinnedMesh){E.setOptional(R,i,`bindMatrix`),E.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(R,`boneTexture`,e.boneTexture,dt))}i.isBatchedMesh&&(E.setOptional(R,i,`batchingTexture`),E.setValue(R,`batchingTexture`,i._matricesTexture,dt),E.setOptional(R,i,`batchingIdTexture`),E.setValue(R,`batchingIdTexture`,i._indirectTexture,dt),E.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(R,`batchingColorTexture`,i._colorsTexture,dt));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&tn.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=a1()),w){if(E.setValue(R,`toneMappingExposure`,F.toneMappingExposure),v.needsLights&&rr(O,T),a&&r.fog===!0&&vt.refreshFogUniforms(O,a),vt.refreshMaterialUniforms(O,r,ge,he,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}Ch.upload(R,er(v),O,dt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Ch.upload(R,er(v),O,dt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(R,`center`,i.center),E.setValue(R,`modelViewMatrix`,i.modelViewMatrix),E.setValue(R,`normalMatrix`,i.normalMatrix),E.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];sn.update(n,S),sn.bind(n,S)}}return S}function rr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(e,t,n){let r=lt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),lt.get(e.texture).__webglTexture=t,lt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=lt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){L=e,ae=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=lt.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest,z.viewport(le),z.scissor(ue),z.setScissorTest(de),se=-1;return}if(o.__webglFramebuffer===void 0)dt.setupRenderTarget(e);else if(o.__hasExternalTextures)dt.rebindTextures(e,lt.get(e.texture).__webglTexture,lt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&lt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);dt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=lt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&dt.useMultisampledRTT(e)===!1?lt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest}else le.copy(ye).multiplyScalar(ge).round(),ue.copy(be).multiplyScalar(ge).round(),de=xe;if(n!==0&&(r=ne),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(le),z.scissor(ue),z.setScissorTest(de),i){let r=lt.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=lt.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=lt.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}se=-1};function ir(e){let t=lt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=st.textureFormatReadable(e.format),t.__typeReadable=st.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){wt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=lt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=ir(o);if(u.__formatReadable===!1){wt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){wt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,an.convert(c),an.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=lt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=ir(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,an.convert(u),an.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Et(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;dt.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=an.convert(t.format),_=an.convert(t.type),v;t.isData3DTexture?(dt.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(dt.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(dt.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=lt.get(e),r=lt.get(t),h=lt.get(n.__renderTarget),g=lt.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,lt.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,lt.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||lt.has(e)){let n=lt.get(e),r=lt.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,re),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,ie);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){lt.get(e).__webglFramebuffer===void 0&&dt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?dt.setTextureCube(e,0):e.isData3DTexture?dt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?dt.setTexture2DArray(e,0):dt.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){ae=0,oe=0,L=null,z.reset(),on.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return gt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Cn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Cn._getUnpackColorSpace()}},s1=`AGFzbQEAAAABKgVgBH9/f30AYAZ/f39/fX0AYAd/f39/f39/AGAEf39/fwBgBX9/f39/AAMGBQABAgMEBQMBAAEHLwYGbWVtb3J5AgADYWRkAAAGYWRkTG93AAEEcG9zZQACBWZhY2VzAAMEYmFjawAECskLBUcBAXsgA/0TIQQgACACQQJ0aiECA0AgACAA/QAEACAEIAH9AwMA/foB/eYB/eQB/QsEACABQQhqIQEgAEEQaiIAIAJJDQALC2IBAnsgBP0TIQYgBf0TIQcgACADQQJ0aiEDA0AgACAA/QAEACAGIAcgAv0ABAD95gH95AEgAf0DAwD9+gH95gH95AH9CwQAIAFBCGohASACQRBqIQIgAEEQaiIAIANJDQALC88FAwV7An8BfQNAIAIgAy8BAGoiDP0ABAAiCiAE/QkCACII/eYBIQcgDP0ABBAgCP3mASEIQQEhDANAIAQgDEECdGoqAgAiDkMAAAAAXARAIA6MIA4gAiADIAxBAXRqLwEAaiIN/QAEACILIAr95gEiCSAJIAn9DQgJCgsMDQ4PAAECAwQFBgf95AEiCf0fACAJ/R8BkkMAAAAAXRshDiAHIAsgDv0TIgn95gH95AEhByAIIA39AAQQIAn95gH95AEhCCAMQQFqIgxBBEkNAQsLIAdDAACAPyAHIAf95gEiByAHIAf9DQgJCgsMDQ4PAAECAwQFBgf95AEiB/0fACAH/R8BkpGV/RMiCf3mASIHIAggCf3mASIIIAj9DQQFBgcICQoLAAECAwwNDg/95gEgCCAHIAf9DQQFBgcICQoLAAECAwwNDg/95gH95QEiCSAJ/Q0EBQYHCAkKCwABAgMMDQ4PIAcgB/0NDA0ODwwNDg8MDQ4PDA0ODyAI/eYBIAggCP0NDA0ODwwNDg8MDQ4PDA0ODyAH/eYB/eUB/eQBIQkgBSABIAH9XQMA/VYCCAIiCCAHIAcgCCAI/Q0EBQYHCAkKCwABAgMMDQ4P/eYBIAggByAH/Q0EBQYHCAkKCwABAgMMDQ4P/eYB/eUBIgogCv0NBAUGBwgJCgsAAQIDDA0ODyAHIAf9DQwNDg8MDQ4PDA0ODwwNDg8gCP3mAf3kASIIIAj9DQQFBgcICQoLAAECAwwNDg/95gEgCCAHIAf9DQQFBgcICQoLAAECAwwNDg/95gH95QEiCCAI/Q0EBQYHCAkKCwABAgMMDQ4PIgggCP3kAf3kASAJIAn95AH95AH9CwQAIAYgB/0MAAAAgAAAAIAAAACAAAAAAP1R/QsEACABQQxqIQEgA0EIaiEDIARBEGohBCAFQRBqIQUgBkEQaiEGIABBAWsiAA0ACwvhAQICewF/A0AgAyABKAIMaiIGIAb9AAQAIAIgASgCBGr9AAQAIAIgASgCAGr9AAQAIgX95QEiBCACIAEoAghq/QAEACAF/eUBIgUgBf0NBAUGBwgJCgsAAQIDDA0OD/3mASAFIAQgBP0NBAUGBwgJCgsAAQIDDA0OD/3mAf3lASIEIAT9DQQFBgcICQoLAAECAwwNDg8iBP3kAf0LBAAgAyABKAIQaiIGIAb9AAQAIAT95AH9CwQAIAMgASgCFGoiBiAG/QAEACAE/eQB/QsEACABQRhqIQEgAEEBayIADQALC+cCAgN7AX0DQCAD/QAEACEGIAIgASgCAGr9AAQAQwAAAAD9IAMiBSAF/eYBIgcgByAH/Q0ICQoLDA0ODwABAgMEBQYH/eQBIgf9HwAgB/0fAZKRIghDAAAAAF4EQCAFQwAAgD8gCJX9E/3mASEFCyAEIAUgBiAGIAUgBf0NBAUGBwgJCgsAAQIDDA0OD/3mASAFIAYgBv0NBAUGBwgJCgsAAQIDDA0OD/3mAf3lASIHIAf9DQQFBgcICQoLAAECAwwNDg8gBiAG/Q0MDQ4PDA0ODwwNDg8MDQ4PIAX95gH95AEiBSAF/Q0EBQYHCAkKCwABAgMMDQ4P/eYBIAUgBiAG/Q0EBQYHCAkKCwABAgMMDQ4P/eYB/eUBIgUgBf0NBAUGBwgJCgsAAQIDDA0ODyIFIAX95AH95AEiBf1bAwAAIAQgBf1aAggCIAFBBGohASADQRBqIQMgBEEMaiEEIABBAWsiAA0ACws=`,c1;function l1(){if(c1===void 0)try{c1=new WebAssembly.Module(Uint8Array.from(atob(s1),e=>e.charCodeAt(0)))}catch{c1=null}return c1}var u1=class e{position;normal;sums;n;triangles;at;open;turns;sum;wide;static for(t){let n=l1();return n?new e(n,t):void 0}base;hem;constructor(e,t){let{index:n,twins:r,bones:i,weights:a,base:o,drapes:s,shades:c,low:l}=t,u=this.n=r.length,d=s.length,f=e=>e+3&-4,p=this.wide=[f(3*u),f(u)];this.triangles=n.length/3,this.base=o,this.hem=!!l;let m=0,h=e=>{let t=m;return m+=e+15&-16,t};this.at={position:h(4*p[0]),normal:h(4*p[0]),open:h(4*p[1]),low:h(l?4*p[0]:0),lowEach:h(l?4*p[1]:0),turns:h(32*t.joints),joints:h(8*u),shares:h(16*u),posed:h(16*u),spin:h(16*u),sum:h(16*u),faces:h(24*this.triangles),places:h(4*u),drapes:h(2*p[0]*d),shades:h(2*p[1]*d)};let{at:g}=this;this.sums=new WebAssembly.Instance(e).exports,this.sums.memory.grow(Math.ceil(m/65536));let{buffer:_}=this.sums.memory,v=(e,t)=>new Float32Array(_,e,t);this.position=v(g.position,3*u),this.normal=v(g.normal,3*u),this.open=v(g.open,u),this.turns=v(g.turns,8*t.joints),this.sum=v(g.sum,4*u),this.position.set(o),l&&(v(g.low,3*u).forEach((e,t,n)=>{n[t]=l[t/3|0]}),v(g.lowEach,u).set(l));let y=new Uint16Array(_,g.joints,4*u),b=v(g.shares,4*u),x=new Uint32Array(_,g.faces,6*this.triangles),S=new Uint32Array(_,g.places,u);for(let e=0;e<u;e++){S[e]=16*r[e];for(let t=0,n=0;t<4;t++)(!t||a[4*e+t])&&(y[4*e+n]=32*i[4*e+t],b[4*e+n++]=a[4*e+t])}for(let e=0;e<this.triangles;e++)for(let t=0;t<3;t++)x[6*e+t]=16*n[3*e+t],x[6*e+t+3]=16*r[n[3*e+t]];s.forEach((e,t)=>new Int16Array(_,g.drapes+2*p[0]*t,3*u).set(e)),c.forEach((e,t)=>new Int16Array(_,g.shades+2*p[1]*t,u).set(e))}fold(e,t,n,r){let{sums:i,at:a,wide:o,hem:s}=this;this.position.set(this.base),this.open.fill(.5);for(let r=0;r<e.length;r++){let c=e[r],l=s?t[r]-c:0,u=a.drapes+2*o[0]*r,d=a.shades+2*o[1]*r;c<.002&&c+l<.002||(s?(i.addLow(a.position,u,a.low,o[0],c*n,l*n),i.addLow(a.open,d,a.lowEach,o[1],c*255/31,l*255/31)):(i.add(a.position,u,o[0],c*n),i.add(a.open,d,o[1],c*255/31)))}r.set(this.open)}look(e){let{sums:t,at:n,n:r}=this;e.forEach((e,t)=>e.toArray(this.turns,4*t)),t.pose(r,n.position,n.turns,n.joints,n.shares,n.posed,n.spin),this.sum.fill(0),t.faces(this.triangles,n.faces,n.posed,n.sum),t.back(r,n.places,n.sum,n.spin,n.normal)}},d1=[`frame`,`fork`,`bar`,`stem`,`grips`,`brakes`,`wheels`,`tires`,`cranks`,`pedals`,`saddle`],f1={frame:{decennium:{name:`Enes Decennium V3`,tag:`Balanced aluminium hardtail`,g:2150,colors:[[`Workshop Yellow`,`#f2c21a`],[`Violet`,`#2a2486`],[`Black`,`#111214`],[`White`,`#f0f0ec`]],finish:`gloss`,geo:{reach:430,stack:568,head:69,seat:74,stay:381,drop:25,tube:115,seatTube:328,shell:73,topR:25,lowR:30,wheelbase:1062},low:4,rearHub:135,post:{d:31.6,show:42,low:[-5.7,129],top:[-76,315]},tire:60,rotor:185,ring:34,facts:[[`Reach / stack`,`430 / 568`,`P`],[`Head / seat angle`,`69° / 74°`,`P`],[`Chainstay / wheelbase`,`381 / 1062`,`P`],[`BB drop`,`25`,`P`],[`Head tube`,`115, ZS44/ZS56`,`P`],[`Rear hub`,`135×10 bolt-on`,`P`],[`Seatpost`,`31.6`,`P`],[`Bottom bracket`,`BSA 73`,`P`],[`Largest tire / rotor / ring`,`26×2.35 / 185 / 34T`,`P`],[`Weight`,`2150 g`,`A`]]},highness:{name:`Enes Highness Dirt`,tag:`Short, quick steel hardtail`,g:2390,colors:[[`Black`,`#121214`],[`Green`,`#2f5d43`],[`Gold`,`#b98a2e`],[`Raw steel`,`#9a9ea1`]],finish:`gloss`,geo:{reach:405,stack:559,head:70,seat:71,stay:381,drop:14,tube:115,seatTube:312,shell:73,topR:22.5,lowR:27.5,wheelbase:1026},low:1,rearHub:135,post:{d:27.2,show:45,low:[0,0],top:[-101.6,295]},tire:58,rotor:185,ring:32,facts:[[`Reach / stack`,`405 / 559`,`P`],[`Head / seat angle`,`70° / 71°`,`P`],[`Chainstay / wheelbase`,`381 / 1026`,`P`],[`BB drop`,`14`,`P`],[`Head tube`,`115, IS42/IS52`,`P`],[`Rear hub`,`135×10 bolt-on`,`P`],[`Seatpost`,`27.2`,`P`],[`Bottom bracket`,`BSA 73`,`P`],[`Largest tire / rotor / ring`,`26×2.3 / 185 / about 32T`,`P`],[`Tube diameters`,`35 / 38 / 28.6`,`M`],[`Weight`,`2390 g`,`P`]]},sewn360:{name:`Ravine Sewn 360`,tag:`Straight-lined hardtail`,g:2100,colors:[[`Pale Sun`,`#e9e4b0`],[`Jade`,`#7fa893`],[`Dusty Purple`,`#8d7fb0`],[`Black`,`#141517`]],finish:`gloss`,geo:{reach:430,stack:564,head:69,seat:71.7,stay:382,drop:24,tube:110,seatTube:310,shell:73,topR:24,lowR:29,wheelbase:1066},low:4,rearHub:135,post:{d:27.2,show:45,low:[17.5,0],top:[-89,297]},tire:60,rotor:180,ring:34,facts:[[`Reach / stack`,`430 / 559`,`P`],[`Head / seat angle`,`69° / 71.7°`,`P`],[`Chainstay / wheelbase`,`382 / 1066`,`P`],[`BB drop`,`24`,`P`],[`Head tube`,`110, cup standard not found`,`P`],[`Rear hub`,`135×10`,`P`],[`Seatpost`,`27.2`,`P`],[`Bottom bracket`,`BSA 73`,`P`],[`Stack used in the model`,`564`,`A`],[`Weight`,`2100 g`,`A`]]},sewn720:{name:`Ravine Sewn 720`,tag:`Slopestyle full suspension, 100 mm rear`,g:3379,colors:[[`Storm Grey`,`#c4c6c6`],[`Jade`,`#7fa893`],[`Lilac`,`#b9aedd`],[`Pearl Black`,`#1a1b1e`]],finish:`matte`,suspended:!0,geo:{reach:430,stack:558,head:69,seat:72.5,stay:397,drop:11,tube:118,seatTube:320,shell:73,topR:25,lowR:31,wheelbase:1081},low:4,rearHub:135,post:{d:30.9,show:64,low:[-19,264],top:[-40,330.5],short:!0},tire:60,rotor:180,ring:34,links:{main:[0,0],stay:[-353,34],top:[-60,229],pivot:[-4,209],eye:[41,231],foot:[-5,47]},facts:[[`Reach / stack`,`430 / 556`,`P`],[`Head / seat angle`,`69° / 72.5°`,`P`],[`Chainstay / wheelbase`,`397 / 1081`,`P`],[`BB drop`,`20`,`P`],[`Rear travel`,`100`,`P`],[`Shock`,`air shock, 190×51`,`P`],[`Pivot points`,`solved, 101 mm travel for 51 mm stroke`,`M`],[`Head tube`,`118, cup standard not found`,`P`],[`Rear hub`,`135×10`,`P`],[`Seatpost`,`30.9, 200 long only`,`P`],[`Stack / drop used in the model`,`558 / 11`,`M`],[`Weight`,`3000 g + 379 g shock`,`A`]]},two6S:{name:`Exmoor Two6Rider S`,tag:`Short, quick aluminium hardtail`,g:2080,colors:[[`Brushed Silver`,`#b9bcbe`,`metal`],[`Midnight Black`,`#17181a`,`matte`],[`Cosmic`,`#443a78`,`metal`],[`White Pearl`,`#eeeeea`],[`Brushed Brown`,`#8a4a1c`,`metal`]],finish:`gloss`,geo:{reach:400,stack:571,head:69,seat:74,stay:385,drop:25,tube:120,seatTube:337,shell:73,topR:21.8,lowR:26.2,wheelbase:1042},low:4,rearHub:135,post:{d:30.9,show:42,low:[17,0],top:[-74,330]},tire:60,rotor:160,ring:32,facts:[[`Size`,`Short, the smallest of three`,`P`],[`Reach / stack`,`400 / 571`,`P`],[`Head / seat angle`,`69° / 74°`,`P`],[`Chainstay / wheelbase`,`385 / 1042`,`P`],[`BB drop`,`25`,`P`],[`Head tube`,`120, IS42/IS52`,`P`],[`Rear hub`,`135×10, chain tensioners built in`,`P`],[`Seatpost`,`30.9`,`P`],[`Bottom bracket`,`BSA 73`,`P`],[`Largest tire / rotor / ring`,`26×2.35 / 160 / 32T`,`P`],[`Fork travel`,`90 to 130`,`P`],[`Weight`,`2080 g, one value for all sizes`,`P`]]},two6L:{name:`Exmoor Two6Rider L`,tag:`Long, calm aluminium hardtail`,g:2080,colors:[[`Brushed Silver`,`#b9bcbe`,`metal`],[`Midnight Black`,`#17181a`,`matte`],[`Cosmic`,`#443a78`,`metal`],[`White Pearl`,`#eeeeea`],[`Brushed Brown`,`#8a4a1c`,`metal`]],finish:`gloss`,geo:{reach:450,stack:571,head:69,seat:74,stay:385,drop:25,tube:120,seatTube:337,shell:73,topR:21.8,lowR:26.2,wheelbase:1092},low:4,rearHub:135,post:{d:30.9,show:42,low:[17,0],top:[-74,330]},tire:60,rotor:160,ring:32,facts:[[`Size`,`Long, the largest of three`,`P`],[`Reach / stack`,`450 / 571`,`P`],[`Head / seat angle`,`69° / 74°`,`P`],[`Chainstay / wheelbase`,`385 / 1092`,`P`],[`BB drop`,`25`,`P`],[`Head tube`,`120, IS42/IS52`,`P`],[`Rear hub`,`135×10, chain tensioners built in`,`P`],[`Seatpost`,`30.9`,`P`],[`Bottom bracket`,`BSA 73`,`P`],[`Largest tire / rotor / ring`,`26×2.35 / 160 / 32T`,`P`],[`Fork travel`,`90 to 130`,`P`],[`Weight`,`2080 g, one value for all sizes`,`P`]]}},fork:{zander:{name:`StoneShock Zander DJ`,tag:`Balanced, the reference fork`,g:1870,colors:[[`Gloss Silver`,`#9b9fa4`],[`Electric Red`,`#b0151c`],[`Gloss Black`,`#1b1c1e`],[`Matte Black`,`#26272a`,`matte`]],finish:`gloss`,a2c:482,offset:40,legs:138,stanchion:35,arch:`front`,style:`round`,axle:`15×100`,rotor:160,travel:100,crown:`#17191c`,stiff:1,facts:[[`Travel`,`100`,`P`],[`Axle to crown`,`482`,`P`],[`Offset`,`40`,`P`],[`Upper tubes`,`35`,`P`],[`Hub`,`15×100`,`P`],[`Brake mount`,`post mount 160`,`P`],[`Largest tire`,`66 wide`,`P`],[`Crown width`,`181`,`M`],[`Weight`,`1870 g`,`P`]]},blaster:{name:`Marzello Blaster DJ`,tag:`Stiffest, 20 mm axle`,g:2095,colors:[[`Gloss Red`,`#d01f2e`],[`Shiny Black`,`#1c1d1e`]],finish:`gloss`,a2c:476,offset:37,legs:134,stanchion:36,arch:`front`,style:`edge`,axle:`20×110`,rotor:180,travel:100,crown:`#141517`,stiff:1.15,facts:[[`Travel`,`100`,`P`],[`Axle to crown`,`476 (shop value)`,`P`],[`Offset`,`37`,`P`],[`Upper tubes`,`36`,`P`],[`Hub`,`20×110, 15×100 with a kit`,`P`],[`Brake mount`,`post mount 180`,`P`],[`Weight`,`2095 g`,`P`],[`Crown width`,`178`,`M`]]},carnival:{name:`Minotaur Carnival Expert`,tag:`Slim 32 mm legs, most flex`,g:2128,colors:[[`White`,`#f1f2f2`],[`Black`,`#111214`]],finish:`gloss`,a2c:478,offset:41,legs:125,stanchion:32,arch:`rear`,style:`round`,axle:`20×110`,rotor:160,travel:100,crown:`fork`,stiff:.85,facts:[[`Travel`,`100`,`P`],[`Axle to crown`,`478`,`P`],[`Offset`,`41`,`P`],[`Upper tubes`,`32`,`P`],[`Hub`,`20×110`,`P`],[`Brake mount`,`post mount 160`,`P`],[`Arch`,`behind the legs`,`M`],[`Weight`,`2128 g`,`P`]]},carnivalPro:{name:`Minotaur Carnival Pro`,tag:`Lightest, polished crown`,g:1750,colors:[[`Gloss Black`,`#0d0e10`]],finish:`gloss`,a2c:480,offset:41,legs:143,stanchion:34,arch:`rear`,style:`round`,axle:`15×110 Boost`,rotor:160,travel:100,crown:`#c9ccce`,stiff:1,facts:[[`Travel`,`100`,`P`],[`Axle to crown`,`480`,`P`],[`Offset`,`41`,`P`],[`Upper tubes`,`34`,`P`],[`Hub`,`15×110 Boost`,`P`],[`Brake mount`,`post mount 160`,`P`],[`Arch`,`behind the legs`,`M`],[`Weight`,`1750 g`,`P`]]},factor138:{name:`Faux Factor 138`,tag:`Bronze 36 mm legs, 15 mm axle`,g:1950,colors:[[`Shiny Black`,`#1b1c1e`],[`Matte Black`,`#232427`,`matte`]],finish:`gloss`,a2c:476,offset:37,legs:134,stanchion:36,arch:`front`,style:`prow`,axle:`15×100`,rotor:180,travel:100,crown:`#1a1b1d`,stiff:1.1,facts:[[`Travel`,`100`,`P`],[`Axle to crown`,`476`,`P`],[`Offset`,`37`,`P`],[`Upper tubes`,`36`,`P`],[`Hub`,`15×100`,`P`],[`Brake mount`,`post mount 180`,`P`],[`Largest tire`,`64 wide`,`P`],[`Crown width`,`178`,`M`],[`Weight`,`1950 g, no source for this version`,`A`]]},scout:{name:`StoneShock Scout 140`,tag:`Long travel, softest landings`,g:1850,colors:[[`Gloss Black`,`#17181a`],[`Diffusion Black`,`#2a2b2e`,`matte`]],finish:`gloss`,a2c:520,offset:40,legs:132,stanchion:32,arch:`front`,style:`round`,axle:`15×100`,rotor:160,travel:140,crown:`#141517`,stiff:.88,facts:[[`Travel`,`140`,`P`],[`Axle to crown`,`520, from the 26 inch fork of the same family`,`P`],[`Offset`,`40`,`P`],[`Upper tubes`,`32`,`P`],[`Hub`,`15×100`,`P`],[`Brake mount`,`post mount 160`,`P`],[`Largest tire`,`63 wide`,`P`],[`Crown width`,`170`,`M`],[`Weight`,`1850 g`,`A`]]},refund:{name:`Identikit Refund XL`,tag:`Rigid: highest hops, hardly any pump`,g:1406,colors:[[`Black`,`#141517`]],finish:`gloss`,a2c:465,offset:36.7,legs:120,stanchion:31.8,arch:`front`,style:`rigid`,axle:`20×110`,rotor:160,travel:0,crown:`fork`,stiff:1.3,facts:[[`Travel`,`none`,`P`],[`Axle to crown`,`465`,`P`],[`Offset`,`36.7`,`P`],[`Legs`,`31.8, chromoly steel`,`P`],[`Hub`,`20×110`,`P`],[`Brake mount`,`two tabs 51 apart, largest rotor 180`,`P`],[`Leg distance`,`120`,`A`],[`Weight`,`1406 g`,`P`]]}},bar:{headline38:{name:`Headline HA1`,tag:`Dirt jump standard`,g:328,colors:[[`Black`,`#17181a`],[`Chrome`,`#c9cdd0`,`metal`],[`Bronze`,`#8a5a36`,`metal`],[`Red`,`#b3161b`],[`Pink`,`#e58fb0`],[`Sand`,`#c4af8c`],[`White`,`#f0f0ec`]],finish:`matte`,width:760,rise:38,back:8,clamp:31.8,profile:[[60,1.4],[90,12.2],[120,26.2],[150,38],[180,41.4],[240,45],[300,48.2],[380,52.8]],facts:[[`Width`,`800, cut to 760`,`P`],[`Rise`,`38 (also 25 and 50)`,`P`],[`Sweep back / up`,`8° / 5°`,`P`],[`Clamp`,`31.8`,`P`],[`Bend shape`,`traced from the front view`,`M`],[`Weight`,`328 g uncut`,`P`]]},chubbar:{name:`Rentall Chubbar Light`,tag:`Low and light`,g:270,colors:[[`Gold`,`#bfb27f`,`anodised`],[`Black`,`#17181a`]],finish:`matte`,width:760,rise:20,back:7,clamp:31.8,profile:[[70,6],[95,14],[120,20],[150,22],[180,23.4],[240,27.4],[300,32.6],[380,39.6]],facts:[[`Width`,`760`,`P`],[`Rise`,`20`,`P`],[`Sweep back / up`,`7° / 5°`,`P`],[`Clamp`,`31.8`,`P`],[`Bend shape`,`read from the front photo`,`M`],[`Weight`,`270 g`,`P`]]},highline50:{name:`Divinity Highline 50`,tag:`High front`,g:323,colors:[[`Stealth`,`#17181a`],[`Bronze`,`#7d5636`],[`Blue`,`#1c4fa3`],[`Red`,`#b0121b`],[`Green`,`#2f8f3e`],[`White`,`#f0f0ec`]],finish:`matte`,width:760,rise:50,back:9,clamp:31.8,profile:[[60,4.5],[80,14.5],[100,28],[120,41],[140,48.9],[160,52],[200,55],[240,58.8],[300,64.4],[380,71.4]],facts:[[`Width`,`760`,`P`],[`Rise`,`50`,`P`],[`Sweep back / up`,`9° / 5°`,`P`],[`Clamp`,`31.8`,`P`],[`Bend shape`,`traced from the front view`,`M`],[`Weight`,`323 g`,`P`]]},highline80:{name:`Divinity Highline 80`,tag:`Very high, BMX feel`,g:334,colors:[[`Stealth`,`#17181a`],[`Purple`,`#5b2a86`],[`Blue`,`#1c4fa3`],[`Red`,`#b0121b`],[`White`,`#f0f0ec`]],finish:`matte`,width:760,rise:80,back:9,clamp:31.8,profile:[[60,5.4],[80,18],[100,33.3],[120,47.5],[140,62.2],[160,74.5],[180,79.3],[240,84.5],[300,90.8],[380,98.8]],facts:[[`Width`,`760`,`P`],[`Rise`,`80`,`P`],[`Sweep back / up`,`9° / 5°`,`P`],[`Clamp`,`31.8`,`P`],[`Bend shape`,`traced from the front view`,`M`],[`Weight`,`334 g`,`P`]]}},stem:{headlineStem:{name:`Headline SB1`,tag:`Square CNC block`,g:170,colors:[[`Black`,`#17181a`],[`Chrome`,`#c9cdd0`,`metal`],[`Gold`,`#c79a3b`],[`Bronze`,`#8a5a36`],[`Pink`,`#e58fb0`],[`White`,`#f0f0ec`]],finish:`anodised`,reach:35,height:35,rise:0,clamp:31.8,wide:58,style:`cnc`,facts:[[`Reach / rise`,`35 / 0`,`P`],[`Stack`,`35`,`P`],[`Clamp`,`31.8`,`P`],[`Weight`,`170 g`,`P`]]},rattlehead:{name:`Divinity Rattlehead`,tag:`Low, bright colours`,g:135,colors:[[`Black`,`#17181a`],[`Red`,`#b0121b`],[`Blue`,`#1c4fa3`],[`Purple`,`#5b2a86`],[`Green`,`#2f8f3e`],[`Orange`,`#d9661f`],[`Platinum`,`#8e9194`]],finish:`anodised`,reach:35,height:30,rise:0,clamp:31.8,wide:55,style:`block`,facts:[[`Reach / rise`,`35 / 0`,`P`],[`Stack`,`30`,`P`],[`Clamp`,`31.8`,`P`],[`Weight`,`135 g`,`P`]]},summit:{name:`Rentall Summit V2`,tag:`Shortest, gold clamps`,g:118,colors:[[`Gold`,`#c4b283`],[`Black`,`#17181a`]],finish:`anodised`,reach:31,height:40,rise:3,clamp:31.8,wide:52.5,style:`forged`,body:`dark`,facts:[[`Reach`,`31`,`P`],[`Rise`,`5°, about 3 mm`,`P`],[`Stack`,`40`,`P`],[`Clamp`,`31.8`,`P`],[`Weight`,`118 g`,`P`]]},elect:{name:`Tomsen Elect X4`,tag:`Longest, one milled block`,g:155,colors:[[`Black`,`#141518`],[`Silver`,`#c4c4bf`]],finish:`anodised`,reach:40,height:40.64,rise:0,clamp:31.8,wide:44,style:`scoop`,facts:[[`Reach / rise`,`40 / 0`,`P`],[`Stack`,`40.6`,`P`],[`Clamp`,`31.8, four bolts`,`P`],[`Width`,`44`,`M`],[`Weight`,`155 g`,`P`]]}},grips:{shape:{name:`Headline SHAPE`,tag:`Slim, no clamp`,g:110,colors:[[`Black`,`#161616`],[`Gum`,`#a8713f`],[`Brown`,`#5a3a26`],[`Red`,`#a3191e`],[`Pink`,`#e58fb0`],[`Lavender`,`#8d7fc0`]],finish:`rubber`,length:150,od:30,style:`rib`,collars:0,facts:[[`Length / diameter`,`150 / 30`,`P`],[`Weight`,`110 g a pair`,`A`]]},swanneck:{name:`OID Swanneck ST`,tag:`BMX flange`,g:130,colors:[[`Black`,`#161616`],[`Red`,`#b3161b`],[`Bright Blue`,`#1f6fd0`],[`Aqua`,`#2fa9a4`],[`Green`,`#3a8f3e`],[`Pink`,`#e06a9c`],[`Purple`,`#5b2a86`]],finish:`rubber`,length:143,od:32,style:`flange`,collars:0,facts:[[`Length`,`143`,`P`],[`Diameter`,`32, printed for a sister model`,`A`],[`Flange`,`about 56`,`M`],[`Weight`,`130 g a pair`,`A`]]},knucklebuster:{name:`Divinity Knucklebuster`,tag:`Tacky, one clamp`,g:101,colors:[[`Black`,`#161616`],[`Grey`,`#6e7276`],[`Red`,`#b0121b`],[`Blue`,`#1c4fa3`],[`Orange`,`#d9661f`],[`Gum`,`#b07a45`],[`Mint`,`#8fcdb6`],[`Yellow`,`#e8c32a`]],finish:`rubber`,length:132,od:32,style:`waffle`,collars:1,facts:[[`Length / diameter`,`132 / 32`,`P`],[`Weight`,`101 g a pair`,`P`]]}},brakes:{angel:{name:`Shimaru Angel A8`,tag:`Strong, short lever`,g:300,colors:[[`Gold parts`,`#c6922e`],[`Black`,`#17181a`]],finish:`anodised`,slot:`accent`,shape:`long`,blade:`hook`,pistons:4,bite:1.1,facts:[[`Pistons`,`4`,`P`],[`Lever, pivot to tip`,`about 86`,`M`],[`Fluid`,`mineral oil`,`P`],[`Weight`,`300 g a side`,`A`]]},magmara:{name:`Magmara M-Five`,tag:`Longest lever, strong`,g:255,colors:[[`White rings`,`#e6e8ea`],[`Neon`,`#d6f02c`],[`Red`,`#b5161e`],[`Blue`,`#1f56b0`]],finish:`anodised`,slot:`accent`,shape:`radial`,blade:`flat`,pistons:4,bite:1.1,facts:[[`Pistons`,`4`,`P`],[`Lever, pivot to tip`,`about 100`,`M`],[`Weight`,`255 g a side`,`P`]]},faith:{name:`Faith Tek 4 F4`,tag:`Machined, coloured caps`,g:290,colors:[[`Orange`,`#db6a1e`],[`Blue`,`#1f56b0`],[`Red`,`#b5161e`],[`Purple`,`#5e2c8c`],[`Black`,`#17181a`],[`Silver`,`#bfc3c6`]],finish:`anodised`,slot:`accent`,shape:`compact`,blade:`short`,pistons:4,bite:1.05,facts:[[`Pistons`,`4`,`P`],[`Lever, pivot to tip`,`about 83`,`M`],[`Weight`,`290 g a side`,`P`]]}},wheels:{ladle:{name:`Smack Ladle 32`,tag:`Deep rim, tough`,g:2324,colors:[[`Black`,`#1b1b1c`],[`Blue`,`#1c4fa3`],[`Red`,`#b0121b`]],hubs:[[`Black`,`#17181a`]],finish:`matte`,outer:32,inner:26.5,depth:24,shape:`vee`,flange:58,front:{"15×100":`its 15 mm adapter`,"20×110":``,"15×110 Boost":`a Boost kit`},facts:[[`Rim outer / inner / height`,`32 / 26.5 / 24`,`P`],[`Spokes`,`32`,`P`],[`Front hub`,`20×110, 15×100 adapter included`,`P`],[`Rear hub`,`135 mm, 12T on the spline version`,`P`],[`Weight, pair`,`2324 g`,`P`]]},riddle:{name:`Enes Riddle + Faith 5`,tag:`Widest and lightest`,g:2060,colors:[[`Black`,`#17181b`],[`White`,`#f0f0ec`]],hubs:[[`Orange`,`#e8641b`],[`Blue`,`#1f56b5`],[`Purple`,`#5b2d8e`],[`Red`,`#b5161e`],[`Silver`,`#c4c7ca`],[`Black`,`#17181a`]],finish:`matte`,outer:35,inner:30,depth:22,shape:`round`,flange:58,front:{"15×100":`15 mm end caps`,"20×110":`20 mm end caps`,"15×110 Boost":`the Boost hub version`},facts:[[`Rim outer / inner / height`,`35 / 30 / 22`,`P`],[`Rim weight`,`445 g`,`P`],[`Spokes`,`32`,`P`],[`Rear hub`,`135×10 bolt-in`,`P`],[`Weight, pair`,`2060 g, sum of parts`,`A`]]},mayhem:{name:`Aura Mayhem DJ`,tag:`Slim rim, classic look`,g:2070,colors:[[`Black`,`#161616`],[`Grey`,`#7c7f82`]],hubs:[[`Black`,`#17181a`]],finish:`matte`,outer:28,inner:22.5,depth:20,shape:`box`,flange:60,front:{"15×100":``,"20×110":`20 mm end caps`,"15×110 Boost":`a Boost kit`},facts:[[`Rim outer / inner / height`,`28 / 22.5 / 20`,`P`],[`Spokes`,`32`,`P`],[`Front hub`,`disc, 15×100`,`P`],[`Rear hub`,`135 mm, M10 bolts`,`P`],[`Weight, pair`,`2070 g`,`P`]]}},tires:{dtx:{name:`Maxxum DTX`,tag:`Fast, near slick`,g:1300,colors:[[`Tan`,`#b98d5a`],[`Black`,`#1c1b1a`]],finish:`rubber`,slot:`sidewall`,radius:337,width:58,knob:2,tread:`file`,grip:.74,roll:.0088,facts:[[`ETRTO`,`55/58-559`,`P`],[`Radius`,`337`,`A`],[`Tread depth`,`about 2`,`A`],[`Weight, each`,`650 g (catalogue: 719 to 773)`,`P`]]},bananas:{name:`Swallow Billy Bananas`,tag:`Light all-rounder`,g:1230,colors:[[`Black`,`#1c1b1a`],[`Bronze`,`#9c6444`]],finish:`rubber`,slot:`sidewall`,radius:337,width:57,knob:2.5,tread:`dot`,grip:.76,roll:.0095,facts:[[`ETRTO`,`57-559`,`P`],[`Radius`,`337`,`A`],[`Tread depth`,`about 2.5`,`A`],[`Weight, each`,`615 g`,`P`]]},sacred:{name:`Maxxum Sacred Roller`,tag:`Most grip, big blocks`,g:1596,colors:[[`Black`,`#1c1b1a`]],finish:`rubber`,slot:`sidewall`,radius:334,width:55,knob:4,tread:`ramp`,grip:.8,roll:.0105,facts:[[`ETRTO`,`52-559 (shop: 56)`,`P`],[`Radius`,`334`,`A`],[`Tread depth`,`about 4`,`A`],[`Weight, each`,`798 g`,`P`]]}},cranks:{headlineCrank:{name:`Headline CK1`,tag:`CNC with sharp edges`,g:744,colors:[[`Matte Black`,`#1e1f20`],[`Chrome`,`#c8cacc`,`metal`]],finish:`anodised`,arm:165,q:168.5,spindle:29,ring:28,cog:12,style:`cnc`,facts:[[`Arm`,`165`,`P`],[`Q-factor / chainline`,`168.5 / 52`,`P`],[`28T ring`,`direct mount, 8-bolt`,`P`],[`Weight with 30T ring`,`744 g`,`P`]]},outline:{name:`Outline Race`,tag:`BMX steel tubes`,g:894,colors:[[`Black`,`#0e0e0f`],[`Chrome`,`#d5d8da`,`metal`],[`White`,`#f0f0ec`]],finish:`gloss`,arm:165,q:172,spindle:19,ring:28,cog:12,style:`tube`,facts:[[`Arm`,`165`,`P`],[`Q-factor / chainline`,`172 / 50`,`A`],[`28T ring`,`spline drive`,`P`],[`Weight with ring`,`894 g`,`P`]]},offspring:{name:`Truvio Offspring 6K`,tag:`Smooth forged arm`,g:717,colors:[[`Black`,`#1a1b1c`]],finish:`matte`,arm:165,q:170,spindle:29,ring:28,cog:12,style:`hollow`,facts:[[`Arm`,`165`,`P`],[`Chainline`,`49`,`P`],[`Q-factor`,`170`,`A`],[`28T ring`,`direct mount, 3-bolt`,`P`],[`Weight`,`717 g`,`P`]]}},pedals:{link:{name:`Headline Link`,tag:`Thin open frame`,g:398,colors:[[`Black`,`#17181a`],[`Gold`,`#e0a21b`],[`Purple`,`#8a3a9a`],[`Red`,`#b5161e`],[`Bronze`,`#8a5a36`],[`White`,`#f0f0ec`]],finish:`anodised`,length:111,width:105,height:14,stand:9.5,shape:`wing`,facts:[[`Platform`,`111×105`,`P`],[`Thickness`,`14`,`P`],[`Weight`,`398 g`,`P`]]},bunker:{name:`DRM Bunker`,tag:`Solid and concave`,g:430,colors:[[`Black`,`#17181a`],[`Orange`,`#ea5a14`],[`Sky Blue`,`#1e8fcb`],[`Red`,`#b5161e`],[`Silver`,`#bfc3c6`],[`Pink`,`#e06a9c`]],finish:`anodised`,length:105,width:98,height:17,stand:10,shape:`square`,facts:[[`Platform`,`105×105 (98 wide in the photo)`,`P`],[`Thickness`,`17`,`P`],[`Weight`,`430 g a pair`,`P`]]},levelup:{name:`LevelUp Composite`,tag:`Big, light nylon`,g:355,colors:[[`Black`,`#2b2c2e`],[`Red`,`#b5202a`],[`Blue`,`#2266b8`],[`Orange`,`#e2701f`],[`Green`,`#2f8f4e`],[`Turquoise`,`#2fa9a4`],[`Purple`,`#5b3a96`]],finish:`plastic`,length:115,width:105,height:18,stand:11.4,shape:`round`,facts:[[`Platform`,`115×105`,`P`],[`Thickness`,`18.5, convex`,`P`],[`Weight`,`355 g`,`P`]]},rooftop:{name:`Burrtech Rooftop V5`,tag:`Stepped edges, close to the crank`,g:379,colors:[[`Black`,`#1b1a1c`],[`Red`,`#b3202c`],[`Blue`,`#0a56a8`],[`Purple`,`#a3208a`],[`Bronze`,`#a8532a`],[`Orange`,`#ee7d10`],[`Silver`,`#c9c4c0`],[`Gold`,`#dda20c`],[`Pink`,`#e2188a`]],finish:`anodised`,length:107,width:102,height:15,stand:4.5,shape:`step`,facts:[[`Platform of each side`,`100×102`,`P`],[`Thickness`,`15, 2 concave`,`P`],[`Pins`,`8 on each side, 4.5 high`,`P`],[`Longest edge to edge`,`107`,`M`],[`Gap to the crank arm`,`4.5`,`M`],[`Weight`,`379 g a pair`,`P`]]}},saddle:{headlineSeat:{name:`Headline JD1`,tag:`Slim, on a rail post`,g:516,colors:[[`Black`,`#1c1c1d`],[`Dark Brown`,`#5a3a26`],[`Grey`,`#7e8078`],[`White`,`#e8e8e4`],[`Green`,`#3f5a45`]],finish:`rubber`,length:246,width:137,nose:40,tilt:20,mount:`rail`,shape:`slim`,facts:[[`Length / width`,`246 / 137`,`P`],[`Post`,`rail post, in 27.2, 30.9 and 31.6`,`P`],[`Weight with post`,`516 g`,`P`]]},chubby:{name:`Exmoor Chubby`,tag:`Thick BMX seat`,g:520,colors:[[`Black`,`#151516`],[`Blue`,`#2446d8`],[`Red`,`#b5202a`]],finish:`rubber`,length:234,width:142,nose:48,tilt:20,mount:`pivotal`,shape:`thick`,facts:[[`Length / width`,`234 / 142`,`P`],[`Post`,`pivotal, one bolt`,`P`],[`Weight with post`,`469 to 639 g`,`P`]]},loyalist:{name:`GSD Loyalist`,tag:`Lightest seat`,g:440,colors:[[`Black`,`#17171a`]],finish:`rubber`,length:247,width:129,nose:41,tilt:18,mount:`beam`,shape:`blade`,facts:[[`Length / width`,`247 / 129`,`P`],[`Post`,`beam, one bolt`,`P`],[`Weight with post`,`440 g`,`P`]]},prelude:{name:`Chromad Prelude`,tag:`Round tail, cloth grip panels`,g:509,colors:[[`Black`,`#1d1d1e`],[`Denim`,`#34364b`],[`Vintage Wax`,`#7a4540`],[`Brown`,`#4d392d`]],finish:`matte`,length:243,width:136,nose:48,tilt:20,mount:`rail`,shape:`dome`,matched:[`#34364b`,`#7a4540`],facts:[[`Length / width`,`243 / 136`,`P`],[`Rails`,`8 mm steel`,`P`],[`Post`,`the rail post of the Headline JD1`,`A`],[`Weight of the seat`,`270 g, other shops say 279 g`,`P`],[`Weight with post`,`509 g, post 239 g in 31.6`,`P`]]}}},p1={id:`stock`,name:`Everyday`,setup:`both`,colors:{sidewall:`#1c1b1a`},parts:{frame:`decennium`,fork:`zander`,bar:`headline38`,stem:`headlineStem`,grips:`shape`,brakes:`angel`,wheels:`ladle`,tires:`dtx`,cranks:`headlineCrank`,pedals:`link`,saddle:`headlineSeat`}},m1=(e,t)=>t!==void 0&&Object.hasOwn(f1[e],t),h1=(e,t)=>m1(e,t.parts[e])?t.parts[e]:p1.parts[e];function g1(e){return Object.fromEntries(d1.map(t=>[t,f1[t][h1(t,e)]]))}var _1=[`Solid`,`Gradient`,`Color shift`],v1=[`Aurora`,`Ember`,`Chrome`,`Race`,`Alpine`,`Signal`],y1={modes:_1,patterns:[`Clean`,`Fleck`,`Stripes`,`Topo`,`Fade`,`Weave`],sheens:[`matte`,`gloss`]},b1={...y1,sheens:[`matte`,`gloss`,`metal`,`anodised`]},x1={modes:[`Solid`,`Color shift`],patterns:[`Clean`,`Brush`,`Stripes`,`Knurl`],sheens:[`metal`,`anodised`]},S1={modes:[`Solid`],patterns:[`Clean`,`Fleck`,`Knurl`,`Ribs`,`Weave`],sheens:[]},C1={frame:{...y1,patterns:y1.patterns.slice(0,5)},fork:y1,bar:b1,stem:b1,crank:b1,pedal:b1,rim:{...b1,patterns:[`Clean`,`Fleck`,`Stripes`,`Chevrons`,`Fade`,`Weave`]},ring:{...x1,modes:_1},hub:x1,accent:{...x1,modes:[`Solid`]},grip:S1,saddle:{...S1,patterns:[`Clean`,`Fleck`,`Stitch`,`Ribs`,`Weave`]},post:{modes:[`Solid`],patterns:[`Clean`,`Brush`,`Weave`,`Stripes`],sheens:[`matte`,`gloss`,`metal`,`anodised`]},sidewall:{modes:[`Solid`],patterns:[`Clean`],sheens:[]}},w1={mode:`Solid`,end:`#ff365c`,pattern:`Clean`,ink:`#161328`,density:46,shift:46,scale:100,rotation:0,x:0,y:0},T1=e=>typeof e==`string`&&/^#[0-9a-f]{6}$/i.test(e);function E1(e,t=`frame`){if(!e||typeof e!=`object`)return;let n=e,r=C1[t],i=(e,t,n=0,r=100)=>typeof e==`number`&&Number.isFinite(e)?Math.min(r,Math.max(n,Math.round(e))):t,a=r.modes.find(e=>e===n.mode)??`Solid`,o=r.patterns.find(e=>e===n.pattern)??`Clean`,s=t===`frame`?void 0:r.sheens.find(e=>e===n.finish),c=v1.find(e=>e===n.look);if(s||c||a!==`Solid`||o!==`Clean`)return{mode:a,end:T1(n.end)?n.end:w1.end,pattern:o,ink:T1(n.ink)?n.ink:w1.ink,shift:i(n.shift,w1.shift),density:i(n.density,w1.density),...c&&{look:c},...s&&{finish:s},scale:i(n.scale,100,35,220),rotation:i(n.rotation,0,-180,180),x:i(n.x,0,-5e3,5e3),y:i(n.y,0,-5e3,5e3)}}function e0(e){if(!e||typeof e!=`object`)return;let t={};for(let n of Object.keys(C1)){if(n===`frame`)continue;let r=E1(e[n],n);r&&(t[n]=r)}return Object.keys(t).length?t:void 0}var t0=`1moreline.bikes.v1`,n0=`1moreline.bikes.backup`,r0=(e,t)=>typeof e==`string`?e.replace(/[\p{Cc}\p{Cf}]/gu,``).trim().slice(0,t):``,i0=e=>e&&typeof e==`object`?e:{};function a0(e){let t=i0(e),n=i0(t.parts),r=r0(t.id,40);if(!r||r===p1.id)return;let i={};for(let e of d1)i[e]=r0(n[e],40)||p1.parts[e];let a={};for(let[e,n]of Object.entries(i0(t.colors)).slice(0,40))/^\w{1,20}$/.test(e)&&e!==`__proto__`&&T1(n)&&(a[e]=n);let o=E1(t.framePaint),s=t.frameSheen,c={id:r,name:r0(t.name,24)||`Bike`,parts:i,setup:t.setup===`rear`?`rear`:`both`,colors:a,...o&&{framePaint:o}},l=e0(t.partPaints);return l&&(c.partPaints=l),(s===`matte`||s===`gloss`)&&(c.frameSheen=s),c}var o0=()=>({v:1,current:p1.id,bikes:[]});function s0(e){if(e===null)return{garage:o0(),damaged:!1};try{let t=JSON.parse(e);if(t?.v!==1||!Array.isArray(t.bikes))return{garage:o0(),damaged:!0};let n=new Set,r=[];for(let e of t.bikes){let t=a0(e);t&&!n.has(t.id)&&r.length<24&&(n.add(t.id),r.push(t))}return{garage:{v:1,current:n.has(t.current)?t.current:p1.id,bikes:r},damaged:r.length<t.bikes.length}}catch{return{garage:o0(),damaged:!0}}}var c0=class{store;name;garage=o0();kept=!0;constructor(e=l0(),t=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7)){this.store=e,this.name=t,e||(this.kept=!1),this.load()}load(){if(!this.kept)return;let e;try{e=this.store.getItem(t0)}catch{this.kept=!1;return}let{garage:t,damaged:n}=s0(e);if(n)try{this.store.getItem(`1moreline.bikes.backup`)!==e&&this.store.setItem(n0,e)}catch{this.kept=!1}this.garage=t}change(e){this.load();let t=e(this.garage);if(this.kept)try{this.store.setItem(t0,JSON.stringify(this.garage))}catch{this.kept=!1}return t}get list(){return[p1,...this.garage.bikes]}get current(){return this.find(this.garage.current)??p1}get full(){return this.garage.bikes.length>=24}find(e){return this.list.find(t=>t.id===e)}missing(e){return d1.filter(t=>!m1(t,e.parts[t]))}ride(e){this.change(t=>{(e===p1.id||t.bikes.some(t=>t.id===e))&&(t.current=e)})}add(e=p1,t=e.name){return this.change(n=>{if(n.bikes.length>=24)return;let r={...structuredClone(e),id:this.name(),name:r0(t,24)||`Bike`};return n.bikes.push(r),r})}save(e){return e.id!==p1.id&&this.change(t=>{let n=t.bikes.findIndex(t=>t.id===e.id),r={...structuredClone(e),name:r0(e.name,24)||`Bike`};if(n>=0)t.bikes[n]=r;else if(t.bikes.length<24)t.bikes.push(r);else return!1;return!0})}remove(e){return this.change(t=>{let n=t.bikes.findIndex(t=>t.id===e);if(!(n<0))return t.current===e&&(t.current=p1.id),t.bikes.splice(n,1)[0]})}};function l0(){try{return localStorage}catch{}}var u0=Math.PI/180;function d0(e,t=!1){let{frame:{geo:n,low:r},fork:i,stem:a,tires:o}=e,s=n.head*u0,c={f:Math.cos(s),h:-Math.sin(s)},l={f:Math.sin(s),h:Math.cos(s)},u=(e,t,n=0)=>({f:e.f+c.f*t+l.f*n,h:e.h+c.h*t+l.h*n}),d={f:n.reach,h:n.stack},f=u(d,n.tube),p=u(f,r),m=u(p,i.a2c-(t?p0(i):0),i.offset),h=n.drop+(t&&e.frame.links?17:0),g={f:-Math.sqrt(n.stay**2-h**2),h},_=u(d,-(13+a.height/2)),v=u(_,-a.rise,a.reach),y=Math.hypot(m.f-g.f,m.h-g.h),b=Math.atan2(m.h-g.h,m.f-g.f);return{a:s,down:c,out:l,go:u,headTop:d,headLow:f,race:p,front:m,rear:g,wheelbase:y,tip:b,stemMid:_,clamp:v,radius:o.radius,head:n.head+b/u0,bb:o.radius-(g.h*Math.cos(b)-g.f*Math.sin(b))}}function f0({width:e,back:t,profile:n}){let r=e/2,i=Math.tan(t*u0),a=[[0,0,0],[28,0,0]];for(let[e,t]of n)e<r-20&&a.push([e,t,Math.max(0,e-150)*i]);let o=Math.max(1,n.findIndex(([e])=>e>=r)),[s,c]=[n[o-1],n[o]];return a.push([r,s[1]+(c[1]-s[1])*(r-s[0])/(c[0]-s[0]),(r-150)*i]),a}var p0=e=>e.travel*.2,m0=new c0().current,h0=g1(m0),g0=function(e){let t=g1(e),n=d0(t,!0),r=Math.cos(n.tip),i=Math.sin(n.tip),a=({f:e,h:t},a=0)=>{let o=e-n.front.f,s=t-n.front.h;return[a,s*r-o*i,-(o*r+s*i)]},o=f0(t.bar),s=o.at(-1),c=o.at(-2),l=s.map((e,t)=>e-c[t]),u=Math.hypot(...l),d=l.map(e=>e/u),f=a(n.clamp),p=t.grips.length/2+3,{low:m,top:h,show:g}=t.frame.post,_=g/Math.hypot(h[0]-m[0],h[1]-m[1]);return{wheelbase:n.wheelbase,headAngle:n.head,bb:a({f:0,h:0}),rear:a(n.rear),clamp:f,stem:a(n.stemMid),race:a(n.race),headTop:a(n.headTop),mast:a({f:h[0],h:h[1]}),seat:a({f:h[0]+(h[0]-m[0])*_,h:h[1]+(h[1]-m[1])*_+32}),grip:f.map((e,t)=>e+s[t]-d[t]*p),gripAxis:d,crank:t.cranks.arm,pedal:t.cranks.q/2+t.pedals.stand+t.pedals.width/2,radius:n.radius}}(m0),_0=(e=0,t=0,n=0)=>new H(e,t,n),v0=_0(1),y0=Math.PI/180,b0=Math.PI/20,x0=_0(0,-850.18,-873.21),S0=b0+(90-g0.headAngle)*y0,C0=_0(0,Math.cos(S0),Math.sin(S0)),w0=(e,t,n=0)=>_0(e,t,-n).applyAxisAngle(v0,S0).add(x0),T0=e=>w0(0,e-p0(h0.fork),-h0.fork.offset),E0=(e,t,n)=>_0(e,t,n).applyAxisAngle(v0,b0).add(x0),ev=e=>E0(...e),tv=E0(0,0,g0.wheelbase),nv=!!h0.frame.links,rv=ev(g0.bb),iv=ev(g0.seat),av=ev(g0.headTop),ov=ev(g0.mast),sv=ev(g0.race);ev(g0.stem);var cv=ev(g0.clamp),lv=g0.radius/1e3;.346-lv;var uv=ev(g0.grip),dv=_0(...g0.gripAxis).applyAxisAngle(v0,b0),fv=new V().setFromRotationMatrix(new U().makeBasis(dv,_0(0,0,1).cross(dv).normalize(),dv.clone().cross(_0(0,0,1).cross(dv)).normalize())),pv=_0(14,12,88).applyQuaternion(fv).add(uv);(g0.grip[1]-g0.bb[1]-600)/1e3,(g0.grip[2]-g0.bb[2]+460)/1e3;var mv=g0.crank;g0.pedal;var hv=[`pelvis`,`waist`,`chest`,`neck`,`head`,...[`-1`,`1`].flatMap(e=>[`clav`,`armA`,`armB`,`fore`,`foreB`,`hand`,`thighA`,`thighB`,`calf`,`foot`].map(t=>t+e))],gv=(e=0,t=0,n=0)=>new H(e,t,n),_v=()=>new V,vv=(e,t,n)=>{let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)},yv=hn.clamp;function bv(e,t,n,r=new Float32Array(e.length)){r.fill(0);for(let i=0;i<t.length;i+=3){let a=t[i]*3,o=t[i+1]*3,s=t[i+2]*3,c=e[a],l=e[a+1],u=e[a+2],d=e[o]-c,f=e[o+1]-l,p=e[o+2]-u,m=e[s]-c,h=e[s+1]-l,g=e[s+2]-u,_=f*g-p*h,v=p*m-d*g,y=d*h-f*m,b=n[t[i]]*3,x=n[t[i+1]]*3,S=n[t[i+2]]*3;r[b]+=_,r[b+1]+=v,r[b+2]+=y,r[x]+=_,r[x+1]+=v,r[x+2]+=y,r[S]+=_,r[S+1]+=v,r[S+2]+=y}for(let e=0,t=0;t<r.length;e++,t+=3){let i=n[e]*3;if(i===t){let e=1/(Math.sqrt(r[i]*r[i]+r[i+1]*r[i+1]+r[i+2]*r[i+2])||1);r[i]*=e,r[i+1]*=e,r[i+2]*=e}else r[t]=r[i],r[t+1]=r[i+1],r[t+2]=r[i+2]}return r}function xv(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),r=4+t;return{head:n,wide:(t,n)=>{let i=new Uint16Array(e.slice(r,r+t*n*2)),a=new Int16Array(t*n);r+=t*n*2;for(let e=0;e<n;e++)for(let r=0,o=0;r<t;r++)a[r*n+e]=o=o+i[e*t+r]&65535;return a},bytes:(t,n)=>{let i=new Uint8Array(e,r,t*n),a=new Uint8Array(t*n);r+=t*n;for(let e=0;e<n;e++)for(let r=0;r<t;r++)a[r*n+e]=i[e*t+r];return a}}}var Sv=gv(),Cv=gv(),wv=gv(),Tv=gv(),Ev=gv(),ey=gv(),ty=gv(),ny=gv(),ry=gv(),iy=gv(),ay=gv(),oy=gv(),sy=gv(),cy=gv(),ly=gv(),uy=gv(1,1,1),dy=_v(),fy=_v(),py=_v(),my=_v(),hy=_v(),gy=_v(),_y=_v(),vy=new U,yy=new U,by=_v().setFromAxisAngle(gv(1),-b0),xy=[-1,1].map(e=>gv(e*uv.x,uv.y,uv.z).sub(cv).multiplyScalar(.001).applyQuaternion(by)),Sy=gv(1).applyQuaternion(by),Cy=class{rest;at;kept={};reach=[0,0];axis;frames=[{turn:_v(),at:gv()},{turn:_v(),at:gv()}];constructor(e,t){this.rest=t,this.at=e;let n=e=>gv(...e),r=e=>new V(...e),i=(e,t)=>e.map(t);this.axis=t.axis,this.place({pelvis:n(t.pelvis),waist:n(t.waist),chest:n(t.chest),neck:n(t.neck),head:n(t.head),bars:gv(),barsTurn:_v(),pelvisTurn:r(t.pelvisTurn),chestTurn:r(t.chestTurn),headTurn:r(t.headTurn),toes:i(t.toes,r),shoulders:i(t.shoulders,n),elbows:i(t.elbows,n),wrists:i(t.wrists,n),hips:i(t.hips,n),knees:i(t.knees,n),ankles:i(t.ankles,n)},t.palms.map(n)),this.frames.forEach((n,r)=>{let i=e[`hand`+(r?1:-1)];n.turn.setFromRotationMatrix(i),n.at.setFromMatrixPosition(i);let a=r?1:-1,{along:o,over:s}=t.grip;this.inside[r].set(o[0]*a,o[1],o[2]).cross(cy.set(s[0]*a,s[1],s[2])).multiplyScalar(a).normalize().applyQuaternion(gy.copy(n.turn).invert())}),this.axis=void 0}frame(e,t,n,r){ny.copy(t).normalize(),ty.copy(n).addScaledVector(ny,-n.dot(ny)).normalize(),ry.crossVectors(ty,ny),e.makeBasis(ty,ny,ry).setPosition(r)}carry(e,t,n,r){return this.axis&&(this.kept[e]=t.clone().applyQuaternion(fy.copy(n).invert())),r.copy(this.kept[e]).applyQuaternion(n)}along(e,t,n,r){return ny.set(0,1,0).applyQuaternion(e),wv.subVectors(n,t).normalize().add(ny).normalize(),r.setFromUnitVectors(ny,wv).multiply(e)}loose=!1;twist(e,t,n,r){let i=Math.atan2(wv.crossVectors(t,e).dot(n),t.dot(e)),a=Math.PI-Math.abs(i);return e.copy(t).applyAxisAngle(n,this.loose&&a<1?Math.sign(i)*r*vv(a,0,1):yv(i,-r,r))}on=[1,1];share=[1,1];held=[0,1].map(()=>({on:0,bars:gv(),turn:_v()}));roll=[0,0];rolled=[0,0];inside=[gv(),gv()];facing(e,t,n,r){return fy.setFromRotationMatrix(this.at[`fore`+(t?`1`:`-1`)]),this.point(e.wrists[t],n),this.about(t,r)}looks(e,t){return t.copy(this.inside[e]).applyQuaternion(fy.setFromRotationMatrix(this.at[`hand`+(e?`1`:`-1`)]))}about(e,t){return ey.copy(this.inside[e]).applyQuaternion(dy),Math.atan2(Tv.crossVectors(ey,t).dot(wv),ey.dot(t)-ey.dot(wv)*t.dot(wv))*(e?1:-1)}point(e,t){Sv.set(0,1,0).applyQuaternion(fy),wv.subVectors(t,e).normalize();let n=1.134;wv.angleTo(Sv)>n&&wv.addScaledVector(Sv,-wv.dot(Sv)).normalize().multiplyScalar(Math.sin(n)).addScaledVector(Sv,Math.cos(n)),dy.setFromUnitVectors(Sv,wv).multiply(fy)}place(e,t,n=!1){let{at:r}=this;this.loose=n===!1,this.along(e.pelvisTurn,e.pelvis,e.waist,my),this.along(e.chestTurn,e.chest,e.neck,hy),r.pelvis.compose(e.pelvis,my,uy),r.chest.compose(e.chest,hy,uy),iy.set(1,0,0).applyQuaternion(my),ay.set(1,0,0).applyQuaternion(hy),this.frame(r.waist,wv.subVectors(e.chest,e.waist),ey.addVectors(iy,ay),e.waist),this.frame(r.neck,wv.subVectors(e.head,e.neck),ey.set(1,0,0).applyQuaternion(e.headTurn).add(ay),e.neck),r.head.compose(e.head,e.headTurn,uy);for(let i=0;i<2;i++){let a=i?`1`:`-1`;wv.subVectors(e.shoulders[i],e.neck),this.axis&&(this.reach[i]=wv.length()),Sv.copy(wv.normalize()),this.carry(`clav`+a,Sv,hy,Ev),r[`clav`+a].compose(ey.copy(e.shoulders[i]).addScaledVector(Sv,-this.reach[i]),dy.setFromUnitVectors(Ev,Sv).multiply(hy),uy),this.limb(`arm`,`fore`,i,a,hy,e.shoulders[i],e.elbows[i],e.wrists[i]),this.hand(e,i,a,t[i],typeof n==`boolean`?n:n[i]),this.limb(`thigh`,`calf`,i,a,my,e.hips[i],e.knees[i],e.ankles[i]),r[`foot`+a].compose(e.ankles[i],e.toes[i],uy)}}pace=0;palmed=[_v(),_v()];hand(e,t,n,r,i){let a=this.at[`fore`+n],o=this.at[`hand`+n];if(fy.setFromRotationMatrix(a),this.point(e.wrists[t],r),this.rolled[t]=this.roll[t],this.roll[t]&&dy.premultiply(gy.setFromAxisAngle(wv.normalize(),this.roll[t]*(t?1:-1))),o.compose(e.wrists[t],dy,uy),this.on[t]=0,i){ey.copy(Sy).applyQuaternion(e.barsTurn),sy.copy(xy[t]).applyQuaternion(e.barsTurn).add(e.bars).sub(r),this.on[t]=1-vv(sy.addScaledVector(ey,-sy.dot(ey)).length(),.03,.07),this.share[t]<1&&(this.on[t]*=this.share[t]);let n=this.held[t];n.on&&(this.on[t]=n.on+this.on[t]*(1-n.on),ey.lerp(Tv.copy(Sy).applyQuaternion(n.turn),n.on).normalize())}if(this.on[t]){let n=t?1:-1,{at:i,along:a,over:s}=this.rest.grip,c=this.frames[t];ey.multiplyScalar(-n),wv.subVectors(r,e.wrists[t]),wv.addScaledVector(ey,-wv.dot(ey)).normalize(),cy.set(a[0]*n,a[1],a[2]),ly.set(s[0]*n,s[1],s[2]),gy.setFromRotationMatrix(vy.makeBasis(ey,wv,oy.crossVectors(ey,wv)).multiply(yy.makeBasis(cy,ly,oy.crossVectors(cy,ly)).transpose())),sy.set(i[0]*n,i[1],i[2]).sub(c.at).applyQuaternion(gy).negate().add(r),gy.multiply(c.turn),o.compose(sy.lerp(e.wrists[t],1-this.on[t]),gy.slerp(dy,1-this.on[t]),uy),oy.copy(this.inside[t]).applyQuaternion(gy),_y.copy(gy),this.point(e.wrists[t],r),this.rolled[t]=this.about(t,oy),dy.copy(_y)}if(this.pace>0){let e=this.palmed[t];gy.copy(hy).invert().multiply(dy);let n=e.angleTo(gy);n>this.pace&&(gy.copy(e.slerp(gy,this.pace/n)),dy.copy(hy).multiply(gy),o.compose(oy.setFromMatrixPosition(o),dy,uy)),e.copy(gy)}ny.set(0,1,0).applyQuaternion(dy),oy.set(1,0,0).applyQuaternion(dy).applyQuaternion(gy.setFromUnitVectors(ny,Sv)),this.twist(oy,ey.set(1,0,0).applyQuaternion(fy),Sv,1.6),this.frame(this.at[`foreB`+n],Sv,oy,e.elbows[t])}limb(e,t,n,r,i,a,o,s){Sv.subVectors(o,a).normalize(),Cv.subVectors(s,o).normalize(),this.carry(e+r,Sv,i,Ev),dy.setFromUnitVectors(Ev,Sv).multiply(i),Tv.crossVectors(Sv,Cv);let c=Tv.length();Tv.divideScalar(c+1e-12),this.axis&&(Tv.set(...this.axis[e][n]).normalize(),c=1),this.carry(e+`side`+r,Tv,dy,Ev),Ev.addScaledVector(Sv,-Ev.dot(Sv)).normalize();let l=vv(c,.06,.3);ey.copy(Tv),this.loose&&this.twist(ey,Ev,Sv,1.5);let u=this.loose?Math.atan2(wv.crossVectors(Ev,ey).dot(Sv),Ev.dot(ey)):0;if(ey.multiplyScalar(l).addScaledVector(Ev,1-l).normalize(),!this.loose)this.twist(ey,Ev,Sv,1.5);else{let e=Math.atan2(wv.crossVectors(Ev,ey).dot(Sv),Ev.dot(ey));ey.copy(Ev).applyAxisAngle(Sv,e+(l*u-e)*(1-.25/Math.max(.25,Math.abs(u))))}if(this.frame(this.at[e+`A`+r],Sv,Ev,a),this.frame(this.at[e+`B`+r],Sv,ey,a),this.loose){let e=1-.08/Math.max(.08,Math.abs(ey.dot(Cv)));e&&ey.applyQuaternion(fy.setFromUnitVectors(Sv,Cv).slerp(py,1-e))}this.frame(this.at[t+r],Cv,ey,o)}},wy={air:{tuck:.15,reach:.055,reachAt:.36,lift:0,small:.05,ahead:.025,turn:-.58,nose:.3,upright:.35,home:.58},peak:{least:.3,bars:.42,table:[.25,.26,.2],dip:.19,knee:1.3,turn:.16,low:.02,home:.3},idle:{quiet:.6,brake:.6,hold:14,rise:.085,low:.025,flat:.5,upright:.25,roll:.06,side:.025,across:.2,ahead:.065,twist:.18,elbows:.85,knees:.3,chin:.2,least:.35,most:.8,after:.25,grow:.3,often:.1,sways:.9,swaying:.6,before:.55,fade:.3,pace:6.5,brisk:12,damping:.8,steer:.3,see:1.4,look:.75,turn:8},lean:{share:.54,over:.33,pace:5,start:7,air:4.5,sink:.45,head:.42,open:.3,close:.12},lip:{from:.95,settle:.3,foot:.36,push:.28,stay:.06,fold:.26,pace:24,yield:34,readyUp:.07,readyBack:.04,readyLean:.12,sentUp:.08,sentBack:.07,sentLean:-.5,long:.035,legs:.022,spy:.13},save:{soft:4,hard:4.2,straight:.3,crooked:.5,yaw:.7,bank:.5,fair:.25,late:.5,just:.14,roll:.34,rollBeat:1.5,rollCalm:.3,steer:.16,steerBeat:5.5,steerCalm:.16,hips:.5,twist:.3,elbows:.9,knees:.35,calm:.4,foot:.78,down:.3,steps:.3,share:.5},dab:{reach:.85,over:.035,toes:.1,from:.62,out:20,home:7,aside:.1,ahead:.17,wide:.17,fore:.1,lift:.05,clear:.13},wheel:{from:.1,past:1.05,full:.28,early:.26,stay:.12,noseBack:.2,noseDown:.02,noseFlat:.26,tailBack:.14,tailDown:.12,tailFlat:.08,pace:13,home:8},manner:{back:{pull:.6,lay:.12,lean:-.26,up:.1,back:.09,side:.06,knees:.35},front:{pull:.15,lay:.1,lean:-.22,up:.07,back:.05,side:.02,knees:.18},free:{down:.9,aside:.6,stand:.5,ahead:.08,lean:.09}},footing:{from:3.6,range:2,least:.3,ahead:.05,out:.016,toes:.34,slide:.11,wait:.45,more:.6,next:.22,time:.56,lift:.048,shift:.055,wiggle:.05,pace:16,home:.05},cheer:{low:.84,wait:.45,first:.16,over:.34,leans:.5,rise:.66,stay:.32,fall:.52,pump:.36,pull:.15,up:640,back:150,inside:-20,out:50,past:.05,sag:.03,draw:.05,lead:110,wide:.09,twist:.14,hips:.055,nod:.1},gate:{often:{line:5,shift:2.6,breath:2.4,wheel:2.8,bars:1.2,fingers:1.9,lever:1.6,shoulders:1.7,foot:1,helmet:.6,shake:.8,neck:.5},rare:22,soon:12,pair:.25,pause:[2.2,3.2,10],first:[.8,2],pace:[.86,1.16],size:[.72,1.12],stand:.0035,settle:.42,breath:1.5,swell:[.0028,.013],look:[1.05,.45,.32],sink:[.66,.1,.42],low:[0,.012,.19]},bail:{tame:3,stuns:[.5,.95,.8],crumples:[.6,1.3,7,9,2.2],shins:.02,bars:8,astride:{seat:.055,thigh:.025,beside:.01,low:.6,deep:.3,quick:.1,fast:3},done:.35,under:[-.2,.25],quick:7,gives:.8,jammed:.15,drop:.08,braced:.57,frees:.2,lifts:.4,soon:1.25,firmly:30,glide:.15,brace:650,elbow:1500,throwing:.27,least:.1,share:.82,early:.85,stroke:2.5,long:.605,throws:1200,servo:25,raise:-1,square:6,build:1.2,angle:.7,trail:.1,fold:.22,run:6,first:.34,second:.1,reach:.14,leg:.8,front:.2,apart:.17,swing:.2,stride:.55,force:2300,hold:650,stiff:5e3,damp:1300,skid:.4,toes:280,open:.4,leaves:.8,pitch:.35,over:.2,low:.36,grace:.15,warn:.75,brave:.8,guard:.95,catch:18,shield:.36,reachOut:260,stoop:.3,pull:260,back:90,arms:120,hands:.05,limp:.9,longest:1.6,soak:.12,weak:.6,sure:.06,wake:.15,saw:.04,nearly:.8,cling:.12,firm:.2,closer:.7,slack:.25,gently:.4,lay:.6,slide:1.5,kick:2,hop:1.3,tuck:12,spring:.5,shove:.22,late:.1,kickOff:3,press:1.5,clasp:.06,stick:.03,keepOn:.03,ahead:1.8,down:.6,aside:1,tip:1,rise:1.1,lift:2.6,keep:.9},runs:{takes:.4,fast:5.8,along:8,hard:6,steep:.56,bent:.85,longest:.9,sends:1.8,level:.12,out:.34,topple:2.3,throws:.5,fore:3.6,shove:.12,down:.6,tip:2.2,clear:.12,past:.5,front:.22,stagger:.18,wide:.13,astride:.3,over:.1,give:.035,toes:.36,sets:.05,close:.1,gives:.015,blend:.3,steps:[1.7,3.4,5],first:.295,later:.36,linger:.06,brake:1.05,catchAt:.33,brakeAt:.42,stands:.985,straight:.9965,slack:.034,rises:.7,tall:.96,crouch:.03,low:.76,above:.865,bob:.03,sinks:.035,stays:.075,sits:.11,lift:.27,creep:.095,push:.85,heel:.25,ankle:.6,lifts:5,bowed:.15,bow:.72,hips:.12,chest:.24,drops:.17,rolls:.22,behind:.06,uneven:.2,spread:.55,high:.3,uneasy:[.09,.09,.07,.02],hangs:.245,balance:.32,astep:[.1,0],sloped:.35,settles:3,sinksTo:.72,swings:.62,breath:.45,puff:.04,partly:.6,rest:.7,most:1.9,leans:.07,apart:.27,hands:0,shrugs:.25,shrugBack:.12,open:.16,loose:.5,fingers:.3,arm:.6,string:7,muscle:.9,lifted:.17,sways:[.13,.85,.55],breaths:[.02,.045],floats:[.012,.026,.035],own:{often:[1.1,1.5],much:[.26,.12,.4,.3,.9]},hand:{wrist:[13,.42],drops:.32,drags:.3,jolt:2.2,reach:.8,falls:.8,rolls:.3}},arms:{firm:16,limp:5,follow:30,swift:9,clear:8,leg:16,brace:.85,rest:.25,grip:.15,up:1.25,down:1.1,droop:.3,wrist:24,torque:260,snap:9,near:.4,meet:.12,palmDown:2,palmUp:.9,turns:1.5,roll:11,curl:.35,open:0,fingers:16},muscle:{neck:{stiff:50,damp:5,most:55},back:{stiff:130,damp:34,most:190},shoulder:{stiff:22.5,damp:9,most:65},elbow:{stiff:26,damp:3,most:50},hip:{stiff:100,damp:32,most:190},knee:{stiff:75,damp:12,most:150},ankle:{stiff:22,damp:1.6,most:45},alert:.9,rest:.15,tires:1.2,still:1.2,slack:.2,tuck:.3,up:.75,lays:1,flat:[.32,2.4],follows:[.05,1],quits:.03,sees:.2,hang:.1,fit:{seat:.062,knee:[.05,.1,.25],leg:.1,sole:.014,elbow:.035,kneels:.035,hand:.125,arm:.125,far:.12},foot:{down:.87,up:.42,aside:.26,free:.35,loaded:.52,in:.61,out:.35,turn:.52},shoe:[[-.045,-.107,.07],[.045,-.107,.07],[-.05,-.107,-.11],[.06,-.107,-.11],[-.02,-.107,-.2],[.04,-.107,-.2],[0,-.075,-.217],[.06,-.06,-.13]],close:.35,comes:1.5,wrings:[.85,.6],stuck:[.02,.05,.08,.95,2],flips:3,swings:24,straight:[.62,.645],shin:.05,drops:{falls:[.06,.16,8,.9],waits:2,from:[.55,.75],after:.12,push:12,most:24,outside:.05,turns:.3,pace:1.2},sinks:{vaults:.12,whirls:.6,settles:[.5,.1,.085],tips:9,shoulder:.03,least:.03,gives:7,over:.2,legs:.1,tired:[.3,.8],side:4,hangs:10,off:[1,12,3],swing:[.05,.1,1.5,26,8],turns:1.4,grows:[2,2],out:8,slips:.2,folds:[-.25,.05]},frees:.2,points:[6,250],calm:{down:2,still:12,air:1,loose:.3},folds:[25,20,1600],lands:[.2,9,.5,1.3],nod:.03,kick:12,settles:[1.2,3,30],quickens:[1,2,8,30],tendons:{tone:.5,elbow:1.9,knee:1.75,turns:.5,folds:[.246,.372],arm:{stiff:70,damp:4,most:60},shin:{stiff:200,damp:10,most:220},thigh:{stiff:320,damp:12,most:260},foot:{down:.6,up:.26,aside:.12,free:.22,loaded:.35,in:.24,out:.17,turn:.25},wrist:{up:.8,down:.7},breaks:[[9,13],[10,14]]},leave:{arms:.06,trunk:.1,legs:.1,look:.08,pace:4},turn:.05,palm:2,twist:14},rises:{wrings:.9,folds:2.25,apart:[1.3,.8],calm:[.12,.5,.15],light:.3,heavy:.72,felt:[2,8],head:[2,7],wait:[.1,1.2],soon:3.5,pace:1,quick:.67,elbow:7,pulls:70,stops:24,grabs:90,wrist:1.5,wring:.12,gaze:3.6,hip:[1.05,.45],lap:.15,tall:.95,steep:[32,40,52],shifts:[.2,.35],room:[.045,.1],brushes:.5,looks:24,trunk:{wide:.165,deep:.112,arm:.04},round:{pad:.3,most:.012,tries:3,gain:.75,looks:12,proofs:6,longest:600,close:.1}},breath:{ribs:.014,shoulders:.006,nods:.3,head:.09,rate:.32,quick:.38,calms:5,calm:.6,looks:.13,comes:.35,goes:.4,elbow:.25,tries:[1,.6,-.6,.35,-.35,.2,-.2,.12,-.12]},swing:{firm:26,lasts:.5},wheels:{free:[.09,.55],wind:.012,grips:75,leg:40,valve:.55,stiction:.05,still:.15},rests:{slips:[.03,1.2,.4],rocks:[1,12,30],clears:[.25,2,.7],edge:1.8,fenced:3,beside:.8,borne:.8,upright:.66,tall:.35,falls:[.1,.15,6,22,2.2,4],pins:[.3,2.5],shoves:[.5,14],hooks:.45,waits:1.5,creeps:1,calms:.5,frees:.35,lifts:2,slides:4,near:.012,firm:.012,longest:9,slow:2.5,holds:.85,rail:3.3,gives:.7,pushes:[.2,1.1],goes:.12,parts:.5,apart:2,still:.025,wait:.4,tips:.7},pedal:{roll:.045,hips:.022,twist:.05,bob:.006},pump:{keep:.27,held:.24,laze:.6,wait:.2,settle:.2,sag:0,stay:.16,steep:.12,low:.9,rise:1,lay:.8,legs:.32,arms:.46,flat:.3,dipLegs:.12,dipArms:.25,soak:.45,wake:.15,tire:1.4,lead:.05,first:.1,bend:.6,level:1,pace:21,up:.3,pulled:.9,pull:.17,down:.2,reach:.14,snatch:.2,shove:.18,stiff:.1,crumple:.13,fold:1.1,crash:.14,recover:.55},pull:{down:-.05,back:.28,lean:.7,curl:-.15,knees:.05,eye:2},press:{down:-.1,ahead:-.06,lean:-.05,curl:.05,knees:.1},stance:{ahead:.3,prone:.18,ramp:0,steep:.3,along:.45,pace:36,float:7.5,trick:0,home:.7,aloft:.32,taller:.08,level:1.6,wait:.2,rise:.25},level:{wait:.3,start:.2,gain:2.5,home:7,leaves:.6,stop:{pull:200,longer:1.12,near:.6,back:3,spare:.05,stops:.3,ahead:1.1,sooner:.3},first:{pace:5,grows:.22,on:.7,full:1.5,fast:14,strong:1.5,share:.55,settles:3.5,climb:[0,.62],aside:[0,.5],beside:.11,inward:[.44,.9],back:[.12,.9],high:.06,heel:.15}},own:{before:.1,stay:.35,grow:.1,fade:.35},land:{give:.5,giveFlip:.1,pace:6.5,top:6,brace:.6,soft:3.3,firm:2.7,deep:1.1,low:.85,slow:.45,back:2.6,front:2.6,jump:2,twice:1.25,spring:9,damping:1.05,most:.85,nodBack:6.7,nodFront:7.2,nodJump:4.2,neck:16,loose:.95,nodMost:.55},body:{lean:0,curl:0,up:0,back:0,knees:0,elbows:0,twist:0,nod:0,look:0},bar:{palm:.26,time:.38,again:.82,wind:.34,catch:.22,leftOff:0,leftOn:.86,rightOff:.28,rightOn:1,turns:.28,drop:5,retreat:218.778,over:80,pinch:.885,brace:.1,unbrace:.22,room:.164,down:.23,heels:.246,soon:.3,past:.7,counter:.129,along:1.3},tail:{varyHigh:.3,varySoon:.09,varyLean:.1,varyFold:.08,varyOut:.07,varyBack:.13,longest:1.31,straight:.855,foldAt:.35,foldBy:.79,overAt:.519,overBy:.981,bow:.698,follow:.177,leave:.21,circle:.064,ahead:2.9,kick:570,again:950,through:170,arrest:400,leadAgain:.08,kickTime:.128,brake:300,settle:.1,leadUp:.099,down:.95,liftLead:.112,liftTrail:.4,recoil:.012,pull:.021,nose:-.005,counter:.869,laidUp:-.18,laidBack:.19,laidOut:.1,laidOver:.13,laidTime:.051,crossUp:.36,crossBack:.72,crossOut:.22,crossOver:1.17,crossWide:.29,leadOut:.422,leadBack:.971,hangOut:.007,hangBack:.22,trailOut:.023,trailBack:.641,overOut:.273,overUp:.269,overBack:.718,lean:-.143,reach:.052,drop:.254,bars:.24,level:.271,sink:-.015,hang:.04,poise:1,release:16,upright:.19,home:.118,tilt:-.775,roll:-1.028},twice:{up:.25,above:.1,follow:.08,leave:.32,hangOut:-.324,hang:.129,hangBack:.101,leadOut:-.192,liftLead:-.208,leadBack:-.112,trailOut:-.14,liftTrail:-.092,trailBack:-.007,away:-.04,sink:-.131,lean:-.083,curl:-.164,counter:.074,roll:-.168,tilt:.711},flip:{rate:.559,size:.7,shortSize:1.2,frontRate:.688,frontSize:.7,push:7,tuck:1,stretch:1,againAt:.56,twiceAir:1.3,again:2.2,most:1.14,frontMost:1.04,tuckTime:.14,openTime:.2,layTime:.16,unfold:.3,square:16},toss:{knees:1,back:3.08,side:.43,ahead:1.13,up:.05,lean:-.07,curl:-.21,pinch:.21,heels:.22,room:.06},loop:{layUp:-.014,layBack:.277,layLean:.092,layCurl:-.026,layKnees:0,pullUp:-.129,pullBack:-.053,pullLean:.066,pullCurl:.145,pullKnees:.1,longUp:.166,longLean:-.443},dive:{ball:.65,folds:.92,over:.2,opens:.17,rockIn:.096,rockOut:.073,rockUp:-.282,rockBack:.617,rockLean:.287,rockCurl:-.067,layUp:-.12,layBack:.029,layLean:-.474,layCurl:.298,layKnees:-.247,laySide:.1,layAhead:.287,pullUp:.002,pullBack:-.218,pullLean:.382,pullCurl:.244,pullKnees:-.29,longUp:.25,longLean:.107},spin:{most:7,lean:.18,flatLean:.66,drop:.62,short:.14,flatShort:.09,tuck:.1,release:.1,windUp:.263,twist:.727,flatTwist:.432,wait:.04,pivot:27,settle:14,glance:.5,look:1.592,flatLook:.9,level:.321,flatLevel:.449,dip:.038,flatDip:.357,down:.068,flatDown:.001,flatAhead:.063,aside:.241,flatAside:.021,nod:-.1,sway:.125,barsAt:.3,barsLook:.38,stand:.173},combo:{bars:.55,light:6,bow:.5,lean:-.049,tilt:-.557,roll:-.796,hangOut:.324,hang:.03,hangBack:.112,leadOut:.611,liftLead:.393,leadBack:.598,trailOut:.456,liftTrail:.359,trailBack:.694,curl:.603,feet:.039,slip:.467,pinch:.352,hard:8.273,look:.143,watch:.63},decade:{follow:.101,leave:.329,off:.325,on:.34,start:.02,end:.162,spare:.103,longest:1.3,drop:.198,nose:.058,rise:.116,fall:.119,up:.38,ahead:.205,lift:.45,back:.271,apart:.28,lean:-.05,curl:.7,knees:.7,hold:1.038,poise:.763,carry:.839,rein:.517,hard:7.238,trail:1,lowOut:.15,lowUp:.268,lowBack:.577,look:.38},hurry:{up:.2,ahead:.12,bow:.25,from:.42},whip:{still:.97,back:.05,fade:3.7,bars:.48,wrist:24,tail:.94,swing:10,bankBars:.33,bankTail:.56,drop:.11,push:.038,nose:.06,counter:.779,show:3.59,lay:-1.983,home:.48,hang:.211,aside:-.42,gather:.2,spread:.3,close:.85,wait:.18,hips:[-.35,.15],inside:[-.55,-.4,-.35],outside:[1,1.25,1.636],eye:1.8,flick:.54,toeIn:.38,toeOut:-.3,level:0,raise:.25,along:.09,over:-.281,fold:.236}},G=((e=wy)=>structuredClone(e))(),Ty=4.4*.48**2+2.35*.98**2,Ey=4.415,e2=2*Math.PI,t2=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},n2=(e,t,n,r)=>e<n?t2((e-t)/(n-t)):1-t2((e-n)/(r-n)),r2=0,i2=1,a2=2,o2=[0,0,0],s2=[``,``,``],c2=class{pressed=!1;buffer=0;last=0;caught=0;side=1;opposite=!1;opposites=0;get clearanceSide(){return this.side}speed=0;far=0;high=0;soon=0;kind=r2;more=!1;linked=!1;links=0;get canRepeat(){return this.active&&this.age>.15&&!this.more}moreOpposite=!1;on=!1;stay=0;whipped=0;get seconds(){return this.active?this.age:this.age+this.since}get laid(){return Math.max(0,-this.whipped*this.side)}get crossed(){return Math.max(0,this.whipped*this.side)}get again(){return+(this.kind===i2)}get carried(){return this.kind===a2}get twice(){return this.count>1?1:this.stay}way=0;vary(e){if(!this.speed||this.way){this.far=this.high=this.soon=0;return}let t=2*t2((Math.min(e,3)-.8)/.9)-1,n=2*t2((this.speed-7)/6)-1,r=t=>{let n=Math.sin(Math.round(this.speed*200)*.129898+Math.round(Math.min(e,3)*200)*.78233+(t+3*this.count)*37.719)*43758.5453;return 2*(n-Math.floor(n))-1};this.far=.4*t+.6*r(1),this.high=.4*n+.6*r(2),this.soon=-.3*t+.7*r(3)}turned=0;from=0;orbit=!1;decade=!1;get late(){return t2((this.from-.3)/.8)}oppoDecade=!1;front=1;lap=1;ground=1;swept=0;rate=0;age=0;count=0;yaw=0;answered=0;get angle(){return this.side*this.swept}airtime=0;since=0;get sideways(){return this.swept===e2?0:Math.sin(this.angle)}get forward(){return 1-Math.cos(this.angle)}get turn(){return this.swept/e2}get done(){return this.turn}get stir(){let{follow:e,leave:t}=G.tail;return this.active?(this.carried?1:t2((this.turn-e)/t))*(1-t2((this.turn-.72)/.24)*(1-this.stay)):0}get above(){return this.orbit&&this.active?t2(this.age/G.decade.rise)*t2(this.left/G.decade.fall):0}get recoil(){return this.stir*G.tail.circle*Math.sin(this.angle+this.side*G.tail.ahead)-G.tail.recoil*this.sideways}get pull(){return-this.stir*G.tail.circle*Math.cos(this.swept+G.tail.ahead)+G.tail.reach*n2(this.turn,.06,.36,.68)-G.tail.pull*n2(this.turn,.55,.8,.99)}get drop(){return-(this.orbit?G.decade.drop:G.tail.drop)*(this.active?(this.carried?1:t2(this.age/.22))*(1-t2((this.turn-.72)/.28)*(1-this.stay)):0)}get bars(){return this.active?this.side*G.tail.bars*(t2(this.age/.1)*(1-t2((this.turn-.12)/.3))-.8*(1-this.stay)*n2(this.turn,.42,.72,1)):0}pitch(e){return e+((this.orbit?G.decade.nose:G.tail.nose)-e)*this.clear}get active(){return this.count>0&&this.caught<G.tail.settle}get left(){return this.orbit?Math.max(0,this.lap+G.tail.settle-this.age):this.on?this.home+f2(a2):Math.max(0,f2(this.kind)-this.age)}get needs(){return!this.active||this.footed?0:this.orbit?this.lap-this.age:this.on?this.home:f2(this.kind)-G.tail.settle-this.age}get home(){return(e2-this.swept)/Math.max(4,this.rate)*1.08}get ready(){return this.buffer>0}get clear(){return this.active?(this.carried?1:t2(this.age/G.tail.level))*t2(this.left/.3):0}get weight(){if(!this.count)return{sink:0,aside:0};let e=this.active?n2(this.age,0,.09,.26):0,t=this.active?n2(this.turn,.2,.55,1):0;return{sink:G.tail.sink*(.7*e+t+.8*n2(this.active?this.caught:G.tail.settle+this.since,0,.12,.34)),aside:-this.side*G.tail.sink*t*.5}}free(e){if(!this.active)return 0;let t=e===this.side,n=this.turn,{leadUp:r,leadAgain:i,follow:a,leave:o,down:s}=G.tail;return(this.carried?1:t?t2(this.age/(this.kind?i:r+G.tail.laidTime*this.laid)):this.orbit?t2((n-G.decade.follow)/G.decade.leave):this.kind?t2((n-G.twice.follow)/G.twice.leave):t2((n-a)/o))*(t?1-t2((n-s+.1)/.14)*(1-this.stay):t2(this.left/.18))}input(e,t,n,r=!1,i=!1){t&&!this.pressed&&!this.active?(this.linked=i,this.buffer=.2,this.opposite=r,this.side=r?-n:n):t&&!this.pressed&&this.canRepeat?(this.more=!0,this.linked=i,this.moreOpposite=r):this.buffer=Math.max(0,this.buffer-e),this.pressed=t,this.front=n}reset(e=!1){this.links=0,this.linked=!1,e&&this.active&&(this.buffer=.12),this.more=this.on=this.orbit=this.decade=this.oppoDecade=!1,this.way=this.turned=this.from=0,this.kind=r2,this.far=this.high=this.soon=0,this.whipped=this.stay=this.opposites=this.count=this.swept=this.rate=this.age=this.caught=this.yaw=this.answered=this.airtime=this.since=0}advance(e,t=1/0,n=()=>1/0){if(this.ready&&!this.active){if(this.kind=this.count?i2:r2,this.count&&this.linked&&this.links++,this.count++,this.vary(n()),this.opposite&&this.opposites++,this.way&&(this.side=this.opposite?this.way:-this.way),this.orbit=!!this.way&&this.opposite&&this.count===1,this.orbit){this.decade=!0,this.oppoDecade=this.way===this.front,this.from=this.turned;let e=n();this.lap=Math.min(G.decade.longest,Math.max(f2(r2)-G.tail.settle,e-G.tail.settle-G.decade.spare)),this.ground=e===1/0?this.lap+G.tail.settle+G.decade.spare:e}this.buffer=this.age=this.swept=this.caught=this.rate=0,this.more=!1,this.last=e}if(!this.count)return;let r=e-this.last;if(r<=0)return;this.last=e,this.airtime+=r,this.since=this.active?Math.max(0,Math.min(.2,this.since)-r):this.since+r,this.more&&!this.on&&!this.orbit&&this.active&&this.moreOpposite===this.opposite&&this.left>.32&&d2(n(),this.home,a2)&&(this.on=!0);let i=this.swept+(this.count-1)*e2;this.active&&this.whirl(r),this.answer(r,this.swept+(this.count-1)*e2-i,t-r),this.more&&!this.active&&(this.more=!1,!this.linked||d2(n(),0,i2))&&(this.moreOpposite!==this.opposite&&(this.side*=-1),this.opposite=this.moreOpposite,this.buffer=.05)}whirl(e){let t=Math.ceil(e*480),n=e/t;for(let e=0;e<t;e++){if(this.age+=n,this.swept>=e2){this.caught+=n;continue}if(this.orbit){let e=u2(this.age/this.lap)*e2;this.rate=(e-this.swept)/n,this.swept=this.age>=this.lap?e2:e;continue}this.on&&(this.stay=Math.min(1,this.stay+n/.16));let e=this.age<G.tail.kickTime?[G.tail.kick,G.tail.again,G.tail.through][this.kind]*Math.sin(Math.PI*this.age/G.tail.kickTime):0,t=Ey*G.tail.circle*Math.sin(G.tail.ahead)*this.stir*this.rate**2,r=e2-this.swept,i=this.kind?G.tail.arrest:G.tail.brake,a=Math.min(i,Ty*this.rate**2/(2*r)),o=!this.on&&(a>i*194/205||r<.85)?-a:e+t-1.3*this.rate,s=Math.max(0,this.rate+n*o/Ty);this.swept+=n*(this.rate+s)/2,this.rate=s,this.swept<e2-1e-5||(this.on?(this.swept-=e2,this.linked&&this.links++,this.count++,this.opposite&&this.opposites++,this.kind=a2,this.age=this.stay=this.whipped=0,this.on=this.more=!1):(this.swept=e2,this.rate=0))}}answer(e,t,n){if(this.orbit){let t=this.yaw,n=this.swept/e2,r=t2((this.lap+G.tail.settle+G.decade.spare-this.ground)/.15),i=G.decade.hold+(e2-this.turned-G.decade.hold)*r,a=t2(n)*(i+this.from)-this.from;this.yaw=this.swept<e2?-this.side*(this.swept-this.turned-a):this.yaw*(1-e/Math.max(e,this.ground-.03-this.airtime+e)),this.answered=(this.yaw-t)/e;return}let r=(G.tail.counter+this.twice*G.twice.counter)/e2;if(!r)return;let i=this.active?this.left:0,a=Math.max(.02,Math.min(this.needs>n+.09?1/0:n,i+(this.active?.24:Math.max(.04,.24-this.since)))),o=(r*(this.active?e2*(this.on?2:1)-this.swept+t:0)-this.side*this.yaw)/(a+e);this.yaw+=this.side*(o*e-r*t),this.answered=-this.side*r*t/e}land(){return this.buffer=0,this.more=this.on=!1,!this.active||this.footed}get footed(){return e2-this.swept<l2}stepOn(e){if(this.yaw&&=Math.abs(this.yaw)<1e-4?0:this.yaw*Math.exp(-e*G.spin.settle),this.stay&&=this.stay<.001?0:this.stay*Math.exp(-e*20),!this.active||!this.footed)return;let t=this.swept;this.whirl(e),this.orbit&&(this.yaw-=this.side*(this.swept-t)),this.airtime+=e}},l2=.1,u2=e=>{let{off:t,on:n,start:r,end:i}=G.decade,a=1-t*(1-r)/2-n*(1-i)/2,o=1-e;return e>=1?1:(e<t?r*e+(1-r)*e*e/(2*t):e>1-n?a-i*o-(1-i)*o*o/(2*n):e-t*(1-r)/2)/a},d2=(e,t,n)=>e===1/0||e>t+f2(n)-G.tail.settle+.03;function f2(e=r2){let{kick:t,again:n,through:r,kickTime:i,circle:a,ahead:o,follow:s,leave:c,brake:l,arrest:u,settle:d}=G.tail,f=[t,n,r,i,a,o,s,c,l,u,d].join();if(f===s2[e])return o2[e];s2[e]=f,o2[e]=0;let p=new c2,m=0;for(let t=0;t<600;t++){let n=t/120;if(p.input(1/120,t<2||e===a2&&t>=26&&t<28||e===i2&&p.count===1&&!p.active,1),p.advance(n),e&&p.count<2&&(m=n),!p.active&&p.count===(e?2:1))return o2[e]=n-m}return o2[e]}var p2=(e,t,n)=>{let r=Math.sin(Math.round(e*100)*.129898+Math.round(t)*.78233+n*37.719)*43758.5453;return 2*(r-Math.floor(r))-1};function m2(e,t,n,r){let i=Math.min(1,Math.max(0,(t-6.5)/5.5)),a=2*i*i*(3-2*i)-1,{keys:o}=m2;o.forEach((i,o)=>{let s=p2(t,n,o+1);o||(s=.3*a+.7*s),s=Math.sign(s)*(.3+.7*Math.abs(s)),e[i]=Math.abs(s-r[i])<.7?r[i]>0?s-1:s+1:s,e[i]=Math.min(1,Math.max(-1,e[i]))})}m2.keys=[`open`,`knees`,`side`,`late`],new H,new H,new V,new V,new H(0,1,0),new H,new H,new H,new H,new H,new H,new V;var h2=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function g2(e){let t=e=>{let t=-1.42/17.5,n=17.5+e,r=n*Math.cos(t)-17.5,i=n*Math.sin(t),a=Math.max(0,e-2.3),o=.2751+.882*e+.21*e*e-1.134*a*a,s=Math.max(0,1-(i/2.42)**2),c=Math.max(0,Math.min(1,(r-.16)/2.45));return o-.19*s*s*Math.sin(Math.PI*c)**2},n=2.595;if(e<=n)return t(e);let r=.10499999999999998,i=1.2942499999999995,a=r/(1-i/Math.hypot(1,i)),o=e=>Math.sqrt(Math.max(0,e*(2*a-e)));return t(n)+o(r)-o(2.7-e)}var _2=-1.98,v2=4.68,y2=class{center;radius;width=6.05;wood=-3;faceHalf=12.1;landingHalf=15.6;side(e){return Math.abs(e-this.wood)}entry=-5;foot=0;lip=v2;angle=0;station;line;origin={right:0,forward:0};sin=0;cos=1;from=0;to=0;constructor(e,t){this.center=e,this.radius=t,this.station=e}bind(e,t,n){this.line=e;let r=e.heading(this.center);this.origin=e.world(0,this.center),this.sin=Math.sin(r),this.cos=Math.cos(r);let i=this.local(0,t),a=this.local(0,t-10);this.angle=Math.atan2(i.across-a.across,i.up-a.up);let o=i.up-i.across/Math.tan(this.angle);return this.foot=o+this.entry/Math.tan(this.angle),this.lip=this.foot+v2,this.from=t,this.to=n,this}runIn=33;approach(e){let t=[];for(let n=this.center-this.runIn;n<this.from;n+=.25)t.push(e.world(0,n));let n=e.heading(this.from),r=e.world(0,this.from),i=(this.foot+2-this.local(0,this.from).up)/Math.cos(this.angle);for(let e=0;e<=i;e+=.125)t.push({right:r.right+e*Math.sin(n),forward:r.forward+e*Math.cos(n)});return t}lane(e,t){let n=e?this.to:this.from,r=this.line.heading(n),i=this.line.world(0,n),a=Math.sin(r),o=Math.cos(r),s=t.right-i.right,c=t.forward-i.forward;return{x:s*o-c*a,along:s*a+c*o,heading:r}}local(e,t){let n=this.line.world(e,t),r=n.right-this.origin.right,i=n.forward-this.origin.forward;return{across:r*this.sin+i*this.cos,up:r*this.cos-i*this.sin}}frame(e,t){let n=e-this.origin.right,r=t-this.origin.forward;return{across:n*this.sin+r*this.cos,up:n*this.cos-r*this.sin}}built(e,t){return(1-h2((this.side(e)-this.landingHalf-1.5)/3))*h2((t-this.foot+7)/5)*(1-h2((t-this.lip-2.5)/4))}bare(e,t){if(!this.near(e,t))return!1;let{across:n,up:r}=this.local(e,t);return this.side(n)<this.landingHalf+1.5&&r>this.foot-2.5&&r<this.lip+1.2}course(e,t){let{line:n}=this,r=this.origin.right+e*this.sin+t*this.cos,i=this.origin.forward+e*this.cos-t*this.sin,a=Math.hypot(this.radius+t,e)-this.radius,o=this.center+this.radius*Math.atan2(e,this.radius+t);for(let e=0;e<8;e++){let e=n.world(a,o),t=n.heading(o),s=Math.sin(t),c=Math.cos(t),l=r-e.right,u=i-e.forward,d=(l*s+u*c)/Math.max(.3,n.scaleAt(a,o)),f=l*c-u*s;if(o+=d,a+=f,Math.abs(d)+Math.abs(f)<1e-9)break}return{x:a,d:o}}near(e,t){return Math.abs(t-this.center)<24&&e>-this.radius}clear(e,t){if(!this.near(e,t))return!1;let{across:n,up:r}=this.local(e,t);return this.side(n)<this.landingHalf+2.6&&r>this.foot-7&&r<this.lip+1.4}onFace(e,t){if(!this.near(e,t))return!1;let{across:n,up:r}=this.local(e,t);return this.side(n)<=this.landingHalf&&r>=this.foot-.5&&r<=this.lip}contains(e,t){if(!this.near(e,t))return!1;let{across:n,up:r}=this.local(e,t);return Math.abs(n-this.wood)<=this.width/2&&r>=this.foot&&r<=this.lip}rise(e,t){return g2(_2+Math.max(0,Math.min(v2,t-this.foot)))-g2(_2)}surface(e,t,n,r,i){let{across:a,up:o}=this.local(e,t),s=this.side(a),c=this.built(a,o);if(c<=0)return r;let l=1-h2((s-this.landingHalf)/2.6),u=1-h2((o-this.lip-1.2)/3.2),d=r+(n+this.rise(a,o)*l*u-r)*c,f=Math.min(this.width/2-Math.abs(a-this.wood),o-this.foot,this.lip-o);if(f<-.25)return d;let p=n+this.rise(a,o),m=i?.34*h2((f+.085)/.21):0;return d+(p-d)*h2(1+f/.25)-m}},b2=.77,x2=[{lip:23.5,ramp:4.45,rise:1.07,deck:7.2,sag:.06,landing:8.8,steepen:[0,.14],face:`dirt`},{lip:85.7,ramp:4.82,rise:1.46,deck:7.55,sag:.1,landing:9.4,steepen:[.04,.245],face:`wood`},{lip:130.7,ramp:4.98,rise:1.76,deck:7.7,sag:.3,landing:10.05,steepen:[.06,.37],face:`dirt`},{lip:196.8,ramp:5.38,rise:2.07,deck:7.87,sag:.16,landing:10.6,steepen:[.1,.45],face:`metal`}];function S2(e){let t=NaN,n;return r=>(r!==t&&(n=e(r),t=r),n)}function C2(e,t){let n=new Map,r=[];for(let i of e){let[e,a]=t(i);for(let t=Math.floor(e)-1;t<=Math.floor(a)+1;t++)n.set(t,[...n.get(t)??r,i])}return e=>n.get(Math.floor(e))??r}function w2(e,t,n,r=0){let i=e.map(e=>(e.to-e.from-e.ease)/e.radius),a=t=>{for(let n of e){if(t<=n.from||t>=n.to)continue;let e=Math.min(1,(t-n.from)/n.ease,(n.to-t)/n.ease);return e*e*(3-2*e)/n.radius}return 0},o=[r];for(let e of i)o.push(o[o.length-1]+e);let s=e.every((t,n)=>!n||t.to>=e[n-1].to),c=0,l=t=>{let n=s&&(!c||t>=e[c-1].to)?c:0;for(;n<e.length&&t>=e[n].to;)n++;c=n;let r=o[n],a=e[n];if(a&&t>a.from){let e=1/a.radius,o=t=>a.ease*e*(t*t*t-t*t*t*t/2),s=(t-a.from)/a.ease,c=(a.to-t)/a.ease;r+=s<1?o(s):c<1?i[n]-o(c):o(1)+(t-a.from-a.ease)*e}return r},u=[t,...e.flatMap(e=>[e.from,e.from+e.ease,e.to-e.ease,e.to]),n].filter(e=>e>=t&&e<=n),d=[];for(let e=1;e<u.length;e++){let t=Math.max(1,Math.ceil((u[e]-u[e-1])/.5));for(let n=0;n<t;n++)u[e]>u[e-1]&&d.push(u[e-1]+(u[e]-u[e-1])*n/t)}d.push(n);let f=[0,.5384693101056831,-.5384693101056831,.906179845938664,-.906179845938664],p=[.5688888888888889,.47862867049936647,.47862867049936647,.23692688505618908,.23692688505618908];function m(e,t,n){let r=(t+n)/2,i=(n-t)/2,a=0,o=0;for(let e=0;e<5;e++){let t=l(r+i*f[e]);a+=p[e]*Math.sin(t),o+=p[e]*Math.cos(t)}return{right:e.right+a*i,forward:e.forward+o*i}}let h=[{right:t*Math.sin(r),forward:t*Math.cos(r)}];for(let e=1;e<d.length;e++)h.push(m(h[e-1],d[e-1],d[e]));function g(e,t){let n=0,r=e.length-1;for(;n<r;){let i=n+r+1>>1;e[i]<=t?n=i:r=i-1}return n}let _=h.length-1;function v(e){if(e<=t)return{right:e*Math.sin(r),forward:e*Math.cos(r)};if(e>=n){let t=l(n);return{right:h[_].right+(e-n)*Math.sin(t),forward:h[_].forward+(e-n)*Math.cos(t)}}let i=g(d,e);return e===d[i]?h[i]:m(h[i],d[i],e)}let y=h.map(e=>e.forward),b=S2(e=>{let t=l(e);return{c:v(e),cos:Math.cos(t),sin:Math.sin(t)}}),x=Float64Array.from(h,e=>e.right),S=Float64Array.from(y);function C(e,t){if(!r)return g(y,t);let n=1/0,i=0,a=Math.hypot(x[w]-e,S[w]-t);for(let r=0;r<x.length;){let o=x[r]-e,s=S[r]-t,c=o*o+s*s;c<n&&(n=c,i=r,a=Math.min(a,Math.sqrt(c)));let l=Math.sqrt(c)-a;r+=l>8.01?8*Math.floor(l/4.001):8}return w=i}let w=0,T=Float64Array.from(d,e=>Math.sin(l(e))),E=Float64Array.from(d,e=>Math.cos(l(e))),D=Float64Array.from(d,a);return{heading:l,curve:a,world:function(e,t){let{c:n,cos:r,sin:i}=b(t);return{right:n.right+e*r,forward:n.forward-e*i}},local:function(e,t){let n=C(e,t),i=r?d[n]:d[n]+(t-y[n]);for(let n=0;n<12;n++){let n=v(i),r=l(i),o=Math.sin(r),s=Math.cos(r),c=e-n.right,u=t-n.forward,d=c*s-u*o,f=(c*o+u*s)/Math.max(.2,1-d*a(i));if(i+f===i)return{x:d,d:i};if(i+=f,Math.abs(f)<1e-12)break}let o=v(i),s=l(i);return{x:(e-o.right)*Math.cos(s)-(t-o.forward)*Math.sin(s),d:i}},nearby:function(e,t){let n=C(e,t),r=0;for(let i=0;i<12;i++){let i=e-x[n],a=t-S[n],o=i*T[n]+a*E[n],s=D[n],c=1-s*(i*E[n]-a*T[n]),l=s?c>.2?Math.atan(s*o/c)/s:o/.2:o;r=d[n]+l;let u=Math.max(0,Math.min(_,g(d,r))),f=u<_&&d[u+1]-r<r-d[u]?u+1:u;if(f===n)break;n=f}return r},scaleAt:(e,t)=>1-e*a(t)}}var T2=3.4,E2=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},e4=e=>e<=1.5?0:T2*E2(1.5,9,e)*(1-E2(38,45,e));function t4({wallRamp:e,jumps:t,deckHalf:n=1.6,paceEnd:r=t[t.length-1].lip,dropHeight:i,finish:a,rollers:o,bends:s,berms:c,rails:l,swells:u,roots:d,bearing:f=0,rampHalf:p=2,plank:m=.142,top:h=-10,marks:g,lay:_,row:v=.165,pad:y=[409,441],slim:b=()=>0,firm:x=0}){let S=h,C=t.map(e=>e.lip),w=e=>11.05+.8*Math.min(1,Math.max(0,(e-C[0])/(r-C[0]))),T=e=>t.find(t=>t.lip===e)?.deck??0,E=4.4,D=f?S-2*n:-19,O=w2(s,-60,a+90,f),{heading:k,curve:A,local:j,nearby:ee,scaleAt:M}=O,N=e&&s.find(t=>e.center>t.from&&e.center<t.to);e&&N&&e.bind(O,N.from,N.to);let P=e=>c.find(t=>e>t.from&&e<t.to),F=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function te(e,t,n){let r=[0];for(let t=1;t<e.length;t++)r.push(r[t-1]+(e[t][1]+e[t-1][1])/2*(e[t][0]-e[t-1][0]));let i=e.every((t,n)=>!n||t[0]>=e[n-1][0]),a=1,o=(t,n)=>{let o=e.length-1;if(t<=e[0][0])return n?e[0][1]:(t-e[0][0])*e[0][1];if(t>=e[o][0])return n?e[o][1]:r[o]+(t-e[o][0])*e[o][1];let s=i?a:1;for(;s>1&&e[s-1][0]>=t;)s--;for(;e[s][0]<t;)s++;a=s;let c=e[s-1][0],l=e[s-1][1],u=e[s][0],d=e[s][1],f=t-c,p=(d-l)/(u-c);return n?l+p*f:r[s-1]+l*f+p*f*f/2},s=n-o(t,!1);return(e,t=!1)=>o(e,t)+(t?0:s)}let I=te(g??[[-40,0],[-19,-.02],[-12.4,-.04],[-11,-.1],[-9.6,-.34],[-5,-.34],[2,-.05],[18,-.036],...t.flatMap(({lip:e,deck:t,flat:n=0,landing:r,steepen:[i,a]})=>{let o=e+t+n,s=e+t+r;return[[o,-.036],[o+.77,-.036-i],[s-3,-.036-a],[s,-.036]]}),[a+30,-.03]],0,0),ne=a+1.5,re=te([[ne,I(ne,!0)],[a+10,-.012],[a+38,-.012],[a+60,-.04]],ne,I(ne)),ie=t.filter(e=>e.drop);function ae(e,t,n){let r=Math.min(1,Math.max(0,(t-e.lip+e.ramp)/(e.ramp-4)));return n?e.rise*6*r*(1-r)/(e.ramp-4):e.rise*r*r*(3-2*r)}function oe(e,t=!1){let n=e<ne?I(e,t):re(e,t);for(let r of ie)n-=ae(r,e,t);return n}let L=te([[-14.6,0],[-13.4,-.15],[S,-.15]],S,oe(S)+i);function se(e,t,n){let r=Math.min(1,Math.max(0,(e.deck-t)/1.6));return n?e.sag*6*r*(1-r)/1.6:-e.sag*r*r*(3-2*r)}function ce(e,t,n){let r=t-e.lip;if(r<-e.ramp||r>e.deck+e.landing)return 0;if(e.drop)return r>0?se(e,r,n):ae(e,t,n);if(r<=0){let t=1+r/e.ramp;return n?2*e.rise*t/e.ramp:e.rise*t*t}if(e.retained&&r<e.deck){if(r<e.retained)return n?0:e.rise-e.sag;let t=Math.min(1,(r-e.retained)/.86);return n?e.sag*6*t*(1-t)/.86:e.rise-e.sag*(1-t*t*(3-2*t))}if(e.open&&r<e.deck){let t=Math.max(0,1-(e.deck-r)/e.open);return n?e.rise*6*t*(1-t)/e.open:e.rise*t*t*(3-2*t)}if(!e.landing){let t=r/e.deck,i=e.sag*Math.sin(Math.PI*t)**2;return n?-e.rise*6*t*(1-t)/e.deck-e.sag*Math.PI/e.deck*Math.sin(2*Math.PI*t):e.rise*(1-t*t*(3-2*t))-i}if(r<e.deck){let t=r/e.deck;if(e.half&&e.face!==`dirt`){let t=e.deck*.54,i=Math.max(0,1-(e.deck-r)/t);return n?e.rise*6*i*(1-i)/t:e.rise*i*i*(3-2*i)}return n?-e.sag*Math.PI/e.deck*Math.sin(2*Math.PI*t):e.rise-e.sag*Math.sin(Math.PI*t)**2}let i=e.flat??0,a=r-e.deck-i;if(a<0)return n?0:e.rise;let o=e.rise/(e.landing-i-(b2+3)/2),s=e.landing-i-a;return a<.77?n?-o*a/b2:e.rise-o*a*a/(2*b2):s<3?n?-o*s/3:o*s*s/6:n?-o:e.rise-o*(a-b2/2)}let le=C2(t,e=>[e.lip-e.ramp-3,e.lip+e.deck+e.landing+2]),ue=S2(e=>{for(let t of le(e))if(e>t.lip-t.ramp&&e<t.lip+t.deck+t.landing)return t}),de=C2(u,([e,t])=>[e-t/2,e+t/2]);function fe(e,t){let n=0;for(let r of de(e)){let i=r[0],a=r[1],o=r[2],s=(e-i)/a;Math.abs(s)<.5&&(n+=t?-o*Math.PI/a*Math.sin(2*Math.PI*s):o*Math.cos(Math.PI*s)**2)}for(let r of o){let i=(e-r)*Math.PI/E;Math.abs(i)<Math.PI&&(n+=t?-.135*Math.PI/E*Math.sin(i):.135*(1+Math.cos(i)))}return n}function pe(e,t){if(e<=S)return L(e,t);let n=ue(e);return oe(e,t)+(n?ce(n,e,t):fe(e,t))}let me=(e,t)=>1-F(t,t+1.5,Math.abs(e)),he=c.filter(e=>e.wall),ge=S2(e=>{let t=0;for(let n of he)e>n.from&&e<n.to&&(t=Math.max(t,F(n.from+3*(n.ease??16)/16,n.from+(n.ease??16),e)*(1-F(n.to-(n.ease??16),n.to-3*(n.ease??16)/16,e))));return t}),_e=C2(s,e=>[e.from-3,e.to+4]),ve=S2(e=>.034*Math.sin(e*.19+.6)*be(e)*_e(e).reduce((t,n)=>e<=n.from-3||e>=n.to+3?t:t*(1-F(n.from-3,n.from,e)*(1-F(n.to,n.to+3,e))),1));function ye(t,n){let r=0;for(let i of c){if(n<=i.from||n>=i.to)continue;let a=F(i.from,i.from+4.5,n)*(1-F(i.to-4.5,i.to,n));if(!a)continue;let o=1.2-t*i.side,s=Math.max(0,Math.min(o,4.3)),c=Math.max(0,o-4.3),l=i.lift*(s*s-1.44)-Math.min(.5,c*.5)*i.lift*14;if(r+=a*l,i.wall&&!e){let e=Math.max(0,2.1-t*i.side),a=4.4,o=Math.min(e,a),s=Math.min(1,Math.max(0,e-a)),c=.21*(o*o-3.1+2*a*s*(1-.5*s))*(1-F(5.4,9.4,e));r+=ge(n)*(c-l)}}let i=Math.max(-3,Math.min(3,t));return!ue(n)&&n>2&&(r+=i*ve(n)),r}function be(e){let t=F(1,4,e);for(let n of le(e))e>n.lip-n.ramp-3&&e<n.lip+n.deck+n.landing+2&&(t=Math.min(t,1-F(n.lip-n.ramp-3,n.lip-n.ramp-.5,e)*(1-F(n.lip+n.deck+n.landing,n.lip+n.deck+n.landing+2,e))));return t}let xe=S2(e=>{let t=0;for(let n of _e(e))e>n.from-2&&e<n.to+4&&(t=Math.max(t,F(n.from-2,n.from+4,e)*(1-F(n.to,n.to+4,e))));return 1.5+x+.7*t+e4(e-a)}),Se=e?.approach(O),Ce=S2(t=>{if(!e)return 0;let n=t-e.center;return 3.6*F(2,9,n)*(1-F(20,32,n))}),we=S2(t=>{if(!e)return 0;let n=Math.abs(t-e.center);return 12*(1-F(13,20,n))}),Te=S2(t=>{if(!e||!N)return 1/0;let n=Math.abs(A(t)),r=t<=N.from?N.from-t:t>=N.to?t-N.to:0,i=Math.abs(e.local(0,t<e.center?N.from:N.to).across)+r*Math.sin(e.angle);return Math.min(i,n>1e-6?.82/n:1/0)}),Ee=(e,t)=>xe(t)+(e<0?Ce(t):we(t)),et=(e,t,n=1)=>Math.abs(e)<=Ee(e,t)-.1?0:F(Ee(e,t)-.1,Ee(e,t)+1.2,Math.abs(e))*(n*.021*Math.sin(2.7*t+2.1*e)+n*.017*Math.sin(4.6*t-3.3*e+1.2)+.012*Math.sin(1.3*t+5.2*e+.4)+.02*Math.sin(.9*t-1.4*e)),tt=S2(e=>oe(e));function nt(t,n,r=1,i=!1){let o=ue(n),s=Math.abs(t),c=(1-F(p+.4,p+1.3,s))*(n<=S?1-F(S-.5,S,n):o&&o.face!==`dirt`?F(o.lip-o.ramp-.25,o.lip-o.ramp+.15,n)*(1-F(o.lip-.1,o.lip+.3,n)):0),l=o?.drop&&n>o.lip?0:o&&o.face!==`dirt`?F(o.lip-o.ramp,o.lip-o.ramp+.4,n):1,u=tt(n)+(ye(t,n)+et(t,n,r))*(1-c)-.02*c*l;if(o){let e=n-o.lip,r=1.25+2.8*F(p-.05,p+.35,s);o.drop&&(u+=se(o,e,!1)*(o.face===`dirt`?+(e>0):F(-6,-1,e))*(1-F(2.6,6,s)));let i=o.drop?o.face===`dirt`&&e<=0?ae(o,n,!1):0:(o.open||o.half)&&o.face!==`dirt`&&e<=0?0:o.face!==`dirt`&&e<=0?o.rise*F(-r,0,e)*Math.max(0,1+e/r)*.93:ce(o,n,!1),a=o.retained?.96*F(0,o.retained,e):0;u+=i*me(t,o.face===`dirt`?o.half??1.9:p+.3+a)}else n>S&&(u+=fe(n,!1)*(1-.55*F(2.2,4.5,s-(t<0?Ce(n):0))));n<-2&&S>-19&&(u-=1.15*F(1.9,5.2,s)*(1-F(-10,-2.5,n)));let d=s-3.4-e4(n-a);if(e&&e.near(t,n)){let r=Te(n);return t<0&&r<30&&(u+=(tt(e.center)-u)*F(r-3,r-.3,-t)),e.surface(t,n,tt(e.center),u,i)}return f?_?_(t,n,u):u:(d>0&&(u-=(t>0?.17:.085)*d*d/(d+3.5)-F(4,9,s)*(.34*Math.sin(.21*t+.13*n)+.2*Math.cos(.43*t-.29*n))),u)}let rt=(e,t)=>nt(e,t,1,!0),it=(t,n)=>e?.contains(t,n);function R(e,r){let i=Math.abs(e);if(r<=S)return i<=n&&r>=D?{face:`wood`,half:n,from:D,to:S}:void 0;for(let e of t)if(e.face!==`dirt`&&r>=e.lip-e.ramp&&r<=e.lip){let t=e.half??p;if(i<=t)return{face:e.face,half:t,from:e.lip-e.ramp,to:e.lip}}}let at=(e,t)=>R(e,t)?.face??(it(e,t)?`wood`:`dirt`),ot=(e,t)=>R(e,t)?pe(t,!1):nt(e,t),st=(e,t)=>R(e,t)?0:Math.min(1,Math.max(0,(Math.abs(e)-Ee(e,t))/1.15)),z=(e,t,n)=>R(e,t)?0:.34*Math.min(1,Math.max(0,(n-3)/4))*F(Ee(e,t)+.7,Ee(e,t)+2.3,Math.abs(e)),ct={dirt:1,wood:.94,metal:.92},lt=(t,n)=>f?t<0?Math.min(Te(n)-.3,Math.max(6.35,Ee(t,n))):e?.bare(t,n)?1/0:Math.max(6.35,e?we(n)+1.5:0):l.some(e=>e.side*t>0&&n>e.from&&n<e.to)?8.9:11.5,ut=(e,t)=>e.d+e.skew*t+.13*Math.sin(1.9*t+e.d)+.05*Math.sin(4.7*t+2*e.d),dt=1.22,ft=e=>{let t=Math.sin(e*127.1+31.7)*43758.5453;return t-Math.floor(t)},pt=e=>F(.35,.95,Math.sin(e*.31+1)+.6*Math.sin(e*.83+2.2))*be(e);function mt(e,t,n,r=1){if(n!==`dirt`){let e=n===`wood`?m:dt,r=n===`wood`?.0022:.0011,i=Math.floor(t/e),a=t-i*e,o=Math.min(1,a/.035);return r*(ft(i-1)*(1-o)+ft(i)*o)}let i=1/0;for(let e of C)i=Math.min(i,Math.abs(t-e+1.2));let a=F(1.4,3,i),o=r*F(Ee(e,t)-.3,Ee(e,t)+.9,Math.abs(e)),s=pt(t),c=0;for(let e of he)c=Math.max(c,F(e.from,e.from+5,t)*(1-F(e.to-5,e.to,t)));return a*(1-.65*c)*((.0027+.0013*s+.004*o)*(.4*Math.sin(4.31*t+1.7+e)+.33*Math.sin(6.87*t+.3)+.24*Math.sin(10.9*t+2.6-e)+.14*Math.sin(17.3*t+4.4))+(5e-4*s+.0022*o)*Math.sin(23*t+3*e))}return{row:v,pad:y,slim:b,approach:Se,folded:f!==0,...e?{wallRamp:e}:{},jumps:t,dropHeight:i,start:-15,drop:S,finish:a,gearing:1.6,lips:C,pace:w,deck:T,rollers:o,deckHalf:n,rampHalf:p,bends:s,heading:k,curve:A,local:j,nearby:ee,scaleAt:M,world:function(e,t){if(f)return O.world(e,t);let n=Math.max(-13,Math.min(13,e)),r=O.world(n,t);return{right:r.right+e-n,forward:r.forward}},bermAt:P,wallAt:ge,smooth:F,base:oe,platform:L,profile:pe,clear:be,tread:xe,apronWidth:Ce,floorWidth:we,inside:Te,soil:rt,built:R,material:at,ground:ot,tilt:function(e,t,n=1){if(R(e,t))return 0;let r=.8+1.15*ge(t);return Math.max(-r,Math.min(r,(nt(e+.12,t,n)-nt(e-.12,t,n))/.24))},loose:st,bog:z,hold:ct,rails:l,limit:lt,roots:d,rootAt:ut,plank:m,sheet:dt,rough:pt,ripple:mt,touch:function(e,r,i,a,o,s=1){let c=Math.cos(a)/Math.max(.3,M(e,r)),l=Math.sin(a),u=R(e,r),f=t=>{let n=r+t*c,i=e+t*l;return u?pe(n,!1):nt(i,n,s)},m=-o,h=o,g={gap:1/0,angle:0,on:u?.face??`dirt`,wall:!1},_=(e,t,n)=>{e<g.gap&&(g.gap=e,g.angle=t,g.on=n)},v=(e,t,n,a)=>{let s=(e-r)/c;Math.abs(s)>o+n+.02||_(Math.hypot(s,i-t)-o-n,Math.atan2(s,Math.max(1e-6,i-t)),a)};if(Math.abs(r-S)<1&&Math.abs(e)<=n){let e=pe(S,!1),t=(S-r)/c;t>=0?h=Math.min(h,t-1e-6):m=Math.max(m,t+1e-6),i>e?v(S,e,0,`wood`):t>-o-.02&&_(-t-o,-Math.PI/2,`wood`)}for(let n of t){if(Math.abs(r-n.lip)>1)continue;let t=(n.lip-r)/c;t>=0?h=Math.min(h,t-1e-6):m=Math.max(m,t+1e-6);let a=u||Math.abs(e)<=(n.half??p)?pe(n.lip,!1):rt(e,n.lip-1e-6);i>a&&v(n.lip,a,0,n.face)}if(!u)for(let t of d){let n=ut(t,e);Math.abs(n-r)<.6&&Math.abs(e)<3&&v(n,rt(e,n)+t.h-t.r,t.r,`dirt`)}let y=0,b=.004;for(let e=0;e<4;e++){let e=Math.max(m,y-b),t=Math.min(h,y+b),n=t>e?(f(t)-f(e))/(t-e):0;y=Math.min(h,Math.max(m,o*n/Math.hypot(1,n)))}let x=f(y),C=it(e+y*l,r+y*c);return u&&i<x+.02?g.wall=r<S-.4||r>S+1:_((i-x-Math.sqrt(Math.max(0,o*o-y*y)))*Math.sqrt(Math.max(0,o*o-y*y))/o,Math.asin(y/o),u?.face??(C?`wood`:`dirt`)),C||(g.gap-=mt(e,r,g.on,s)*Math.cos(g.angle)),g.gap<-.42&&(g.wall=!0),g}}}var n4=[[53,83,-1],[131,186,3.02],[241.28,264.72,-2.4],[279,298,.85],[346,375,-1.385]].map(([e,t,n])=>({from:e,to:t,radius:(t-e-4)/n,ease:4}));t4({wallRamp:new y2((n4[2].from+n4[2].to)/2,-n4[2].radius),finish:494,deckHalf:3.2,paceEnd:444,bearing:1,dropHeight:1.05,jumps:[{lip:35,half:1.05,ramp:4.5,rise:1.14,deck:6.7,sag:.3,landing:8,steepen:[.02,.16],face:`wood`},{lip:104,ramp:5.25,rise:1.42,deck:7.3,sag:.46,half:1.19,landing:9,steepen:[.04,.24],face:`wood`},{lip:201,ramp:5.1,rise:1.75,deck:6.9,flat:.7,sag:.6,half:1.22,landing:10.7,steepen:[.06,.37],face:`wood`},{lip:318,half:1.34,ramp:15,rise:3.75,deck:7.8,sag:1.55,landing:14.85,steepen:[.51,.61],face:`wood`,drop:!0},{lip:384,half:1.23,ramp:5.5,rise:1.18,deck:7.8,sag:.94,landing:10.4,steepen:[.07,.26],face:`wood`},{lip:427,half:1.35,retained:6.25,ramp:5.6,rise:2.2,deck:9.1,sag:1.92,landing:11.5,steepen:[.1,.54],face:`wood`}],bends:n4,rampHalf:1.52,plank:.21,berms:n4.map(({from:e,to:t,radius:n},r)=>r===2?{from:e-.4,to:t+.4,side:Math.sign(n),lift:0,wall:!0,ease:5}:{from:e-.4,to:t+.4,side:Math.sign(n),lift:.106}),rollers:[223.75],rails:[],swells:[],roots:[]}),Array.from({length:13},(e,t)=>{let n=(t-6)*.16;return{reach:.346*Math.sin(n),drop:.51+.346*Math.cos(n)}});var r4=[],i4=[],a4=[],o4=[[-60,.05],[-34,.03],[-20,-.02]],s4=[],c4=[],l4=[],u4=[],d4=3,f4=-11,p4=(e,t)=>{let n=o4[o4.length-1];e<=n[0]+1e-6&&(e=n[0]+.05),o4.push([e,t])},m4=(e,t,n)=>{let r=u4.find(t=>t.id===e);r?r.to=f4:u4.push({id:e,name:t,from:n,to:f4})};function h4(e,t,n,r,{turn:i=0,lift:a=.05,wall:o=0,cut:s=4.1,humps:c=[],pump:l=!1,bench:u=.3,gully:d=0,trench:f=0}={}){let p=f4;if(p4(p+Math.min(2,n*.25),r),f4+=n,p4(f4-Math.min(2,n*.25),r),i){let e=i*Math.PI/180,t=Math.min(4,n/4);i4.push({from:p,to:f4,radius:(n-t)/e,ease:t}),a4.push({from:p-.4,to:f4+(o?4.4:.4),side:Math.sign(i),lift:a,wall:!!o,ease:o||void 0,cut:s})}c4.push(...c.map(([e,t,n])=>[p+e,t,n])),l&&l4.push(...c.map(e=>p+e[0])),r4.push({from:p,to:f4,bench:u,gully:d,trench:f}),m4(e,t,p)}function g4(e,t,n,{step:r=0,kick:i=0,bench:a=.3,gully:o=0,trench:s=0,...c},l=n){let u=f4,d=f4+c.ramp,f=d+c.deck;if(s4.push({face:`dirt`,...c,lip:d}),p4(u+.3,n),i&&p4(d-2.8,n),p4(d,n+i),i&&p4(d+.6,n),r){let e=Math.min(1.2,c.deck/4),t=n+r/(c.deck-e);p4(d+e,t),p4(f-e,t)}p4(f,n),f4=f+c.landing,c.landing&&(p4(f+b2,n-c.steepen[0]),p4(f4-d4,l-c.steepen[1]),p4(f4,l)),r4.push({from:u,to:d-3.5,bench:a,gully:o,trench:s},{from:d-3.5,to:f4,bench:a,gully:o,trench:0}),m4(e,t,u)}var _4=-.045;h4(`K1`,`Rock summit and ridge`,17,-.32,{bench:.25}),h4(`K1`,`Rock summit and ridge`,26,-.03,{turn:-14,lift:.02}),g4(`K2`,`First hop`,_4,{ramp:3,rise:.5,deck:7,sag:.12,landing:9.6,steepen:[.05,.3],half:1.4}),h4(`K2`,`First hop`,12,_4,{turn:-24,lift:.05}),g4(`K3`,`Side hop`,_4,{ramp:3,rise:.55,deck:7,sag:.12,landing:8.6,steepen:[.05,.28],half:1.4}),h4(`K3`,`Side hop`,10,_4),g4(`K4`,`Boulder`,_4,{ramp:4.5,rise:1.35,deck:7.6,sag:.35,landing:11,steepen:[.05,.36]}),g4(`K5`,`Double one`,_4,{ramp:5.6,rise:1.95,deck:7.8,sag:1.1,landing:11.5,steepen:[.08,.46]}),h4(`K6`,`Roller`,17,_4,{humps:[[8,15,.75]],pump:!0}),g4(`K7`,`Double two`,_4,{ramp:6,rise:2.1,deck:8.2,sag:1.4,landing:11.5,steepen:[.1,.54],step:.45,half:1.9}),h4(`K8`,`Long left berm`,24,-.05,{turn:-45,lift:.1}),h4(`K9`,`Timber kicker`,8,_4),g4(`K9`,`Timber kicker`,_4,{ramp:5.4,rise:2.2,deck:9.4,sag:0,open:3.6,landing:13,steepen:[.12,.56],face:`wood`}),h4(`K10`,`Trench`,9,_4,{trench:.5}),g4(`K10`,`Dirt lip`,_4,{ramp:4.8,rise:1.4,deck:9.2,sag:.75,landing:12.5,steepen:[.06,.4],trench:.4}),h4(`K11`,`Right bowl`,37,-.02,{turn:160,wall:6}),h4(`K12`,`Fence line`,14,-.05,{bench:.45}),g4(`K12`,`Fence line`,_4,{ramp:4.2,rise:.95,deck:7.6,sag:.5,landing:8.4,steepen:[.04,.28],half:1.9,bench:.5}),g4(`K13`,`Fence jump`,_4,{ramp:4.8,rise:1.55,deck:8.6,sag:.85,landing:12.5,steepen:[.08,.46],half:1.9,bench:.5}),h4(`K14`,`Crest and right berm`,14,_4,{humps:[[7,13,.55]],bench:.5}),h4(`K14`,`Crest and right berm`,16,-.07,{turn:42,lift:.1,bench:.5}),h4(`K15`,`Descent`,20,-.15),h4(`K15`,`Low left berm`,32,-.02,{turn:-142,wall:6,cut:1.6}),h4(`K16`,`Platform`,15,-.05,{bench:.5}),g4(`K16`,`Platform`,-.02,{ramp:4,rise:.6,deck:3.4,sag:.45,landing:0,steepen:[0,0],step:.6,bench:.6}),g4(`K16`,`Platform`,-.04,{ramp:8.6,rise:2.5,deck:5.4,sag:.5,landing:15.5,steepen:[.28,.66],face:`wood`,drop:!0,kick:.17,bench:.6},-.02),h4(`K17`,`Gully`,11,.02,{bench:.2,gully:.6}),g4(`K17`,`Step-up`,.02,{ramp:5,rise:1.55,deck:4.6,sag:.6,landing:10.5,steepen:[.05,.34],step:.9,bench:.4,gully:.45},.03),h4(`K18`,`Ledge`,23,.02,{turn:66,lift:.05,bench:.85}),h4(`K18`,`Ledge`,8,-.02,{bench:.85}),g4(`K19`,`Rock drop`,-.03,{ramp:9,rise:2.2,deck:4.8,sag:.5,landing:13,steepen:[.28,.44],drop:!0,half:1.6,bench:.7,gully:.1},-.24),h4(`K19`,`Chute`,14,-.32,{gully:.5,trench:.3}),h4(`K20`,`Rock berm`,23,-.01,{turn:-81,wall:6}),h4(`K20`,`Rock berm`,9.5,-.02,{bench:.5}),g4(`K20`,`Step-up exit`,.05,{ramp:4.6,rise:1.05,deck:3.2,sag:.25,landing:11,steepen:[.03,.24],step:.5,bench:.7},-.03),h4(`K21`,`Hillside`,19,-.05,{turn:70,lift:.09,bench:.6}),h4(`K21`,`Hillside`,4,_4,{bench:.7}),g4(`K21`,`Step-down`,_4,{ramp:4.2,rise:1.1,deck:6.2,sag:.4,landing:9,steepen:[.06,.32],step:-.6,bench:.7}),h4(`K22`,`Climbing rollers`,26,.02,{humps:[[8,11,.45],[19,11,.45]],pump:!0,bench:.6}),h4(`K23`,`Right hairpin`,39,-.02,{turn:180,wall:6,cut:3}),h4(`K24`,`Left turn`,9,-.07,{humps:[[4.5,9,.25]],pump:!0,bench:.5}),h4(`K24`,`Left turn`,20,-.05,{turn:-60,lift:.17}),h4(`K24`,`Chute`,11,-.16,{gully:.5,trench:.35}),g4(`K25`,`Small double`,-.09,{ramp:3.2,rise:.45,deck:5.8,sag:.3,landing:7.8,steepen:[.05,.24],gully:.4,half:1.5}),g4(`K26`,`Chute jump`,-.1,{ramp:3.4,rise:.95,deck:9,sag:.6,landing:13.5,steepen:[.08,.42],gully:.4}),h4(`K27`,`Left turn`,24,-.03,{turn:-86,wall:6,cut:2}),h4(`K28`,`Steep straight`,10,-.14,{bench:.5,gully:.1}),h4(`K28`,`Steep straight`,22,-.34,{bench:.5,gully:.2}),h4(`K28`,`Trench`,9,-.06,{gully:.3,trench:1}),g4(`K28`,`Big one`,_4,{ramp:6.6,rise:2.6,deck:8.8,sag:1.6,landing:16.5,steepen:[.12,.58],gully:.3,trench:.7}),h4(`K29`,`Trench two`,5,-.02,{gully:.3,trench:.9}),g4(`K29`,`Long lander`,_4,{ramp:5.4,rise:1.8,deck:7.8,sag:.8,landing:14,steepen:[.06,.4],gully:.25,trench:.6},-.12),h4(`K30`,`Fast descent`,26,-.14,{turn:20,lift:.04,bench:.4,gully:.2,trench:.45}),h4(`K31`,`Rollers`,32,_4,{humps:[[7,11,.5],[18,11,.5]],pump:!0,bench:.6}),g4(`K32`,`Step-down`,_4,{ramp:4.2,rise:1.05,deck:10,sag:.3,landing:13,steepen:[.08,.38],step:-.9,bench:.6}),h4(`K33`,`Traverse`,16,_4,{bench:.6,trench:.35}),g4(`K33`,`Steep lip`,_4,{ramp:3.9,rise:1.25,deck:8.6,sag:.8,landing:12,steepen:[.04,.34],step:.25,bench:.6,trench:.4}),h4(`K34`,`Shoulder roll`,20,_4,{humps:[[10,20,1.1]],bench:.5}),h4(`K34`,`Shoulder roll`,18,-.06,{turn:15,lift:.05,bench:.5}),g4(`K35`,`Cliff drop`,-.05,{ramp:9,rise:2.5,deck:6.6,sag:.4,landing:13,steepen:[.26,.46],drop:!0,half:1.9,bench:.45},-.08),h4(`K36`,`Run-out`,10,-.05);var v4=Math.round(f4);p4(v4+30,-.03);var y4=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},b4=(e,t,n,r=3)=>y4(e-r,e+r,n)*(1-y4(t-r,t+r,n)),x4=e=>s4.find(t=>{let n=u4.find(t=>t.id===e);return t.lip>n.from&&t.lip<n.to}),S4=[x4(`K4`),x4(`K19`),x4(`K35`)],C4=[`K5`,`K7`,`K12`,`K13`,`K28`,`K29`].map(x4),w4=.9,T4=-60,E4=.5,e3;function t3(){let e=Math.ceil((v4+140-T4)/E4),t=Array.from({length:5},()=>new Float32Array(e+1));for(let n=0;n<=e;n++){let e=T4+n*E4,r=0,i=0,a=0,o=0;for(let t of r4){let n=b4(t.from,t.to,e);r+=n*t.bench,i+=n*t.gully,a+=n*t.trench}for(let t of a4)o=Math.max(o,y4(t.from-2,t.from+6,e)*(1-y4(t.to-6,t.to+2,e))*(t.wall?.8:0));t[0][n]=(i+r)*(1-o),t[1][n]=(i-.75*r)*(1-o),t[2][n]=a*(1-o);for(let r of a4)if(r.wall){let i=r.side>0?3:4;t[i][n]=Math.max(t[i][n],r.cut*y4(r.from-11,r.from+6,e)*(1-y4(r.to-6,r.to+11,e)))}}return t}function n3(e,t,n){let r=Math.max(0,e-2.3),i=r*r/(r+.7),a=t<0?30:24;return t*a*(1-Math.exp(-i/a))*(1-y4(42,85,e))+n*y4(3.3,7.3,e)*(1-y4(20,56,e))}function r3(e,t){let n=Math.abs(e);if(n<1.35)return 0;e3??=t3();let r=Math.min(e3[0].length-1.001,Math.max(0,(t-T4)/E4)),i=Math.floor(r),a=r-i,o=+(e>0),s=e=>e[i]+(e[i+1]-e[i])*a;return s(e3[2])*y4(1.4,2.15,n)*(1-y4(10,24,n))+n3(n,s(e3[o]),s(e3[3+o]))}Object.assign(t4({finish:v4,bearing:-Math.PI/2+28*Math.PI/180,dropHeight:0,jumps:s4,bends:i4,berms:a4,rollers:[],swells:c4,rampHalf:1.45,plank:.19,rails:[],roots:[],top:-59,marks:o4,row:.24,pad:null,slim:function(e){let t=0,n=0,r=0;for(let i of s4)if(t=Math.max(t,y4(i.lip-i.ramp-6,i.lip-i.ramp-1,e)*(1-y4(i.lip+i.deck+i.landing,i.lip+i.deck+i.landing+5,e))),C4.includes(i)){let t=i.lip+i.deck;r=Math.max(r,b4(i.lip-i.ramp*.7,i.lip+2.3,e,.8),b4(t-2.3,t+4.5,e,.8))}else i.face===`dirt`&&i!==S4[0]&&i.landing&&(n=Math.max(n,y4(i.lip+.2,i.lip+.9,e)*(1-y4(i.lip+i.deck-1.1,i.lip+i.deck-.3,e))));for(let n of l4)t=Math.max(t,.7*b4(n-6,n+6,e,2));for(let n of i4)t=Math.max(t,(a4[i4.indexOf(n)].lift>.05||a4[i4.indexOf(n)].wall?.8:0)*y4(n.from-3,n.from+3,e)*(1-y4(n.to-2,n.to+4,e)));let i=0;for(let t of r4)t.trench&&(i=Math.max(i,t.trench*b4(t.from,t.to,e,1.5)));return n=Math.max(n,y4(v4-9,v4-4,e)),(1-r)*Math.max(2.65-1.15*t-1.5*Math.min(1,i*1.6),4.6*n+w4+8*y4(v4-2,v4+6,e))-r*.5},firm:w4,lay:(e,t,n)=>n+r3(e,t)}),{rollers:l4});var{folded:i3,wallRamp:a3,approach:o3,start:s3,drop:c3,finish:l3,gearing:u3,lips:d3,pace:f3,deck:p3,deckHalf:m3,rampHalf:h3,heading:g3,curve:_3,local:v3,nearby:y3,scaleAt:b3,world:x3,bermAt:S3,wallAt:C3,smooth:w3,base:T3,platform:E3,profile:e6,clear:t6,tread:n6,apronWidth:r6,floorWidth:i6,inside:a6,soil:o6,built:s6,material:c6,ground:l6,tilt:u6,loose:d6,bog:f6,hold:p6,limit:m6,rootAt:h6,plank:g6,sheet:_6,rough:v6,ripple:y6,touch:b6,row:x6,pad:S6,slim:C6}=t4({finish:227,dropHeight:.9,jumps:x2,rollers:[44.2,53,154.1,162.9],bends:[{from:3,to:16,radius:-36,ease:4},{from:57.3,to:75.3,radius:32,ease:4.5},{from:103.2,to:121.7,radius:-34,ease:4.5},{from:168.2,to:184.7,radius:34,ease:4.5}],berms:[{from:2.5,to:17,side:-1,lift:.034},{from:57.1,to:75.6,side:1,lift:.07},{from:103.2,to:122.2,side:-1,lift:.055},{from:167.7,to:185.2,side:1,lift:.045}],rails:[{side:1,out:9.4,from:-7,to:19.4},{side:-1,out:9.4,from:54.1,to:78.1},{side:1,out:9.4,from:100.7,to:124.7},{side:-1,out:9.4,from:165.7,to:187.3}],swells:[[6.6,6,.06],[12.6,6,-.065],[58,.95,.014],[58.95,.95,.02],[59.9,.95,.02],[60.85,.95,.014],[65.7,6.2,-.07],[72.4,5.6,.04],[106.3,6,.065],[112.5,6.4,-.085],[118.7,6,.06],[168.7,1,.015],[169.7,1,.021],[170.7,1,.016],[175.3,6,-.07],[181.4,6,.06],[220.4,5.6,.055],[225.6,4.8,-.04]],roots:[{d:107.9,skew:.22,h:.02,r:.045},{d:112.8,skew:-.3,h:.026,r:.055},{d:113.7,skew:-.12,h:.018,r:.04},{d:177.7,skew:.35,h:.022,r:.05}]}),w6={wheelbase:1.09,rake:21,grip:.76,roll:.0095,light:1,front:.034,rear:.052,rim:.011,fork:1,stroke:.1,firm:1,hop:1,pump:1,bite:1,onlyRear:!1,travel:.075,spring:330,squash:35,rebound:26},T6=13/19,E6=Math.cos(T6),eb=Math.sin(T6);function tb(e,t){if(t<=33)return{x:e,d:t};let n=19-e,r=t-33,i=r*E6-n*eb;return i>0?{x:19-n*E6-r*eb,d:46+i}:{x:19-Math.hypot(n,r),d:33+19*Math.atan2(r,n)}}function nb(e){return e<=0?0:e>=1?1:e*e*(3-2*e)}function rb(e,t){let n=Math.max(0,2.4-Math.max(-3.5,e)),r=2*Math.PI/13,i=t-(1-function(e,t){return t>33&&t<46?1-e/19:1}(e,t))*Math.sin(r*(t-33))/r;return .068*n*n*nb((i-29.5)/7)*nb((51-i)/12)}var ib=1/120,ab=[16,56],ob=e=>0,sb=9.81,cb=1.8,lb=4.5,ub=e=>e+7.63,db=5.3,fb=(e,t,n)=>Math.min(n,Math.max(t,e)),pb=w6,{wheelbase:mb,grip:hb,rim:gb,light:_b}=pb;Math.cos(pb.rake*Math.PI/180);var vb=[35,45];function yb(e,t){if(e<-1){let n=fb((-1-e)/13,0,1);return t?-2.35*6*n*(1-n)/13:2.35*n*n*(3-2*n)}for(let n of vb){let r=(e-n)*Math.PI/5;if(Math.abs(r)<Math.PI)return t?-.168*Math.PI/5*Math.sin(r):.168*(1+Math.cos(r))}for(let n of ab){let r=e-n,i=ub(n)-n;if(r<-4.5||r>i+db)continue;if(r<=0){let e=1+r/lb;return t?2*cb*e/lb:cb*e*e}if(r<i)return t?0:cb;let a=r-i,o=2.4,s=cb/3.5999999999999996;if(a<1)return t?-.5000000000000001*a:cb-s*a*a/2;let c=db-a;return c<o?t?-.5000000000000001*c/o:s*c*c/(2*o):t?-.5000000000000001:cb-s*(a-.5)}return 0}var bb=e=>yb(e,!1);new H(1,0,0),new H(0,1,0),new V;var xb=new H(14,12,88).clone().normalize();Math.atan2(xb.y,xb.z),Math.asin(xb.x),new H,new V,new H,new H,new H(-1,0,0),new V,new V,new U,new U;var Sb=T0(599);new H,new U,new U,hn.smoothstep;function Cb(e){let t=G.bar.wind,n=G.bar.catch,r=1-(t+n)/2;return(e<t?e*e/(2*t):e>1-n?r-(1-e)**2/(2*n):e-t/2)/r}var wb=e=>2*Math.PI*Math.sign(e)*Cb(Math.abs(e));new V,[-1,1].map(e=>new H(e*uv.x,uv.y,uv.z)),new H,new H,new V,new H(0,1,0),new U().makeScale(-1,1,1),new H,new H,new H,new H,new H,new H,new H,new H;var Tb=uv.clone().addScaledVector(dv,72).sub(Sb);Tb.dot(C0)/1e3-.019,.015+Tb.addScaledVector(C0,-Tb.dot(C0)).length()/1e3,new V().setFromAxisAngle(new H(1,0,0),-b0),x0.clone().lerp(tv,.5),T0(599),new V,new V,new H,new H(.001,.001,.001),new H,new H(1,1,1);var Eb=(e=0,t=0,n=0)=>new H(e,t,n);[sv.clone().lerp(av,.5),sv.clone().lerp(av,.4).lerp(rv,.45),ov.clone().lerp(rv,.5).lerp(tv,.5),...[0,1,2,3].map(e=>[.4,tv.clone().add(Eb(0,280*Math.cos(e*Math.PI/2),280*Math.sin(e*Math.PI/2)))])],[uv.clone().multiply(Eb(-1,1,1)),uv.clone(),T0(470),w0(-64,180,-34),w0(64,180,-34),...[0,1,2,3].map(e=>[.4125,x0.clone().add(Eb(0,280*Math.cos(e*Math.PI/2),280*Math.sin(e*Math.PI/2)))])],new U,new U,Eb();function e8(e,t,n){let r=Math.max(0,Math.abs(e)-e4(t-76)),i=hn.smoothstep(r,2.42,4.95),a=hn.smoothstep(r,2.36,2.79)*(1-hn.smoothstep(r,2.73,3.54)),o=.085+.043*Math.sin(t*1.1+e*2)+.026*Math.cos(t*4.6-e*7)+.018*Math.cos(t*11.7+e*13),s=(n||!1)&&(t<0||n&&t>29.5&&t<51),c=ob(t),l=s&&t>0?rb(e,t):bb(t),u=s?hn.smoothstep(r,3.55,7):i;return a*o+c+(l-c)*(1-u)+i*(-.09+.043*Math.sin(t*1.4+e*2)+hn.smoothstep(r,4,22)*(.76*Math.sin(.28*e+.16*t)+.38*Math.cos(e*.57-t*.36)))}new U,new U,new H,new H,new H,new H,new H,new H,new V,new H(1,0,0),hn.smoothstep;var t8=new V().setFromAxisAngle(new H(1,0,0),-b0);T0(599).sub(x0.clone().lerp(tv,.5)).multiplyScalar(.001).applyQuaternion(t8),C0.clone().applyQuaternion(t8),new V,new H,new H,hn.smoothstep,new H,new H,new H,new H,new H,new H,new H,new H,new H,new H,new H,new yn,new V,new V,new V,new H(0,1,0),new H,new H,new H,new V,new V,new V,new V,new V,new H(0,1,0);var K=()=>new H,n8=K(),r8=K(),i8=K(),a8=K(),o8=K(),q=K(),s8=K(),c8=K(),l8=K(),u8=new U,d8=new V,f8=new V;function p8(e,t,n,r){return{p:e.clone(),old:e.clone(),v:K().subVectors(e,t).divideScalar(ib),mass:n,w:1/n,r,floor:K(),normal:K(),free:new H(0,1e9),hit:!1,caught:0,struck:0,hold:1,below:!1,edge:!1,had:0}}var m8=(e,t,n,r=0)=>({a:e,b:t,r:n,start:r}),h8=K(),g8=K(),_8=K(),v8=K(),y8=(e,t,n)=>{let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)};function b8(e,t){return Math.max(t,Math.min(1,e))}function x8(e,t,n,r,i){let[a,o]=e,{a:s,b:c}=a,{a:l,b:u}=o;h8.subVectors(c.p,s.p),g8.subVectors(u.p,l.p),_8.subVectors(s.p,l.p);let d=h8.lengthSq(),f=g8.lengthSq(),p=h8.dot(g8),m=h8.dot(_8),h=g8.dot(_8),g=d*f-p*p,_=g>1e-12?b8((p*h-f*m)/g,a.start):a.start,v=f>1e-12?(p*_+h)/f:o.start;(v<o.start||v>1||f<=1e-12)&&(v=b8(v,o.start),d>1e-12&&(_=b8((p*v-m)/d,a.start))),v8.copy(_8).addScaledVector(h8,_).addScaledVector(g8,-v);let y=a.r+o.r;if(t){let t=y-v8.length();i&&(e[2]=Math.max(0,t)),e[3]=Math.max(e[2]*n,t-r);return}if(y-=e[3],v8.lengthSq()>=y*y)return;let b=v8.length();b<1e-8&&(v8.lerpVectors(s.old,c.old,_).sub(_8.lerpVectors(l.old,u.old,v)),v8.lengthSq()<1e-12&&v8.crossVectors(h8,g8),v8.lengthSq()<1e-12&&v8.set(1,0,0));let x=s.w*(1-_),S=c.w*_,C=l.w*(1-v),w=u.w*v;v8.setLength((y-b)/(x*(1-_)+S*_+C*(1-v)+w*v)),s.p.addScaledVector(v8,x),c.p.addScaledVector(v8,S),l.p.addScaledVector(v8,-C),u.p.addScaledVector(v8,-w)}function S8({a:e,b:t,least:n,most:r}){let i=r8.subVectors(t.p,e.p).length();i<1e-8||i>=n&&i<=r||(r8.multiplyScalar((1-(i<n?n:r)/i)/(e.w+t.w)),e.p.addScaledVector(r8,e.w),t.p.addScaledVector(r8,-t.w))}function C8(e,t,n,r,i,a){let o=i8.subVectors(n.p,e.p).normalize();r.addScaledVector(o,-o.dot(r));let s=y8(r.lengthSq(),.05,.3);r.normalize();let c=r8.subVectors(t.p,e.p).dot(r);if(i-=(1-s)*.4,i+=a(Math.min(0,c-i)),c>=i)return;let l=(i-c)/(t.w+.25*(e.w+n.w));t.p.addScaledVector(r,l*t.w),e.p.addScaledVector(r,-.5*l*e.w),n.p.addScaledVector(r,-.5*l*n.w)}function w8(e,t,n){return t.normalize(),n.addScaledVector(t,-n.dot(t)).normalize(),e.setFromRotationMatrix(u8.makeBasis(n,t,o8.crossVectors(n,t)))}function T8(e,t,n,r){let i=e.angleTo(t);i<1e-6||(a8.crossVectors(e,t).lengthSq()<1e-8&&a8.set(1,0,0),e.applyQuaternion(d8.setFromAxisAngle(a8.normalize(),Math.min(i*n,r))).normalize())}function E8(e,t,n){t.sub(e).setLength(n).add(e)}function ex(e,t,n,r,i,a){let o=r8.subVectors(t.p,e.p).dot(n),s=a(o<r?o-r:o>i?o-i:0);s<0?r+=s:i+=s;let c=(Math.max(r,Math.min(i,o))-o)/(e.w+t.w);e.p.addScaledVector(n,-c*e.w),t.p.addScaledVector(n,c*t.w)}var tx=new yn,nx=K(),rx=K(),ix=new H;function ax(e,t,n){let r=0,i=0,a=0,o=0,s=0,c=0;for(let n of e){let{x:e,y:l,z:u}=nx.subVectors(n.p,t),d=n.mass;r+=d*(l*l+u*u),i+=d*(e*e+u*u),a+=d*(e*e+l*l),o-=d*e*l,s-=d*e*u,c-=d*l*u}return n.applyMatrix3(tx.set(r,o,s,o,i,c,s,c,a).invert())}function ox(e,t,n){let r=0;for(let i of e)r+=i.mass*nx.subVectors(i.p,t).cross(n).lengthSq();return r}var sx=e=>new H(0,Math.cos(e),-Math.sin(e)),cx=.3,lx={arm:[-1,1].map(e=>new H(.4*e,-.72,-.57).normalize()),elbow:1.3,leg:[-1,1].map(e=>new H(.14*e,-.62,-.77).normalize()),knee:1.35,back:new V().setFromAxisAngle(new H(1,0,0),-.3)},ux=new V,dx=new V,fx=K(),px=K(),mx=K(),hx=K(),gx=K(),_x=K(),vx=K(),yx=K(),bx=K(),xx=K(),Sx=K(),Cx=K(),wx=K(),Tx=new V,Ex=[-1,1].map(e=>({along:new H(.31*e,-.91,-.27).normalize(),palm:new H(-.94*e,-.34,.06)})),e5=new V().setFromRotationMatrix(new U().makeBasis(new H(1),new H(0,-.105,-.115).normalize(),new H(1).cross(new H(0,-.105,-.115).normalize()))).invert();function t5(e,t,n,r){e.applyQuaternion(Tx.setFromUnitVectors(t,n)),e.addScaledVector(n,-e.dot(n)).normalize(),wx.crossVectors(r,n);let i=y8(wx.length(),.12,.4);return wx.dot(e)<0&&wx.addScaledVector(e,-wx.dot(e)),e.multiplyScalar(1-i),i&&e.addScaledVector(wx.normalize(),i),e.addScaledVector(r,-e.dot(r)).normalize()}var n5=Math.atan2(.115,.105),r5=K(),i5=new V(1,0,0,0),a5=new xr,o5=new V,s5=new V,c5=K(),l5=K(),u5=K(),d5=K(),f5=K(),J=K(),p5=new V,m5=new V,h5=class{bend=0;rate=0;live=!1;palm=K()},g5=(e,t,n)=>{let r=n.x-t.x,i=n.y-t.y,a=n.z-t.z,o=Math.max(0,Math.min(1,((e.x-t.x)*r+(e.y-t.y)*i+(e.z-t.z)*a)/(r*r+i*i+a*a+1e-9)));return Math.hypot(e.x-t.x-o*r,e.y-t.y-o*i,e.z-t.z-o*a)},_5=(e,t,n)=>Object.fromEntries(Object.keys(e).map(r=>[r,e[r]+(t[r]-e[r])*n])),v5=class{ground;boundary;bank;pose=new C9;palms=[K(),K()];get hands(){return this.limbs.map(e=>e.palm)}previousPalms=[K(),K()];parts=[];links=[];over=!1;thighs=[];contacts=[];hull=[];limbs;spine;reflex;limp=!1;broken=0;folded=[];get foot(){return this.limp?_5(G.muscle.tendons.foot,G.muscle.foot,this.broken):G.muscle.foot}get bends(){return this.limp?_5(G.muscle.tendons.wrist,{up:G.arms.up,down:G.arms.down},this.broken):G.arms}calmed=0;age=0;quiet=0;drawn=[0,1].map(()=>[K(),K(),K(),K(),K()]);fresh=!0;wrists=[new h5,new h5];turns=[0,1].map(()=>({normal:K(),was:K(),curl:0,curlWas:0}));gaze=new V;skull=[new V,new V];nape=K();kept={arm:[K(),K()],elbow:[0,0],leg:[K(),K()],knee:[0,0],neck:K(),back:new V};clock=0;beside=0;strength=1;blow=0;arms=1;lain=0;legs=1;high=!1;chin=0;spare=[];room=1;fastest=1/0;tops=[];shins=[];chestBind=new V;pelvisBind=new V;velocity=K();get asleep(){return this.quiet>.24}constructor(e,t,n,r,i,a,o){this.ground=i,this.boundary=a,this.bank=o,this.pose.blend(e,e,0),this.gaze.copy(e.chestTurn).invert().multiply(e.headTurn);let s=(e,t,n,r)=>{let i=p8(e,t,n,r);return this.parts.push(i),i},c=(e,t,n=e.p.distanceTo(t.p),r=n)=>this.links.push({a:e,b:t,min:n,max:r,low:0,high:0,least:n,most:r}),l=(n,r,i)=>s(e[n],t[n],r,i),u=l(`pelvis`,8,.129),d=l(`waist`,8,.126),f=l(`chest`,11,.159),p=l(`neck`,4,.103),m=l(`head`,5.5,.161);this.spine={pelvis:u,waist:d,chest:f,neck:p,head:m},c(u,d,_9.back),c(d,f,_9.back),c(f,p,_9.back),c(p,m,_9.neck),c(u,f,.288,.33),c(d,p,.294,.33),c(u,p,.453,.495),c(f,m,.263,.29),c(d,m,.389,.455),this.limbs=[0,1].map(n=>{let r=(r,i,a)=>s(e[r][n],t[r][n],i,a),i=r(`shoulders`,2.2,.087),a=r(`elbows`,1.45,.055),o=r(`wrists`,.55,.048),l=e=>K().subVectors(e.wrists[n],e.elbows[n]).setLength(.092).add(e.wrists[n]),h=s(l(e),l(t),.42,.053);this.palms[n].copy(h.p),this.previousPalms[n].copy(h.p),c(o,h),c(a,h,.342,.367);let g=r(`hips`,4.4,.103),_=r(`knees`,5.6,.077),v=r(`ankles`,2.4,.073),y=r(`balls`,.86,.046);c(i,p),c(i,f),c(i,d),c(g,u,_9.hip),c(g,d),c(g,f),c(g,i,.352,.545),c(i,a,_9.upperArm),c(a,o,_9.forearm),c(g,_,_9.thigh),c(_,v,_9.shin),c(v,y,_9.foot),c(i,o,.196,.619),c(g,v,.276,.878),this.folded.push(...this.links.slice(-2).map(e=>({k:e,min:e.min}))),c(_,y,.455,.588),c(d,_,.314,G.muscle.straight[1]),this.thighs.push(this.links[this.links.length-1]);for(let e of[a,o,h,_,v,y])for(let t of[m,f,d,u])c(e,t,e.r+t.r,1/0);return c(_,o,.14,1/0),c(_,h,.14,1/0),{shoulder:i,elbow:a,wrist:o,palm:h,hip:g,knee:_,ankle:v,toe:y}});let[h,g]=this.limbs;w8(this.chestBind,i8.subVectors(p.p,d.p),q.subVectors(g.shoulder.p,h.shoulder.p)).invert().multiply(e.chestTurn),w8(this.pelvisBind,i8.subVectors(d.p,u.p),q.subVectors(g.hip.p,h.hip.p)).invert().multiply(e.pelvisTurn),c(h.shoulder,g.shoulder),c(h.hip,g.hip),c(h.shoulder,g.hip,.475,.635),c(g.shoulder,h.hip,.475,.635);for(let e of[h.knee,h.ankle,h.toe,h.wrist,h.elbow])for(let t of[g.knee,g.ankle,g.toe,g.wrist,g.elbow])c(e,t,e.r+t.r,1/0);let _=[m8(u,d,.143),m8(d,f,.158),m8(f,p,.132)],v=m8(h.shoulder,g.shoulder,.092),y=m8(h.hip,g.hip,.108),b=m8(m,m,.166),x=(e,t)=>{for(let n of e)for(let e of t)this.contacts.push([n,e,0,0])},S=this.limbs.map(({shoulder:e,elbow:t,wrist:n,palm:r,hip:i,knee:a,ankle:o,toe:s})=>{let c=m8(e,t,.073),l=[m8(t,n,.059),m8(n,r,.055)],u=m8(i,a,.094),d=[m8(a,o,.079),m8(o,s,.068)];x(l,[..._,v,y,b]),x([{...c,start:.38}],[..._,y,b]),x(d,[..._,v,b]),x([{...u,start:.4}],[_[1],_[2],v,b]);let f=[c,...l],p=[u,...d];return x(f,p),{arm:f,leg:p}});x([...S[0].arm,...S[0].leg],[...S[1].arm,...S[1].leg]),this.hull.push(m8(u,d,.19),m8(d,f,.204),m8(f,p,.174),m8(h.shoulder,g.shoulder,.122),m8(h.hip,g.hip,.14),m8(m,m,.213));for(let{shoulder:e,elbow:t,wrist:n,palm:r,hip:i,knee:a,ankle:o,toe:s}of this.limbs)this.hull.push(m8(e,t,.092),m8(t,n,.075),m8(n,r,.086),m8(i,a,.13),m8(a,o,.128),m8(o,s,.125));this.mean(`p`,c8),this.mean(`v`,l8),n??=l8.clone();for(let e of this.parts)e.v.sub(l8).clampLength(0,4).multiplyScalar(.78),e.v.add(r8.subVectors(e.p,c8).cross(r).negate());this.mean(`v`,l8).sub(n);for(let e of this.parts)e.v.sub(l8);this.velocity.copy(n),this.grip()}views(){let{pelvis:e,waist:t,neck:n}=this.spine,[r,i]=this.limbs;w8(ux,i8.subVectors(n.p,t.p),q.subVectors(i.shoulder.p,r.shoulder.p)),w8(dx,i8.subVectors(t.p,e.p),q.subVectors(i.hip.p,r.hip.p))}leans=0;sunk=0;away;hangs=0;sags=0;borne=0;get aloft(){let{pelvis:e,chest:t}=this.spine,[n,r]=this.limbs,i=e=>e.p.y-e.floor.y-e.r,a=Math.min(...[e,n.hip,r.hip].map(i));if(a<.05||i(t)>.1||i(n.knee)>.05||i(r.knee)>.05)return a;let o=t=>Math.hypot(t.p.x-e.p.x,t.p.z-e.p.z),s=o(t),c=s/Math.max(.1,s+(o(n.knee)+o(r.knee))/2),l=i=>i(t)+c*((i(n.knee)+i(r.knee))/2-i(t))-e.floor.y;return a-Math.max(0,l(e=>e.p.y-e.r))*y8(l(e=>e.floor.y),.01,.03)}get perched(){return this.aloft>.115}whirls(e){let t=0,n=0,r=0,i=0,a=0,o=0,s=0;for(let{p:e,v:o,mass:s}of this.parts)t+=s,n+=s*e.x,r+=s*e.z,i+=s*o.x,a+=s*o.z;n/=t,r/=t,i/=t,a/=t;for(let{p:e,v:t,mass:c}of this.parts){let l=e.x-n,u=e.z-r;o+=c*(u*(t.x-i)-l*(t.z-a)),s+=c*(l*l+u*u)}if(e!==void 0&&s>1e-6){let t=G.muscle.sinks.whirls*(o-e)/s;for(let{p:e,v:i}of this.parts)i.x-=t*(e.z-r),i.z+=t*(e.x-n)}return o}tried=0;slump(e){let{sinks:t}=G.muscle,{pelvis:n,waist:r,chest:i,neck:a,head:o}=this.spine,[s,c]=this.limbs,l=[n,r,s.hip,c.hip],u=[s,c].flatMap(e=>[e.knee,e.ankle,e.toe]),d=this.aloft,f=this.borne>0||l.some(e=>e.struck>.2),p=f&&[n,r].every(e=>e.struck<.2)&&this.strength<t.tired[0]?t.legs:f?t.over:t.least+Math.min(t.settles[2],t.settles[1]*Math.max(0,this.tried-t.settles[0])),m=y8(d,p,p+.03),h=m*(1-y8(this.strength,t.tired[0],t.tired[1])),g=this.sags=f&&this.away?m:h;this.hangs=f&&m>.2&&(g>.2||this.mean(`v`,l8).lengthSq()<.09)?.25:Math.max(0,this.hangs-e);for(let e of this.limbs)for(let n of[e.elbow,e.wrist,e.palm,e.knee,e.ankle,e.toe])n.hold=1-(1-t.slips)*g;if(!g){(d<=0||f)&&(this.leans=0),this.sunk=0;return}if(q.subVectors(c.hip.p,s.hip.p).setY(0),q.lengthSq()<1e-6)return;if(q.normalize(),!this.leans){this.middle(l,Sx),this.middle(u,c8);let e=.15,t=this.ground(Sx.x-e*q.x,Sx.z-e*q.z,Sx.y)-this.ground(Sx.x+e*q.x,Sx.z+e*q.z,Sx.y);this.leans=Math.sign(Sx.sub(c8).dot(q)+t)||1}if(f&&this.away){let{off:[r,l,u],swing:d}=t,f=Math.max(0,Math.min(1,(r-this.mean(`v`,l8).dot(this.away))/.2))*g*e;for(let e of this.parts)e.v.addScaledVector(this.away,l*f),e.v.y+=u*f;let p=y8((a.p.y-n.p.y)/a.p.distanceTo(n.p),.3,.7)*f;if(p)for(let e of[i,a,o,s.shoulder,c.shoulder])e.v.addScaledVector(this.away,t.tips*p);for(let{knee:t,ankle:r,toe:i,elbow:a,wrist:o,palm:s}of this.limbs)for(let[c,l,u]of[[t,r,i],[a,o,s]])if(!(Math.max(-J.subVectors(c.p,n.p).dot(this.away),-J.subVectors(l.p,n.p).dot(this.away))<d[0]))for(let t of[c,l,u]){let r=y8(n.p.y+d[1]-t.p.y,0,.1);t.v.y<d[2]&&(t.v.y+=d[3]*r*g*e),t.v.addScaledVector(this.away,d[4]*g*e)}return}let _=0,v=0;for(let e of l)_+=e.mass;for(let e of u)v+=e.mass;this.sunk+=e,f||(this.tried+=e);let y=this.sunk%t.turns;y>.15&&y<t.turns-.05&&l.reduce((e,t)=>e+t.v.y,0)/l.length>t.vaults&&(this.sunk+=t.turns-y);let b=1+Math.min(t.grows[1],t.grows[0]*Math.max(0,this.sunk-.5)),x=(f?t.hangs:t.side)*b*g*this.leans*(this.sunk%(2*t.turns)<t.turns?1:-1)*e;for(let e of l)e.v.addScaledVector(q,x);let S=y8((a.p.y-n.p.y)/a.p.distanceTo(n.p),.3,.7);if(S)for(let e of[i,a,o,s.shoulder,c.shoulder])e.v.addScaledVector(q,1.6*S*x);for(let e of u)e.v.addScaledVector(q,-x*_/v);for(let{knee:r,ankle:i,toe:a}of this.limbs){if(J.subVectors(r.p,n.p).setY(0),J.lengthSq()<1e-6)continue;J.setLength(t.out*g*e);let o=r.mass+i.mass+a.mass;for(let e of[r,i,a])e.v.add(J);for(let e of l)e.v.addScaledVector(J,-o/_)}for(let{shoulder:n,elbow:r,wrist:a}of this.limbs)a.hit&&(J.subVectors(r.p,i.p).setY(0),J.lengthSq()<1e-6||(J.setLength(t.out*b*g*e),r.v.add(J),n.v.addScaledVector(J,-r.mass/n.mass)))}unrail(e){let{drops:t}=G.muscle,[n,r]=this.limbs,{pelvis:i,chest:a}=this.spine,o=n.hip.p.y>r.hip.p.y?n:r,s=o===n?r:n;if(!this.boundary||o.hip.p.y-s.hip.p.y<.7*o.hip.p.distanceTo(s.hip.p)||!(this.boundary(i.p,i.r+.06,J)>0||this.boundary(a.p,a.r+.06,J)>0)){this.rails=0;return}let c=(this.rails+=e)-t.after;if(!(c<0||c>2*t.waits)&&(J.setY(0).setLength(Math.min(t.most,t.push*(1+c))*e),!(-wx.subVectors(o.hip.v,s.hip.v).dot(J)/J.length()>t.pace))){this.inward.copy(J).negate().normalize();for(let e of[o.hip,o.shoulder,o.knee])e.v.sub(J);for(let e of[o.ankle,o.toe])e.v.sub(J),e.p.y<o.knee.p.y+.1&&(e.v.y+=2*J.length())}}rears=[0,0,0,0];get rearing(){return!(this.limp&&this.calmed>G.muscle.settles[1])&&this.rears.some(e=>e>0&&e<G.muscle.drops.waits)}rails=0;inward=new H;topple(e){this.unrail(e);let{drops:t}=G.muscle,{pelvis:n,chest:r,neck:i}=this.spine,a=new H().subVectors(n.p,i.p).setY(0).normalize();this.limbs.forEach((i,o)=>[[i.shoulder,i.elbow,i.wrist,i.palm,r],[i.hip,i.knee,i.ankle,i.toe,n]].forEach(([i,s,c,l,u],d)=>{let f=2*d+o,p=y8((c.p.y-s.p.y)/c.p.distanceTo(s.p),t.from[0],t.from[1])*y8(c.p.y-c.floor.y,.15,.22);if(!p){let{falls:[u,p,m,h]}=t,g=e=>e.p.y-e.floor.y-e.r,_=this.limbs[1-o],[v,y,b]=d?[_.hip,_.knee,_.ankle]:[_.shoulder,_.elbow,_.wrist],x=s.struck<.1&&c.struck<.1&&!c.hit&&!l.hit?y8(Math.min(s.hit?9:g(s),g(c)),u,2*u)*(1-y8((s.p.y-c.p.y)/c.p.distanceTo(s.p),.6,.85)*(d?1-y8(s.p.y-i.p.y,.15,.3):1))*y8(Math.min(...[s.p,c.p,J.lerpVectors(s.p,c.p,.5)].flatMap(e=>[g5(e,v.p,y.p),g5(e,y.p,b.p),...d?[]:[g5(e,n.p,r.p)-.06,...this.limbs.map(t=>g5(e,t.hip.p,t.knee.p))]])),p,p+.04)*(1-y8(this.strength,.3,.8)):0;if(this.rears[f]=x?this.rears[f]+(c.v.y<-.04?e:3*e):0,x&&c.v.y>-h)for(let t of s.hit?[c,l]:[s,c,l])t.v.y-=m*x*e,d&&t.v.addScaledVector(a,m*x*e);return}let m=(this.rears[f]+=e)-t.after;if(m<0)return;let h=s.hit||s.struck>.1?0:y8(s.p.y-s.floor.y-s.r,t.falls[0],2*t.falls[0]);if(h&&c.v.y>-t.falls[3])for(let n of[s,c,l])n.v.y-=t.falls[2]*h*e;if(J.subVectors(c.p,s.p).setY(0),q.subVectors(s.p,u.p).setY(0),q.lengthSq()>1e-6&&J.addScaledVector(q.normalize(),t.outside+(d?0:h)),d&&J.addScaledVector(a,h),J.lengthSq()<1e-6)return;J.setLength(Math.min(t.most,t.push*(1+m))*p*(1-.4*h)*e);let g=h>.5?0:Math.floor(m/t.turns)%4;if(g&&J.set(g===2?-J.x:g===1?-J.z:J.z,0,g===2?-J.z:g===1?J.x:-J.x),wx.subVectors(c.v,u.v).dot(J)/J.length()>t.pace)return;for(let e of[c,l])e.v.add(J);let _=s.p.y>i.p.y+.08;_&&s.v.add(J),u.v.addScaledVector(J,-(c.mass+l.mass+(_?s.mass:0))/u.mass)}))}unfold(e){let{pelvis:t,chest:n,neck:r}=this.spine,{sinks:i}=G.muscle;_x.subVectors(r.p,t.p).normalize();let a=this.limbs.map(e=>vx.subVectors(e.knee.p,e.hip.p).normalize().dot(_x)),o=y8(Math.min(...a),i.folds[0],i.folds[1]);if(o)for(let{hip:t,knee:a,ankle:s,toe:c}of this.limbs){if(vx.subVectors(a.p,t.p).normalize(),J.copy(vx).multiplyScalar(vx.dot(_x)).sub(_x),J.lengthSq()<1e-6)continue;J.setLength(i.out*o*e);let l=a.mass+s.mass+c.mass;for(let e of[a,s,c])e.v.add(J);for(let e of[n,r])e.v.addScaledVector(J,-l/(n.mass+r.mass))}}grip(){this.views();let{kept:e,spine:{neck:t,head:n}}=this,r=m5.copy(ux).invert(),i=d8.copy(dx).invert();this.limbs.forEach(({shoulder:t,elbow:n,wrist:a,hip:o,knee:s,ankle:c},l)=>{_x.subVectors(n.p,t.p).normalize(),e.elbow[l]=_x.angleTo(vx.subVectors(a.p,n.p)),e.arm[l].copy(_x).applyQuaternion(r),_x.subVectors(s.p,o.p).normalize(),e.knee[l]=_x.angleTo(vx.subVectors(c.p,s.p)),e.leg[l].copy(_x).applyQuaternion(i)}),e.neck.subVectors(n.p,t.p).normalize().applyQuaternion(r),e.back.copy(i).multiply(ux),this.nape.copy(e.neck);for(let e of this.skull)e.copy(this.gaze);this.clock=0,this.strength=this.arms=this.legs=1,this.lain=this.leans=this.sunk=this.tried=0,this.rears.fill(0),this.rails=0,this.spare.length=this.tries.length=0,this.bounce=0,this.room=1;for(let e of this.links){let t=e.a.p.distanceTo(e.b.p);e.low=Math.min(0,t-e.min),e.high=Math.max(0,t-e.max)}for(let e of this.contacts)e[2]=0}goesOver(){this.over=!0;for(let e of this.thighs)e.max=G.muscle.straight[0],e.high=Math.max(0,e.a.p.distanceTo(e.b.p)-e.max)}mean(e,t=new H){let n=0;t.setScalar(0);for(let r of this.parts)n+=r.mass,t.addScaledVector(r[e],r.mass);return t.divideScalar(n)}step(e=2,t,n){this.previousPalms.forEach((e,t)=>e.copy(this.palms[t]));let r=0;for(let e of this.parts)r=Math.max(r,e.v.length());let i=n&&this.parts.some(e=>n.near(e.p))?n.fastest:0,{tops:a}=this,o=this.over&&a.length?Math.max(...a.slice(0,2)):Math.max(r,a.at(-1)??0);this.fastest=1.15*Math.max(i,o)+1,a.push(Math.max(r,i)),a.length>4&&a.shift();let s=Math.max(e,Math.ceil(r*ib/.033));for(let e=0;e<s;e++){if(t?.(ib/s),this.asleep){if(!n?.project(!0))continue;this.quiet=0}this.solve(ib/s,n)}if(this.asleep)return;if(this.mean(`v`,this.velocity),this.limp){let[e,t,n]=G.muscle.settles;this.calmed=this.velocity.lengthSq()<.3**2?this.calmed+ib:Math.max(0,this.calmed-3*ib);let r=Math.exp(-n*y8(this.calmed,e,t)*ib);for(let e of this.parts)e.v.multiplyScalar(r);this.velocity.multiplyScalar(r)}let c=this.velocity.lengthSq()<.05**2&&this.parts.every(e=>e.v.lengthSq()<.25**2),l=!this.reflex||this.strength<=G.muscle.rest+.02;if(this.quiet=this.limp&&this.calmed>G.muscle.settles[1]||l&&!this.rearing&&(this.sags<.2||this.age>G.muscle.sinks.gives)&&this.parts.some(e=>e.hit)&&(c||this.parts.every(e=>e.v.lengthSq()<.012))?this.quiet+ib:0,this.asleep){for(let e of this.parts)e.v.setScalar(0);this.velocity.setScalar(0)}this.age+=ib,this.read(n,!0)}follow(e,t=!0){this.previousPalms.forEach((e,t)=>e.copy(this.palms[t])),this.mean(`v`,this.velocity),this.read(void 0,!1,t);let n=this.pose;n.headTurn.copy(e),n.eye.set(0,.02,-.1).applyQuaternion(e).add(n.head)}go(){this.age=0,this.gaze.copy(this.pose.chestTurn).invert().multiply(this.pose.headTurn);for(let e of this.links)e.min===e.max&&(e.min=e.max=e.a.p.distanceTo(e.b.p));this.grip()}muscles(e){let{muscle:t}=G,{pelvis:n,waist:r,chest:i,neck:a,head:o}=this.spine,[s,c]=this.limbs,{kept:l,clock:u}=this,d=[n,r,i,a,s.shoulder,c.shoulder,s.hip,c.hip];u||(this.high=Math.min(...this.limbs.map(({ankle:{p:e}})=>e.y-this.ground(e.x,e.z,e.y)))/Math.max(.1,-this.mean(`v`,l8).y)>t.sees),this.clock+=e,this.limp&&this.folded.forEach(({k:e,min:n},r)=>{let i=t.tendons.folds[r%2];e.min=i+(n-i)*this.broken});let f=(this.borne>0||this.parts.some(e=>e.hit))&&this.mean(`v`,l8).lengthSq()<t.still**2;this.strength=this.reflex?f?Math.max(t.rest,this.strength-e/t.tires):Math.min(this.strength,1-(1-t.alert)*y8(u,0,.4)):this.limp?f?Math.max(t.rest,this.strength-e/t.tires):Math.min(this.strength,1-(1-t.tendons.tone*(1-this.broken))*y8(u,0,.15)):0;let[p,m,h]=G.bail.stuns,g=y8(this.blow,p,m),{reflex:_}=this;g&&(this.strength=Math.min(this.strength,Math.max(t.rest,1-h*g)),_&&(_.tone=Math.min(_.tone,1-h*g),_.standing&&g>.3&&(_.lost=0)));let{strength:v}=this,y=Math.max(0,(v-t.rest)/(1-t.rest)),[b,x]=t.straight;if(this.over)for(let e of this.thighs)e.max=x+(b-x)*Math.min(1,2*y);if(f)for(let e of[s.shoulder,c.shoulder])e.r=.087-t.sinks.shoulder*(1-Math.min(1,2*y));this.views();let S=(e,t,n,r,i)=>(i8.subVectors(t.p,e.p),i.crossVectors(i8,o8.subVectors(t.v,e.v)).divideScalar(i8.lengthSq()),q.subVectors(r.p,n.p),s8.subVectors(r.v,n.v),i8.normalize(),i.addScaledVector(i8,-i.dot(i8)+a8.crossVectors(q,s8).divideScalar(q.lengthSq()).dot(i8)));S(r,a,s.shoulder,c.shoulder,fx),S(n,r,s.hip,c.hip,px);let C=[i,a,o,...this.limbs.flatMap(e=>[e.shoulder,e.elbow,e.wrist,e.palm])],w=this.parts.filter(e=>!C.includes(e)),T=(n,r,i,{stiff:a,damp:o,most:s},c,l=1,u=!1)=>{let d=u?o:o*(t.slack+(1-t.slack)*v)*l,f=u?a*c:a*y*c;return n.multiplyScalar(f).addScaledVector(r,-d).divideScalar(1+(e*d+e*e*f)/i).clampLength(0,u?s*c:s*Math.max(t.rest,v))},E=(e,t)=>y8(u,e,e+t);Tx.copy(dx).multiply(p5.copy(l.back).slerp(lx.back,E(.05,.5))).multiply(m5.copy(ux).invert()),Tx.w<0&&Tx.set(-Tx.x,-Tx.y,-Tx.z,-Tx.w),mx.set(Tx.x,Tx.y,Tx.z).multiplyScalar(2),hx.subVectors(fx,px),this.middle(C,Sx),this.middle(w,c8);{Cx.copy(hx).normalize();let n=ox(C,Sx,Cx),r=ox(w,c8,Cx);T(mx,hx,n*r/(n+r+1e-9)+1e-6,t.back,1).multiplyScalar(e),ax(C,Sx,Cx.copy(mx));for(let e of C)e.v.add(wx.crossVectors(Cx,nx.subVectors(e.p,Sx)));ax(w,c8,Cx.copy(mx).negate());for(let e of w)e.v.add(wx.crossVectors(Cx,nx.subVectors(e.p,c8)))}this.middle(d,c8),bx.setScalar(0),xx.setScalar(0);let D=(t,n,r,i,a,o=1,s=1,c=!1)=>{if(vx.subVectors(n[0].p,t.p),hx.crossVectors(vx,wx.subVectors(n[0].v,t.v)).divideScalar(vx.lengthSq()),vx.normalize(),Cx.copy(r).addScaledVector(vx,-r.dot(vx)),hx.sub(Cx),Cx.copy(hx).addScaledVector(mx,8).normalize(),!Cx.lengthSq())return;let l=ox(n,t.p,Cx)+1e-6,u=ox(d,c8,Cx)*.5+1e-6;T(mx,hx,l*u/(l+u),i,a,s,c).multiplyScalar(o*e/l);for(let e of n)Cx.crossVectors(mx,nx.subVectors(e.p,t.p)),e.v.add(Cx),Cx.multiplyScalar(e.mass),bx.add(Cx),xx.add(wx.crossVectors(nx.subVectors(e.p,c8),Cx))},O=(e,t)=>{let n=e.angleTo(t);mx.crossVectors(e,t);let r=mx.length();return mx.multiplyScalar(r>1e-6?n/r:0)},k=(e,t,n,r)=>e.lerpVectors(t,n,r).normalize();O(_x.subVectors(o.p,a.p).normalize(),k(gx,l.neck,sx(cx+t.tuck-this.chin),E(0,.3)).applyQuaternion(ux)),D(a,[o],fx,t.neck,1);let A=(e,t)=>{yx.crossVectors(_x,e.normalize());let n=yx.length(),r=Math.atan2(n,_x.dot(e));mx.copy(yx).multiplyScalar(n>.05?(t-r)/n:0)},j=1-Math.exp(-e/.15),ee=this.reflex&&this.reflex.tone>0,M=ee&&this.reflex.reaches&&this.high;this.arms+=((ee?.25:+!this.reflex)-this.arms)*j,this.legs+=((ee&&this.reflex.standing?0:1)-this.legs)*(M?1-Math.exp(-e/t.quits):j);let{arms:N,legs:P}=this,F=Math.min(1,.35+N*2.6),te=t.follows[+!M]+(1-t.follows[+!M])*P,I=this.reflex?Math.max(0,1-N*4,y8(this.lain,.05,.3)):0;this.lain=[i,n].every(e=>e.p.y-e.floor.y<t.flat[0])&&this.mean(`v`,l8).lengthSq()<t.flat[1]**2?this.lain+e:0;for(let n of this.parts)n.struck*=Math.exp(-e/t.frees);if(f){let t=this.whirls();this.slump(e),this.parts.every(e=>e.struck<.2)&&this.whirls(t),this.unfold(e),(!this.limp||this.calmed<G.muscle.settles[1])&&this.topple(e)}else if(this.hangs=Math.max(0,this.hangs-e),this.sags){this.sags=0;for(let e of this.parts)e.hold=1}this.limbs.forEach(({shoulder:e,elbow:n,wrist:r,palm:i,hip:a,knee:o,ankle:u,toe:d},f)=>{let p=1-Math.max(n.struck,r.struck,i.struck),m=1-Math.max(o.struck,u.struck,d.struck);k(gx,l.arm[f],lx.arm[f],E(0,.25)).applyQuaternion(ux),gx.y-=2*I,Cx.set(0,0,-1).applyQuaternion(ux),gx.addScaledVector(Cx,I*Math.max(0,.15-gx.dot(Cx))).normalize(),O(_x.subVectors(n.p,e.p).normalize(),gx),D(e,[n,r,i],fx,t.shoulder,Math.max(N,t.lays*I),p,F);let h=(e,t,n)=>(_x.subVectors(t.p,e.p),s8.crossVectors(_x,o8.subVectors(t.v,e.v)).divideScalar(_x.lengthSq()),_x.normalize(),s8.addScaledVector(_x,n.dot(_x)));h(e,n,fx),A(gx.subVectors(r.p,n.p),l.elbow[f]+(lx.elbow-l.elbow[f])*E(0,.25)),I&&(ix.copy(mx),O(gx.subVectors(r.p,n.p).normalize(),Cx.set(0,0,-1).applyQuaternion(ux).setLength(.3).setY(-1).normalize()),mx.multiplyScalar(I).addScaledVector(ix,1-I)),D(n,[r,i],s8,t.elbow,Math.max(N,t.lays*I*.5),p,F);let{tendons:g}=t,_=this.limp?1-this.broken:0,v=e=>_x.angleTo(o8.copy(gx).normalize())>e;if(_&&v(g.elbow)&&(A(gx,g.elbow),D(n,[r,i],s8,g.arm,_,1,1,!0)),O(_x.subVectors(o.p,a.p).normalize(),k(gx,l.leg[f],lx.leg[f],E(.1,.5)).applyQuaternion(dx)),D(a,[o,u,d],px,t.hip,P,m,te),h(a,o,px),A(gx.subVectors(u.p,o.p),l.knee[f]+(lx.knee-l.knee[f])*E(.1,.5)),D(o,[u,d],s8,t.knee,P,m,te),_){gx.subVectors(u.p,o.p),v(g.knee)&&(A(gx,g.knee),D(o,[u,d],s8,g.shin,_,1,1,!0)),_x.subVectors(o.p,a.p).normalize(),gx.subVectors(u.p,o.p).normalize(),yx.crossVectors(gx,_x),q.subVectors(c.hip.p,s.hip.p),q.addScaledVector(_x,-q.dot(_x));let e=y8(yx.length(),.35,.7)*y8(q.length(),.06,.12),t=e?Math.atan2(Cx.crossVectors(yx,q).dot(_x),yx.dot(q)):0,n=Math.abs(t)-g.turns;n>0&&(mx.copy(_x).multiplyScalar(Math.sign(t)*n),D(a,[o,u,d],px,g.thigh,_*e,1,1,!0))}h(o,u,px),this.instep(f,q,yx),O(gx.subVectors(d.p,u.p).normalize(),Cx.copy(_x).multiplyScalar(Math.cos(n5-t.hang)).addScaledVector(yx,Math.sin(n5-t.hang))),D(u,[d],s8,t.ankle,1)});let ne=0;for(let e of d)ne+=e.mass;ax(d,c8,xx.negate());for(let e of d)e.v.addScaledVector(bx,-1/ne).add(wx.crossVectors(xx,nx.subVectors(e.p,c8)))}middle(e,t){let n=0;t.setScalar(0);for(let r of e)n+=r.mass,t.addScaledVector(r.p,r.mass);return t.divideScalar(n)}instep(e,t,n){let{hip:r,knee:i,ankle:a}=this.limbs[e],[o,s]=this.limbs,{pelvis:c,waist:l}=this.spine;return t5(t.subVectors(s.hip.p,o.hip.p).normalize(),n.subVectors(c.p,l.p).normalize(),nx.subVectors(i.p,r.p).normalize(),Cx.subVectors(a.p,i.p).normalize()),n.crossVectors(t,Cx)}ankle({knee:e,ankle:t,toe:n},r){let i=n===this.limbs[0].toe?0:1,{foot:a}=this;this.instep(i,r5,yx),_x.subVectors(t.p,e.p).normalize(),vx.subVectors(n.p,t.p);let o=vx.length();vx.divideScalar(o);let s=Math.atan2(vx.dot(yx),vx.dot(_x))-n5,c=Math.asin(Math.max(-1,Math.min(1,vx.dot(r5)))),l=(e,t,n)=>{let i=r(e<t?e-t:e>n?e-n:0);return Math.max(t+Math.min(0,i),Math.min(n+Math.max(0,i),e))},u=l(s,-a.down,a.up),d=l(c,-a.aside,a.aside);if(u===s&&d===c)return;mx.copy(_x).multiplyScalar(Math.cos(u+n5)).addScaledVector(yx,Math.sin(u+n5)).multiplyScalar(Math.cos(d)).addScaledVector(r5,Math.sin(d)).multiplyScalar(o),mx.addScaledVector(vx,-o);let f=mx.length();if(f<1e-7)return;mx.divideScalar(f),nx.subVectors(e.p,t.p),Cx.crossVectors(mx,vx.multiplyScalar(o)).cross(nx).divideScalar(nx.lengthSq()),wx.copy(mx).add(Cx).negate();let p=f/(n.w+wx.lengthSq()*t.w+Cx.lengthSq()*e.w);n.p.addScaledVector(mx,p*n.w),t.p.addScaledVector(wx,p*t.w),e.p.addScaledVector(Cx,p*e.w)}probe=!1;past=[];was=[];tries=[];allow(e){let t=G.muscle.comes*e,{p:n,floor:r}=this.spine.pelvis;this.climbs=n.y-r.y>.35&&this.mean(`v`,wx).length()<1.2;for(let e of this.links){if(e.least=e.min,e.most=e.max,e.min===e.max)continue;let n=e.a.p.distanceTo(e.b.p);e.least+=Math.min(e.low*this.room,Math.min(0,n-e.min+t)),e.most+=Math.max(e.high*this.room,Math.max(0,n-e.max-t))}this.probe=!0,this.comes=t,this.joints(),this.probe=!1}comes=0;climbs=!1;bounce=0;ways=[];arched=[0,0];look(){let[e,t]=this.limbs,{neck:n,pelvis:r,waist:i}=this.spine,a=0,o=()=>this.ways[a++]??=K();q.subVectors(t.hip.p,e.hip.p).normalize(),s8.subVectors(t.shoulder.p,e.shoulder.p).normalize();let[s,c,l]=this.square;c.subVectors(n.p,i.p).normalize(),s.copy(s8).addScaledVector(c,-s8.dot(c)).normalize(),l.crossVectors(s,c);for(let{hip:t,knee:a,ankle:s,shoulder:c,wrist:l}of this.limbs){let u=t===e.hip?-1:1;o8.subVectors(n.p,r.p).normalize(),a8.crossVectors(o8,q).normalize(),o().copy(a8).multiplyScalar(.927).addScaledVector(o8,-.375),o().copy(a8).multiplyScalar(.469).addScaledVector(o8,-.883),o().copy(q).multiplyScalar(u),o().subVectors(t.p,s.p).normalize().cross(q),o().crossVectors(q,_x.subVectors(a.p,t.p)).normalize(),o().copy(s8).multiplyScalar(u),o8.subVectors(n.p,i.p).normalize(),o().crossVectors(o8,s8).addScaledVector(o8,-.56).normalize(),o().subVectors(l.p,c.p).normalize().cross(s8),this.arched[u<0?0:1]=this.crook(u,o())}}crook(e,t){let{shoulder:n,elbow:r}=this.limbs[e<0?0:1],[i,a,o]=this.square;_x.subVectors(r.p,n.p).normalize();let s=_x.dot(i),c=_x.dot(a),l=_x.dot(o);Tx.setFromUnitVectors(Cx.set(0,-1,0),nx.set(s,c,l)),t.set(0,0,-1).applyQuaternion(Tx),t.applyAxisAngle(nx,-e*(.12+1.19*Math.max(0,-l)));let u=t.x,d=t.y,f=t.z;return t.copy(i).multiplyScalar(u).addScaledVector(a,d).addScaledVector(o,f),1-y8(c,.45,.75)}square=[K(),K(),K()];wring(e){let[t,n]=this.limbs,{pelvis:r,neck:i}=this.spine,[a,o]=G.muscle.wrings,s=o+(a-o)*y8(this.strength,.2,.6),c=.17;i8.subVectors(i.p,r.p).normalize(),q.subVectors(n.hip.p,t.hip.p),q.addScaledVector(i8,-q.dot(i8)),s8.subVectors(n.shoulder.p,t.shoulder.p),s8.addScaledVector(i8,-s8.dot(i8));let l=q.length(),u=s8.length(),d=0;if(l>.06&&u>.1){let e=Math.atan2(o8.crossVectors(q,s8).dot(i8),q.dot(s8));d=c*(e-Math.max(-s,Math.min(s,e)))}let f=(d-e(d))/c;if(Math.abs(f)<1e-5)return;let p=t.shoulder.w/(u*u),m=t.hip.w/(l*l),h=f*p/(p+m),g=f*m/(p+m);o8.crossVectors(i8,s8).multiplyScalar(.5*h),n.shoulder.p.sub(o8),t.shoulder.p.add(o8),o8.crossVectors(i8,q).multiplyScalar(.5*g),n.hip.p.add(o8),t.hip.p.sub(o8)}joints(){let[e,t]=this.limbs,{probe:n,spare:r,past:i,was:a,tries:o,room:s,comes:c}=this,l=c/G.muscle.comes,u=G.muscle.flips*c,d=!r.length,f=0,p=e=>{let t=f++;if(!n)return Math.abs(e)>Math.abs(a[t])+u?e:i[t];d&&r.push(e);let[p,m,h,g,_]=G.muscle.stuck,v=Math.abs(e)>p&&Math.abs(e)>Math.abs(a[t]??0)-.3*c&&this.climbs;o[t]=Math.max(0,Math.min(m+h,(o[t]??0)+(v?_*l:-l)));let y=r[t]*s,b=Math.sign(e)*Math.max(0,Math.abs(e)-c*(1-g*Math.min(1,Math.max(0,o[t]-m)/h)));return i[t]=Math.abs(y)>Math.abs(b)?y:b,a[t]=e,e};if(!n)for(let e of this.links)S8(e);let m=0,{ways:h}=this,g=()=>i8.copy(h[m++]);n&&this.look();for(let t of this.limbs){let{hip:n,knee:r,ankle:i,shoulder:a,elbow:o,wrist:s}=t;ex(n,r,g(),0,.45,p),ex(n,r,g(),0,.45,p),ex(n,r,g(),-.1,.29,p),ex(r,i,i8,-.205,.235,p),ex(n,i,i8,-.155,.49,p),C8(n,r,i,a8.copy(h[m++]),.013,p),ex(r,i,g(),-1,G.muscle.shin,p),C8(a,o,s,a8.copy(h[m++]),-.035,p),ex(a,o,g(),-.15,1,p),C8(a,o,s,a8.copy(h[m++]),-.03,p);let c=this.arched[t===e?0:1];ex(o,s,g(),-.03-.4*(1-c),1,p),this.ankle(t,p)}this.wring(p);for(let e of this.contacts)x8(e,n,this.room,this.comes,d)}face(e,t,n,r){let i=0;for(let a of[.022,.09]){r.set(this.ground(e-a,t,n)-this.ground(e+a,t,n),2*a,this.ground(e,t-a,n)-this.ground(e,t+a,n));let o=Math.hypot(r.x,r.z)/(2*a)+1e-6;i=i?Math.min(o/i,i/o):o}return y8(i,.4,.7)*(1-y8(r.normalize().y,.6,.85))}solve(e,t){if(t?.start(e),this.limp){this.owns=this.energy();for(let e of this.parts)e.had=e.v.length()}this.reflex?.step(this,e),this.muscles(e),this.mean(`v`,l8),n8.copy(l8);let n=this.parts.some(e=>e.hit),r=.64+.28*Math.max(0,1-l8.length()/1.4),i=(1-.85*(this.reflex?.tone??0))*(1-.85*this.sags)*(n?G.muscle.calm.down+G.muscle.calm.still*Math.max(0,1-l8.length()/.45):G.muscle.calm.air),a=0,o=!1;this.beside&&(this.beside+=e);let{lands:s}=G.muscle,c=this.spine,l=n&&!this.over?(1-y8(n8.length(),s[2],s[3]))*y8(this.clock,.3,.6):0;this.room=1-y8(this.clock,0,G.muscle.close),this.allow(e);for(let t of this.parts){let{p:n,old:r,v:o,normal:u,floor:d,r:f}=t;if(r.copy(n),o.lerp(l8,1-Math.exp(-(t.hit?i:Math.min(i,G.muscle.calm.loose))*e)),l&&t!==c.pelvis&&t!==c.waist&&t!==c.chest&&t!==c.neck){let e=-o.dot(u),t=s[0]+Math.sqrt(2*s[1]*Math.max(0,mx.subVectors(n,d).dot(u)-f));e>t&&o.addScaledVector(u,(e-t)*l)}if(a+=t.mass*(o.lengthSq()+sb*e*(sb*e-2*o.y)),n.addScaledVector(o,e),n.y-=.5*sb*e*e,t.hit=!1,this.bank?.(n,d,u)){t.free.y=1e9;continue}let{free:p}=t,m=this.ground(n.x,n.z,1/0),h=n.y<m-.05,g=h?this.ground(n.x,n.z,n.y):m;if(n.y>=m+f)t.below=!1;else if(h||t.below){let e=this.ground(n.x,n.z,-1e9);if(m-e<.1)t.below=!1;else if(p.y>1e8)t.below=h;else if(t.below)g=e;else if(h){let e=this.ground(p.x,p.z,1/0);e-p.y<.1&&e-this.ground(p.x,p.z,-1e9)>.1?g=m:n.y>m-.3?(n.x=r.x=p.x,n.z=r.z=p.z,o.x=o.z=0,g=this.ground(n.x,n.z,n.y)):t.below=!0}}g-p.y>.3&&g>n.y+.2&&(this.beside||=e,n.x=r.x=p.x,n.z=r.z=p.z,o.x=o.z=0,g=this.ground(n.x,n.z,n.y)),g-p.y>.3&&p.y<1e8&&g+f-n.y>.03?t.edge=!0:n.y>=g+f&&(t.edge=!1),p.set(n.x,g,n.z);let{x:_,y:v,z:y}=n;if(d.set(_,g,y),u.set(0,1,0),v-g<f+.14){let e=.022;u.set(this.ground(_-e,y,v)-this.ground(_+e,y,v),2*e,this.ground(_,y-e,v)-this.ground(_,y+e,v)).normalize(),u.y<.45&&this.face(_,y,v,i8)<.5&&u.set(0,1,0)}}for(let n=0;n<10;n++){this.joints(),t?.project();for(let t of this.parts){let{p:n,normal:i,floor:a,r:s}=t;if(this.boundary){let e=this.boundary(n,s,i8);e>0&&(n.addScaledVector(i8,-(this.beside?Math.min(e,Math.max(0,r8.subVectors(n,t.old).dot(i8))+5e-4):e)),o=!0)}let c=s-r8.subVectors(n,a).dot(i);c<=0||(t.hit=o=!0,n.addScaledVector(i,this.beside||t.edge?Math.min(c,Math.max(0,2.5*e+.002-r8.subVectors(n,t.old).dot(i))):c),r8.subVectors(n,t.old).projectOnPlane(i).clampLength(0,r*t.hold*c),n.sub(r8))}}let u=0;for(let t of this.parts)t.v.subVectors(t.p,t.old).divideScalar(e),t.v.y-=.5*sb*e,t.hit&&t.v.addScaledVector(t.normal,-t.v.dot(t.normal)),u+=t.mass*t.v.lengthSq();if(u>a+1e-8){l8.y-=sb*e,o&&u<2.8*a&&l8.setScalar(0);let t=0;for(let e of this.parts)t+=e.mass*l8.lengthSq();let n=Math.sqrt(Math.max(0,a-t)/Math.max(1e-10,u-t));for(let e of this.parts)e.v.lerp(l8,1-n)}for(let{shoulder:e,elbow:t,wrist:n,palm:r,hip:i,knee:a,ankle:o,toe:s}of this.limbs)for(let[c,l]of[[e,t],[t,n],[n,r],[i,a],[a,o],[o,s]]){if(this.over&&c===n)continue;r8.subVectors(l.v,c.v);let e=r8.length(),t=G.muscle.swings*Math.max(.12,c.p.distanceTo(l.p));e<=t||(r8.multiplyScalar((1-t/e)/(c.w+l.w)),l.v.addScaledVector(r8,-l.w),c.v.addScaledVector(r8,c.w))}J.setScalar(0);let d=0;for(let e of this.parts){d+=e.mass;let t=e.v.length();if(t<=this.fastest)continue;let n=1-this.fastest/t;J.addScaledVector(e.v,n*e.mass),e.v.multiplyScalar(1-n)}if(J.lengthSq())for(let e of this.parts)e.v.addScaledVector(J,1/d);if(this.reflex&&this.parts.some(e=>e.hit)){i8.setScalar(0);for(let e of this.parts)e.hit&&i8.add(e.normal);i8.normalize();let t=n8.dot(i8),n=Math.sqrt(Math.max(0,n8.lengthSq()-t*t));this.bounce=Math.min(G.bail.spring,Math.max(-t,.5*n,this.bounce-G.bail.tame*e));let r=this.mean(`v`,l8).dot(i8)-(this.climbs?Math.max(t-sb*e*i8.y,this.bounce):Math.max(t,G.bail.spring));if(r>0)for(let e of this.parts)e.v.addScaledVector(i8,-r)}this.limp&&o&&this.ease(e,n8.length()),t?.resolve(),this.borne=t?.bears?.1:Math.max(0,this.borne-e)}ease(e,t){let[n,r,i,a]=G.muscle.quickens,o=1-y8(t,n,r);if(!o){this.owes=0;return}for(let t of this.parts){let n=Math.min(0,t.v.y),r=Math.hypot(t.v.x,t.v.y-n,t.v.z),a=t.had+i*e;if(r<=a)continue;let s=1-o*(1-a/r),c=Math.min(0,t.p.y-t.old.y);t.v.y-=n,t.v.multiplyScalar(s),t.v.y+=n,t.p.sub(t.old),t.p.y-=c,t.p.multiplyScalar(s).add(t.old),t.p.y+=c}if(this.borne>0||this.parts.some(e=>e.struck>.05)){this.owes=0;return}let s=0;for(let{v:e,mass:t}of this.parts)s+=.5*t*e.lengthSq();let c=this.energy()-this.owns-a*y8(this.aloft,.08,.15)*e+this.owes,l=Math.max(0,s-Math.max(0,c)*o);if(this.owes=Math.max(0,Math.min(.5,c-s)),c>0)for(let e of this.parts)e.v.multiplyScalar(Math.sqrt(l/Math.max(1e-9,s)))}owns=0;owes=0;energy(){let e=0;for(let{p:t,v:n,mass:r}of this.parts)e+=r*(.5*n.lengthSq()+sb*t.y);return e}hold(e,t,n=0){let r=this.pose,{arms:i}=G,a=this.wrists[e],o=this.turns[e],{along:s,palm:c}=Ex[e],l=e?1:-1,u=r.elbows[e],d=r.wrists[e],f=Math.max(0,this.reflex?.tone??0),p=i8.subVectors(d,u).normalize();p5.copy(r.chestTurn),m5.copy(p5).invert(),u5.copy(s).applyQuaternion(p5);let m=u5.dot(p);u5.copy(c).applyQuaternion(d8.setFromUnitVectors(u5,p).multiply(p5)),o.was.copy(o.normal),o.curlWas=o.curl;let h=this.limbs[e].wrist.p.y,g=this.under(d.x,d.z,h),_=d.y-g,v=1-y8(_,i.near,i.near+.5);if(!a.live){a.live=!0,a.rate=0;let n=t||this.fresh;c5.copy(this.drawn[e][2]).applyQuaternion(p5),a.palm.copy(n?l5.set(0,-1,.6).applyQuaternion(p5):u5).addScaledVector(p,-a.palm.dot(p)).normalize().applyQuaternion(m5),a.bend=n?i.grip:Math.max(-1,Math.min(1,Math.asin(-c5.dot(u5)))),o.curl=n?1:i.curl}t?d5.set(0,-1,.6).applyQuaternion(p5):(J.subVectors(d,r.chest).setY(0).normalize(),d5.copy(u5).multiplyScalar(1-v).addScaledVector(o8.set(0,-1,0).addScaledVector(J,-.6),v)),l5.copy(a.palm).applyQuaternion(p5);let y=()=>{l5.addScaledVector(p,-l5.dot(p)).normalize(),d5.addScaledVector(p,-d5.dot(p))};y(),a8.subVectors(u,r.shoulders[e]).normalize().cross(p).multiplyScalar(-l);let b=y8(a8.length(),.2,.45)*+!t;if(b&&u5.addScaledVector(p,-u5.dot(p)).normalize().multiplyScalar(1-b).addScaledVector(a8.normalize(),b).normalize(),d5.lengthSq()>.02){if(d5.normalize(),m>-.7){let e=Math.atan2(q.crossVectors(u5,d5).dot(p),u5.dot(d5))*l,t=Math.max(-(i.palmUp+(i.turns-i.palmUp)*b),Math.min(i.palmDown+(i.turns-i.palmDown)*b,e))*l;d5.copy(u5).applyQuaternion(d8.setFromAxisAngle(p,t))}let e=Math.atan2(q.crossVectors(l5,d5).dot(p),l5.dot(d5)),t=i.roll*ib;if(b>.5){let t=Math.atan2(q.crossVectors(u5,l5).dot(p),u5.dot(l5));e=Math.atan2(q.crossVectors(u5,d5).dot(p),u5.dot(d5))-t}l5.applyQuaternion(d8.setFromAxisAngle(p,Math.max(-t,Math.min(t,e*(1-Math.exp(-i.follow*ib))))))}this.lie(d);let x=-l5.dot(f5),S=Math.atan2(-p.dot(f5),Math.max(0,x)),C=(1-y8(_,.07,.07+i.meet))*y8(x,-.15,.15),w=i.rest+(i.brace-i.rest)*v*Math.min(1,f*1.6),T=t?i.grip:w+(S-w)*C;t||(T*=1-n);let{up:E,down:D}=this.bends;T=Math.max(-i.droop,Math.min(E*(.6+.4*f),T));let O=i.wrist*(.45+.55*f),k=(T-a.bend)*O*O-2*O*a.rate,A=i.torque*(.25+.75*f);a.rate=Math.max(-i.snap,Math.min(i.snap,a.rate+Math.max(-A,Math.min(A,k))*ib)),a.bend+=a.rate*ib,(a.bend>E||a.bend<-D)&&(a.bend=Math.max(-D,Math.min(E,a.bend)),a.rate=0);let j=()=>c5.copy(p).multiplyScalar(Math.cos(a.bend)).addScaledVector(l5,-Math.sin(a.bend));if(j(),t)for(let n=0;n<3;n++)this.reach(e,r8.copy(t).addScaledVector(c5,-.092)),p.subVectors(d,u).normalize(),y(),j();else for(let t=0;t<3;t++){let t=y8(this.ground(d.x,d.z,h)-h,0,.08);t&&(r8.subVectors(this.limbs[e].wrist.p,d).multiplyScalar(t).clampLength(0,.012),this.reach(e,r8.add(d)),p.subVectors(d,u).normalize(),y(),j());let n=this.under(d.x,d.z,h),r=(e,t)=>(r8.copy(d).addScaledVector(c5,e),t-(r8.y-Math.min(this.under(r8.x,r8.z,h),n+.07))),i=Math.max(r(0,.04),r(.092,.036),r(.16,.018));if(i<=0)break;this.reach(e,r8.copy(d).setY(d.y+i*(1-t)*(.4+.6*y8(i,.008,.03)))),p.subVectors(d,u).normalize(),y(),j()}if(!t)for(let t=0;t<2&&this.clear(e,c5);t++)p.subVectors(d,u).normalize(),y(),j();a.palm.copy(l5).applyQuaternion(m5);let ee=this.folds[e].x;a8.copy(u),ee&&(o8.subVectors(d,r.shoulders[e]).normalize(),a8.sub(r.shoulders[e]).applyQuaternion(d8.setFromAxisAngle(o8,-ee)).add(r.shoulders[e])),this.drawn[e][0].subVectors(a8,r.shoulders[e]).normalize().applyQuaternion(m5),this.drawn[e][1].subVectors(d,a8).normalize().applyQuaternion(m5),this.drawn[e][2].copy(c5).applyQuaternion(m5),this.palms[e].copy(d).addScaledVector(c5,.092),o.normal.copy(l5).addScaledVector(c5,-l5.dot(c5)).normalize(),o.was.lengthSq()||o.was.copy(o.normal);let M=i.curl+(i.open-i.curl)*v*Math.min(1,f*1.6);o.curl+=((t?1:M+(1-M)*n)-o.curl)*(1-Math.exp(-i.fingers*ib))}span(e,t,n,r){let i=n=>(r.copy(e).addScaledVector(t,n),r.setY(this.ground(r.x,r.z,e.y)+.08).distanceTo(e)),a=e.y-this.ground(e.x,e.z,e.y),o=0,s=n;if(i(n*.7)>n)r.sub(e).setLength(n).add(e);else{for(let e=0;e<6;e++){let e=(o+s)/2;i(e)>n?s=e:o=e}i(o)}return a}clear(e,t){let n=this.pose,r=n.elbows[e],i=n.wrists[e],a=!1;for(let[o,s,c]of[[n.pelvis,n.chest,.193],[n.head,n.head,.21],[n.hips[0],n.knees[0],.125],[n.hips[1],n.knees[1],.125]])for(let n of[.3,.65,1,1.4]){n>1?J.copy(i).addScaledVector(t,.092):J.lerpVectors(r,i,n),a8.subVectors(s,o);let l=a8.lengthSq()?Math.min(1,Math.max(0,f5.subVectors(J,o).dot(a8)/a8.lengthSq())):0;f5.subVectors(J,o).addScaledVector(a8,-l);let u=c-f5.length();u<=0||u>=c||(a=!0,this.reach(e,r8.copy(i).addScaledVector(f5.normalize(),u/Math.min(1,n))))}return a}lie(e){let t=.05;f5.set(this.ground(e.x-t,e.z,e.y)-this.ground(e.x+t,e.z,e.y),2*t,this.ground(e.x,e.z-t,e.y)-this.ground(e.x,e.z+t,e.y)).normalize(),f5.y<.45&&f5.set(0,1,0)}reach(e,t){let n=this.pose,r=n.shoulders[e],i=n.elbows[e],a=n.wrists[e],o=_9.upperArm,s=_9.forearm;J.subVectors(t,r);let c=Math.max(Math.abs(o-s)+.02,Math.min(o+s-.002,J.length()));J.normalize(),a8.subVectors(i,r).addScaledVector(J,-a8.dot(J)),a8.lengthSq()<1e-6&&a8.set(0,-1,0).addScaledVector(J,J.y),a8.normalize();let l=(c*c+o*o-s*s)/(2*c);i.copy(r).addScaledVector(J,l).addScaledVector(a8,Math.sqrt(Math.max(0,o*o-l*l))),a.copy(r).addScaledVector(J,c)}kneel(e){let t=this.pose,n=t.hips[e],r=t.knees[e],[i,a]=t.hips;o8.subVectors(t.ankles[e],n).normalize(),s8.subVectors(r,n),u5.copy(n).addScaledVector(o8,s8.dot(o8)),s8.subVectors(r,u5);let o=s8.length(),s=y8(o,.03,.1);s!==1&&(t5(q.subVectors(a,i).normalize(),a8.subVectors(t.pelvis,t.waist).normalize(),o8,o8),r.copy(u5).add(s8.multiplyScalar(s).addScaledVector(q.cross(o8),(1-s)*Math.max(o,.01)).setLength(o)))}shoe(e,t=!1){let n=this.pose,[r,i]=n.hips,{kick:a}=G.muscle,{foot:o}=this,s=i8.subVectors(n.ankles[e],n.knees[e]).normalize(),c=a*(.15+.85*y8(this.age,0,.2))*ib;t&&s5.copy(n.toes[e]),t5(q.subVectors(i,r).normalize(),a8.subVectors(n.pelvis,n.waist).normalize(),s8.subVectors(n.knees[e],n.hips[e]).normalize(),s),f8.setFromRotationMatrix(u8.makeBasis(q,s,u5.crossVectors(q,s)));let l=this.shins[e];if(this.age&&l){m5.copy(l),J.set(0,1,0).applyQuaternion(l),m5.premultiply(d8.setFromUnitVectors(J,s)),J.set(1,0,0).applyQuaternion(m5);let t=Math.atan2(u5.crossVectors(J,q).dot(s),J.dot(q));f8.copy(m5).premultiply(d8.setFromAxisAngle(s,Math.max(-c,Math.min(c,t)))),n.toes[e].premultiply(m5.copy(f8).multiply(d8.copy(l).invert()))}this.shins[e]=(l??new V).copy(f8),q.set(1,0,0).applyQuaternion(f8),o8.subVectors(n.balls[e],n.ankles[e]).normalize(),q.addScaledVector(o8,-q.dot(o8)).normalize(),d8.setFromRotationMatrix(u8.makeBasis(q,o8,u5.crossVectors(q,o8))).multiply(e5);let u=n.toes[e],d=n.ankles[e],f=e?1:-1,p=u.angleTo(d8),m=d.y-this.ground(d.x,d.z,d.y+.1)<.13;o5.copy(t?s5:u),p>1e-5&&u.slerp(d8,Math.min(1,c/p));let h=()=>{let e=a5.setFromQuaternion(m5.copy(f8).invert().multiply(u).multiply(i5),`YXZ`),t=(e,t,n)=>Math.max(t,Math.min(n,e));e.set(t(e.x,-o.down,m?o.loaded:o.free),t(e.y,-o.turn,o.turn),f*t(f*e.z,-o.out,o.in),`YXZ`),u.copy(f8).multiply(m5.setFromEuler(e)).multiply(i5)};h();let g=n.balls[e],_=this.face(g.x,g.z,g.y+.2,rx);J.copy(rx),rx.multiplyScalar(_).y+=1-_,rx.normalize();let v=_?J.y/rx.dot(J):1,y=0,b=NaN;for(let n=0;n<4;n++){if(n===3){let e=u.angleTo(o5);e>1.5*c&&(m5.copy(u),u.copy(o5).slerp(m5,1.5*c/e))}a8.setScalar(0);let r=0;y=0;for(let n=0;n<G.muscle.shoe.length;n++){let[i,a,o]=G.muscle.shoe[n];if(n===6&&!t)continue;J.set(f*i,a,o).applyQuaternion(u),s8.copy(J).add(d);let s=this.under(s8.x,s8.z,s8.y+.2)-s8.y;if(s<=0)continue;let c=s8.y+s;b!==b&&(b=this.ground(d.x,d.z,d.y)),c-b>.3&&(s*=Math.max(_,y8(d.y-c,0,.08))),s*=v,n===6&&(s*=this.lifts[e].z),s<=0||(y=Math.max(y,s),u5.crossVectors(J,rx),a8.addScaledVector(u5,s),r+=u5.lengthSq())}if(!r||n===3)break;let i=a8.divideScalar(r).length();if(i<1e-5)break;u.premultiply(d8.setFromAxisAngle(a8.divideScalar(i),Math.min(i,c))),h()}let x=this.lifts[e],S=Math.max(0,y-.014);if(!t&&this.limbs[e].ankle.edge&&(S=Math.min(S,x.x+G.arms.clear*ib)),t&&(x.z||x.set(S,0,0),x.z=Math.min(1,x.z+ib/.3)),t){let e=x.x<S?200:30,t=(x.y+e*(x.x-S))*ib,n=Math.exp(-e*ib);x.x=S+(x.x-S+t)*n,x.y=(x.y-e*t)*n,S=Math.max(0,x.x)}else x.set(S,0,0);if(S){let r=n.hips[e],i=n.knees[e];o8.subVectors(d,r).normalize(),a8.subVectors(i,r);let a=a8.dot(o8);a8.addScaledVector(o8,-a),d.addScaledVector(rx,S),s8.subVectors(d,r).normalize(),a8.applyQuaternion(d8.setFromUnitVectors(o8,s8)),i.copy(r).addScaledVector(s8,a).add(a8),!t&&!this.reflex?.standing&&E8(i,d,_9.shin),o8.subVectors(d,n.knees[e]).normalize(),f8.premultiply(d8.setFromUnitVectors(s,o8)),h()}n.balls[e].set(0,-.105,-.115).applyQuaternion(u).add(d)}shoes(){for(let e of[0,1])this.shoe(e,!0)}lifts=[K(),K()];points=[0,1].map(()=>[K(),K()]);steady(e,t,n,r,i,a){let o=this.points[e][t],s=i8.subVectors(a,r).normalize(),c=q.subVectors(i,r),l=c.dot(s);c.addScaledVector(s,-l);let u=c.length();if(!(u<1e-5)){if(c.divideScalar(u),o.lengthSq()){let e=s8.copy(o).applyQuaternion(n);if(e.addScaledVector(s,-e.dot(s)),e.lengthSq()>1e-4){e.normalize();let t=Math.atan2(a8.crossVectors(e,c).dot(s),e.dot(c)),n=(G.muscle.points[0]+G.muscle.points[1]*u)*ib;c.copy(e).applyAxisAngle(s,Math.max(-n,Math.min(n,t)))}}if(o.copy(c).applyQuaternion(m5.copy(n).invert()),u<.012){let e=a.distanceTo(r)-l,t=Math.sign(l)*Math.sqrt(Math.max(0,l*l+u*u-144e-6)),n=Math.sign(e)*Math.sqrt(Math.max(0,e*e+u*u-144e-6));i.copy(r).addScaledVector(s,t).addScaledVector(c,.012),a.copy(r).addScaledVector(s,t+n)}else i.copy(r).addScaledVector(s,l).addScaledVector(c,u)}}under(e,t,n){let r=this.ground(e,t,n);return r>n+.3?n-1:r}frees(e,t){let n=t.y+.1,r=this.ground(e.x,e.z,n)-e.y;if(r<=0)return!1;let i=q.subVectors(t,e),a=i.length(),o=t=>this.ground(e.x+i.x*t,e.z+i.z*t,n)<=e.y+i.y*t,s=0,c=1;if(a>.001&&o(1))for(let e=0;e<6;e++){let e=.5*(s+c);o(e)?c=e:s=e}else c=1e9;return r<c*a?e.y+=Math.min(r,G.arms.clear*ib):e.addScaledVector(i,Math.min(c,G.arms.clear*ib/a)),!0}exact=0;folds=[0,1,2,3].map(()=>K());fold(e,t,n,r,i,a,o){let s=this.folds[e],c=i8.subVectors(r,t),l=c.length();if(l<.05)return;c.divideScalar(l);let u=q.subVectors(n,t),d=u.dot(c);u.addScaledVector(c,-d);let f=u.length(),p=s8.set(0,-1,0).addScaledVector(c,c.y),m=p.length(),h=0;if(f>.02&&m>.2){p.divideScalar(m);let e=a8.crossVectors(c,p),r=Math.atan2(u.dot(e),u.dot(p)),l=this.under(n.x,n.z,i.y+.1)+Math.min(a,i.y-this.under(i.x,i.z,i.y+.1)),g=Math.acos(Math.max(-.2,Math.min(1,(t.y+c.y*d-l)/(f*m))));if(Math.abs(r)<g&&(r*s.y<0&&Math.abs(r)>.5*g&&(s.y=-s.y),s.y||=Math.abs(r)>.15?Math.sign(r):Math.sign(o.dot(e))||1,h=(s.y*g-r)*y8(m,.2,.45)),h){let n=n=>{let a=r+n,o=t.x+c.x*d+f*(p.x*Math.cos(a)+e.x*Math.sin(a)),s=t.z+c.z*d+f*(p.z*Math.cos(a)+e.z*Math.sin(a));return this.ground(o,s,i.y+.1)-t.y-c.y*d-f*(p.y*Math.cos(a)+e.y*Math.sin(a))},a=Math.max(0,n(0));if(n(h)>a+.01){let e=(-s.y*g-r)*y8(m,.2,.45);n(e)<=a?(s.y=-s.y,h=e):h=0}}}let[g,_,v]=G.muscle.folds,y=h-s.x,b=Math.min(Math.abs(h)>Math.abs(s.x)?g:_,Math.sqrt(v*Math.abs(y)),50*Math.abs(y));s.z+=Math.max(-v*ib,Math.min(v*ib,Math.sign(y)*b-s.z)),s.x+=s.z*ib,!h&&Math.abs(s.x)<.001&&Math.abs(s.z)<.05&&s.set(0,0,0),s.x&&n.copy(t).addScaledVector(c,d).add(u.applyAxisAngle(c,s.x))}read(e,t=!1,n=!0){let r=this.pose,{pelvis:i,waist:a,chest:o,neck:s,head:c}=this.spine,[l,u]=this.limbs;r.pelvis.copy(i.p),r.waist.copy(a.p),r.chest.copy(o.p),r.neck.copy(s.p),r.head.copy(c.p),E8(r.pelvis,r.waist,_9.back),E8(r.waist,r.chest,_9.back),E8(r.chest,r.neck,_9.back),E8(r.neck,r.head,_9.neck),w8(r.pelvisTurn,i8.subVectors(r.waist,r.pelvis),q.subVectors(u.hip.p,l.hip.p)).multiply(this.pelvisBind),w8(r.chestTurn,i8.subVectors(r.neck,r.waist),q.subVectors(u.shoulder.p,l.shoulder.p)).multiply(this.chestBind),a8.subVectors(r.head,r.neck).normalize(),this.views(),a8.applyQuaternion(m5.copy(ux).invert()),d8.setFromUnitVectors(this.nape,a8).multiply(this.gaze),d8.slerp(f8.setFromUnitVectors(sx(cx),a8),y8(this.age,0,.6));let[d,f]=this.skull,p=1-Math.exp(-ib/G.muscle.nod);d.slerp(d8,p),f.slerp(d,p),r.headTurn.copy(r.chestTurn).multiply(f),r.eye.set(0,.02,-.1).applyQuaternion(r.headTurn).add(r.head);for(let[i,{shoulder:a,elbow:o,wrist:s,palm:c,hip:l,knee:u,ankle:d,toe:f}]of this.limbs.entries()){r.shoulders[i].copy(a.p),r.elbows[i].copy(o.p),r.wrists[i].copy(s.p),r.hips[i].copy(l.p),r.knees[i].copy(u.p),r.ankles[i].copy(d.p),r.balls[i].copy(f.p),this.palms[i].copy(c.p);for(let[e,t,n,a]of[[3,r.hips[i],r.knees[i],_9.thigh],[4,r.knees[i],r.ankles[i],_9.shin]]){let r=i8.subVectors(e===3?u.p:d.p,e===3?l.p:u.p).normalize(),o=this.drawn[i][e];o.lengthSq()||o.copy(r),T8(o,r,1,G.arms.leg*ib),n.copy(t).addScaledVector(o,a)}this.kneel(i),this.steady(i,1,r.pelvisTurn,r.hips[i],r.knees[i],r.ankles[i]),this.fold(2+i,r.hips[i],r.knees[i],r.ankles[i],u.p,.065,_x.subVectors(r.hips[i],r.hips[1-i]));let p=[r.shoulders[i],r.elbows[i],r.wrists[i],this.palms[i]],m=f8.copy(r.chestTurn).invert(),h=!!e?.holding(i?1:-1,!0),g=e&&!h?1-y8(e.barTo(s.p),.15,.35):0;for(let e=0;e<3;e++){let n=i8.subVectors([o.p,s.p,c.p][e],[a.p,o.p,s.p][e]).normalize().applyQuaternion(m),l=this.drawn[i][e];if(l.lengthSq()||l.copy(n),e===2&&t)break;h?l.copy(n):T8(l,n,1-(1-Math.max(this.exact,g))*Math.exp(-G.arms.follow*ib),(G.arms.swift+3*G.arms.swift*g)*ib);let u=[_9.upperArm,_9.forearm,.092][e],d=p[e+1].copy(p[e]).addScaledVector(i8.copy(l).applyQuaternion(r.chestTurn),u);!h&&this.frees(d,[o,s,c][e].p)&&(l.subVectors(d,p[e]).normalize(),d.copy(p[e]).addScaledVector(l,u),l.applyQuaternion(m))}h||this.steady(i,0,r.chestTurn,r.shoulders[i],r.elbows[i],r.wrists[i]),h||this.fold(i,r.shoulders[i],r.elbows[i],r.wrists[i],o.p,.05,_x.subVectors(r.shoulders[i],r.shoulders[1-i])),t?this.hold(i,h?c.p:void 0,g):(this.wrists[i].live=!1,this.fresh=!1),E8(r.ankles[i],r.balls[i],_9.foot),n&&this.shoe(i)}}},y5=(e=0,t=0,n=0)=>new H(e,t,n),b5=y5(1),x5=x0.clone().lerp(tv,.5),S5=e=>e.clone().sub(x5).multiplyScalar(.001).applyAxisAngle(b5,-b0);S5(T0(599)),C0.clone().applyAxisAngle(b5,-b0),S5(x0),S5(cv),S5(uv),S5(uv.clone().addScaledVector(dv,72)),S5(rv),S5(ov),S5(av),S5(sv),S5(iv).add(y5(0,.043,-.11)),S5(iv).add(y5(0,-.03,.082)),lv-.032,new V,new V,new V,y5(),y5(),y5(),y5(),y5(),y5(),y5(),y5(),y5(),y5(),y5(),y5(),y5();var C5=()=>new H;new H(0,1,0),C5(),C5(),C5(),C5(),C5(),C5(),C5(),C5(),C5(),C5(),C5(),new yn;var w5=(e=0,t=0,n=0)=>new H(e,t,n);w5(0,1,0),new class{k;constructor(e){let t=t=>(e[t+1][1]-e[t][1])/(e[t+1][0]-e[t][0]);this.k=e.map(([n,r,i],a)=>{if(i!==void 0)return[n,r,i];if(!a||a===e.length-1)return[n,r,0];let o=t(a-1),s=t(a);return[n,r,o*s>0?2*o*s/(o+s):0]})}at(e){let{k:t}=this,n=t[t.length-1];if(e<=t[0][0])return t[0][1];if(e>=n[0])return n[1];let r=1;for(;t[r][0]<e;)r++;let[i,a,o]=t[r-1],[s,c,l]=t[r],u=s-i,d=(e-i)/u,f=1-d;return a*(1+2*d)*f*f+c*d*d*(3-2*d)+u*(o*d*f*f-l*d*d*f)}}([[0,0]]),(()=>{let e=w5(0,-.105,-.115).normalize(),t=w5(1);return new V().setFromRotationMatrix(new U().makeBasis(t,e,w5().crossVectors(t,e))).invert()})();var T5=new H,E5=new H,e7=new H,t7=new H,n7=new H,r7=new H,i7=new H,a7=new H,o7=new H,s7=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),c7=e=>(e=s7(e))*e*(3-2*e),l7=(e,t,n)=>(T5.subVectors(n,t).normalize(),E5.subVectors(e,t),E5.addScaledVector(T5,-E5.dot(T5)).length());function u7(e,t,n,r,i){T5.subVectors(n,e);let a=s7(T5.length(),Math.abs(r-i)+.02,r+i-.001);T5.normalize(),n.copy(e).addScaledVector(T5,a);let o=(r*r-i*i+a*a)/(2*a);E5.subVectors(t,e),E5.addScaledVector(T5,-E5.dot(T5)),E5.lengthSq()<1e-8||t.copy(e).addScaledVector(T5,o).addScaledVector(E5.normalize(),Math.sqrt(Math.max(0,r*r-o*o)))}var d7=new H,f7=new H,p7=new H;function m7(e,t,n,r,i,a){let o=r.distanceTo(n),s=f7.subVectors(n,t).angleTo(d7.subVectors(r,n)),c=.05*Math.log1p(Math.exp((s-G.rises.wrist)/.05));if(!(c<.001)){for(let l=0;l<4;l++){d7.subVectors(r,n).normalize(),f7.subVectors(n,t).normalize();let l=d7.angleTo(f7)-s+c;if(l<1e-4||p7.crossVectors(d7,f7).lengthSq()<1e-6)break;n.copy(r).addScaledVector(d7.applyAxisAngle(p7.normalize(),l),-o),u7(e,t,n,i,a)}r.sub(n).setLength(o).add(n)}}function h7(e,t,n,r,i=1e-9){r7.subVectors(t,e),i7.subVectors(r,n),a7.subVectors(e,n);let a=r7.lengthSq(),o=i7.lengthSq(),s=r7.dot(i7),c=r7.dot(a7),l=i7.dot(a7),u=a*o-s*s,d=s7((s*l-c*o+.5*i*a*o)/(u+i*a*o+1e-12)),f=(s*d+l)/o;return(f<0||f>1)&&(f=s7(f),d=s7((s*f-c)/a)),n7.copy(a7).addScaledVector(r7,d).addScaledVector(i7,-f),d}function g7(e,t,n,r,i){i7.subVectors(n,e).normalize(),r7.subVectors(t,e),r7.addScaledVector(i7,-r7.dot(i7));let a=r7.length();a<1e-4||(r7.divideScalar(a),a7.crossVectors(i7,r7),t.addScaledVector(a7,i*r.dot(a7)*Math.min(1,a/.03)))}var _7=e=>e>-.03?.012*Math.log1p(Math.exp(e/.012)):0;function v7(e,t,n){if(n)for(let r=0;r<2;r++)for(let i=0;i<3;i++){let i=e.shoulders[r],a=e.elbows[r],o=e.wrists[r],s=h7(a,o,e.hips[r],e.knees[r]),c=n*_7(G.muscle.fit.arm-n7.length());if(!c)break;i7.subVectors(o,i).normalize(),r7.subVectors(a,i),r7.crossVectors(i7,r7).setLength(r?-1:1),a7.copy(o),a.addScaledVector(r7,Math.min(c,.05)*c7((.95-s)/.4)),u7(i,a,o,t.upperArm,t.forearm),o.copy(a7)}}var y7=()=>!0,b7=(e,t=e)=>{let n=w9(e,y7());return n>t.y+.3?t.y-1:n};function x7(e,t,n){let r=-1;for(let[i,a,o]of G.muscle.shoe)T5.set(i,a,o).applyQuaternion(t).add(e),r=Math.max(r,b7(T5,n)-T5.y);return r}var S7=new V,C7=e=>e>-.12?.03*Math.log1p(Math.exp(e/.03)):0;function w7(e,t,n,r){for(let i=0;i<2;i++){let a=t.hips[i],o=t.ankles[i],s=e.ankles[i],c=t.toes[i],l=e.toes[i],u=G.muscle.fit.sole,d=C7(x7(o,c,s)-u);if(!d)continue;let f=c7(r/.05);c.slerp(l,f*s7(d/.4)),r7.subVectors(o,a).normalize(),o.y+=f*C7(x7(o,c,s)-u),i7.subVectors(o,a).normalize(),t.knees[i].sub(a).applyQuaternion(S7.setFromUnitVectors(r7,i7)).add(a),u7(t.hips[i],t.knees[i],o,n.thigh,n.shin),t.balls[i].set(0,-.105,-.115).applyQuaternion(c).add(o)}}function T7(e,t,n,r){for(let n=0;n<4;n++){let i=n>1,a=n%2,o=(i?t.hips:t.shoulders)[a],s=(i?t.knees:t.elbows)[a],c=(i?t.ankles:t.wrists)[a],l=(i?e.knees:e.elbows)[a];i?r.thigh:r.upperArm,i?r.shin:r.forearm;let u=c7((l.y-b7(l)-.01)/.03);if(!u)continue;r7.subVectors(c,o).normalize(),i7.subVectors(s,o);let d=i7.dot(r7);i7.addScaledVector(r7,-d);let f=i7.length();t7.set(0,-1,0).addScaledVector(r7,r7.y);let p=t7.length();if(f<.02||p<.2)continue;t7.divideScalar(p),a7.crossVectors(r7,t7);let m=Math.atan2(i7.dot(a7),i7.dot(t7));m<0&&(a7.negate(),m=-m);let h=(o.y+d*r7.y-b7(s,l)-(i?G.muscle.fit.kneels:G.muscle.fit.elbow))/(f*p),g=Math.acos(s7(1-.03*Math.log1p(Math.exp((1-h)/.03)),-.3,1));if(m>=g)continue;let _=1-c7((b7(s,l)-b7(l)-.2)/.15),v=m+(g-m)*u*_*c7((p-.2)/.35)*c7((m-.2)/.4);s.copy(o).addScaledVector(r7,d).addScaledVector(t7,f*Math.cos(v)).addScaledVector(a7,f*Math.sin(v))}}var E7=.6,e9=[0,0,0,0,0,0],t9=Array.from({length:6},()=>new H),n9=0;function r9(e){T5.copy(n7).lerp(t9[e],1-c7(n7.length()/.12));let t=T5.length();return n9=c7((t-.01)/.12),T5.divideScalar(t+1e-9),n7.dot(T5)}function i9(e,t,n){T5.subVectors(t.wrists[n],t.shoulders[n]).normalize(),E5.subVectors(t.elbows[n],t.shoulders[n]),E5.addScaledVector(T5,-E5.dot(T5));let r=1-c7(E5.length()/.06);r&&(T5.subVectors(e.wrists[n],e.shoulders[n]).normalize(),E5.subVectors(e.elbows[n],e.shoulders[n]),E5.addScaledVector(T5,-E5.dot(T5)),t.elbows[n].addScaledVector(E5.clampLength(0,.06),r))}function a9(e,t,n,r,i){let{thigh:a,shin:o,upperArm:s,forearm:c}=r,{seat:l,knee:u}=G.muscle.fit,d=(e,t=e)=>e.y-b7(e,t),f=e=>.012*Math.log1p(Math.exp(e/.012)),p=Math.max(0,e.pelvis.y-t.pelvis.y);for(let r=0;r<3;r++){let m=i*Math.min(r?Math.max(...[0,1].map(n=>{let r=d(e.knees[n]);return f((r<u[0]?r:Math.max(u[0],r-.015))-d(t.knees[n],e.knees[n]))*(1-c7((r-u[1])/u[2]))*(1-c7((e.knees[n].y-e.hips[n].y-.08)/.2))})):f(l-d(t.pelvis,e.pelvis)),p);if(!(m<1e-4)){p-=m;for(let e=0;e<2;e++){let n=t.hips[e],r=t.ankles[e];r7.subVectors(r,n).normalize(),o7.copy(n).y+=m,i7.subVectors(r,o7).normalize(),t.knees[e].sub(n).applyQuaternion(S7.setFromUnitVectors(r7,i7)).add(o7)}for(let e of[t.pelvis,t.waist,t.chest,t.neck,t.head,...t.shoulders,...t.hips])e.y+=m;for(let r=0;r<2;r++){u7(t.hips[r],t.knees[r],t.ankles[r],a,o),e7.copy(t.wrists[r]);let i=m*c7((d(e7,e.wrists[r])-.08)/.12);t.wrists[r].y+=i,t.elbows[r].y+=i,i9(e,t,r),u7(t.shoulders[r],t.elbows[r],t.wrists[r],s,c),n[r].add(t7.subVectors(t.wrists[r],e7))}}}}function o9(e,t,n,{upperArm:r,forearm:i},a,o){let s=t.shoulders[a],c=t.elbows[a],l=t.wrists[a],u=o*(1-c7((l.distanceTo(s)-.14)/.16));u&&(e7.copy(l),T5.subVectors(e.wrists[a],e.shoulders[a]).clampLength(0,.09),T5.y<0&&(T5.y*=c7((l.y-b7(l,e.wrists[a])-.12)/.12)),l.addScaledVector(T5,u),E5.subVectors(e.elbows[a],e.shoulders[a]),c.lerp(E5.add(s),u),u7(s,c,l,r,i),n[a].add(t7.subVectors(l,e7)))}function s9(e,t,n,r,i=1){let{thigh:a,shin:o,upperArm:s,forearm:c}=r,{leg:l,hand:u,arm:d,far:f}=G.muscle.fit;a9(e,t,n,r,i);for(let n=0;n<2;n++){e7.subVectors(t.ankles[n],t.hips[n]);let r=c7((e7.length()/(a+o)-.72)/.12);if(!r)continue;let i=Math.min(l7(e.knees[n],e.hips[n],e.ankles[n]),a-.01,o-.01),s=Math.sqrt(a*a-i*i)+Math.sqrt(o*o-i*i);e7.subVectors(t.ankles[n],t.hips[n]);let c=e7.length(),u=Math.min(.125,l+.1*c7((b7(t.knees[n],e.knees[n])-t.knees[n].y-.04)/.08)),d=s7(s-c,0,u)*r;t7.copy(e7).multiplyScalar(d/c),t7.y<0&&(t7.y=0);let f=c7(r/.15),p=c7((s-c-u)/.05)*r;if(r7.copy(t.ankles[n]),i7.copy(t.knees[n]),t.ankles[n].add(t7),t.balls[n].add(t7),u7(t.hips[n],t.knees[n],t.ankles[n],a,o),p>0){let e=t.hips[n],r=t.knees[n];t7.subVectors(t.ankles[n],e).normalize(),o7.subVectors(r,e);let i=o7.dot(t7);o7.addScaledVector(t7,-i),a7.subVectors(e,t.hips[1-n]),a7.y=0,a7.addScaledVector(t7,-a7.dot(t7));let a=a7.length();if(o7.length()>.02&&a>.02){let t=Math.atan2(n7.crossVectors(o7,a7).dot(t7),o7.dot(a7));o7.applyAxisAngle(t7,s7(t,-.6,E7)*p*c7((a-.02)/.1)*c7((2.8-Math.abs(t))/.6)),r.copy(e).addScaledVector(t7,i).add(o7)}}t.ankles[n].lerpVectors(r7,t.ankles[n],f),t.knees[n].lerpVectors(i7,t.knees[n],f),f<1&&u7(t.hips[n],t.knees[n],t.ankles[n],a,o)}i<1&&w7(e,t,r,1-Math.sqrt(i));for(let a=0;a<2;a++){o9(e,t,n,r,a,i);let o=t.shoulders[a],l=t.elbows[a],p=t.wrists[a];e7.copy(p);let m=e.wrists[a],h=e.elbows[a];for(let r=0;r<2;r++)o7.subVectors(n[a],p).add(m),h7(m,o7,e.hips[r],e.knees[r]),t9[r].copy(n7),h7(e.shoulders[a],h,e.hips[r],e.knees[r],.04),t9[2+r].copy(n7),h7(h,m,e.hips[r],e.knees[r],.04),t9[4+r].copy(n7),h7(p,n[a],t.hips[r],t.knees[r]),r9(r),e9[r]=i*(1-c7(-2*T5.y))*n9,h7(o,l,t.hips[r],t.knees[r],.04),r9(2+r),e9[2+r]=i*n9,h7(l,p,t.hips[r],t.knees[r],.04),r9(4+r),e9[4+r]=i*n9;for(let e=0;e<3;e++){for(let e=0;e<2;e++){h7(p,o7.copy(n[a]).add(p).sub(e7),t.hips[e],t.knees[e]);let r=e9[e]*_7(u-r9(e));r&&(T5.y<0&&(T5.y*=.2),p.addScaledVector(T5.normalize(),r))}t7.subVectors(p,e7).clampLength(0,f),p.copy(e7).add(t7),u7(o,l,p,s,c);for(let e=0;e<2;e++)for(let[n,r,i]of[[o,l,0],[l,p,1]]){let a=h7(n,r,t.hips[e],t.knees[e],.04),u=e9[2+2*i+e]*_7(d-r9(2+2*i+e)),f=i?1-a:a;u&&f>.05&&(T5.y<0&&(T5.y*=.2),g7(o,l,p,T5.normalize(),Math.min(u,.03)*f*c7((f-.05)/.4)),u7(o,l,p,s,c))}}n[a].add(t7.subVectors(p,e7))}T7(e,t,n,r);for(let e=0;e<2;e++)m7(t.shoulders[e],t.elbows[e],t.wrists[e],n[e],s,c)}var c9=(e=0,t=0,n=0)=>new H(e,t,n);c9(0,1,0),new U;var l9=x0.clone().lerp(tv,.5),u9=e=>e.clone().sub(l9).multiplyScalar(.001).applyAxisAngle(c9(1),-b0);[x0,tv].map(u9);var d9=u9(uv);[[rv,av],[rv,iv],[iv,av],[rv,tv],[av,x0]].map(e=>e.map(u9)).concat([[d9.clone().setX(-Math.abs(d9.x)-.05),d9.clone().setX(Math.abs(d9.x)+.05)]]),u9(T0(599)),C0.clone().applyAxisAngle(c9(1),-b0);var f9=(e=0,t=0,n=0)=>new H(e,t,n);f9(),f9(),f9(),f9(),f9(),f9(),f9(),f9(),f9(),new V,new V;var p9=(e=0,t=0,n=0)=>new H(e,t,n);p9(),p9(),p9(),p9(),p9(),p9(),p9(),p9(),new H,new H,new H,new H,new H,Array.from({length:2048},()=>void 0),new Uint32Array(new Float64Array(2).buffer),((e=0,t=0,n=0)=>new H(e,t,n))();var m9=x0.clone().lerp(tv,.5).multiplyScalar(.001),h9=new V().setFromAxisAngle(new H(1,0,0),-b0);cv.clone().multiplyScalar(.001).sub(m9).applyQuaternion(h9),new V,new H,new H,new xr(0,0,0,`YXZ`),T0(599),new H,new H,new H,new V,new V,new V,new H;var g9=Math.PI/180;50*g9,74*g9,72*g9,84*g9,new V,new V,new H,new H,new H;var _9={back:.165,neck:.125,collar:.17,upperArm:.345,forearm:.275,hip:.095,thigh:.45,shin:.43,foot:Math.hypot(.105,.115)},v9=(e=0,t=0,n=0)=>new H(e,t,n),y9=()=>[v9(),v9()],b9=[`pelvis`,`waist`,`chest`,`neck`,`head`,`eye`,`bars`],x9=[`shoulders`,`elbows`,`wrists`,`hips`,`knees`,`ankles`,`balls`],S9=[`pelvisTurn`,`chestTurn`,`headTurn`,`barsTurn`],C9=class{pelvis=v9();waist=v9();chest=v9();neck=v9();head=v9();eye=v9();bars=v9();shoulders=y9();elbows=y9();wrists=y9();hips=y9();knees=y9();ankles=y9();balls=y9();pelvisTurn=new V;chestTurn=new V;headTurn=new V;barsTurn=new V;toes=[new V,new V];blend(e,t,n){for(let r of b9)this[r].lerpVectors(e[r],t[r],n);for(let r of S9)this[r].slerpQuaternions(e[r],t[r],n);for(let r=0;r<2;r++){for(let i of x9)this[i][r].lerpVectors(e[i][r],t[i][r],n);this.toes[r].slerpQuaternions(e.toes[r],t.toes[r],n)}return this}};new V().setFromAxisAngle(v9(1),-b0),x0.clone().lerp(tv,.5),[-1,1].map(e=>E0(0,0,-mv*e).sub(x0)),[-1,1].map(e=>v9(e*pv.x,pv.y,pv.z)),T0(599),new U,new H(.001,.001,.001),v9(1,1,1),v9(0,1,0),v9(1),v9(0,1,0),v9(),v9(),v9(),v9(),v9(),v9(),v9(),v9(),v9(),v9(),v9(),v9(),v9(),v9(),v9(),v9(),y9(),y9(),y9(),y9(),new V,new V,y9(),new U,new U,new V,new V,v9(),new V,new V,new xr(0,0,0,`YXZ`),new U,hn.smoothstep;function w9(e,t){if(!t)return e8(e.x,-e.z,!1);let n=tb(e.x,-e.z);return e8(n.x,n.d,!0)}new V,v9(),v9(),v9();var T9={stays:[.072,.376],there:[.782,.917],open:[[-.005,.096],[.289,.39]],shut:[[.716,.867],[.857,.975]],way:[[[.15,-32,10.8,-.8],[.31,-30.2,5.6,20.4],[.45,-25.8,5.8,30.5],[.61,-24.7,3.3,35.4],[.685,-16.2,-.9,34.9]],[[.4,-8.578,-6.245,33.52],[.44,-16.197,3.551,32.562],[.49,-15.324,10.429,25.04],[.555,-11.949,11.22,11.288],[.65,.1,16.392,.808],[.76,19.6,17.721,-7.681]]],turns:[[[0,0],[.12,-5],[.33,-22],[.62,-48],[.772,-54],[.86,-35],[.95,-3],[1,0]],[[0,0],[.13,13],[.22,30.888],[.3,47.692],[.36,57.689],[.43,59.956],[.52,50.572],[.64,8],[.76,-12],[.888,-14],[.95,-3],[1,0]]],back:.009,cocks:[.22,.399,.621,.749],rolls:[[.676,.088,.32,.611,.82],[-.187,.442,.497,.7,.84]],aside:[.5,1.2],elbow:[[[-.42,-.53,.45],[-.75,-.35,.55]],[[.819,.328,.706],[.801,-.759,.2]]],lifts:[.135,.45],bends:[[.04,.3,.74,.98],[.033,.332,.526,1.051]],arms:[[[0,-.1,-.47,-.88],[.06,-.07,-.38,-.92],[.12,.02,-.12,-.99],[.18,.14,.13,-.98],[.24,.28,.21,-.94],[.3,.38,.14,-.91],[.36,.46,.05,-.89],[.48,.46,-.13,-.88],[.54,.41,-.3,-.86],[.6,.42,-.46,-.79],[.66,.52,-.51,-.68],[.72,.55,-.58,-.6],[.78,.42,-.61,-.67],[.84,.26,-.49,-.83],[.9,.15,-.38,-.91],[1,.06,-.28,-.96]],[[0,.09,-.45,-.89],[.06,.03,-.39,-.92],[.12,-.23,-.36,-.91],[.18,-.5,-.55,-.67],[.24,-.53,-.77,-.36],[.3,-.66,-.76,-.01],[.36,-.76,-.59,.27],[.42,-.82,-.53,.2],[.48,-.89,-.45,.02],[.54,-.86,-.43,-.28],[.6,-.8,-.41,-.43],[.66,-.76,-.46,-.46],[.72,-.66,-.51,-.55],[.78,-.5,-.45,-.74],[.84,-.25,-.32,-.91],[.9,-.1,-.3,-.95],[1,-.06,-.27,-.96]]],bent:.75,twist:.312,leads:[.268,.524,.74,1],rises:[.031,.389,.78,1.08],most:2.75,hand:{bend:[8,22,14],under:[44,18]}},{smoothstep:E9,smootherstep:eS}=hn,tS=(e,[t,n,r,i])=>eS(e,t,n)*(1-eS(e,r,i)),nS=class{t;p;from;m;constructor(e,t,n,r=[]){this.t=e,this.p=t,this.from=n;let i=e.length,a=e.slice(1).map((t,n)=>t-e[n]);this.m=t.map(()=>[]),t[0].forEach((e,o)=>{let s=n?.[o],c=s===void 0,l=[c?.5:0],u=[c?1.5*(t[1][o]-t[0][o])/a[0]:s];for(let e=1;e<i-1;e++){let n=1/a[e-1],r=1/a[e],i=2*(n+r),s=3*((t[e][o]-t[e-1][o])*n*n+(t[e+1][o]-t[e][o])*r*r),c=i-n*l[e-1];l[e]=r/c,u[e]=(s-n*u[e-1])/c}this.m[i-1][o]=c?1.5*(t[i-1][o]-t[i-2][o])/a[i-2]*2-u[i-2]:r[o],c&&(this.m[i-1][o]/=2-l[i-2]);for(let e=i-2;e>=0;e--)this.m[e][o]=u[e]-l[e]*this.m[e+1][o]})}at(e,t=0){let{t:n,p:r,m:i}=this,a=n.length-1;if(!this.from){if(e<n[0])return r[0][t]+i[0][t]*(e-n[0]);if(e>n[a])return r[a][t]+i[a][t]*(e-n[a])}let o=0;for(;o<n.length-2&&e>n[o+1];)o++;let s=n[o+1]-n[o],c=Math.min(1,Math.max(0,(e-n[o])/s)),l=1-c;return r[o][t]*(1+2*c)*l*l+r[o+1][t]*(1+2*l)*c*c+s*(i[o][t]*c*l*l-i[o+1][t]*c*c*l)}},rS=new V().setFromAxisAngle(new H(1,0,0),-b0),iS=C0.clone().applyQuaternion(rS),aS=T0(599).sub(cv).multiplyScalar(.001).applyQuaternion(rS),oS=new V,sS=new H,cS=(e,t)=>e.sub(aS).applyQuaternion(oS.setFromAxisAngle(iS,-t)).add(aS),lS=T9.turns.map(e=>new nS(e.map(e=>e[0]),e.map(e=>[e[1]*Math.PI/180]),[0],[0])),uS=T9.arms.map(e=>new nS(e.map(e=>e[0]),e.map(e=>e.slice(1)))),dS=new Map;function fS(e,t){let n=e+2*Math.round(t.x*1e5),r=dS.get(n);if(r)return r;let{stays:i,there:a,way:o}=T9,s=e=>cS(t.clone(),wb(e)),c=.002,l=[i[e],a[e]].map(e=>({p:s(e).toArray(),v:s(e+c).sub(s(e-c)).divideScalar(2*c).toArray()}));return r=new nS([i[e],...o[e].map(e=>e[0]),a[e]],[l[0].p,...o[e].map(e=>e.slice(1).map(e=>e/100)),l[1].p],l[0].v,l[1].v),dS.set(n,r),r}var pS=()=>({place:new H,angle:0,roll:0,open:0,aside:0,back:0,own:0,arm:new H(0,0,-1),elbow:new H,bends:0});function mS(e,t,n,r){let i=Math.abs(e),a=e>0,o=+(a===!!t),s=T9,c=a?1:-1;if(r.place.copy(n),r.angle=r.roll=r.back=r.open=r.own=r.bends=0,!i||i>=1)return r;if(r.place.x*=c,i<=s.stays[o]||i>=s.there[o])cS(r.place,wb(i));else{let e=fS(o,r.place);r.place.set(e.at(i,0),e.at(i,1),e.at(i,2))}let[l,...u]=s.rolls[o];return r.place.x*=c,r.angle=c*lS[o].at(i),o&&(r.back=s.back*tS(i,s.cocks)),r.roll=l*tS(i,u),r.open=E9(i,s.open[o][0],s.open[o][1])*(1-hn.clamp((i-s.shut[o][0])/(s.shut[o][1]-s.shut[o][0]),0,1)),r.aside=s.aside[1]+(s.aside[0]-s.aside[1])*E9(i,s.open[o][0],s.open[o][1])*(1-E9(i,s.there[o]-.06,s.there[o]+.01)),r.own=eS(i,0,.22)*(1-eS(i,.86,1)),r.arm.set(c*uS[o].at(i,0),uS[o].at(i,1),uS[o].at(i,2)).normalize(),r.elbow.fromArray(s.elbow[o][0]).lerp(sS.fromArray(s.elbow[o][1]),eS(i,s.lifts[0],s.lifts[1])),r.elbow.x*=c,r.bends=tS(i,s.bends[o]),r}var hS=e=>({twist:Math.sign(e)*T9.twist*tS(Math.abs(e),T9.leads),rises:tS(Math.abs(e),T9.rises)});function gS(e,t,n){let r=new H().copy(aS).negate().applyQuaternion(oS.setFromAxisAngle(iS,wb(t))).add(aS);n.bars.copy(r.applyQuaternion(e.barsTurn)).add(e.bars),n.barsTurn.copy(e.barsTurn).multiply(oS)}var _S=(e,t)=>t.setFromAxisAngle(iS,-e),vS={flat:!1,first:{off:[0,.17],on:[.38,.58],keys:[[0,.2,-.84,.3],[.12,.48,-.8,-.04],[.24,.42,-.7,-.46],[.34,.22,-.76,-.36],[.44,.09,-.79,-.12],[.56,.03,-.79,.16]]},last:{off:[.03,.2],on:[.55,.82],keys:[[.06,.02,-.9,.2],[.18,.08,-.9,-.02],[.3,.05,-.86,-.28],[.4,-.12,-.74,-.5],[.5,-.25,-.56,-.64],[.62,-.2,-.55,-.55],[.8,-.02,-.62,-.18]]},late:.06,stays:[.29,.48],soft:.05,again:[[.52,.48],[.29,.31],[.17,.41],[0,.59]],second:[.85,1],slower:[-.24,0],hangs:[.05,-.86,-.05],knee:.3,toes:.35},yS={first:{off:[.082,.17],on:[.72,.87],keys:[[.07,.226,-.785,.258],[.12,.28,-.806,.065],[.18,.333,-.72,-.194],[.24,.344,-.645,-.355],[.3,.29,-.602,-.398],[.36,.215,-.613,-.312],[.42,.161,-.634,-.194],[.48,.14,-.645,-.129],[.57,.14,-.634,-.151],[.67,.172,-.613,-.258],[.74,.194,-.591,-.366],[.8,.215,-.591,-.43],[.84,.23,-.6,-.47]]},last:{off:[.24,.36],on:[.8,.91],keys:[[.24,.3,-.817,.258],[.3,.247,-.774,.172],[.36,.172,-.667,.032],[.42,.151,-.591,-.075],[.48,.14,-.581,-.108],[.57,.14,-.581,-.118],[.67,.161,-.495,-.215],[.74,.194,-.419,-.312],[.8,.194,-.473,-.355],[.84,.183,-.505,-.366],[.91,.17,-.57,-.34]]},kick:.082,end:.892,late:.04,knee:.16},bS=[1,1],{smootherstep:xS}=hn,SS=(e,t,n)=>{let r=Math.max(0,1-Math.abs(e-t)/(4*n));return Math.min(e,t)-r*r*n},CS=[vS.first,vS.last,yS.first,yS.last].map(e=>new nS(e.keys.map(e=>e[0]),e.keys.map(e=>e.slice(1)))),wS=new nS([...vS.again].map(e=>-e[0]),vS.again.map(e=>[e[1]]),[0],[1]);function TS(e,t,n,r,i,a){if(e.orbit){let o=(t?1:-1)===e.side?0:1,s=yS,c=o?s.last:s.first,l=Math.min(c.on[1],Math.max(.8,e.end-s.late)),u=CS[2+o];return a.copy(r).multiplyScalar((t?1:-1)*n*u.at(e.s,0)).addScaledVector(i,n*u.at(e.s,2)),a.y+=n*u.at(e.s,1),xS(e.s,...c.off)*(1-xS(e.s,Math.min(c.on[0],l-.09),l))}let o=vS,s=(t?1:-1)===e.side?0:1,c=s?o.last:o.first,l=o.stays[s],u=e.s,d=1;if(e.carried){let e=f2()-G.tail.settle;u=s?u<e?wS.at(u-e)+(e-.59)*Math.max(0,1+(u-e)/.29):u:-SS(-u,-l,o.soft)}else d=xS(u,c.off[0],c.off[1]+(e.size===bS?0:.3*o.slower[s])),e.stay&&(u+=e.stay*(SS(u,l,o.soft)-u));let f=s?Math.max(.6,Math.min(c.on[1],e.end-o.late)):c.on[1],p=s?Math.max(.44,Math.min(c.on[0],f-.2)):c.on[0];d*=1-xS(e.s,p,f)*(1-e.stay);let m=CS[s],[h,g,_]=o.hangs.map((t,r)=>n*(t+(m.at(u,r)-t)*e.size[s]));return a.copy(r).multiplyScalar(e.side*h).addScaledVector(i,_),a.y+=g,d}var ES={on:!1,up:[[.785,.72],[.8,.73]],ahead:[[-.12,-.11],[-.15,-.12]],back:[[38,39],[42,41]],legs:.16,rise:.46,slide:.1,folds:5,idle:[.45,.62,.6],when:[.12,.08,.72],near:[.25,.9],beat:.7,wakes:.3,tires:4};function eC(e,t,n,r){let i=ES,a=e=>hn.lerp(hn.lerp(e[1][0],e[1][1],n),hn.lerp(e[0][0],e[0][1],n),t),o=n=>hn.lerp(i.idle[n],1,t)*Math.min(1,e.long/e.speed/i.beat),s=t=>Math.cos(2*Math.PI*(e.part-i.when[t])),c=Math.min(i.legs*r,i.rise*e.high),l=Math.min(i.slide*r,9.81*e.high*e.long/(4*Math.PI*e.speed**2));return{up:a(i.up)-o(0)*c*s(0),ahead:a(i.ahead)+o(1)*l*s(1),back:a(i.back)+o(2)*i.folds*s(2)}}var tC={..._9,back:.1914,neck:.134,collar:.208,drop:.0803,upperArm:.296,forearm:.277,hip:.1,thigh:.47,shin:.46,grip:.1047,nape:.01,slim:0},{smootherstep:nC}=hn,rC=tC,iC=tC.upperArm+tC.forearm,aC=Math.PI/180,Y={slope:[[.4,23],[.47,24],[.515,29],[.56,46],[.6,55],[.7,52]],climb:.6,sink:.55,hips:[-.615,.222],from:[-.655,.292],share:[.5,.42],crouch:[-.1,-.075],dab:.05,beside:[4,.4],waits:[1,4.5,1.2],astride:[1.5,.8],pump:[13,-.05,.02],room:[44,.095],calm:.045,swing:14,soften:.05,hand:.05,bank:[.36,.1],knees:[.85,.12],tall:.05,close:.85,steep:30,wing:[1.4,.3],lip:[.05,.12],ready:[[.2,.43,-.02],[.285,.16,.17]],off:[.04,.26],curl:.55,over:-.65,leave:.09,back:.055,passes:.22,pinned:.2,evens:[.535,.4,.7,.06],gives:{sinks:[.135,.23],ends:[.2,.85],hips:[-.75,-.7],back:36,single:1,rises:.05,runs:.05,blow:.06,takes:[.4,.15]},hang:[.14,.75,.1],past:.1,stagger:.08,free:[.9,.085,.34],clear:[-30,-10,50,105],early:110,quick:.02,fold:[.17,.34,.02],ankle:[18,42,10],spin:[.12,.143],bent:.985,slack:.3,firm:[[1,1,.9],[1,1,1],[1,1,1],[1,1,1]],outer:[.027,.024],reaches:.75,leaves:.1,lever:{at:[[.054,-.039],[.035,-.024]],out:.1,back:.14},knee:30,lies:[1,2,.08],lets:{grip:[.04,.055],most:2.4,turns:42},flesh:[.062,.075],shoe:.055,gap:.05,wide:1.6,apart:.135,way:.06,tucks:[.25,0,.25,.75,.02,.1],raise:.07,fast:6.5,pull:90,brake:1.2,most:3,home:.12,first:150,parts:[20,55],arc:.8,top:.1,folded:.34,shut:.6,near:[.6,-.4,.6],fly:{flat:[27,.45,.8],arms:.55,lip:.555,bank:.56,low:.42,neck:14,knee:.1,open:2.5,least:10,rise:.45,up:.6,press:.42},round:[.24,.3],tuck:[.3,.36],poke:[4,-20],nod:[.1,.22],give:.12,turnIn:.38,hug:[.04,.42,-.05],settle:.01,wrist:[.95,1.1],elbow:[[.22,-.3,.9],[.42,0,1.05]]},oC=()=>new H,sC=oC(),cC=oC(),X=oC(),lC=oC(),uC=oC(),dC=oC(),fC=oC(),Z=oC(),Q=oC(),pC=oC(),mC=oC(),hC=oC(),gC=new V,_C=new V,vC=new U,yC=(e,t,n)=>Math.min(n,Math.max(t,e)),bC=(e,t)=>e>8*t?e:t*Math.log1p(Math.exp(e/t)),xC=(e,t,n)=>{let r=yC((e-t)/(n-t),0,1);return r*r*(3-2*r)},SC=(e,t,n)=>e+(t-e)*n;function CC(e,t){let n=0;for(let r of[-.024,-.012,0,.012,.024]){let i=yC(t+r,e[0][0],e.at(-1)[0]),a=1;for(;e[a][0]<i;)a++;n+=SC(e[a-1][1],e[a][1],(i-e[a-1][0])/(e[a][0]-e[a-1][0]))/5}return n}function wC(e,t,n,r,i,a){Z.subVectors(t,e);let o=Z.length(),s=Math.min(o,r+i-1e-4);Z.divideScalar(o||1);let c=(r*r-i*i+s*s)/(2*s),l=Math.sqrt(Math.max(0,r*r-c*c));a.copy(n).addScaledVector(Z,-n.dot(Z)).normalize().multiplyScalar(l).addScaledVector(Z,c).add(e)}var TC=new V().setFromAxisAngle(new H(1,0,0),-b0);function EC(e,t,n,r,i){pC.set(1,0,0).applyQuaternion(e.barsTurn),Z.subVectors(e.wrists[t],e.elbows[t]),Z.addScaledVector(pC,-Z.dot(pC)),mC.subVectors(n,e.wrists[t]),Q.copy(mC).addScaledVector(pC,-mC.dot(pC));let a=Math.atan2(fC.crossVectors(Q,Z).dot(pC),Q.dot(Z)),o=Y.wrist[1];_C.setFromAxisAngle(pC,r*o*Math.tanh(Y.wrist[0]*a/o)*xC(Z.length()/i.forearm,.1,.4)),e.wrists[t].copy(n).addScaledVector(mC.applyQuaternion(_C),-1)}var ew=new H,tw=new H,nw=new H,rw=new H;function iw(e,t,n,r){let i=Math.max(1,Math.ceil(n*240-1e-6)),a=n/i,o=Math.exp(-a/r),s=e[2];if(a>0)for(let n=0;n<i;n++)for(let c=0,l=s+(t-s)*n/i,u=s+(t-s)*(n+1)/i;c<2;c++){let t=(u-l)/a*r,n=u-t+(e[c]-l+t)*o;l=e[c],e[c]=u=n}return e[2]=t,e[1]}var aw=new C9,ow=class{time=NaN;at=[];last=NaN;states=[];to(...e){let t=Math.abs(this.time-this.last);return this.last=this.time,t<.15&&this.states.length===e.length||(this.states=e.map(e=>[e,e,e])),this.at=e.map((e,n)=>iw(this.states[n],e,t,Y.calm))}let=[0,0];when=[NaN,NaN];go(e,t){let n=Math.abs(this.time-this.when[e]);return this.when[e]=this.time,this.let[e]=n<.15?yC(t,this.let[e]-n/Y.back,this.let[e]+n/Y.leave):t}high=0;then=NaN;loft(e,t){let n=Math.abs(this.time-this.then);this.then=this.time;let r=e.much*(1-t);return this.high=n<.15?e.up?Math.min(r,this.high+n/.22):Math.min(this.high,r):r}uneven=[0,0,0];met7=NaN;evens(e){let t=Math.abs(this.time-this.met7);return this.met7=this.time,t<.15||this.uneven.fill(e),iw(this.uneven,e,t,Y.evens[3])}long=[0,0,0];met1=NaN;arms(e){let t=Math.abs(this.time-this.met1);return this.met1=this.time,t<.15||this.long.fill(e),iw(this.long,e,t,Y.hand)}wings=[new H,new H];met3=[NaN,NaN];elbow(e,t,n){let r=Math.abs(this.time-this.met3[e]),i=this.wings[e];if(this.met3[e]=this.time,ew.subVectors(t.wrists[e],t.shoulders[e]).normalize(),tw.subVectors(t.elbows[e],t.shoulders[e]),tw.addScaledVector(ew,-tw.dot(ew)),!(tw.lengthSq()<1e-6)){if(tw.normalize(),r<.15&&i.lengthSq()){nw.copy(i).applyQuaternion(t.chestTurn),nw.addScaledVector(ew,-nw.dot(ew));let a=nw.angleTo(tw),o=Y.swing*r;a>o&&nw.lengthSq()>.05&&(nw.normalize(),rw.crossVectors(nw,tw),rw.dot(ew)<0&&ew.negate(),tw.copy(nw.applyAxisAngle(ew,o)),wC(t.shoulders[e],t.wrists[e],tw,n.upperArm,n.forearm,t.elbows[e]))}i.copy(tw).applyQuaternion(_C.copy(t.chestTurn).invert())}}bent=[new H,new H];met2=NaN;knees(e,t){let n=Math.abs(this.fell-this.met2);this.met2=this.fell;for(let r=0;r<2;r++){let i=this.bent[r];if(ew.subVectors(e.ankles[r],e.hips[r]).normalize(),tw.subVectors(e.knees[r],e.hips[r]),tw.addScaledVector(ew,-tw.dot(ew)),!(tw.lengthSq()<1e-6)){if(tw.normalize(),n<.15&&i.lengthSq()){nw.copy(i).applyQuaternion(e.pelvisTurn),nw.addScaledVector(ew,-nw.dot(ew)).normalize();let a=nw.angleTo(tw),o=Y.knee*n;a>o&&nw.lengthSq()>.5&&(rw.crossVectors(nw,tw),rw.dot(ew)<0&&ew.negate(),tw.copy(nw.applyAxisAngle(ew,o)),wC(e.hips[r],e.ankles[r],tw,t.thigh,t.shin,e.knees[r]))}i.copy(tw).applyQuaternion(_C.copy(e.pelvisTurn).invert())}}}lay;met9=NaN;going=0;lies(e,t){let n=Math.abs(this.fell-this.met9);if(this.met9=this.fell,!(n<.15)||!this.lay){this.going=9,this.lay={body:new C9().blend(e,e,0),palms:[t[0].clone(),t[1].clone()],hips:e.pelvis.clone()};return}let{body:r,hips:i,palms:a}=this.lay,[o,s,c]=Y.lies;n>1e-6&&(this.going+=(i.distanceTo(e.pelvis)/n-this.going)*(1-Math.exp(-n/.08))),i.copy(e.pelvis);let l=c*(1-hn.smoothstep(this.going,o,s)),u=l>1e-4?1-Math.exp(-n/l):1,d=(e,t,n,r,i)=>{ew.subVectors(e,t);let a=ew.length();return tw.subVectors(n,r).lerp(ew,u),tw.lengthSq()>1e-9&&tw.setLength(a),i.copy(tw)},f=aw.blend(r,r,0),p=(e,t,n,r,i,a)=>d(e,t,n,r,i).add(a);r.pelvis.lerp(e.pelvis,u);for(let[t,n]of[[`waist`,`pelvis`],[`chest`,`waist`],[`neck`,`chest`],[`head`,`neck`],[`eye`,`head`]])p(e[t],e[n],f[t],f[n],r[t],r[n]);for(let n=0;n<2;n++){let i=rw.copy(a[n]);p(e.hips[n],e.pelvis,f.hips[n],f.pelvis,r.hips[n],r.pelvis),p(e.knees[n],e.hips[n],f.knees[n],f.hips[n],r.knees[n],r.hips[n]),p(e.ankles[n],e.knees[n],f.ankles[n],f.knees[n],r.ankles[n],r.knees[n]),p(e.balls[n],e.ankles[n],f.balls[n],f.ankles[n],r.balls[n],r.ankles[n]),p(e.shoulders[n],e.neck,f.shoulders[n],f.neck,r.shoulders[n],r.neck),p(e.elbows[n],e.shoulders[n],f.elbows[n],f.shoulders[n],r.elbows[n],r.shoulders[n]),p(e.wrists[n],e.elbows[n],f.wrists[n],f.elbows[n],r.wrists[n],r.elbows[n]),p(t[n],e.wrists[n],i,f.wrists[n],a[n],r.wrists[n]),r.toes[n].slerp(e.toes[n],u)}for(let t of[`pelvisTurn`,`chestTurn`,`headTurn`])r[t].slerp(e[t],u);r.bars.copy(e.bars),r.barsTurn.copy(e.barsTurn),e.blend(r,r,0),t.forEach((e,t)=>e.copy(a[t]))}low=1;met0=NaN;touch(e){let t=Math.abs(this.time-this.met0);return this.met0=this.time,this.low=e?0:t<.15?Math.min(1,this.low+t/Y.soften):1,this.low*this.low*(3-2*this.low)}at0=Array.from({length:4},()=>new H);pace=Array.from({length:4},()=>new H);aim=Array.from({length:4},()=>new H);solver=Array.from({length:4},()=>new H);rates=Array.from({length:4},()=>new H);met=[NaN,NaN,NaN,NaN];late=[!1,!1,!1,!1];follow(e,t,n,r){let i=Math.abs(this.time-this.met[e]),a=this.at0[e],o=this.pace[e],s=this.aim[e],c=this.solver[e],l=this.rates[e];if(this.met[e]=this.time,!(i<.15)){a.copy(t),s.copy(t),c.copy(r),l.set(0,0,0),o.set(0,0,0),this.late[e]=!1;return}if(!i){this.late[e]?t.copy(a):(a.copy(t),s.copy(t));return}this.home[e]=n&&this.late[e]?this.home[e]+i:0;let u=xC(this.home[e]/Y.home,0,1);if(u===1){o.subVectors(t,s).divideScalar(i).clampLength(0,Y.fast),a.copy(t),s.copy(t),l.subVectors(r,c).divideScalar(i),c.copy(r),this.late[e]=!1;return}let d=uw.subVectors(t,s).divideScalar(i),f=dw.subVectors(t,a).divideScalar(i),p=fw.subVectors(r,c).divideScalar(i),m=yC(p.distanceTo(l),Y.pull*i,Y.most);if(l.copy(p),c.copy(r),s.copy(t),n&&!this.late[e]||f.length()<=Y.fast&&f.distanceTo(o)<=m){o.copy(f),a.copy(t),this.late[e]=!1;return}let h=f.sub(d).length()*i;f.setLength(Math.min(h/i,Math.sqrt(1.4*Y.brake*Y.pull*h))).add(d.clampLength(0,Y.fast)).clampLength(0,Y.fast),f.sub(o),o.add(f.clampLength(0,f.dot(o)<0?m*Y.brake:m)),a.addScaledVector(o,i).lerp(t,u),t.copy(a),this.late[e]=!0}home=[0,0,0,0];pins=[new H(-.13,-.485,.565),new H(.13,-.485,.565)];pinned=[new V,new V];gaps=[new H,new H];was=[new H,new H];which=NaN;gap=1;wasOff=[0,0];gapOff=[0,0];met4=NaN;met8=NaN;back=[1,1];left0=[new H,new H];turned0=[new V,new V];stood(e,t,n){let r=Math.abs(this.time-this.met8);this.met8=this.time,_C.copy(t).invert();for(let i=0;i<2;i++){if(n&&n.free[i]){this.back[i]=0;continue}let a=uw.copy(aS).applyQuaternion(e.barsTurn).add(e.bars).sub(e.ankles[i]).negate().applyQuaternion(_C);pT.copy(_C).multiply(e.toes[i]),!n||!(r<.15)?this.back[i]=1:this.back[i]||(this.left0[i].subVectors(this.pins[i],a),this.turned0[i].copy(pT).invert().premultiply(this.pinned[i])),n&&this.back[i]<1&&(this.back[i]=Math.min(1,this.back[i]+Math.max(r,1e-6)/Y.pinned));let o=1-nC(this.back[i],0,1);this.pins[i].copy(a).addScaledVector(this.left0[i],o),this.pinned[i].copy(pT).premultiply(_C.identity().slerp(this.turned0[i],o)),_C.copy(t).invert()}n||(this.which=NaN)}bridge(e,t,n){let r=Math.abs(this.time-this.met4),i=e.count-+!!e.carried;if(this.met4=this.time,r<.15&&this.which===this.which&&i!==this.which){this.gap=0;for(let e=0;e<2;e++)this.gapOff[e]=this.wasOff[e],this.gaps[e].subVectors(this.was[e],uw.subVectors(t.ankles[e],t.hips[e]))}else this.gap=r<.15?Math.min(1,this.gap+r/Y.passes):1;this.which=i;let a=1-xC(this.gap,0,1);for(let e=0;e<2;e++)a&&t.ankles[e].addScaledVector(this.gaps[e],a),this.was[e].subVectors(t.ankles[e],t.hips[e]),this.wasOff[e]=n[e]=SC(n[e],1-(1-n[e])*(1-this.gapOff[e]),a)}put(e,t){this.at0[e].copy(t)}is(e){return this.late[e]}far(e,t){let n=this.at0[e];return this.late[e]?Math.min(.6,Math.hypot(t.x-n.x,t.z-n.z)):0}tail=NaN;seen=NaN;rate=0;spin(e){let t=this.time-this.seen;return this.seen=this.time,Math.abs(t)<.15?t&&(this.rate+=((((e-this.tail+540)%360+360)%360-180)/t-this.rate)*(1-Math.exp(-Math.abs(t)/.02))):this.rate=0,this.tail=e,this.rate}fell=NaN;raised=[0,0,0];rose=NaN;raise(e){let t=Math.abs(this.fell-this.rose);return this.rose=this.fell,t<.15||this.raised.fill(e),iw(this.raised,e,t,Y.raise)}seat=[new H,new H];sat=[NaN,NaN];stands(e,t,n,r){let i=Math.abs(this.time-this.sat[e]),a=n.distanceTo(this.seat[e]);return this.sat[e]=this.time,this.seat[e].copy(n),r?t<.12:t<.04&&(!(i<.15)||a<=3*i+.01)}went=0;counted=NaN;since(e){let t=Math.abs(this.time-this.counted);return this.counted=this.time,this.went=e&&t<.15?this.went+this.rate*t:0}pumped=0;met5=NaN;pumps(e){let t=Math.abs(this.time-this.met5);return this.met5=this.time,this.pumped=t<.15?yC(this.pumped+(e?t/ES.wakes:-t/ES.tires),0,1):+e}met6=NaN;since6=0;turned=0;from=[0,0,0];runs=[0,0];ran=[0,0];bar=[NaN,NaN];last6=[NaN,NaN,NaN];give(e,t,n,r){let i=Y.gives,a=Math.abs(this.time-this.met6);this.met6=this.time,a<.15||(this.turned=0,this.since6=9,this.bar.fill(NaN));let o=a?(r-this.bar[0])/a:this.bar[1],s=a&&this.bar[1]===this.bar[1]?this.bar[1]-o:0;if(this.bar=[r,o],e.up){this.turned=e.front??0,this.since6=0;for(let e=0;e<2;e++)a&&(this.runs[e]=(t[e]-this.last6[e])/a);this.from=[...t],this.ran.fill(0)}else{this.since6+=a,this.since6<i.blow&&(this.runs[1]+=i.takes[+(this.turned<=1)]*s);for(let e=0;e<2;e++){let t=Math.exp(-a/i.runs);this.ran[e]+=this.runs[e]*i.runs*(1-t),this.runs[e]*=t}}this.last6=[...t];let c=this.since6;if(e.up||!this.turned||c>i.ends[1])return t;let l=nC(c,0,i.sinks[+(this.turned<=1)]),u=1-nC(c,i.ends[0],i.ends[1]),d=this.turned>1?0:i.single,f=[SC(i.hips[0],i.hips[1],n)-.02*d,d*i.rises-.01*n,i.back*aC];return t.map((e,t)=>SC(e,SC(this.from[t]+(this.ran[t]??0),f[t],l),u))}way=[[0,0,0],[0,0,0]];asked=[NaN,NaN];make(e,t,n=!1){let r=Math.abs(this.time-this.asked[e]);return this.asked[e]=this.time,r<.15||this.way[e].fill(t),iw(this.way[e],t,r,n?Y.quick:Y.way)}},sw=Math.atan2(.115,.105);function cw(e,t,n){let[r,i,a]=Y.ankle.map(e=>e*aC),o=e.toes[t],s=pC.set(1,0,0).applyQuaternion(o),c=mC.set(0,-.105,-.115).applyQuaternion(o);Q.subVectors(e.ankles[t],e.knees[t]),Q.addScaledVector(s,-Q.dot(s)).normalize();let l=Math.atan2(fC.crossVectors(Q,c).dot(s),Q.dot(c))-sw;o.premultiply(_C.setFromAxisAngle(s,-n*(bC(l-r,.3*a)-bC(-l-i,.3*a)))),e.balls[t].set(0,-.105,-.115).applyQuaternion(o).add(e.ankles[t])}var lw=[0,0],uw=new H,dw=new H,fw=new H,pw=new H,mw=new H,hw=new H;function gw(e,t,n,r){let i=9;for(let a=0;a<=8;a++){uw.lerpVectors(e,t,a/8),dw.subVectors(r,n);let o=yC((uw.x-n.x)*dw.x/dw.lengthSq()+(uw.y-n.y)*dw.y/dw.lengthSq()+(uw.z-n.z)*dw.z/dw.lengthSq(),0,1);i=Math.min(i,dw.multiplyScalar(o).add(n).distanceTo(uw))}return i}var _w=[0,0],vw=[0,0],yw=[0,0],bw=new H,xw=(e,t=0)=>e.clone().setX(t).sub(cv).multiplyScalar(.001).applyQuaternion(TC),Sw=(e,t,n)=>e.clone().lerp(t,n),Cw=(e,t,n)=>({a:e,b:t,r:n,from:new H,to:new H}),ww=[Cw(xw(Sw(av,sv,.3)),xw(ov),.02),Cw(xw(Sw(sv,av,.2)),xw(rv),.027),Cw(xw(rv),xw(iv),.017),Cw(xw(iv.clone().add(new H(0,26,-115))),xw(iv.clone().add(new H(0,-42,82))),.034),...[-1,1].map(e=>Cw(xw(Sw(ov,tv,.12),e*38),xw(tv,e*66),.01))],Tw=[-1,1].map(e=>Cw(xw(w0(e*h0.fork.legs/2,0,-h0.fork.offset),e*h0.fork.legs/2),xw(w0(e*h0.fork.legs/2,430,-h0.fork.offset),e*h0.fork.legs/2),.021)),Ew=xw(rv),eT=[xw(x0),xw(tv)],tT=[new H,new H],nT=[new H,new H],rT=.342,iT=new H,aT=new H,oT=new H,sT=new H,cT=new H;function lT(e,t,n){for(let[r,i]of[[ww,t],[Tw,n]])for(let t of r)t.from.copy(t.a).applyQuaternion(i).add(e),t.to.copy(t.b).applyQuaternion(i).add(e);eT.forEach((r,i)=>{let a=i?t:n;tT[i].copy(r).applyQuaternion(a).add(e),nT[i].set(1,0,0).applyQuaternion(a)})}function uT(e,t,n,r){iT.subVectors(t,e),aT.subVectors(r,n),oT.subVectors(e,n);let i=iT.dot(iT),a=aT.dot(aT),o=aT.dot(oT),s=iT.dot(oT),c=iT.dot(aT),l=i*a-c*c,u=l>1e-12?yC((c*o-s*a)/l,0,1):0,d=(c*u+o)/a;return d<0?(d=0,u=yC(-s/i,0,1)):d>1&&(d=1,u=yC((c-s)/i,0,1)),oT.addScaledVector(iT,u).addScaledVector(aT,-d).length()}function dT(e,t,n){sT.set(0,-.07,.02).applyQuaternion(t).add(e),cT.set(0,-.07,-.18).applyQuaternion(t).add(e);let r=-1;for(let e of Tw)r=Math.max(r,Y.shoe+e.r-uT(sT,cT,e.from,e.to));for(let e=0;e<=4;e++){iT.lerpVectors(sT,cT,e/4).sub(tT[0]);let t=iT.dot(nT[0]);r=Math.max(r,Y.shoe+Math.min(rT-Math.sqrt(Math.max(0,iT.lengthSq()-t*t)),.03-Math.abs(t)))}if(n)for(let e of ww)r=Math.max(r,Y.shoe+e.r-uT(sT,cT,e.from,e.to)-.3*(1-n));return r}function fT(e,t,n){let r=-1;for(let i of[ww,Tw])for(let a of i)r=Math.max(r,n+a.r-uT(e,t,a.from,a.to));for(let i=0;i<2;i++)for(let a=0;a<=6;a++){iT.lerpVectors(e,t,a/6).sub(tT[i]);let o=iT.dot(nT[i]);r=Math.max(r,n+Math.min(rT-Math.sqrt(Math.max(0,iT.lengthSq()-o*o)),.02-Math.abs(o)))}return r}var pT=new V,mT=new V,hT=new V().setFromAxisAngle(new H(1,0,0),-.25),gT=[new H(-.13,-.485,.565),new H(.13,-.485,.565)],_T=.155,vT=new H,yT=new V;function bT(e,t,n,r){return vT.subVectors(e,t).applyQuaternion(yT.copy(n).invert()).sub(gT[r]),Math.hypot(vT.x,Math.hypot(vT.y,vT.z)-_T)}var xT=[0,0],ST=new H,CT=new H,wT=new H;function TT(e,t,n,r,i,a){ST.copy(X).setY(0).normalize(),CT.set(0,1,0).cross(ST),wT.copy(aS).applyQuaternion(t.barsTurn).add(t.bars);for(let t=0;t<2;t++){let o=pw.copy(a.pins[t]).applyQuaternion(r).add(wT);n.toes[t].copy(r).multiply(a.pinned[t]);let s=xT[t]=TS(e,t,i,ST,CT,mw);n.ankles[t].copy(o).lerp(mw.add(n.hips[t]),s)}}var ET=[0,0];function eE(e,t,n,r=1,i,a=!0,o=0,s,c=rC,l,u=ET,d,f=0){let p=c.upperArm+c.forearm,m=c.thigh+c.shin;n.blend(e,e,0),X.subVectors(e.hips[1],e.hips[0]).normalize(),lC.set(0,1,0).applyQuaternion(t);let h=yC(lC.y*1.4,0,1);lC.addScaledVector(X,-lC.dot(X)).normalize(),uC.crossVectors(lC,X);let g=Math.asin(yC(uC.y,-1,1))/aC,_=r*h*xC(e.ankles[0].distanceTo(e.ankles[1]),.1,.3)*(a?1-o:0),v=xC(Math.abs(X.y),.2,.5)*h,y=dC.subVectors(e.neck,e.bars).dot(lC)+Y.bank[1]*v,b=xC(-y,-.61,-.5)*(1-o);Z.subVectors(e.pelvis,e.bars);let x=Z.dot(uC)+Y.bank[0]*v,S=Z.dot(lC)+Y.bank[1]*v;dC.subVectors(e.neck,e.pelvis);let C=dC.length();dC.divideScalar(C);let w=xC(g,8,30),T=Z.set(1,0,0).applyQuaternion(e.barsTurn).dot(X),E=Math.atan2(dC.dot(lC),dC.dot(uC)),D=1-(1-xC(1-T,.01,.16))*(1-xC(Y.room[1]-S,0,.045))*(1-xC(E/aC,43,50)),O=b*h*(1-D)*(1-xC(Math.abs(X.y),.1,.3))*xC(T,.85,.98),k=CC(Y.slope,y)+(g>0?-Y.climb:-Y.sink)*g+Y.steep*v-Y.pump[0]*O*(1-(l?.much??0)),A=SC(k+D*bC(Y.room[0]-k,3),E/aC,Y.fly.up*xC(g,2,14));if(lw[0]=lw[1]=0,i&&a)for(let t=0;t<2;t++){let a=t?1:-1,[o,l,d]=Y.ready[t];Z.copy(xy[t]),Q.copy(Z).applyQuaternion(e.barsTurn).add(e.bars).sub(i[t]);let f=xC(Q.length(),.03,.12);mC.copy(X).multiplyScalar(a*o).addScaledVector(uC,-l).addScaledVector(lC,d).add(e.bars),Q.copy(X).multiplyScalar(Z.x).addScaledVector(lC,Z.y).addScaledVector(uC,-Z.z).add(e.bars).sub(i[t]);let p=u[t]?0:r*f*xC(Q.length(),Y.off[0],Y.off[1]),m=lw[t]=s?s.go(t,p):p;m&&(n.wrists[t].add(mC.sub(i[t]).multiplyScalar(m)),i[t].add(mC),mC.copy(uC).addScaledVector(lC,-.12).addScaledVector(X,-a*.3).setLength(-c.grip).add(i[t]),n.wrists[t].lerp(mC,m))}let j=_*Math.max(l?.spins??0,Math.min(lw[0],lw[1])),[ee,M,N]=Y.fly.flat,P=E/aC+g-ee,F=l?_*(s?s.loft(l,j):l.much*(1-j)):0,te=_*(aC*(Y.fly.least+bC(SC(A+g,ee+P*(P>0?M:N),F*(1-xC(1-T,.01,.16)))-Y.fly.least,3)-g)-E);s&&([te,_,v,b,w,O,j,F]=s.to(te,_,v,b,w,O,j,F));let I=a&&s&&l?.rolls,ne=I?I.much*r*(1-o)*(1-F):0,re=ne&&I?eC(I,s.pumps(I.pumps),yC((rC.thigh+rC.shin-m)/.1,0,1),m):void 0;re&&(b=SC(b,.25,ne),O*=1-ne,mC.copy(uC).setY(0).normalize(),te=SC(te,re.back*aC-Math.atan2(dC.y,dC.dot(mC)),ne));let ie=_*(1-F),ae=SC(.2,SC(Y.round[0],Y.round[1],b),_),oe=c.back*(1+2*Math.cos(ae));gC.setFromAxisAngle(X,te),dC.applyQuaternion(gC),n.pelvis.addScaledVector(uC,ie*(Y.hips[0]+Y.share[0]*(x-Y.from[0])+b*Y.crouch[0]+O*Y.pump[1]-x+Y.bank[0]*v+Y.lip[0]*w)+Y.spin[0]*j).addScaledVector(lC,ie*(Y.hips[1]+Y.share[1]*(S-Y.from[1])+b*Y.crouch[1]+O*Y.pump[2]-S+(Y.bank[1]+Y.tall*xC(Math.abs(X.y),.25,.5)*h)*v+Y.lip[1]*w)+Y.spin[1]*j).addScaledVector(dC,-(1-_)*.6*(oe-C)),re&&n.pelvis.lerp(Q.copy(Ew).applyQuaternion(t).add(e.bars).addScaledVector(mC,re.ahead).setY(Q.y+re.up),ne),n.pelvisTurn.premultiply(gC).premultiply(_C.setFromAxisAngle(X,_*SC(Y.tuck[0],Y.tuck[1],b))),a||(n.pelvis.y+=(1-_)*Math.max(0,e.pelvis.y-n.pelvis.y)*(1-xC(e.pelvis.y-Math.min(e.ankles[0].y,e.ankles[1].y),.1,.34)));let L=0,se=()=>{for(let e=0;e<2;e++)n.hips[e].set(e?c.hip:-c.hip,0,0).applyQuaternion(n.pelvisTurn).add(n.pelvis);n.neck.copy(n.pelvis).addScaledVector(dC,oe),fC.set(0,0,1).applyQuaternion(e.pelvisTurn).applyQuaternion(gC).add(Q.set(0,0,1).applyQuaternion(e.chestTurn).applyQuaternion(gC)),fC.addScaledVector(dC,-fC.dot(dC)).normalize(),n.waist.copy(n.pelvis).addScaledVector(dC,c.back*Math.cos(ae)).addScaledVector(fC,c.back*Math.sin(ae)),n.chest.copy(n.waist).addScaledVector(dC,c.back),Q.subVectors(n.neck,n.waist).normalize().addScaledVector(dC,1.1).normalize(),pC.set(1,0,0).applyQuaternion(e.chestTurn).applyQuaternion(gC),L&&pC.applyAxisAngle(Q,L),pC.addScaledVector(Q,-pC.dot(Q)).normalize(),mC.crossVectors(pC,Q),n.chestTurn.setFromRotationMatrix(vC.makeBasis(pC,Q,mC));for(let e=0;e<2;e++){Q.set(0,-c.drop-Y.settle*b*_,-.012).applyQuaternion(n.chestTurn).add(n.neck);let t=SC(SC(Y.hug[0],Y.hug[2],b*_),Y.hug[1],xC(Q.distanceTo(n.wrists[e]),.5,.66));n.shoulders[e].set((e?1:-1)*Math.cos(.5*t)*c.collar,0,-Math.sin(t)*c.collar).applyQuaternion(n.chestTurn).add(Q)}};_w[0]=_w[1]=yw[0]=yw[1]=0,bw.copy(n.pelvis),a&&lT(e.bars,t,e.barsTurn);let ce=Math.atan2(pC.set(0,0,1).applyQuaternion(t).dot(X),-pC.dot(uC))/aC,le=[0,1].map(n=>a&&!o?xC(bT(e.ankles[n],e.bars,t,n),Y.free[1],Y.free[2]):0),ue=s?.spin(ce)??0,de=s?.since(Math.max(...le)>.05)??0;if(de){let e=xC(Math.abs(de),Y.parts[0],Y.parts[1])*(1-xC(Math.abs(de),150,200)),[t,n]=le;le[0]=Math.max(t,n*e),le[1]=Math.max(n,t*e)}let fe=le[0]*le[1],pe=[0,1].map(n=>a&&!o?xC(bT(e.ankles[n],e.bars,t,n),Y.free[1],Y.shut):0);if(a){let e=xC(Math.abs(ce),12,40)*F*(s?1-xC(Math.abs(de),0,60):1-Math.max(...le))*Math.max(0,.93-m),[t,r,i]=Y.near;n.pelvis.addScaledVector(X,e*t*Math.sign(ce)).addScaledVector(lC,e*r).addScaledVector(uC,e*i)}let me=t=>hw.subVectors(t,e.pelvis),he=e=>e.sub(n.pelvis),ge=e=>e.add(n.pelvis),_e=a&&s?l?.whip:void 0;if(a&&s&&s.stood(e,t,_e),_e)se(),TT(_e,e,n,t,m,s);else if(a)for(let e=0;e<2;e++){let i=e?ce:-ce,[a,o,s,c]=Y.clear,l=Y.early*xC(e?-ue:ue,60,240),u=+((e?de:-de)>0&&Math.abs(de)<Y.first),d=Math.max(u,xC(i,a,o))*(1-xC(i,s+l,c+l)),f=_w[e]=r*fe*Y.free[0]*(1-d),p=e?1:-1,m=r*le[e]*d;if(vw[e]=1-(1-d)*fe,yw[e]=1-(1-m)*(1-f),m){let[t,r,i]=Y.fold;Q.copy(n.ankles[e]),n.ankles[e].lerp(Z.copy(n.pelvis).addScaledVector(X,p*t).addScaledVector(lC,-r).addScaledVector(uC,i),m),n.balls[e].add(n.ankles[e]).sub(Q)}if(!f)continue;let[h,g,_]=Y.hang,v=h+Y.past*(1-xC(1-pC.set(1,0,0).applyQuaternion(t).dot(X),.02,.35));Z.copy(n.pelvis).addScaledVector(X,p*v).addScaledVector(lC,p*Y.stagger*.5-g).addScaledVector(uC,_+p*Y.stagger),n.ankles[e].lerp(Z,f),n.toes[e].slerp(_C.setFromRotationMatrix(vC.makeBasis(X,lC,Q.copy(uC).negate())).multiply(hT),f);let y=0;for(let t=0;t<8;t++){let t=bC(dT(n.ankles[e],n.toes[e],xC(Math.abs(ce),70,110)),.03)*f;y+=t,n.ankles[e].addScaledVector(uC,-t)}n.balls[e].set(0,-.105,-.115).applyQuaternion(n.toes[e]).add(n.ankles[e])}if(i&&a)for(let t=0;t<2;t++)n.wrists[t].lerp(mC.subVectors(e.wrists[t],i[t]).setLength(c.grip).add(i[t]),r);let ve=m/(_9.thigh+_9.shin),ye=0;if(!a){se();let t=xC(e.pelvis.y-Math.min(e.ankles[0].y,e.ankles[1].y),.45,.56),r=0,i=0;f&&ve<1&&(mC.set(0,0,1).applyQuaternion(e.pelvisTurn).setY(0),n.pelvis.addScaledVector(mC,f*t*Y.astride[0]*(1-ve)),se());for(let a=0;a<2;a++){Z.subVectors(e.hips[a],e.ankles[a]);let o=Z.length(),s=Math.exp((Math.min(e.ankles[0].y,e.ankles[1].y)-e.ankles[a].y)/.05),c=Math.hypot(n.hips[a].x-n.ankles[a].x,n.hips[a].z-n.ankles[a].z);r+=s,ye+=s*xC(Z.y/o,.35,.8)*Math.max(xC(e.knees[a].y-e.ankles[a].y,.06,.26),t),i+=s*(n.ankles[a].y+Math.sqrt(Math.max(.01,(o*ve)**2-c*c))-n.hips[a].y)}ye*=xC(e.neck.y-e.pelvis.y,.1,.3)/r,s&&(ye=s.raise(ye)),n.pelvis.y+=ye*(i/r+(ve<1?f*t*Y.astride[1]*(1-ve):0))}let be=e=>!i||!a?cC.copy(n.wrists[e]):(sC.copy(n.wrists[e]),hC.copy(X).multiplyScalar(e?1:-1).addScaledVector(uC,-.8).normalize(),wC(n.shoulders[e],n.wrists[e],hC,c.upperArm,c.forearm,n.elbows[e]),EC(n,e,i[e],r*(1-lw[e]),c),cC.copy(n.wrists[e]),n.wrists[e].copy(sC),cC.lerp(sC,1-_)),xe=e=>e*(2-e),Se=Math.max(xe(F)*SC(Y.fly.arms,Y.fly.low,l?b*(s?s.touch(l.up):+!l.up):0),_*b*SC(Y.fly.low,Y.fly.press,O),_*xe(w)*Y.fly.lip,_*(v>0?SC(.36,Y.fly.bank,xe(v)):0))*(1-ne),Ce=s&&a?s.arms(Se):Se,we=p/iC;if(Ce>.2)for(let e=0;e<5;e++){se();for(let e=0;e<2;e++){Z.subVectors(n.shoulders[e],be(e));let t=Z.length(),r=bC(Ce*we-t,.012);Z.addScaledVector(lC,(Y.fly.rise-1)*(1-w)*Z.dot(lC)).addScaledVector(uC,-.2*t),n.pelvis.addScaledVector(Z,.5*r*t/Z.lengthSq())}}let Te=_*Math.max(F,w);if(Te&&i)for(let e=0;e<4;e++){se();let[e,t]=[0,1].map(e=>be(e).distanceTo(n.shoulders[e])),[r,i,a]=Y.evens,o=bC(Math.max(e,t)-r*we,.012)-bC(Math.min(e,t)-r*we,.012);if(o<1e-4)break;L=yC(L+(e>t?-1:1)*Te*a*o/c.collar,-i,i)}if(s&&a&&(L=s.evens(L)),i&&a)for(let e=0;e<2;e++)u[e]&&(se(),Q.subVectors(n.wrists[e],n.shoulders[e]).multiplyScalar(u[e]*(Math.min(1,we)-1)),n.wrists[e].add(Q),i[e].add(Q));let Ee=a&&l?xC(o,.02,.35)*l.much*Y.dab:0,et=Ee/Y.dab*Y.beside[0];if(Ee&&ve<1&&n.pelvis.addScaledVector(X,xC(o,.2,.8)*l.much*Y.beside[1]*Z.lerpVectors(n.ankles[0],n.ankles[1],xC(n.ankles[0].y-n.ankles[1].y,-.15,.15)).sub(n.pelvis).dot(X)),a&&ve<1&&o&&(l?.begins??1)){let e=xC(o,.6,1)*(1-ve)*(l?.begins??1),[t,r,i]=Y.waits,a=1-2*xC(n.ankles[1].y-n.ankles[0].y,-.15,.15);_C.setFromAxisAngle(X,-e*r),dC.applyQuaternion(_C),gC.premultiply(_C),n.pelvisTurn.premultiply(_C),n.pelvis.addScaledVector(lC,e*t).addScaledVector(X,-e*i*a)}if(a&&s&&l){Q.subVectors(n.pelvis,e.bars);let t=[Q.dot(uC),Q.dot(lC),Math.atan2(dC.dot(lC),dC.dot(uC))],r=s.give(l,t,yC((rC.thigh+rC.shin-m)/.1,0,1),e.bars.y);r!==t&&(n.pelvis.addScaledVector(uC,r[0]-t[0]).addScaledVector(lC,r[1]-t[1]),_C.setFromAxisAngle(X,r[2]-t[2]),dC.applyQuaternion(_C),gC.premultiply(_C),n.pelvisTurn.premultiply(_C))}let tt=ye*(ve>=1?1:1-f);for(let e=0;e<6&&(se(),e!==5);e++)for(let e=0;e<2;e++){Z.copy(be(e)).sub(n.shoulders[e]);let t=Z.length(),r=bC(t-p+.012,.006)*(1-ye);n.pelvis.addScaledVector(Z,.5*r/t),Z.subVectors(n.ankles[e],n.hips[e]),t=Z.length(),r=bC(t-m+.02-.0175*tt+.6*Ee+.035*ne,.006-.005*tt+Ee+.04*ne);let i=Z.dot(X)*et;n.pelvis.addScaledVector(Z,.5*r*t/(t*t+i*Z.dot(X))).addScaledVector(X,.5*r*t/(t*t+i*Z.dot(X))*i)}if(_e&&(TT(_e,e,n,t,m,s),s.bridge(_e,n,xT)),a){for(let e=0;e<2;e++)if(yw[e]){Q.subVectors(n.pelvis,bw).multiplyScalar(yw[e]),n.ankles[e].add(Q),n.balls[e].add(Q);for(let t=0;t<8;t++)Q.copy(uC).multiplyScalar(-yw[e]*bC(dT(n.ankles[e],n.toes[e],0)+Y.gap,.02)),n.ankles[e].add(Q),n.balls[e].add(Q)}}if(_e)for(let t=0;t<2;t++)s.follow(t,he(Q.copy(n.ankles[t])),!0,me(e.ankles[t]));else if(s&&a)for(let r=0;r<2;r++){let i=n.ankles[r];if(cT.copy(i),vw[r]*le[r]&&i.addScaledVector(lC,Y.arc*vw[r]*le[r]*s.far(r,he(Q.copy(i)))),le[r]*vw[r]&&(Q.subVectors(i,n.hips[r]),i.addScaledVector(lC,-le[r]*vw[r]*bC(Q.dot(lC)+Y.top,.05))),le[r]){let e=i.distanceTo(n.hips[r]);i.addScaledVector(lC,-1.3*le[r]*bC(Y.folded-e,.04))}s.follow(r,he(i),s.stands(r,bT(e.ankles[r],e.bars,t,r),vT,!l?.up),me(e.ankles[r])),ge(i),Q.subVectors(i,n.hips[r]),Q.length()>m-.012&&s.is(r)&&(i.copy(n.hips[r]).add(Q.setLength(m-.012)),s.put(r,he(Q.copy(i)))),n.balls[r].add(i).sub(cT)}if(ye)for(let t=0;t<2;t++){Q.subVectors(e.wrists[t],e.shoulders[t]).multiplyScalar(p/(_9.upperArm+_9.forearm)).add(n.shoulders[t]).sub(n.wrists[t]).multiplyScalar(ye*(1-(d?.[t]??0))),n.wrists[t].add(Q),i?.[t].add(Q),Z.subVectors(n.wrists[t],n.shoulders[t]);let r=Z.length(),a=bC(r-p+.004,.004);Q.copy(Z).multiplyScalar(-a/r),n.wrists[t].add(Q),i?.[t].add(Q)}let nt=r*(.4+.6*h);Z.subVectors(e.head,e.neck).normalize(),Q.copy(dC).applyQuaternion(_C.setFromAxisAngle(X,-SC(SC(Y.poke[0],Y.poke[1],b),Y.fly.neck,F)*aC)),n.head.copy(Z.lerp(Q,nt).normalize()).multiplyScalar(c.neck-c.nape*(1+.6*b)).add(n.neck),n.headTurn.premultiply(_C.setFromAxisAngle(X,(SC(Y.nod[0],Y.nod[1],b)-12*c.nape*b)*nt)),n.headTurn.premultiply(_C.setFromAxisAngle(Q.set(0,1,0).applyQuaternion(n.headTurn),Y.turnIn*_*v*Math.sign(X.y))),n.headTurn.slerp(n.chestTurn,Y.give*nt*(1-.5*w)),n.eye.set(0,.02,-.1).applyQuaternion(n.headTurn).add(n.head);for(let t=0;t<2;t++){let d=t?1:-1,[f,p,m]=[0,1,2].map(e=>SC(Y.elbow[0][e],Y.elbow[1][e],Math.max(b,.6*w))),h=v*xC(d*X.y,.05,.35);if(hC.copy(X).multiplyScalar(d*(f+Y.wing[1]*h)).addScaledVector(lC,p+.45*v+Y.wing[0]*h).addScaledVector(uC,-m).normalize(),Q.copy(e.shoulders[t]).lerp(e.wrists[t],.5),Q.subVectors(e.elbows[t],Q).normalize(),hC.lerp(Q,1-r*SC(.3,.9,_)),lw[t]&&hC.normalize().lerp(mC.copy(X).multiplyScalar(d).addScaledVector(lC,-.35).addScaledVector(uC,-.45).normalize(),lw[t]),wC(n.shoulders[t],n.wrists[t],hC,c.upperArm,c.forearm,n.elbows[t]),i&&lw[t])for(let e=0;e<3;e++){mC.subVectors(n.wrists[t],n.elbows[t]).normalize(),Q.subVectors(i[t],n.wrists[t]).normalize();let e=mC.angleTo(Q);e>Y.slack&&Q.lerp(mC,1-Y.slack/e).normalize(),mC.copy(i[t]).addScaledVector(Q,-c.grip),n.wrists[t].lerp(mC,lw[t]),wC(n.shoulders[t],n.wrists[t],hC,c.upperArm,c.forearm,n.elbows[t])}if(i&&a&&(EC(n,t,i[t],r*(1-lw[t])*(1-u[t]),c),wC(n.shoulders[t],n.wrists[t],hC,c.upperArm,c.forearm,n.elbows[t])),i){pC.subVectors(i[t],n.wrists[t]).normalize();let e=pC.angleTo(Q.subVectors(n.wrists[t],n.elbows[t]));e>.7&&lw[t]<1&&(mC.copy(n.wrists[t]).addScaledVector(pC,-c.forearm),Q.lerpVectors(n.shoulders[t],n.wrists[t],.5),mC.sub(Q).normalize(),hC.normalize().lerp(mC,(1-lw[t])*r*xC(e,.7,1.4)),wC(n.shoulders[t],n.wrists[t],hC,c.upperArm,c.forearm,n.elbows[t]))}s&&a&&s.elbow(t,n,c),Q.copy(e.hips[t]).lerp(e.ankles[t],.5),hC.subVectors(e.knees[t],Q).normalize();let g=F*(1-fe)*(1-xC(Math.abs(ce),6,22))*Y.fly.open*bC(d*hC.dot(X)+d*sT.subVectors(e.knees[1-t],pC.copy(e.hips[1-t]).lerp(e.ankles[1-t],.5)).normalize().dot(X)-.2,.03);hC.lerp(pC.copy(uC).addScaledVector(X,d*Y.knees[1]).normalize(),r*v*Y.knees[0]).normalize();let y=.3*xC(sT.subVectors(n.ankles[t],n.hips[t]).normalize().dot(uC),-.7,-.2),x=Math.max(F,Y.close*_*(1-v))*Math.min(1-xC(Math.abs(ce),6,22)*(1-fe),1-vw[t]*pe[t]);x&&hC.lerp(pC.copy(uC).addScaledVector(X,d*Y.fly.knee).addScaledVector(lC,y).normalize(),x).normalize(),g>.001&&hC.addScaledVector(X,d*g).normalize(),_w[t]&&hC.lerp(pC.copy(uC).addScaledVector(X,d*.16).addScaledVector(lC,y).normalize(),_w[t]).normalize();let{tucks:S}=Y;if(a&&o>0&&!le[t]&&hC.addScaledVector(X,-d*r*(l?.begins??1)*S[0]*xC(o,S[1],S[2])*(1-xC(o,S[3],1))*xC(d*Q.subVectors(n.ankles[t],n.hips[t]).dot(X),S[4],S[5])).normalize(),_e&&hC.lerp(pC.copy(CT).addScaledVector(ST,d*(_e.orbit?yS:vS).knee).setY(_e.orbit?.3:0).normalize(),xT[t]).normalize(),wC(n.hips[t],n.ankles[t],hC,c.thigh,c.shin,n.knees[t]),_e){Q.subVectors(n.knees[t],n.ankles[t]).normalize(),pC.copy(ST).addScaledVector(Q,-ST.dot(Q)).normalize(),mC.subVectors(n.hips[t],n.knees[t]).normalize().cross(Q);let r=mC.length();r>.05&&(mC.multiplyScalar(Math.sign(mC.dot(pC))/r),pC.lerp(mC,.8*xC(r,.2,.8)).normalize()),mC.crossVectors(pC,Q),n.toes[t].slerp(_C.setFromRotationMatrix(vC.makeBasis(pC,Q,mC)).multiply(mT.setFromAxisAngle(Z.set(1,0,0),-vS.toes)),xT[t]),n.balls[t].set(0,-.105,-.115).applyQuaternion(n.toes[t]).add(n.ankles[t]),s.follow(2+t,he(Q.copy(n.knees[t])),!0,me(e.knees[t]))}else if(a){mC.copy(hC);let i=0,a=e=>wC(n.hips[t],n.ankles[t],hC.copy(mC).addScaledVector(X,d*r*e).normalize(),c.thigh,c.shin,n.knees[t]),o=le[t]>.5&&Math.abs(ce)>15,l=()=>o?-1:Math.max(fT(n.knees[t],n.ankles[t],Y.flesh[0]),fT(n.knees[t],sT.lerpVectors(n.hips[t],n.knees[t],.4),Y.flesh[1])),u=()=>Math.max(Y.apart-gw(n.elbows[t],n.wrists[t],n.hips[t],n.knees[t]),l()),f=u(),p=0,m=f,h=l()>0;for(let e=.1;f>0&&e<Y.wide;e+=.1){a(e);let t=u();t<f-.002&&(f=t,p=e)}if(p)for(let e=p-.1,t=0;t<4;t++){let t=.5*(e+p);a(t),u()>Math.max(0,f+.001)?e=t:p=t}i=p*xC(m,0,.004),s&&(i=s.make(t,i,h)),a(i),s&&(Q.copy(n.knees[t]),s.follow(2+t,he(Q),!1,me(e.knees[t])),ge(Q),pC.lerpVectors(n.hips[t],n.ankles[t],.5),wC(n.hips[t],n.ankles[t],hC.subVectors(Q,pC).normalize(),c.thigh,c.shin,n.knees[t]),s.put(2+t,he(Q.copy(n.knees[t])))),le[t]&&cw(n,t,r*le[t])}}return n}var tE={turn:[.32,.19],tip:.065,bend:.11,line:4.5,bow:[.2,.14],round:.3,low:[.01,.034],ahead:[.085,.065],foot:[[.215,-.1],[.255,-.1]],elbow:[120,90],way:[[1,-.45,-.15],[.12,-.85,-.85]],head:{ahead:.78,yaw:.16,nod:.34,tilt:-.16},hand:{x:.058,steep:1.05,inward:-.02,out:.012},other:{x:.16,steep:.85,inward:.1,out:.012},fingers:{bend:[[14,28,12],[22,36,15],[28,42,18],[34,46,20]],aside:[0,2,5,7],thumb:[0,20]},heel:[[.015,.037],[.015,.0315]],palm:[[.082,.0068],[.07,.0034]],loose:[[1,1,.6],[1,.95,.8],[1,1,.8],[1,1,.9]]},nE=([e,t],n)=>e+(t-e)*yC((.1047-n.grip)/.0227,0,1.2),rE=([e,t],n)=>{let r=yC((.1047-n.grip)/.0227,0,1.2);return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r]};function iE(e,t,n,r,i=1){let[a,o]=rE(tE.palm,r);pC.set(1,0,0).applyQuaternion(e.barsTurn),mC.subVectors(n,e.wrists[t]),mC.addScaledVector(pC,-mC.dot(pC)).normalize(),Q.crossVectors(mC,pC).multiplyScalar(-o).addScaledVector(mC,r.grip-a).multiplyScalar(i),e.wrists[t].add(Q),n.add(Q)}var aE={face:[new H,new H],close:[0,0],most:[1,.5],held:[!1,!0],slack:[1,0,0,0,0,0,0,1,0,0,0]},oE=f0(h0.bar);function sE(e,t,n,r){let i=1;for(;i<oE.length-1&&oE[i][0]<e*1e3;)i++;let a=oE[i-1],o=oE[i],s=(e*1e3-a[0])/(o[0]-a[0]);n.set(t*e,(a[1]+(o[1]-a[1])*s)*.001,(a[2]+(o[2]-a[2])*s)*.001),r.set(t*(o[0]-a[0]),o[1]-a[1],o[2]-a[2]).normalize()}var cE={at:[.252,.02],down:.955},lE={at:[.168,-.127,.2],to:[-.8,.45,.2],round:[.06,.02]},uE=new V,dE=new H,fE=new H,pE=new H,mE=new H,hE=new H,gE=new H,_E=hC;function vE(e,t,n,r,i,a,o=_E){let s=e.wrists[n],{hang:c,face:l}=i,u=(t,n,r,i)=>i.set(t,n,r).applyQuaternion(e.chestTurn),d=aE.face[n];if(pE.subVectors(t,s),c){u(r*cE.at[0],0,-cE.at[1],fE),fE.y=0;let t=cE.down*(a.upperArm+a.forearm);fE.y=-Math.sqrt(Math.max(.01,t*t-fE.lengthSq())),fE.add(e.shoulders[n]),s.lerp(fE,c).add(u(r*.12,.1,0,dE).multiplyScalar(4*c*(1-c))),o.lerp(u(r*.45,0,1,dE).normalize(),c).normalize(),d.lerp(u(-r,0,.2,dE),c)}l&&(fE.set(r*lE.at[0],lE.at[1],-lE.at[2]).applyQuaternion(e.headTurn).add(e.head),s.lerp(fE,l).add(u(r*lE.round[0],0,-lE.round[1],dE).multiplyScalar(4*l*(1-l))),o.lerp(u(r*.85,-.75,-.1,dE).normalize(),l).normalize(),pE.lerp(dE.set(r*lE.to[0],lE.to[1],-lE.to[2]).applyQuaternion(e.headTurn).setLength(a.grip),l),d.lerp(dE.subVectors(e.head,e.wrists[n]).normalize(),l)),t.copy(s).add(pE.setLength(a.grip))}function yE(e,t,n,r,i,a=1,o=0,s=rC,c,l,u,d){if(u)return _D(u,e,t,n,r,i,a,s,c,l,d);let f=s.upperArm+s.forearm,p=s.thigh+s.shin,m=a?tE.hand:tE.other,h=tE.foot[a],[g,_]=rE(tE.heel,s),v=e=>Math.sqrt(s.upperArm**2+s.forearm**2-2*s.upperArm*s.forearm*Math.cos(e*aC));t.blend(e,e,0);let y=a?1:-1,b=1-a,x=lC.set(0,1,0),S=c?1.5*c.breath:Math.sin(o*1.7),C=c?0:Math.sin(o*.31)+.6*Math.sin(o*.83);X.subVectors(e.hips[1],e.hips[0]).setY(0).normalize(),uC.crossVectors(x,X),uE.setFromRotationMatrix(vC.makeBasis(X,x,mC.copy(uC).negate()));let w=t.ankles[a].lerpVectors(r[0],r[1],.5).addScaledVector(X,y*h[0]).addScaledVector(uC,h[1]);w.y=i(w)+.095,t.toes[a].setFromAxisAngle(x,-y*.42).multiply(uE),t.balls[a].set(0,-.105,-.115).applyQuaternion(t.toes[a]).add(w),t.toes[b].setFromAxisAngle(x,y*.12).multiply(uE),c?.heel&&t.toes[b].multiply(_C.setFromAxisAngle(pC.set(1,0,0),-c.heel)),t.balls[b].copy(r[b]),t.ankles[b].set(0,.095,.102).applyQuaternion(t.toes[b]).add(r[b]);let T,E=()=>{for(let e=0;e<2;e++)t.hips[e].set(e?s.hip:-s.hip,0,0).applyQuaternion(t.pelvisTurn).add(t.pelvis)},D=()=>{t.pelvis.copy(w).addScaledVector(X,-y*(s.hip+.05-(T?.sway??0))).addScaledVector(uC,.03),t.pelvis.y+=p*.98-(T?.dip??0),t.pelvisTurn.setFromAxisAngle(mC.copy(uC).negate(),y*(tE.tip+1.1*(T?.sway??0))).multiply(_C.setFromAxisAngle(x,-y*(tE.turn[0]-.25*(T?.twist??0)))).multiply(uE),E(),Z.subVectors(w,t.hips[a]),Z.length()>p-.006&&t.pelvis.addScaledVector(Z,(Z.length()-p+.006)/Z.length()),E(),wC(t.hips[a],t.ankles[a],hC.copy(uC).addScaledVector(X,y*.3),s.thigh,s.shin,t.knees[a]),wC(t.hips[b],t.ankles[b],hC.copy(uC).addScaledVector(X,-y*(.45+(T?.knee??0))),s.thigh,s.shin,t.knees[b]);let r=t.wrists[b],i=aE.face[b];sE(m.x,-y,mE,hE),mE.applyQuaternion(e.barsTurn).add(e.bars),hE.applyQuaternion(e.barsTurn),l&&(mE.sub(l.at).applyQuaternion(l.turn).add(l.at),hE.applyQuaternion(l.turn));let o=m.steep-.006*(T?.breath??0);gE.copy(uC).multiplyScalar(Math.cos(o)).addScaledVector(x,-Math.sin(o)).addScaledVector(X,y*m.inward).normalize(),Q.crossVectors(hE,gE).normalize(),Q.y<0&&Q.negate(),r.copy(mE).addScaledVector(Q,_).addScaledVector(gE,-g),n[b].copy(r).addScaledVector(gE,s.grip),i.copy(Q).negate()};D();let O=c?0:S,k=[dC,fC],A=0,j=e=>{for(let t=0;t<2;t++)_C.setFromAxisAngle(X,-(e+(t?tE.bow[1]:-tE.bow[0]))).premultiply(yT.setFromAxisAngle(mC.copy(uC).negate(),-y*(t?1:.3)*(tE.bend+A+(T?.bend??0)))),k[t].copy(x).applyQuaternion(_C);gC.setFromAxisAngle(x,-y*(tE.turn[1]-(T?.twist??0))).premultiply(_C),t.waist.copy(t.pelvis).addScaledVector(dC,s.back).addScaledVector(uC,.008),t.chest.copy(t.waist).addScaledVector(fC,s.back),t.chestTurn.copy(gC).multiply(uE).multiply(_C.setFromAxisAngle(pC.set(1,0,0),O*wy.gate.swell[1])),Q.set(0,1,-tE.round).normalize().applyQuaternion(t.chestTurn),t.neck.copy(t.chest).addScaledVector(Q,s.back);for(let e=0;e<2;e++){let n=e===b?0:1;t.shoulders[e].set((e?1:-1)*s.collar,-s.drop-tE.low[n]+O*wy.gate.swell[0]*(n?1.2:.8)+(T?.up[1-n]??0),-tE.ahead[n]+(T?.back[1-n]??0)).applyQuaternion(t.chestTurn).add(t.neck)}return t.shoulders[b].distanceTo(t.wrists[b])},ee=e=>{let[n,r,i]=tE.way[e===b?0:1];wC(t.shoulders[e],t.wrists[e],hC.copy(X).multiplyScalar((e?1:-1)*n).addScaledVector(x,r).addScaledVector(uC,i),s.upperArm,s.forearm,t.elbows[e])},M=dE.copy(t.wrists[a]).sub(n[a]).setLength(s.grip).add(n[a]).clone(),N=hE.set(1,0,0).applyQuaternion(e.barsTurn).multiplyScalar(y*m.out);M.add(N);let P=n[a].clone().add(N),F=()=>{t.wrists[a].copy(M),n[a].copy(P),ee(a),EC(t,a,P,1,s),iE(t,a,n[a],s),ee(a)},te=0;for(let e=0;e<4;e++){e&&(A+=tE.line*aC-Math.asin(yC((t.shoulders[b].y-t.shoulders[a].y)/(2*s.collar),-1,1)));let n=-.1,r=.75,i=v(tE.elbow[0]),o=v(tE.elbow[1]);for(let e=0;e<14;e++){let e=.5*(n+r);j(e)>i&&t.shoulders[a].distanceTo(M)>o?n=e:r=e}te=r}if(c){T=c,O=S,D(),te+=c.lean;for(let e=0;e<3;e++){j(te);let e=Math.max(...[b,a].map(e=>bC(t.shoulders[e].distanceTo(e===b?t.wrists[b]:M)-Y.bent*f,.004)));te+=e*2}}j(te),F();let{head:I}=tE,ne=c?.nod??0,re=c?.tilt??0;t.head.copy(x).multiplyScalar(.93).addScaledVector(Q.set(0,0,-1).applyQuaternion(t.chestTurn).lerp(uC,.5),I.ahead+.55*ne).addScaledVector(X,.5*y*re).setLength(s.neck-s.nape).add(t.neck),t.headTurn.setFromAxisAngle(x,-y*(I.yaw+.16*C-(c?.yaw??0))).multiply(uE).multiply(_C.setFromAxisAngle(pC.set(1,0,0),-I.nod-ne)).multiply(_C.setFromAxisAngle(pC.set(0,0,1),-y*(I.tilt+re))),t.eye.set(0,.02,-.1).applyQuaternion(t.headTurn).add(t.head);let[ie,ae,oe]=tE.way[0];hC.copy(X).multiplyScalar(-y*ie).addScaledVector(x,ae).addScaledVector(uC,oe).normalize(),c&&(c.hang||c.face)&&vE(t,n[b],b,-y,c,s),wC(t.shoulders[b],t.wrists[b],hC,s.upperArm,s.forearm,t.elbows[b]),c?.hang&&(Z.subVectors(n[b],t.wrists[b]).normalize(),mC.subVectors(t.wrists[b],t.elbows[b]).normalize(),pC.set(0,0,1).applyQuaternion(t.chestTurn),Z.lerp(mC.addScaledVector(X,y*.12).applyAxisAngle(pC,c.wave),c.hang).setLength(s.grip),n[b].copy(t.wrists[b]).add(Z));let L=c?.open??[0,0],se=1-(c?.face??0);aE.close[b]=yC(.28-L[1],0,1)*(1-se),aE.close[a]=0,aE.most[b]=1,aE.most[a]=.5,aE.slack[6+b]=0,aE.slack[6+a]=yC(1-L[0],0,1),aE.held[b]=!1,aE.held[a]=!0,aE.slack[b?0:5]=0,aE.slack[b?5:0]=se,aE.slack[4]=a?c?.lever??0:0;for(let e=0;e<3;e++)aE.slack[(b?1:8)+e]=0,aE.slack[(b?8:1)+e]=se*(c?.tap[e]??0);return t}var bE=(e,t)=>{if(!e?.folds||t)return e?.folds;let n=e=>Object.fromEntries(Object.entries(e).map(([e,t])=>[e.endsWith(`*`)?e.slice(0,-1):e+`*`,t]));return{trousers:n(e.folds.trousers),shirt:n(e.folds.shirt)}},xE=()=>new H,SE=Math.PI/180,CE=(e,t,n)=>Math.min(n,Math.max(t,e)),wE=(e,t)=>e>8*t?e:t*Math.log1p(Math.exp(e/t)),TE=xE(),EE=xE(),eD=xE(),tD=xE(),nD=xE(),rD=xE(),iD=xE(),aD=xE(),oD=xE(),sD=xE(),cD=xE(),lD=xE(),uD=[xE(),xE()],dD=new V,fD=new V,pD=new V,mD=new V,hD=new U,gD=(e,t,n)=>Math.sqrt(e*e+t*t-2*e*t*Math.cos(n*SE));function _D(e,t,n,r,i,a,o,s,c,l,u){let{upperArm:d,forearm:f,thigh:p,shin:m}=s,h=d+f,g=p+m,_=o?1:-1,v=1-o,y=[o,v],b=CE((tC.thigh+tC.shin-g)/.09,0,1.2),x=.105-.006*b,S=t=>e.life[t]??1,C=e=>(c?.[e]??0)*S(e),w=(e,t)=>(c?.[e][t]??0)*S(e);n.blend(t,t,0),EE.set(0,1,0),TE.subVectors(t.hips[1],t.hips[0]).setY(0).normalize(),eD.crossVectors(EE,TE),tD.copy(TE).multiplyScalar(_),dD.setFromRotationMatrix(hD.makeBasis(TE,EE,aD.copy(eD).negate()));let T=(e,t,n)=>e.setFromAxisAngle(t,n*SE),E=xE().lerpVectors(i[0],i[1],.5);for(let t of[0,1]){let r=y[t],s=t?e.other:!o&&e.left?.foot||e.foot,c=t?-1:1;if(s){let i=n.ankles[r].copy(E).addScaledVector(tD,c*s[0]).addScaledVector(eD,s[1]);i.y=a(i)+x,T(n.toes[r],EE,-_*c*s[2]).multiply(dD),n.balls[r].set(0,-.105,-.115).applyQuaternion(n.toes[r]).add(i),t&&e.other[3]&&(n.toes[r].multiply(fD.setFromAxisAngle(iD.set(1,0,0),-e.other[3]*SE)),n.balls[r].y+=.053*Math.sin(e.other[3]*SE),i.set(0,.105,.115).applyQuaternion(n.toes[r]).add(n.balls[r]))}else T(n.toes[r],EE,_*7).multiply(dD).multiply(fD.setFromAxisAngle(iD.set(1,0,0),-C(`heel`))),n.balls[r].copy(i[r]),n.ankles[r].set(0,x,.102).applyQuaternion(n.toes[r]).add(i[r])}let D=t=>{let r=+!!t,{aside:i,ahead:a,knee:c,seat:l,short:d=[0,0,0]}=o?e.hips:{...e.hips,...e.left?.hips},f=r*C(`sway`);T(n.pelvisTurn,aD.copy(eD).negate(),_*(e.tip+63*f)).multiply(T(fD,EE,-_*(e.turn-14*r*C(`twist`)))).multiply(dD).multiply(T(fD,iD.set(1,0,0),-e.roll)),l!==void 0&&u?n.pelvis.copy(u).addScaledVector(EE,l+d[1]*b):n.pelvis.copy(E),n.pelvis.addScaledVector(tD,i+d[2]*b+f).addScaledVector(eD,a+d[0]*b);for(let e=0;e<2;e++)n.hips[e].set(e?s.hip:-s.hip,0,0).applyQuaternion(n.pelvisTurn).add(n.pelvis);if(c!==void 0){let e=n.hips[o],t=n.ankles[o],i=gD(p,m,c),a=Math.hypot(e.x-t.x,e.z-t.z),s=t.y+Math.sqrt(Math.max(.01,i*i-a*a))-e.y-r*C(`dip`);for(let e of[n.pelvis,...n.hips])e.y+=s}for(let t of[0,1]){let i=y[t];wC(n.hips[i],n.ankles[i],oD.copy(eD).addScaledVector(tD,(t?-1:1)*(e.knees[t]+(t?r*C(`knee`):0))),p,m,n.knees[i])}},O=i=>{let a=y[i],o=i?-_:_,{x:c=.2,thin:u=0,steep:d=30,inward:f=0}=e.arms[i],[p,m]=rE(tE.heel,s);sE(c,o,sD,cD),sD.applyQuaternion(t.barsTurn).add(t.bars),cD.applyQuaternion(t.barsTurn),l&&(sD.sub(l.at).applyQuaternion(l.turn).add(l.at),cD.applyQuaternion(l.turn));let h=(d-.35*C(`breath`))*SE;lD.copy(eD).multiplyScalar(Math.cos(h)).addScaledVector(EE,-Math.sin(h)).addScaledVector(TE,-o*Math.tan(f*SE)).normalize(),rD.crossVectors(cD,lD).normalize(),rD.y<0&&rD.negate(),n.wrists[a].copy(sD).addScaledVector(rD,m-u).addScaledVector(lD,-p),r[a].copy(n.wrists[a]).addScaledVector(lD,s.grip),aE.face[a].copy(rD).negate()},k=t=>{let r=y[t],[i,a,o]=e.arms[t].way;wC(n.shoulders[r],n.wrists[r],oD.copy(tD).multiplyScalar((t?-1:1)*i).addScaledVector(EE,a).addScaledVector(eD,o).normalize(),d,f,n.elbows[r])},A=[xE(),xE()];for(let n of[0,1]){let i=y[n],{kind:a,out:o}=e.arms[n];a===`grip`&&o&&(sE(.32,n?-_:_,sD,cD),cD.applyQuaternion(t.barsTurn),l&&cD.applyQuaternion(l.turn),nD.subVectors(r[i],t.bars).dot(cD)<0&&cD.negate(),r[i].addScaledVector(cD,o)),a===`grip`&&A[n].subVectors(t.wrists[i],r[i]).setLength(s.grip).add(r[i])}let j=r.map(e=>e.clone()),ee=()=>{for(let t of[0,1]){let{kind:i}=e.arms[t];if(i===`over`)O(t),A[t].copy(n.wrists[y[t]]);else if(i===`grip`){let e=y[t];n.wrists[e].copy(A[t]),k(t),r[e].copy(j[e]),EC(n,e,j[e],1,s),iE(n,e,r[e],s),k(t)}}},M=0,N=0,P=0,F=(t,r=!1)=>{let i=+!!r;for(let n=0;n<2;n++)uD[n].copy(EE).applyQuaternion(fD.setFromAxisAngle(TE,-(t+e.bow[n]*SE)).premultiply(pD.setFromAxisAngle(aD.copy(eD).negate(),-_*(n?1:.35)*(N+i*C(`bend`)))));mD.copy(fD),T(pD,EE,-_*(e.chest-57.3*i*C(`twist`))).premultiply(mD),n.waist.copy(n.pelvis).addScaledVector(uD[0],s.back).addScaledVector(eD,.008),n.chest.copy(n.waist).addScaledVector(uD[1],s.back),n.chestTurn.copy(pD).multiply(dD).multiply(fD.setFromAxisAngle(iD.set(1,0,0),M*wy.gate.swell[1])),rD.set(0,1,-e.round).normalize().applyQuaternion(n.chestTurn),n.neck.copy(n.chest).addScaledVector(rD,s.back);for(let t of[0,1]){let r=y[t];n.shoulders[r].set((r?1:-1)*s.collar,-s.drop-e.low[t]+M*wy.gate.swell[0]*(t?.8:1.2)+i*w(`up`,t),-e.ahead[t]+i*w(`back`,t)).applyQuaternion(n.chestTurn).add(n.neck)}},te=t=>n.shoulders[y[t]].distanceTo(t===e.leads||e.arms[t].kind!==`hang`?n.wrists[y[t]]:n.shoulders[y[t]]);D(!1);let I=gD(d,f,e.elbow),ne=e.least?gD(d,f,e.least):0;for(let t of[0,1])e.arms[t].kind===`grip`?n.wrists[y[t]].copy(A[t]):e.arms[t].kind===`over`&&O(t);for(let t=0;t<5;t++){t&&(N+=e.line*SE-Math.asin(CE((n.shoulders[v].y-n.shoulders[o].y)/(2*s.collar),-1,1)));let r=-.3,i=.9;for(let t=0;t<16;t++){let t=.5*(r+i);F(t),te(e.leads)>I&&(e.arms[1-e.leads].kind===`hang`||te(1-e.leads)>ne)?r=t:i=t}P=i,F(P),ee()}if(c){M=1.5*C(`breath`),D(!0),ee(),P+=C(`lean`);for(let t=0;t<3;t++)F(P,!0),P+=2*Math.max(...[0,1].filter(t=>e.arms[t].kind!==`hang`).map(e=>wE(te(e)-Y.bent*h,.004)))}F(P,!0),ee();let{head:re}=e,ie=C(`nod`),ae=ie<0?ie*CE(re.nod/19,.2,2.1):ie,oe=C(`tilt`);n.head.copy(EE).multiplyScalar(.93).addScaledVector(rD.set(0,0,-1).applyQuaternion(n.chestTurn).lerp(eD,.5),re.ahead+.55*ae).addScaledVector(TE,.5*_*oe).setLength(s.neck-s.nape).add(n.neck),n.headTurn.setFromAxisAngle(EE,-_*(re.yaw*SE-C(`yaw`))).multiply(dD).multiply(fD.setFromAxisAngle(iD.set(1,0,0),-re.nod*SE-ae)).multiply(fD.setFromAxisAngle(iD.set(0,0,1),-_*(re.tilt*SE+oe))),n.eye.set(0,.02,-.1).applyQuaternion(n.headTurn).add(n.head),aE.slack.fill(0);for(let t of[0,1]){let i=y[t],a=t?-_:_,o=e.arms[t],l=n.wrists[i],u=w(`open`,t)+(t&&o.kind===`grip`?.13*((c?.tap[0]??0)+(c?.tap[1]??0)+(c?.tap[2]??0)):0);if(aE.held[i]=o.kind===`grip`,aE.most[i]=o.kind===`grip`?.5:1,aE.slack[6+i]=o.kind===`grip`?CE(1-o.loose-u,0,1):0,aE.close[i]=0,o.kind===`hang`){let[e,u]=o.at,p=o.down*h;if(l.set(0,0,0).addScaledVector(TE,a*e).addScaledVector(eD,u),l.y=-Math.sqrt(Math.max(.01,p*p-l.lengthSq())),l.add(n.shoulders[i]),k(t),lD.subVectors(l,n.elbows[i]).normalize().addScaledVector(eD,-.1).applyAxisAngle(eD,c?.wave??0).normalize(),r[i].copy(l).addScaledVector(lD,s.grip),aE.face[i].copy(TE).multiplyScalar(-a).addScaledVector(eD,-.25).normalize(),C(`face`)){let[e,t,c]=o.way;oD.copy(TE).multiplyScalar(a*e).addScaledVector(EE,t).addScaledVector(eD,c).normalize(),vE(n,r[i],i,a,{hang:0,face:C(`face`)},s,oD),wC(n.shoulders[i],n.wrists[i],oD,d,f,n.elbows[i])}}else k(t);if(o.kind!==`grip`&&(aE.close[i]=.28,aE.slack[i?5:0]=1,t))for(let e=0;e<3;e++)aE.slack[(i?8:1)+e]=c?.tap[e]??0}return e.arms[0].kind===`grip`&&o&&(aE.slack[4]=c?.lever??0),n}var vD=Math.PI/180,yD=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},bD=new H,xD=[.12,.66],SD=[.455,.465,.445,.405],CD=[0,.45,.74],wD=[.24,.17,.13],TD=48,ED=class{base;side;rods=[];weight=[];flat;away;left=[];constructor(e,t,n,r,i=-1){this.base=e,this.side=i;let a=e.length/3,{along:o,over:s}=r.grip,c=new H(i*o[0],o[1],o[2]),l=new H(i*s[0],s[1],s[2]),u=new H().crossVectors(l,c).multiplyScalar(-i),d=new H(...r.wrists[i<0?0:1]),f=new H,p=(e,t,n=new H)=>n.fromArray(e,3*t).sub(d),m=new Float32Array(a),h=0;this.flat=e.map((e,n)=>e+t[n]),this.away=new Float32Array(a);for(let t=0;t<a;t++)i*e[3*t]>0&&(this.left.push(t),m[t]=p(e,t,f).dot(l),h=Math.max(h,m[t]));let g=new Map,_=new Int32Array(a);for(let t of this.left){let n=[0,1,2].map(n=>Math.round(e[3*t+n]*2e4)).join();_[t]=g.get(n)??t,g.set(n,_[t])}let v=[],y=.45*h;for(;y<.75*h&&v.length!==4;y+=.0025){let t=new Int32Array(a).map((e,t)=>_[t]||t),r=e=>{for(;t[e]!==e;)e=t[e]=t[t[e]];return e};for(let a=0;a<n.length;a+=3){let o=n[a],s=n[a+1],c=n[a+2];i*e[3*o]>0&&m[o]>y&&m[s]>y&&m[c]>y&&(t[r(o)]=r(s),t[r(s)]=r(c))}let o=new Map;for(let e of this.left)if(m[e]>y){let t=r(e);(o.get(t)??o.set(t,[]).get(t)).push(e)}v=[...o.values()].filter(e=>e.length>9)}if(v.length!==4)return;let b=(e,t)=>{let n=new H;for(let r of t)n.add(p(e,r,f));return n.divideScalar(t.length)},x=new Map(v.map(t=>[t,b(e,t).dot(c)]));v.sort((e,t)=>x.get(t)-x.get(e));let S=new Int8Array(a).fill(-1),C=[];v.forEach((t,n)=>{let r=[...t].sort((e,t)=>m[e]-m[t]),a=r.slice(0,r.length*.2),o=r.slice(r.length*.75);for(let e of t)S[e]=n;let s=b(e,a);C.push([s,b(e,o).sub(s).normalize()]);let c=b(this.flat,a),d=b(this.flat,o).sub(c).normalize(),g=u.clone().addScaledVector(d,-u.dot(d)).normalize(),_=c.clone().addScaledVector(d,(SD[n]*h-c.dot(l))/d.dot(l));this.rods.push({M:_,d,n:g,b:new H().crossVectors(g,d).multiplyScalar(-i),long:Math.max(...t.map(e=>p(this.flat,e,f).sub(_).dot(d))),own:n}),this.weight.push(new Float32Array(e.length/3))});let w=[0,0,0,0];for(let t of this.left){p(e,t,f),C.forEach(([e,t],n)=>{let r=f.clone().sub(e);w[n]=r.addScaledVector(t,-r.dot(t)).length()});let n=Math.min(...w);if(this.away[t]=S[t]>=0?0:yD((n-.017)/.01),S[t]>=0){this.weight[S[t]][t]=1;continue}let r=.0035+.006*yD((y-m[t])/.025),i=w.map(e=>Math.exp((n*n-e*e)/(2*r*r))),a=i[0]+i[1]+i[2]+i[3];i.forEach((e,n)=>{this.weight[n][t]=e/a*(1-this.away[t])})}this.wrist=d,this.palm=u,this.over=l;let T=this.left.filter(t=>this.away[t]>.95&&p(e,t,f).dot(c)>0).sort((e,t)=>m[t]-m[e]),E=b(this.flat,T.slice(0,T.length*.04)),D=T.filter(e=>p(this.flat,e,f).distanceTo(E)<.18*h);this.thumb={end:E,d:E.clone().sub(b(this.flat,D)).normalize(),long:.32*h}}wrist=new H;palm=new H;over=new H;thumb={end:new H,d:new H,long:1};get found(){return this.rods.length===4}lifted(e,t,n,r=new Float32Array(this.base.length)){let{M:i,d:a,n:o,long:s}=this.rods[t],c=new H,l=new H;for(let u of this.left){let d=this.weight[t][u];if(d<.002)continue;let f=l.fromArray(this.flat,3*u).sub(this.wrist).sub(i).dot(a)/s,p=-n*vD*d*yD(f/wD[0]+.5);if(!p)continue;for(let t=0;t<3;t++)c.setComponent(t,this.base[3*u+t]+e[3*u+t]);l.copy(c).sub(this.wrist).sub(i);let m=l.dot(a),h=l.dot(o),g=m*(Math.cos(p)-1)-h*Math.sin(p),_=m*Math.sin(p)+h*(Math.cos(p)-1);for(let e=0;e<3;e++)r[3*u+e]=g*a.getComponent(e)+_*o.getComponent(e)}return r}wrap(e,t,n,r){let i=this.rods.map(()=>[0,0,0]),a=new H,o=this.over,s=this.palm,c=n=>Math.hypot(n.dot(o)-e[0],n.dot(s)-e[1])-t+8e-4;this.rods.forEach((e,t)=>{let n=this.left.filter((e,n)=>n%3==0&&this.weight[t][e]>.6).map(t=>{let n=new H().fromArray(this.flat,3*t).sub(this.wrist);return{v:n,t:n.clone().sub(e.M).dot(e.d)/e.long}});for(let e=0;e<3;e++){let r=n.filter(({t})=>t>CD[e]+.12&&t<(CD[e+1]??1.2)+.03),o=[80,95,55][e],s=0,l=8,u=n=>{i[t][e]=n;let o=this.path(t,i[t]);return r.every(({v:e})=>c(this.along(t,o,e,a))>0)};for(;l>.4;){for(;s+l<=o&&u(s+l);)s+=l;l/=2}i[t][e]=s}for(let e=0;e<3;e++)i[t][e]*=r[t][e]});let l=this.thumb.end.dot(o),u=this.left.filter((e,t)=>t%3==0&&this.away[e]>.92).map(e=>({i:e,far:(a.fromArray(this.base,3*e).sub(this.wrist).dot(o)+n[3*e]*o.x+n[3*e+1]*o.y+n[3*e+2]*o.z)/l})).filter(e=>e.far>.62),d=1e9,f=[0,0],p=[0,0,0,0];for(let e=0;e<=44;e+=4)for(let t=80;t>=0;t-=5){p.fill(1);for(let{i:r,far:i}of u){let o=Math.min(3,Math.floor((i-.62)/.09));p[o]=Math.min(p[o],c(this.under(r,n,[e,t],a)))}if(p[0]<-.005||Math.min(p[1],p[2],p[3])<-.001)continue;let r=p[1]+p[2]+p[3];r<d&&(d=r,f=[e,t])}return{bend:i,aside:[0,0,0,0],thumb:[0,0],under:f,tube:{at:e,r:t}}}under(e,t,[n,r],i){i.set(this.base[3*e]+t[3*e],this.base[3*e+1]+t[3*e+1],this.base[3*e+2]+t[3*e+2]).sub(this.wrist);let{over:a,palm:o}=this,s=this.thumb.end.dot(a),c=i.dot(a)/s,l=(e,t,n)=>{let r=i.dot(a)-e,s=i.dot(o)-t;i.addScaledVector(a,r*(Math.cos(n)-1)-s*Math.sin(n)).addScaledVector(o,r*Math.sin(n)+s*(Math.cos(n)-1))};l(xD[0]*s,.012,n*vD*this.away[e]*yD((c-xD[0])/.3+.2));let u=n*vD,d=(xD[1]-xD[0])*s;return r&&l(xD[0]*s+d*Math.cos(u),.012+d*Math.sin(u),-r*vD*this.away[e]*yD((c-xD[1])/.2+.5)),i}of(e){return this.left.filter(t=>this.weight[e][t]>=.002)}toward(e,t){let{M:n,d:r,n:i,long:a}=this.rods[e],o=bD.subVectors(t,this.wrist).sub(n),s=o.dot(r),c=o.dot(i),l=Math.hypot(s,c),[u,d]=[CD[1]*a,(CD[2]-CD[1])*a],f=.03*a,p=e=>[u+d*Math.cos(e)+f*Math.cos(1.55*e),d*Math.sin(e)+f*Math.sin(1.55*e)],m=.05,h=1.75;for(let e=0;e<14;e++){let e=.5*(m+h),[t,n]=p(e);Math.hypot(t,n)>l?m=e:h=e}let[g,_]=p(m),v=Math.atan2(c,s)-Math.atan2(_,g);return[Math.min(90,Math.max(-15,v/vD)),m/vD,.55*m/vD]}path(e,t){let n=this.rods[e],r=n.long*1.35/TD,i=-.25*n.long,a=[0],o=[0],s=[],c=e=>CD.reduce((r,i,a)=>r+t[a]*vD*yD((e/n.long-i)/wD[a]+.5),0);for(let e=0;e<=TD;e++){let t=i+e*r;if(s.push(c(t)),e<TD){let n=c(t+r/2);a.push(a[e]+r*Math.cos(n)),o.push(o[e]+r*Math.sin(n))}}return{from:i,step:r,x:a,y:o,turn:s}}along(e,{from:t,step:n,x:r,y:i,turn:a},o,s){let c=this.rods[e],l=bD.subVectors(o,c.M),u=l.dot(c.d),d=l.dot(c.n),f=l.dot(c.b);if(u<=t)return s.copy(o);let p=Math.min(47.999999,(u-t)/n),m=Math.floor(p),h=p-m,g=e=>e[m]+(e[m+1]-e[m])*h,_=g(a),v=u-t-p*n;return s.copy(c.M).addScaledVector(c.d,t+g(r)-d*Math.sin(_)+v*Math.cos(_)).addScaledVector(c.n,g(i)+d*Math.cos(_)+v*Math.sin(_)).addScaledVector(c.b,f)}shape(e,t,n=new Float32Array(this.base.length),r=this.left){let{base:i,flat:a,rods:o,weight:s,away:c}=this,l=new H,u=new H,d=new H,f=new H,p=o.map((t,n)=>this.path(n,e.bend[n]));for(let m of r){l.fromArray(a,3*m).sub(this.wrist),u.set(0,0,0);for(let t=0;t<4;t++){let n=s[t][m];if(n<.002)continue;let r=o[t],i=d.subVectors(l,r.M).dot(r.d);if(i<=p[t].from)continue;this.along(t,p[t],l,f);let a=-this.side*e.aside[t]*vD*yD(i/r.long/wD[0]+.5);f.sub(r.M).applyAxisAngle(r.n,a).add(r.M),u.addScaledVector(f.sub(l),n)}let r=c[m],h=3*m,g=1-r*(1-e.thumb[0]);if(r&&e.thumb[1]){let{end:t,d:n,long:i}=this.thumb,a=1+d.subVectors(l,t).dot(n)/i;f.copy(l).sub(t).addScaledVector(n,i).applyAxisAngle(this.palm,this.side*e.thumb[1]*vD*r*yD(a/.5)).add(t).addScaledVector(n,-i),u.add(f.sub(l))}if(n[h]=a[h]*g+i[h]*(1-g)-i[h]+u.x,n[h+1]=a[h+1]*g+i[h+1]*(1-g)-i[h+1]+u.y,n[h+2]=a[h+2]*g+i[h+2]*(1-g)-i[h+2]+u.z,r&&t){this.under(m,t,e.under??[0,0],f);for(let e=0;e<3;e++)n[h+e]+=r*(f.getComponent(e)+this.wrist.getComponent(e)-i[h+e])}if(e.tube){let{at:t,r:a}=e.tube;l.set(i[h]+n[h],i[h+1]+n[h+1],i[h+2]+n[h+2]).sub(this.wrist);let o=l.dot(this.over)-t[0],s=l.dot(this.palm)-t[1],c=a-.001-Math.hypot(o,s);if(c>0){let e=r>.02?.006*Math.min(1,c/.004):0,t=o-.8*e,i=s+.6*e,l=(a-.001)/Math.hypot(t,i);o=t*l-o,s=i*l-s;for(let e=0;e<3;e++)n[h+e]+=o*this.over.getComponent(e)+s*this.palm.getComponent(e)}}}return n}},eO={whole:.3,head:[0,.27],hips:[0,.29],after:[.015,.3],chest:[.01,.3],lean:[0,.27],first:[0,.26],second:[.025,.3],alone:[0,.29],slides:[.02,.22],foot:[0,.3],stands:[.05,.25],ramp:.3,lifts:[.075,.05],off:[.1,-.015],lands:[.075,.03],rises:.03,climbs:[0,.75],closes:[0,.6],inward:[.5,.95],over:.035},tO=()=>new H,nO=(e,t,n)=>Math.min(n,Math.max(t,e));function rO(e,t=eO.ramp){if(e<=0)return 0;if(e>=1)return 1;let n=1/(1-t),r=e=>n*(e/2-t/(2*Math.PI)*Math.sin(Math.PI*e/t));return e<t?r(e):e>1-t?1-r(1-e):n*(e-t/2)}var iO=(e,[t,n],r)=>rO((e-t)/(n-t),r),aO=e=>{let t=nO(e,0,1);return t*t*t*(10+t*(6*t-15))},oO=tO(),sO=tO(),cO=tO(),lO=tO(),uO=tO(),dO=tO(),fO=new V,pO=new V,mO=new C9,hO=new C9,gO=[tO(),tO()],_O=[tO(),tO()];function vO(e,t){let{first:n,second:r,alone:i,slides:a}=eO,o=1-e.down,[s,c]=e.held,l=[0,0];if(s&&c)l[e.down]=iO(t,a),l[o]=iO(t,[a[0]+.05,a[1]+.05]);else if(!s&&!c)l[e.down]=iO(t,n),l[o]=iO(t,r);else{let e=+!!s;l[e]=iO(t,i),l[1-e]=iO(t,[a[0]+.05,a[1]+.05])}return l}var yO=(e,t,n,r)=>{let i=t.length()+(n.length()-t.length())*r,a=t.angleTo(n);if(a<1e-4)return e.copy(n);let o=Math.sin(a);return e.copy(t).multiplyScalar(Math.sin((1-r)*a)/o/t.length()).addScaledVector(n,Math.sin(r*a)/o/n.length()).setLength(i)};function bO(e,t,n,r,i,a,o){let s=1-n.down,c=eO,l=vO(n,r);mO.blend(e,e,0),hO.blend(n.body,n.body,0),n.palms.forEach((e,t)=>gO[t].copy(e));let u=(e,t)=>a&&e.sub(a.at).applyAxisAngle(a.axis,t).add(a.at),d=(a?.angle??0)-(n.tip?.angle??0);for(let e=0;e<2;e++)if(n.held[e])for(let t of[hO.wrists[e],gO[e]])u(t,d),o?.(t);for(let e of[mO.balls[s],mO.ankles[s]])u(e,a?.angle??0);if(!n.other)for(let e of[hO.balls[s],hO.ankles[s]])u(e,d);uO.set(0,1,0),lO.subVectors(mO.hips[1],mO.hips[0]).setY(0).normalize(),dO.crossVectors(uO,lO);let f=iO(r,n.other?c.after:c.hips),p=iO(r,c.chest),m=iO(r,c.head);e.pelvis.lerpVectors(hO.pelvis,mO.pelvis,f),n.sat&&(e.pelvis.y+=c.rises*4*f*(1-f)),e.pelvisTurn.slerpQuaternions(hO.pelvisTurn,mO.pelvisTurn,f),e.chestTurn.slerpQuaternions(hO.chestTurn,mO.chestTurn,p),e.headTurn.slerpQuaternions(hO.headTurn,mO.headTurn,m);let h=(t,n,r)=>e[t].copy(yO(cO,oO.subVectors(hO[t],hO[n]),sO.subVectors(mO[t],mO[n]),r)).add(e[n]);h(`waist`,`pelvis`,p),h(`chest`,`waist`,p),h(`neck`,`chest`,p),h(`head`,`neck`,m);let g=(e,t,n,r)=>r.subVectors(e,t).applyQuaternion(fO.copy(n).invert()),_=g(hO.eye,hO.head,hO.headTurn,oO).lerp(g(mO.eye,mO.head,mO.headTurn,sO),m);e.eye.copy(_).applyQuaternion(e.headTurn).add(e.head);for(let t=0;t<2;t++)e.shoulders[t].copy(g(hO.shoulders[t],hO.neck,hO.chestTurn,oO).lerp(g(mO.shoulders[t],mO.neck,mO.chestTurn,sO),p)).applyQuaternion(e.chestTurn).add(e.neck),e.hips[t].copy(g(hO.hips[t],hO.pelvis,hO.pelvisTurn,oO).lerp(g(mO.hips[t],mO.pelvis,mO.pelvisTurn,sO),f)).applyQuaternion(e.pelvisTurn).add(e.pelvis);for(let a=0;a<2;a++){let o=a===s&&n.other,u=iO(r,a===s?o?c.foot:c.hips:c.stands),d=o?aO(r/c.foot[1]):u;e.toes[a].slerpQuaternions(hO.toes[a],mO.toes[a],d);let p=ek.copy(g(hO.ankles[a],hO.balls[a],hO.toes[a],oO)).lerp(g(mO.ankles[a],mO.balls[a],mO.toes[a],sO),d),m=e.balls[a];if(o)ik(m,hO.balls[a],mO.balls[a],a?1:-1,u);else{m.lerpVectors(hO.balls[a],mO.balls[a],u);let e=hO.balls[a].distanceTo(mO.balls[a]);m.y+=Math.min(.014,.35*e)*4*u*(1-u)}e.ankles[a].copy(p).applyQuaternion(e.toes[a]).add(m),rk(e.hips[a],e.ankles[a],hO.hips[a],hO.knees[a],hO.ankles[a],mO.hips[a],mO.knees[a],mO.ankles[a],o?u:f,i.thigh,i.shin,e.knees[a]);let h=l[a],_=e.wrists[a],v=!n.held[a];if(_O[a].copy(t[a]),v){let[e,t]=cO.subVectors(gO[a],hO.bars).addScaledVector(EO.set(1,0,0).applyQuaternion(hO.barsTurn),-cO.dot(EO)).length()<.1?c.off:c.lifts;oO.copy(hO.wrists[a]).addScaledVector(uO,1.5*e).addScaledVector(dO,-1.5*t),sO.copy(mO.wrists[a]).addScaledVector(uO,1.5*c.lands[0]).addScaledVector(dO,-1.5*c.lands[1]),TO(_,h,(e,t)=>{let n=1-e;t.copy(hO.wrists[a]).multiplyScalar(n*n*n).addScaledVector(oO,3*n*n*e).addScaledVector(sO,3*n*e*e).addScaledVector(mO.wrists[a],e*e*e)})}else _.lerpVectors(hO.wrists[a],mO.wrists[a],h),_.y+=Math.min(.012,.08*hO.wrists[a].distanceTo(mO.wrists[a]))*4*h*(1-h);t[a].copy(yO(cO,oO.subVectors(gO[a],hO.wrists[a]),sO.subVectors(_O[a],mO.wrists[a]),h)).add(_);let y=n.body;rk(e.shoulders[a],_,y.shoulders[a],y.elbows[a],y.wrists[a],mO.shoulders[a],mO.elbows[a],mO.wrists[a],h,i.upperArm,i.forearm,e.elbows[a])}return l}var xO=24,SO=new Float64Array(25),CO=tO(),wO=tO();function TO(e,t,n){n(0,wO);for(let e=1;e<=xO;e++)n(e/xO,CO),SO[e]=SO[e-1]+CO.distanceTo(wO),wO.copy(CO);let r=t*SO[xO],i=1;for(;i<xO&&SO[i]<r;)i++;n((i-1+(r-SO[i-1])/(SO[i]-SO[i-1]||1))/xO,e)}var EO=tO(),ek=tO(),tk=tO(),nk=tO();function rk(e,t,n,r,i,a,o,s,c,l,u,d){let f=(e,t,n,r)=>(EO.subVectors(n,e).normalize(),r.subVectors(t,e),r.addScaledVector(EO,-r.dot(EO)).normalize());f(n,r,i,tk).applyQuaternion(pO.setFromUnitVectors(oO.subVectors(i,n).normalize(),sO.subVectors(t,e).normalize())),f(a,o,s,nk).applyQuaternion(pO.setFromUnitVectors(oO.subVectors(s,a).normalize(),sO)),wC(e,t,yO(EO,tk,nk,c),l,u,d)}function ik(e,t,n,r,i){let{beside:a}=G.level.first,{climbs:o,closes:s,inward:c,over:l}=eO,u=([e,t],n)=>aO((n-e)/(t-e));oO.subVectors(t,n);let d=r*oO.dot(lO),f=oO.dot(dO),p=oO.y;TO(e,i,(e,t)=>t.copy(n).addScaledVector(lO,r*(d+(Math.min(d,a)-d)*u(s,e))*(1-u(c,e))).addScaledVector(dO,f*(1-aO(e))).addScaledVector(uO,p*(1-u(o,e))+l*u(o,e)*(1-u([.7,1],e))))}var ak=wy.gate,ok=(e,t,n)=>Math.min(n,Math.max(t,e)),sk=e=>{let t=ok(e,0,1);return t*t*t*(10+t*(6*t-15))},$=(e,t,n,r,i)=>sk((e-t)/(n-t))*(1-sk((e-r)/(i-r))),ck=(e,t)=>{let n=Math.sin(e*12.9898+t*78.233)*43758.5453;return n-Math.floor(n)},lk=()=>({breath:0,sway:0,dip:0,lean:0,twist:0,bend:0,up:[0,0],back:[0,0],yaw:0,nod:0,tilt:0,hang:0,face:0,wave:0,spin:0,open:[0,0],tap:[0,0,0],lever:0,bars:0,heel:0,knee:0}),uk=[`line`,`wheel`,`bars`,`shift`,`breath`,`fingers`,`lever`,`shoulders`,`foot`,`neck`,`shake`,`helmet`],dk=(e,t)=>({line:3+2*t,wheel:2.9+.8*t,bars:2+.9*t,shift:6.2+3.6*t,breath:4.3,fingers:t>.6?1.75:1.15,lever:t>.5?1.5:.9,shoulders:1.9,foot:t>.5?2.3:1.5,neck:3.5,shake:3,helmet:2.7+.7*t})[e],fk={line(e,t,n,r,i){let a=r>.7?1.55:r<.12?-.7:1,o=$(t,0,.55,i-.8,i-.12);e.yaw+=.34*n*a*o,e.nod-=.29*n*$(t,.06,.6,i-.8,i-.15),e.twist+=.13*n*a*$(t,.16,.95,i-.72,i),e.tilt-=.05*a*o,e.back[1]+=.012*a*$(t,.16,.9,i-.7,i)},wheel(e,t,n,r,i){let a=$(t,0,.6,i-.85,i-.15);e.nod+=.4*n*a,e.yaw+=.18*n*$(t,.04,.7,i-.8,i-.05),e.lean+=.075*n*$(t,.18,1,i-.75,i),e.twist+=.07*$(t,.2,1,i-.7,i),e.back[0]-=.014*n*$(t,.2,1,i-.8,i),e.back[1]-=.014*n*$(t,.26,1.05,i-.8,i)},bars(e,t,n,r,i){let a=$(t,0,.52,i-.7,i-.12);e.nod+=.46*n*a,e.yaw+=.36*n*$(t,.03,.6,i-.66,i),e.tilt-=.06*n*a,e.lean+=.03*n*$(t,.16,.9,i-.65,i),e.twist+=.06*n*$(t,.18,.95,i-.6,i),e.back[0]-=.01*n*$(t,.2,.9,i-.7,i),e.up[0]-=.004*n*$(t,.2,.9,i-.7,i)},shift(e,t,n,r,i){let a=r>.65?.7:-1,o=$(t,0,1,i-1.15,i-.1),s=$(t,.14,1.2,i-1.05,i);e.sway+=.036*n*a*o,e.bars+=.028*n*a*$(t,.1,1.15,i-1.1,i),e.dip+=.008*n*$(t,.05,.5,.5,1.1)+.018*n*(a<0?o:0),e.bend-=.08*n*a*s,e.tilt+=.05*n*a*s,e.up[1]+=.008*a*s,e.knee+=.3*(a>0?s:-.4*s)},breath(e,t,n){let r=sk(t/1.55)*(1-sk((t-1.85)/1.75)),i=sk((t-.14)/1.5)*(1-sk((t-1.8)/1.1));e.breath+=2.3*n*r,e.lean-=.022*n*r,e.up[0]+=.013*n*i,e.up[1]+=.017*n*i,e.nod-=.07*n*i-.03*$(t,2.4,3.3,3.4,4.3),e.back[0]+=.007*n*r,e.back[1]+=.01*n*r},fingers(e,t,n,r){for(let i=0;i<(r>.6?3:2);i++)for(let r=0;r<3;r++){let a=t-.44*i-.09*r-.03*i*r;e.tap[r]+=n*(1-.16*i)*(1-.1*r)*$(a,0,.17,.19,.42)}},lever(e,t,n,r){for(let i=0;i<(r>.5?2:1);i++)e.lever+=n*(i?.75:1)*$(t-.6*i,0,.27,.4,.8)},shoulders(e,t,n){for(let[r,i,a]of[[0,1,0],[1,.14,.1]]){let o=t-a;e.up[r]+=.042*n*i*$(o,0,.55,.66,1.3)-.006*n*i*$(o,.95,1.35,1.4,1.85),e.back[r]+=.042*n*i*$(o,.3,.88,.96,1.65)-.012*n*i*$(o,0,.28,.3,.6)}e.tilt+=.05*n*$(t,.05,.6,.7,1.5),e.nod+=.03*n*$(t,.1,.5,.6,1.2),e.lean-=.012*n*$(t,.35,.9,1,1.7),e.breath+=.6*n*$(t,0,.6,.7,1.7)},foot(e,t,n,r){for(let i=0;i<(r>.5?2:1);i++){let r=t-.72*i,a=n*(i?.7:1);e.heel+=.3*a*$(r,.06,.36,.44,.86),e.knee+=.34*a*$(r,0,.42,.5,1.15)}e.sway+=.007*n*$(t,0,.35,.9,1.5)},neck(e,t,n,r){let i=r>.5?1:-1;e.tilt+=i*n*(.27*$(t,0,.7,.95,1.75)-.23*$(t,1.05,1.95,2.2,3.1)),e.nod+=.2*n*$(t,.35,1.35,1.5,2.7),e.yaw+=.12*n*$(t,.2,1,2,3.2),e.up[0]-=.006*n*$(t,.15,.9,2,3),e.up[1]-=.008*n*$(t,.15,.9,2.1,3.1),e.bend+=i*.02*n*($(t,.1,.9,1,1.8)-$(t,1.2,2.1,2.2,3.3))},shake(e,t,n,r){let i=sk((t-.92)/.22)*(1-sk((t-1.45)/.55)),a=2*Math.PI*(3.7+.8*r)*(t-.92);e.sway+=.01*n*$(t,0,.42,2.1,2.9),e.hang+=$(t,.16,.84,1.95,2.72),e.up[1]-=.01*$(t,.2,.8,1.9,2.6),e.bend+=.03*$(t,.1,.8,1.9,2.8),e.wave+=.4*n*i*Math.sin(a),e.spin+=.38*n*i*Math.sin(a-1.1),e.up[1]+=.0035*i*Math.sin(a-2.2),e.open[1]-=.32*$(t,.3,.8,1.9,2.6),e.nod+=.13*n*$(t,.25,.85,1.4,2.2),e.yaw-=.12*n*$(t,.2,.85,1.5,2.4)},helmet(e,t,n,r,i){let a=i-1,o=$(t,.14,.78,a,i-.18),s=.5*$(t,.92,1.08,1.1,1.3)+(r>.4?.4*$(t,1.36,1.5,1.52,1.7):0);e.sway+=.008*n*$(t,0,.4,a,i),e.face+=o,e.up[1]+=.012*$(t,.1,.6,a,i-.2),e.lean+=.02*$(t,.2,.8,a,i),e.nod+=.15*n*$(t,.3,.82,a+.05,i-.15)-.1*s,e.yaw+=.16*n*$(t,.25,.85,a,i),e.tilt+=.05*$(t,.3,.85,a,i),e.open[1]-=.72*$(t,.3,.75,a+.1,i-.2)}},pk={line:`breath`,wheel:`foot`,bars:`fingers`,shake:`shoulders`,helmet:`breath`,shift:`lever`,neck:`shoulders`,breath:`fingers`,shoulders:`breath`},mk=new Set([`line`,`wheel`,`bars`,`helmet`,`shake`,`shoulders`]),hk=class{seed;list=[];constructor(e){this.seed=e}add(){let{list:e,seed:t}=this,n=e.length,r=e[n-1],i=e=>ck(t%997+n*7.13,e+.37),a=r?r.from+r.long:0,o=r&&i(1)<ak.pair?pk[r.kind]:void 0,s=t=>t!==r?.kind&&!e.some(e=>e.kind===t&&a-e.from<(ak.often[t]<2?ak.rare:ak.soon)),c=o&&s(o)?o:void 0,l=!!c;if(!c){let t=!e.slice(-2).some(e=>mk.has(e.kind))&&n>0,r=uk.filter(s),a=r.filter(e=>mk.has(e)),o=t&&a.length?a:r,l=i(2)*o.reduce((e,t)=>e+ak.often[t],0);c=o.find(e=>(l-=ak.often[e])<0)??o[o.length-1]}let u=i(3),d=ak.pace[0]+(ak.pace[1]-ak.pace[0])*i(4),f=ak.size[0]+(ak.size[1]-ak.size[0])*i(5),p=l?.1+.7*i(6):r?Math.min(ak.pause[2],ak.pause[0]-ak.pause[1]*Math.log(1-.999*i(6))):ak.first[0]+(ak.first[1]-ak.first[0])*i(6);e.push({kind:c,from:a+p,long:dk(c,u)/d,pace:d,size:f,way:u})}until(e){for(;!this.list.length||this.list[this.list.length-1].from<=e;)this.add();return this.list}at(e,t=1/0){let n=lk(),{seed:r}=this,i=6.28*ck(r%997,3),a=6.28*ck(r%997,5),o=Math.max(0,e),s=ak.breath*o+i+.35*Math.sin(.21*o+a);n.breath=Math.sin(s+.35*Math.sin(s))*(.85+.2*Math.sin(.37*o+a)),n.sway=ak.stand*(Math.sin(.61*o+a)+.6*Math.sin(1.03*o+i)),n.yaw=.012*(Math.sin(.47*o+i)+.7*Math.sin(.89*o+a)),n.nod=.01*Math.sin(.53*o+a);for(let e of this.until(o))o>e.from&&o<e.from+e.long&&fk[e.kind](n,(o-e.from)*e.pace,e.size,e.way,e.long*e.pace);return t<1/0&&gk(n,1-sk((e-t+ak.settle)/ak.settle)),n}};function gk(e,t){for(let n of Object.keys(e)){let r=e[n];typeof r==`number`?e[n]=r*t:r.forEach((e,n)=>r[n]=e*t)}return e}function _k(e,t){let{look:n,sink:r}=ak;return{low:(.75+.4*ck(t%997,11))*sk((e+r[0])/(r[0]-r[1]))*(1-sk(e/r[2])),nod:n[2]*(.6+.6*ck(t%997,13))*(1-sk((e+n[0])/(n[0]-n[1])))}}var vk=new H,yk=new H,bk=new H,xk=new H,Sk=[0,1,2,3].map(()=>new H),Ck=new V;function wk(e,{low:t,nod:n},r){vk.subVectors(e.hips[1],e.hips[0]).setY(0).normalize(),yk.set(vk.z,0,-vk.x);for(let t=0;t<2;t++)Sk[t].copy(e.elbows[t]).sub(bk.lerpVectors(e.shoulders[t],e.wrists[t],.5)),Sk[t+2].copy(e.knees[t]).sub(bk.lerpVectors(e.hips[t],e.ankles[t],.5));let[i,a,o]=ak.low;xk.copy(e.pelvis),Ck.setFromAxisAngle(vk,-o*t),bk.copy(e.head).sub(e.neck);for(let t of[e.waist,e.chest,e.neck,...e.shoulders])t.sub(xk).applyQuaternion(Ck).add(xk);e.chestTurn.premultiply(Ck),e.head.copy(bk.applyAxisAngle(vk,-.5*n)).add(e.neck),e.headTurn.premultiply(Ck.setFromAxisAngle(vk,-n)),bk.set(0,-i*t,0).addScaledVector(yk,-a*t);for(let t of[e.pelvis,e.waist,e.chest,e.neck,e.head,...e.shoulders,...e.hips])t.add(bk);e.eye.set(0,.02,-.1).applyQuaternion(e.headTurn).add(e.head);for(let t=0;t<2;t++)wC(e.shoulders[t],e.wrists[t],Sk[t].normalize(),r.upperArm,r.forearm,e.elbows[t]),wC(e.hips[t],e.ankles[t],Sk[t+2].normalize(),r.thigh,r.shin,e.knees[t])}[[2433832,0xcec2ac],[0xeddfc9,3815222],[0xd9d3c3,4143930],[0xe3d6c1,3030632],[0xc9baa1,2371663],[0xe31520,3161963],[0xfff5dc,0xd0c4ae]].map(([e,t])=>[new xi(e),new xi(t)]),new xi;var Tk={ownMap:{value:null},ownMatrix:{value:new U},ownOn:{value:0},ownStep:{value:1/1024}},Ek=`vOwn=(ownMatrix*modelMatrix*vec4(transformed+normalize(objectNormal)*ownStep*7.6,1.)).xyz*.5+.5;`,eA=`uniform mat4 ownMatrix;uniform float ownStep;varying vec3 vOwn;
`,tA=`uniform sampler2DShadow ownMap;uniform float ownOn,ownStep;varying vec3 vOwn;
  float ownLight(){
    if(ownOn<.5 || any(greaterThan(abs(vOwn-.5),vec3(.495))))return 1.;
    float z=vOwn.z-.0008,sum=0.;
    // The same five places for every pixel. Turned from pixel to pixel they draw stripes and a grid on the cloth once a phone enlarges its picture. Written out, because a loop with this lookup is a warning on Windows.
${[0,1,2,3,4].map(e=>`    sum+=texture(ownMap,vec3(vOwn.xy+ownStep*vec2(${(1.9*Math.sqrt((e+.5)/5)*Math.cos(e*2.39996)).toFixed(4)},${(1.9*Math.sqrt((e+.5)/5)*Math.sin(e*2.39996)).toFixed(4)}),z));`).join(`
`)}
    return sum/5.;
  }
`,nA=`material.specularF90*=mix(1.,.12,smoothstep(.45,.85,material.roughness));
`,rA=`{ vec3 turn=fwidth(normalize(vNormal));float seen=(1.-smoothstep(.25,.9,length(turn)))*smoothstep(.02,.3,dot(normalize(vNormal)*(gl_FrontFacing ? 1. : -1.),geometryViewDir));
  #if NUM_DIR_LIGHTS > 0
    seen*=mix(.25,1.,smoothstep(-.3,.3,dot(geometryViewDir,directionalLights[0].direction)));
  #endif
  reflectedLight.directSpecular*=seen;reflectedLight.indirectSpecular=min(reflectedLight.indirectSpecular,vec3(.35+.65*seen));
  #ifdef USE_CLEARCOAT
    clearcoatSpecularDirect*=seen;clearcoatSpecularIndirect=min(clearcoatSpecularIndirect,vec3(.35+.65*seen));
  #endif
}
`,iA=256,aA=e=>(e%iA+iA)%iA;function oA(e,t,n){let r=n*7919+13,i=Float32Array.from({length:e*t},()=>(r=r*16807%0x7fffffff)/0x7fffffff),a=new Float32Array(iA*iA),o=e=>e*e*(3-2*e);for(let n=0;n<iA;n++)for(let r=0;r<iA;r++){let s=r*e/iA,c=n*t/iA,l=Math.floor(s),u=Math.floor(c),d=o(s-l),f=o(c-u),p=(n,r)=>i[r%t*e+n%e];a[n*iA+r]=(p(l,u)*(1-d)+p(l+1,u)*d)*(1-f)+(p(l,u+1)*(1-d)+p(l+1,u+1)*d)*f}return a}function sA(e,t,n){let r=oA(e,e,t),i=oA(5,5,t+31),a=oA(5,5,t+62),o=new Float32Array(iA*iA);for(let e=0;e<iA;e++)for(let t=0;t<iA;t++){let s=e*iA+t,c=t+n*(i[s]-.5)+n*.5*Math.sin(2*Math.PI*e/iA),l=e+n*(a[s]-.5)+n*.5*Math.sin(2*Math.PI*t/iA),u=Math.floor(c),d=Math.floor(l),f=c-u,p=l-d;o[s]=(r[aA(d)*iA+aA(u)]*(1-f)+r[aA(d)*iA+aA(u+1)]*f)*(1-p)+(r[aA(d+1)*iA+aA(u)]*(1-f)+r[aA(d+1)*iA+aA(u+1)]*f)*p}return o}var cA={jersey:{wide:.022,deep:1e-4,dark:.16,height:()=>{let e=oA(5,40,3),t=oA(9,9,4),n=2*Math.PI*26/iA;return(r,i,a)=>.45*Math.abs(Math.sin(r*n/2))+.3*(.5+.5*Math.sin(i*n*1.5/1.5+2.4*Math.abs(Math.sin(r*n/2))))+.55*e[a]+.35*t[a]}},twill:{wide:.03,deep:24e-5,dark:.24,height:()=>{let e=oA(48,6,5),t=oA(6,48,6),n=oA(11,11,7),r=2*Math.PI*22/iA;return(i,a,o)=>.6*(.5+.5*Math.sin((i+a)*r))**.7+.12*Math.sin((i-a)*r*2)+.4*e[o]+.35*t[o]+.35*n[o]}},rib:{wide:.036,deep:34e-5,dark:.26,height:()=>{let e=oA(8,20,8),t=2*Math.PI*14/iA;return(n,r,i)=>(.5+.5*Math.sin(n*t))**.6+.16*Math.sin(r*t*3+3*Math.abs(Math.sin(n*t/2)))+.4*e[i]}},suede:{wide:.03,deep:2e-4,dark:.2,height:()=>{let e=oA(64,64,9),t=oA(29,29,10),n=oA(9,9,11);return(r,i,a)=>.6*e[a]+.7*t[a]+.5*n[a]}},skin:{wide:.022,deep:9e-5,dark:.1,height:()=>{let e=oA(52,52,12),t=oA(30,30,13),n=oA(7,7,14);return(r,i,a)=>-.8*e[a]**5-.6*Math.abs(t[a]-.5)+.4*n[a]}},crumple:{wide:.34,deep:.0034,dark:0,height:()=>{let e=sA(7,15,90),t=sA(12,16,70),n=sA(23,17,40);return(r,i,a)=>-.6*Math.abs(2*e[a]-1)-.3*Math.abs(2*t[a]-1)-.1*Math.abs(2*n[a]-1)}}},lA=new Map,uA=e=>cA[e].wide;function dA(e){let n=lA.get(e);if(n)return n;let{wide:r,deep:i,dark:a,height:o}=cA[e],c=o(),u=new Float32Array(iA*iA),d=new Uint8Array(4*iA*iA),f=r/iA,p=9,m=-9;for(let e=0;e<u.length;e++)u[e]=c(e%iA,Math.floor(e/iA),e),p=Math.min(p,u[e]),m=Math.max(m,u[e]);for(let e=0;e<iA;e++)for(let t=0;t<iA;t++){let n=e*iA+t,r=i/(2*f),o=(u[e*iA+aA(t+1)]-u[e*iA+aA(t-1)])*r,s=(u[aA(e+1)*iA+t]-u[aA(e-1)*iA+t])*r,c=1/Math.hypot(o,s,1);d[4*n]=127.5-127.5*o*c,d[4*n+1]=127.5-127.5*s*c,d[4*n+2]=255*(1-a*(m-u[n])/(m-p)),d[4*n+3]=255}let h=new fc(d,iA,iA);return h.wrapS=h.wrapT=t,h.magFilter=s,h.minFilter=l,h.generateMipmaps=!0,h.anisotropy=8,h.needsUpdate=!0,lA.set(e,h),h}function fA(e,t,n,r=65535){let i=0,a=0;for(let o=0;o<n.length;o+=3){let[s,c,l]=[n[o],n[o+1],n[o+2]],u=[0,1,2].map(t=>e[3*c+t]-e[3*s+t]),d=[0,1,2].map(t=>e[3*l+t]-e[3*s+t]);i+=Math.hypot(u[1]*d[2]-u[2]*d[1],u[2]*d[0]-u[0]*d[2],u[0]*d[1]-u[1]*d[0]),a+=Math.abs((t[2*c]-t[2*s])*(t[2*l+1]-t[2*s+1])-(t[2*l]-t[2*s])*(t[2*c+1]-t[2*s+1]))/r/r}return Math.sqrt(i/a)}[`frame`,`body`,`lowers`,`cranks`,`pedalLeft`,`pedalRight`,`handLeft`,`handRight`,...nv?[`stay`]:[]].length+12;var pA={side:2,depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendEquation:104,blendSrc:201,blendDst:201,fragmentShader:`void main(){ gl_FragColor=vec4(1.,gl_FragCoord.z,0.,1.); }`},mA=()=>new H,hA=()=>new V,gA=hn.clamp,_A=new U,vA=mA(),yA=hA(),bA=hA(),xA=hA(),SA=mA(),CA=mA();new C9;var wA=mA(),TA=mA(),EA=mA(),ej=mA(),tj=mA(),nj=mA(),rj=hA(),ij=hA().setFromAxisAngle(new H(1,0,0),b0),aj=17;function oj(e,t,n){yA.copy(t.pelvisTurn).invert(),bA.copy(yA).multiply(t.chestTurn);let r=bA.w<0?-2:2;n[0]=bA.x*r,n[1]=bA.y*r,n[2]=bA.z*r,e===`shirt`&&yA.copy(t.chestTurn).invert();let[i,a,o]=e===`shirt`?[t.shoulders,t.elbows,void 0]:[t.hips,t.knees,t.ankles];for(let e=0;e<2;e++)SA.subVectors(a[e],i[e]).normalize(),vA.copy(SA).applyQuaternion(yA),n[3+e*3]=vA.x,n[4+e*3]=vA.y,n[5+e*3]=vA.z,n[9+e]=o?.7*SA.angleTo(vA.subVectors(o[e],a[e])):0;yA.copy(t.pelvisTurn).invert();for(let r=0;r<2;r++)e===`shirt`?vA.subVectors(t.knees[r],t.hips[r]).normalize().applyQuaternion(yA).multiplyScalar(.5):vA.set(0,0,0),n[11+r*3]=vA.x,n[12+r*3]=vA.y,n[13+r*3]=vA.z;return n}function sj(e){let t=Float32Array.from(e);t[1]=-e[1],t[2]=-e[2];for(let n=0;n<2;n++){let r=1-n;t[3+n*3]=-e[3+r*3],t[4+n*3]=e[4+r*3],t[5+n*3]=e[5+r*3],t[9+n]=e[9+r],t[11+n*3]=-e[11+r*3],t[12+n*3]=e[12+r*3],t[13+n*3]=e[13+r*3]}return t}function cj(e,t,n){let r=1/0,i=0;e.forEach((e,i)=>{let a=0;for(let n=0;n<aj;n++)a+=(e[n]-t[n])**2;n[i]=Math.sqrt(a),r=Math.min(r,n[i])});let a=1.7*r+.12;for(let t=0;t<e.length;t++){let e=n[t],r=Math.max(0,1-e/a);n[t]=r*r/(e*e+1e-4),i+=n[t]}let o=0;for(let t=0;t<e.length;t++)n[t]=Math.max(0,n[t]/i-.015),o+=n[t];for(let t=0;t<e.length;t++)n[t]/=o;return n}var lj=class{head;base;twins;index;fall;shapes;drapes;shades;turns;mesh;move;normals;place;open;shown=Array(21).fill(-1);drape;shade;low;sums;constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p=[],m,h=1){if(this.head=e,this.base=t,this.twins=n,this.index=r,this.fall=o,this.shapes=s,this.drapes=c,this.shades=p,this.turns=m,this.drapes=c.flatMap(e=>{let t=new Int16Array(e.length);for(let n=0;n<t.length;n++){let r=n%3,i=n-r;t[n]=(r?1:-1)*(u[i]*e[3*l[i]+r]+u[i+1]*e[3*l[i+1]+r]+u[i+2]*e[3*l[i+2]+r])/255}return[e,t]}),this.shades=p.flatMap(e=>{let t=new Uint8Array(e.length);for(let n=0,r=0;n<t.length;n++,r+=3)t[n]=(u[r]*e[l[r]]+u[r+1]*e[l[r+1]]+u[r+2]*e[l[r+2]])/255+.5;return[e,t]}),this.move=new Float32Array(t.length),this.open=new Float32Array(c.length?t.length/3:0),this.normals=new io(bv(t,r,n),3),this.place=new io(t.slice(),3),i.setAttribute(`normal`,this.normals),i.setAttribute(`position`,this.place),i.setIndex(new io(r,1)),this.mesh=new uc(i,a),this.mesh.bind(f,new U),this.mesh.name=e.name,this.mesh.frustumCulled=!1,c.length){i.setAttribute(`broad`,this.normals.clone()),i.setAttribute(`shade`,this.shade=new io(new Uint8Array(t.length/3),1,!0));let n=[];for(let t of e.drapes){let r=oj(e.name,uj(d[t]),new Float32Array(aj));n.push(r,sj(r))}this.drape={known:n,now:new Float32Array(aj),share:new Float32Array(n.length),shown:new Float32Array(n.length).fill(-1),below:new Float32Array(n.length),shownBelow:new Float32Array(n.length).fill(-1)},e.name===`shirt`&&(this.low=Float32Array.from({length:t.length/3},(e,n)=>1-hn.smoothstep(t[3*n+1]/h,1.17,1.36)))}m&&this.drape&&(this.sums=u1.for({index:r,twins:n,bones:i.getAttribute(`skinIndex`).array,weights:i.getAttribute(`skinWeight`).array,base:t,drapes:this.drapes,shades:this.shades,low:this.low,joints:f.bones.length}))&&(this.sums.normal.set(this.normals.array),i.setAttribute(`position`,this.place=new io(this.sums.position,3)),i.setAttribute(`normal`,this.normals=new io(this.sums.normal,3)),this.drapes=this.shades=[])}learn(e){for(let t of e){let e=new Int16Array(t.length),n=1/this.fall;for(let r=0;r<e.length;r++)e[r]=Math.round(t[r]*n);this.shapes.push(e)}this.shown=this.shapes.map(()=>-1)}get known(){return this.shapes.length}redo(e,t,n,r){let i=this.shapes[e];for(let e of t)for(let t=3*e;t<3*e+3;t++)i[t]=Math.round((n[t]-r[t])/this.fall);this.shown.fill(-1)}moved(e,t,n,r){let i=n.filter(n=>n<this.shapes.length&&Math.abs(e[n]-t[n])>1e-4),a=0;if(!i.length)return 0;for(let n=0;n<this.base.length;n+=15){if(this.base[n]>0!=!!r)continue;let o=0,s=0,c=0;for(let r of i){let i=e[r]-t[r],a=this.shapes[r];o+=i*a[n],s+=i*a[n+1],c+=i*a[n+2]}a=Math.max(a,o*o+s*s+c*c)}return Math.sqrt(a)*this.fall}read(e){return{base:this.base,index:this.index,shape:Float32Array.from(this.shapes[e],e=>e*this.fall)}}write(){let{base:e,move:t}=this,n=this.place.array;for(let r=0;r<n.length;r++)n[r]=e[r]+t[r];this.place.needsUpdate=!0,this.normals.needsUpdate=!0,this.drape&&this.turns?this.look(n,this.turns.value,this.normals.array):bv(n,this.index,this.twins,this.normals.array)}posed;spin;look(e,t,n){let r=e.length/3,i=this.mesh.geometry,a=i.getAttribute(`skinIndex`).array,o=i.getAttribute(`skinWeight`).array,s=this.posed??=new Float32Array(3*r),c=this.spin??=new Float32Array(4*r);for(let n=0;n<r;n++){let r=0,i=0,l=0,u=0,d=0,f=0,p=0,m=0,h=t[2*a[4*n]];for(let e=4*n;e<4*n+4;e++){let n=o[e];if(!n)continue;let s=t[2*a[e]],c=t[2*a[e]+1];s.x*h.x+s.y*h.y+s.z*h.z+s.w*h.w<0&&(n=-n),r+=n*s.x,i+=n*s.y,l+=n*s.z,u+=n*s.w,d+=n*c.x,f+=n*c.y,p+=n*c.z,m+=n*c.w}let g=1/Math.sqrt(r*r+i*i+l*l+u*u);r*=g,i*=g,l*=g,u*=g,d*=g,f*=g,p*=g,m*=g;let _=e[3*n],v=e[3*n+1],y=e[3*n+2],b=i*y-l*v+u*_,x=l*_-r*y+u*v,S=r*v-i*_+u*y;s[3*n]=_+2*(i*S-l*x+u*d-m*r+i*p-l*f),s[3*n+1]=v+2*(l*b-r*S+u*f-m*i+l*d-r*p),s[3*n+2]=y+2*(r*x-i*b+u*p-m*l+r*f-i*d),c[4*n]=-r,c[4*n+1]=-i,c[4*n+2]=-l,c[4*n+3]=u}bv(s,this.index,this.twins,n);for(let e=0;e<r;e++){let t=c[4*e],r=c[4*e+1],i=c[4*e+2],a=c[4*e+3],o=n[3*e],s=n[3*e+1],l=n[3*e+2],u=r*l-i*s+a*o,d=i*o-t*l+a*s,f=t*s-r*o+a*l;n[3*e]=o+2*(r*f-i*d),n[3*e+1]=s+2*(i*u-t*f),n[3*e+2]=l+2*(t*d-r*u)}}wear(e,t,n,r,i,a=1){let{move:o,fall:s}=this;this.shapes.length&&this.shown.some((e,n)=>Math.abs(e-t[n])>.004)&&(o.fill(0),this.shown.forEach((e,n)=>this.shown[n]=t[n]),this.shapes.forEach((e,n)=>{let r=t[n]*s;if(r)for(let t=0;t<o.length;t++)o[t]+=r*e[t]}),this.write());let c=this.drape;if(!c)return;let l=0,u=this.was;u.set(c.now),oj(this.head.name,e,c.now);for(let e=0;e<aj;e++)l+=(c.now[e]-u[e])**2;(n&&l>.64||c.shown[0]<0)&&(this.leap=!0),cj(c.known,c.now,c.share);let d=e=>{for(let t=0;t<e.length;t++)e[t]*=1-a;for(let[t,n]of Object.entries(i)){let r=this.head.drapes.indexOf(t.replace(`*`,``));r>=0&&(e[2*r+ +t.endsWith(`*`)]+=a*n)}};i&&!this.low&&d(c.share),this.late=0,c.below.set(this.low&&r?.drape?r.drape.shown:c.share),i&&this.low&&d(c.below);for(let e=0;e<c.share.length;e++)this.late=Math.max(this.late,Math.abs(c.share[e]-c.shown[e]),Math.abs(c.below[e]-c.shownBelow[e]))}late=0;leap=!1;was=new Float32Array(aj);fold(){let e=this.drape,{move:t,fall:n}=this,r=this.leap?1:.4;this.late=0,this.leap=!1;for(let t=0;t<e.share.length;t++)e.shown[t]+=(e.share[t]-e.shown[t])*r,e.shownBelow[t]=e.below[t];if(this.shade.needsUpdate=!0,this.sums){this.sums.fold(e.shown,e.shownBelow,n,this.shade.array),this.sums.look(this.turns.value),this.place.needsUpdate=this.normals.needsUpdate=!0;return}let{low:i}=this,a=this.shade.array,o=this.open;o.fill(.5),t.fill(0),e.shown.forEach((r,a)=>{let s=i?e.shownBelow[a]-r:0;if(r<.002&&r+s<.002)return;let c=this.drapes[a],l=this.shades[a],u=l.length,d=r*n,f=r*255/31;if(i)for(let e=0,a=0;e<u;e++,a+=3){let u=r+s*i[e],d=u*n;o[e]+=u*255/31*l[e],t[a]+=d*c[a],t[a+1]+=d*c[a+1],t[a+2]+=d*c[a+2]}else{for(let e=0;e<u;e++)o[e]+=f*l[e];for(let e=0;e<t.length;e++)t[e]+=d*c[e]}}),a.set(o),this.write()}dispose(){this.mesh.geometry.dispose(),this.mesh.userData.shadow?.dispose();let e=this.mesh.material;e.map?.dispose(),e.normalMap?.dispose(),e.dispose()}};function uj(e){let t=e=>typeof e[0]==`number`?e.length===4?new V(...e):new H(...e):e.map(t);return Object.fromEntries(Object.entries(e).map(([e,n])=>[e,Array.isArray(n)&&e!==`roll`?t(n):n]))}var dj=(e,t)=>{e.uniforms.turns=t,e.vertexShader=`uniform vec4 turns[`+2*hv.length+`];vec4 turnA,turnB;
vec3 turned(vec3 p){ return p+2.*cross(turnA.xyz,cross(turnA.xyz,p)+turnA.w*p); }
`+e.vertexShader.replace(`#include <skinbase_vertex>`,`{ ivec4 bone=ivec4(skinIndex)*2;vec4 first=turns[bone.x];turnA=first*skinWeight.x;turnB=turns[bone.x+1]*skinWeight.x;
      for(int i=1;i<4;i++){ vec4 q=turns[bone[i]];float w=skinWeight[i]*(dot(q,first)<0. ? -1. : 1.);turnA+=q*w;turnB+=turns[bone[i]+1]*w; }
      float size=1./length(turnA);turnA*=size;turnB*=size; }`).replace(`#include <skinnormal_vertex>`,`objectNormal=turned(objectNormal);`).replace(`#include <skinning_vertex>`,`transformed=turned(transformed)+2.*(turnA.w*turnB.xyz-turnB.w*turnA.xyz+cross(turnA.xyz,turnB.xyz));`)};function fj(e){let t=new ll({...pA,vertexShader:`#include <common>
#include <skinning_pars_vertex>
void main(){
#include <begin_vertex>
#include <skinbase_vertex>
#include <skinning_vertex>
#include <project_vertex>
}`});return e&&(t.onBeforeCompile=t=>dj(t,e),t.customProgramCacheKey=()=>`outline`),t}var pj={shirt:{weave:`jersey`,thread:1,crumple:.08},trousers:{weave:`twill`,thread:.9,crumple:.35},undersleeves:{weave:`rib`,thread:1,crumple:.6},gloves:{weave:`suede`,thread:1,crumple:0},shoes:{weave:`suede`,thread:1.1,crumple:0},head:{weave:`skin`,thread:1,crumple:0}},mj=[.3085,1.3247,-.0225,.417,-.908,-.045];function hj(e,t,n,r,i=!1,a=``,o=1,s=1,c=mj,l=pj[a]){let u=s===1?`position.y`:`(position.y*${(1/s).toFixed(4)})`,d=a===`helmet`,f=a===`head`,p=new(d?fl:dl)({map:e,normalMap:t,roughness:1,metalness:0,side:n?2:0});return p instanceof fl&&(p.clearcoat=1,p.clearcoatRoughness=.07),p.onBeforeCompile=e=>{r&&dj(e,r),r&&n&&(e.vertexShader=e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
      { float shift=${i?`-.025*(1.-smoothstep(1.06,1.16,${u}))*(1.-smoothstep(.24,.28,abs(position.x)))*step(0.,dot(broad.xz,position.xz+vec2(0.,.034)))+.02*smoothstep(.24,.30,abs(position.x))*smoothstep(-.1,.25,dot(normalize(vBroad),normalize(mvPosition.xyz))*wall())`:`.04*smoothstep(.80,.90,${u})`};vec4 near=projectionMatrix*vec4(mvPosition.xyz*(1.+shift/max(.1,length(mvPosition.xyz))),1.);gl_Position.z=near.z/near.w*gl_Position.w; }`)),e.vertexShader=`attribute float rough;varying float vRough;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vRough=rough;`),a===`undersleeves`&&(e.vertexShader=e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
      { vec4 near=projectionMatrix*vec4(mvPosition.xyz*(1.+.09*(1.-smoothstep(1.20,1.26,position.y))*(1.-smoothstep(.25,.27,abs(position.x)))/max(.1,length(mvPosition.xyz))),1.);gl_Position.z=near.z/near.w*gl_Position.w; }`)),n&&(e.vertexShader=`attribute float shade;attribute vec3 broad;varying float vShade,vDeep;varying vec3 vBroad;
float wall(){ vec3 way=vec3(sign(position.x)*`+c.slice(3).map(e=>e.toFixed(4)).join()+`),off=position-vec3(sign(position.x)*`+c.slice(0,3).map(e=>e.toFixed(4)).join()+`);float along=dot(off,way);return along>-.04 && dot(off-along*way,broad)<0. ? -1. : 1.; }
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vShade=shade;vDeep=`+(i?`smoothstep(1.16,1.24,${u})*(1.-smoothstep(.25,.31,.75*abs(position.x)-.66*(${u}-1.45)))*(1.-smoothstep(1.40,1.45,${u}))`:`smoothstep(.2,.3,${u})*(1.-smoothstep(.90,.95,${u}))`)+`;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vBroad=normalMatrix*turned(broad);`),e.fragmentShader=`varying float vShade,vDeep;varying vec3 vBroad;
`+e.fragmentShader.replace(`#include <normal_fragment_begin>`,Ed.normal_fragment_begin.replace(`gl_FrontFacing ?`,`gl_FrontFacing || dot(vBroad,vViewPosition)>0. ?`)).replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.rgb*=mix(vec3(.30,.27,.255),vec3(1.),smoothstep(.0,.8,vShade))*(gl_FrontFacing ? vec3(1.) : mix(vec3(.16,.14,.13),vec3(1.),max(vDeep,smoothstep(-.1,.15,dot(normalize(vBroad),normalize(vViewPosition))))));`)),Object.assign(e.uniforms,Tk),l&&(Object.assign(e.uniforms,{threads:{value:dA(l.weave)},creased:{value:dA(`crumple`)},grain:{value:new sr(o/uA(l.weave),o/uA(`crumple`),l.thread,l.crumple)}}),e.fragmentShader=`uniform sampler2D threads,creased;uniform vec4 grain;vec3 thread;
`+e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
thread=texture2D(threads,vMapUv*grain.x).xyz;thread.xy=(thread.xy*2.-1.)*grain.z;{ vec2 step=fwidth(vMapUv)*grain.x;float has=(1.-smoothstep(.004,.010,max(step.x,step.y)))*${a===`shoes`?`smoothstep(.78,.86,vRough)`:`1.`};thread.xy*=has;diffuseColor.rgb*=mix(1.,thread.z*1.06,has); }`)),e.vertexShader=eA+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
`+Ek),e.fragmentShader=tA+`varying float vRough;
`+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=vRough;`).replace(`#include <lights_fragment_begin>`,Ed.lights_fragment_begin.replace(`getDirectionalLightInfo( directionalLight, directLight );`,`$& directLight.color*=ownLight();`+(n?`if(gl_FrontFacing)directLight.color*=smoothstep(-.2,.25,dot(normalize(vBroad),directLight.direction));`:``))).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
{ float open=${n?`.1+.5*vShade`:`mix(1.,.3,smoothstep(.66,.76,vRough))`};material.specularF90*=open;material.specularColor*=open;material.specularColorBlended*=open; }`).replace(`#include <normal_fragment_maps>`,Ed.normal_fragment_maps.replace(`vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;`,`vec3 mapN;mapN.x=texture2D(normalMap,vec2(vNormalMapUv.x,vNormalMapUv.y*.5+.5)).g*2.-1.;mapN.y=texture2D(normalMap,vec2(vNormalMapUv.x,vNormalMapUv.y*.5)).g*2.-1.;
        mapN.xy-=clamp(mapN.xy,-.006,.006);${l?`mapN.xy+=thread.xy${l.crumple?`+grain.w*(texture2D(creased,vNormalMapUv*grain.y).xy*2.-1.)`:``};`:``}mapN.z=sqrt(max(.05,1.-dot(mapN.xy,mapN.xy)));`)),d&&(e.fragmentShader=e.fragmentShader.replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
      { float lens=1.-smoothstep(.10,.2,vRough);material.clearcoat*=(1.-smoothstep(.36,.56,vRough))*(1.-lens);normal=normalize(mix(normal,nonPerturbedNormal,lens));
        vec3 coat=mix(vec3(.20,.22,.28),vec3(.34,.24,.16),pow(1.-saturate(dot(normal,normalize(vViewPosition))),1.5));material.specularColor=mix(material.specularColor,coat,lens);material.specularColorBlended=mix(material.specularColorBlended,coat,lens); }`)),e.fragmentShader=e.fragmentShader.replace(`#include <shadowmap_pars_fragment>`,Ed.shadowmap_pars_fragment.replaceAll(`interleavedGradientNoise( gl_FragCoord.xy )`,`0.`)),e.fragmentShader=e.fragmentShader.replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
`+nA).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
`+rA),f&&(e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
      #if NUM_DIR_LIGHTS > 0
      { float nl=dot(geometryNormal,directionalLights[0].direction);vec3 soft=max(vec3(0.),(nl+vec3(.24,.10,.06))/vec3(1.24,1.10,1.06))-max(0.,nl);
        reflectedLight.directDiffuse+=max(vec3(0.),soft)*directionalLights[0].color*mix(.08,1.,ownLight())*BRDF_Lambert(material.diffuseColor); }
      #endif`))},p.customProgramCacheKey=()=>`rider4-`+a+(s===1?``:s),p}var gj=async(e,t)=>{let n=URL.createObjectURL(new Blob([e],{type:`image/webp`}));try{let e=await new mu().loadAsync(n);return e.anisotropy=4,t&&(e.colorSpace=ut),e}finally{URL.revokeObjectURL(n)}},_j=[`pelvis`,`waist`,`chest`,`neck`,`head`],vj=[`shoulders`,`elbows`,`wrists`,`hips`,`knees`,`ankles`],yj=[`pelvisTurn`,`chestTurn`,`headTurn`],bj=()=>({solved:new C9,drawn:new C9,at:[mA(),mA()],grips:[mA(),mA()],time:NaN}),xj=new C9,Sj=hA(),Cj=[mA(),mA()],wj=class{now=bj();was=bj();ready=!1;since=NaN;stood=[mA(),mA()];firm=[0,0];seen=NaN;there=mA();away={body:new C9,hands:[mA(),mA()]};rate={body:new C9,hands:[mA(),mA()]};keep(e,t,n,r,i){[this.now,this.was]=[this.was,this.now];let a=this.now;a.solved.blend(e,e,0),a.drawn.blend(t,t,0),a.time=i;for(let e=0;e<2;e++)a.at[e].copy(n[e]),a.grips[e].copy(r[e]);this.ready=!0,this.since=NaN}shift(e,t){let n=(e,t,n)=>e.add(n).sub(t),r=(e,t,n)=>e.premultiply(Sj.copy(t).invert()).premultiply(n);for(let{solved:i,at:a}of[this.now,this.was]){for(let r of _j)n(i[r],e[r],t[r]);for(let r of vj)for(let a=0;a<2;a++)n(i[r][a],e[r][a],t[r][a]);for(let n of yj)r(i[n],e[n],t[n]);for(let o=0;o<2;o++)r(i.toes[o],e.toes[o],t.toes[o]),n(a[o],e.wrists[o],t.wrists[o])}}far({solved:e,drawn:t,at:n,grips:r},{body:i,hands:a},o){for(let e=0;e<2;e++)Cj[e].copy(n[e]);eE(e,xA.copy(e.pelvisTurn),xj,0,Cj,!1,0,void 0,o,void 0,void 0,void 0,1),yA.copy(xj.pelvisTurn).invert();let s=(e,t,n)=>e.subVectors(t,n).applyQuaternion(yA);for(let e of _j)s(i[e],t[e],xj[e]);for(let e of vj)for(let n=0;n<2;n++)s(i[e][n],t[e][n],xj[e][n]);for(let e=0;e<2;e++)s(a[e],r[e],Cj[e]);for(let e of yj)i[e].copy(xj[e]).invert().multiply(t[e]);for(let e=0;e<2;e++)i.toes[e].copy(xj.toes[e]).invert().multiply(t.toes[e])}astride(e){return this.ready?1:e>=this.since?1-hn.smoothstep(e-this.since,.33,.6):0}go(e,t,n,r,i){let a=this.away.body,o=this.rate.body,s=this.away.hands,c=this.rate.hands;if(this.ready&&!r){this.far(this.was,this.rate,i),this.far(this.now,this.away,i);let e=this.now.time-this.was.time,t=e>1e-4&&e<.05,n=(n,r)=>t?n.subVectors(r,n).divideScalar(e).clampLength(0,G.muscle.leave.pace):n.setScalar(0);for(let e of _j)n(o[e],a[e]);for(let e of vj)for(let t=0;t<2;t++)n(o[e][t],a[e][t]);for(let e=0;e<2;e++)n(c[e],s[e]);this.since=this.now.time}this.ready=!1;let l=n-this.since,u=n-this.seen;this.seen=n;for(let t=0;t<2;t++){let n=this.stood[t].distanceTo(e.ankles[t]);this.stood[t].copy(e.ankles[t]),!(u>=0&&u<.05)||l<.02?this.firm[t]=0:u&&(this.firm[t]=gA(this.firm[t]+(n<.8*u?u:-u),0,.07))}if(!(l>=0)||l>1.5||r)return r&&(this.since=NaN),0;let d=e=>(1+l/e)*Math.exp(-l/e),f=e=>l*Math.exp(-l/e),{arms:p,trunk:m,legs:h,look:g}=G.muscle.leave,{upperArm:_,forearm:v,thigh:y,shin:b,hip:x}=i;xA.copy(e.pelvisTurn);let S=(e,t,n,r)=>e.add(SA.copy(t).multiplyScalar(d(r)).addScaledVector(n,f(r)).applyQuaternion(xA)),C=(e,t,n)=>e.multiply(Sj.identity().slerp(t,d(n))),w=e.pelvis.distanceTo(e.waist),T=e.waist.distanceTo(e.chest),E=e.chest.distanceTo(e.neck),D=e.neck.distanceTo(e.head),O=[0,1].map(t=>e.shoulders[t].distanceTo(e.neck)),k=(e,t,n)=>t.sub(e).setLength(n).add(e);for(let t of _j)S(e[t],a[t],o[t],t===`head`?g:m);C(e.pelvisTurn,a.pelvisTurn,m),C(e.chestTurn,a.chestTurn,m),C(e.headTurn,a.headTurn,g),k(e.pelvis,e.waist,w),k(e.waist,e.chest,T),k(e.chest,e.neck,E),k(e.neck,e.head,D);for(let n=0;n<2;n++){for(let t of[`shoulders`,`elbows`,`wrists`])S(e[t][n],a[t][n],o[t][n],t===`shoulders`?m:p);S(t[n],s[n],c[n],p);for(let t of[`knees`,`ankles`]){let r=t===`ankles`?1-hn.smoothstep(this.firm[n],0,.07):1;this.there.copy(e[t][n]),S(e[t][n],a[t][n],o[t][n],h),e[t][n].lerpVectors(this.there,e[t][n],r)}C(e.toes[n],a.toes[n],h),k(e.neck,e.shoulders[n],O[n]),e.hips[n].set(n?x:-x,0,0).applyQuaternion(e.pelvisTurn).add(e.pelvis),nM(e.shoulders[n],e.elbows[n],e.wrists[n],_,v),nM(e.hips[n],e.knees[n],e.ankles[n],y,b),e.balls[n].set(0,-.105,-.115).applyQuaternion(e.toes[n]).add(e.ankles[n])}return e.eye.set(0,.02,-.1).applyQuaternion(e.headTurn).add(e.head),d(h)}},Tj=mA(),Ej=mA(),eM=Math.atan2(.115,.105);function tM(e,t){let{down:n,up:r}=G.muscle.foot;for(let i=0;i<2;i++){vA.subVectors(e.ankles[i],e.knees[i]).normalize(),SA.set(0,-.105,-.115).applyQuaternion(e.toes[i]).normalize();let a=Tj.set(1,0,0).applyQuaternion(e.toes[i]);vA.addScaledVector(a,-vA.dot(a)).normalize();let o=Math.atan2(Ej.crossVectors(vA,SA).dot(a),vA.dot(SA))-eM,s=gA(o,-n-t,r+.25+t);s!==o&&(e.toes[i].premultiply(Sj.setFromAxisAngle(a,s-o)),e.balls[i].set(0,-.105,-.115).applyQuaternion(e.toes[i]).add(e.ankles[i]))}}function nM(e,t,n,r,i){vA.subVectors(n,e);let a=gA(vA.length(),Math.abs(r-i)+.02,r+i-.001);vA.normalize(),n.copy(e).addScaledVector(vA,a);let o=(r*r-i*i+a*a)/(2*a);SA.subVectors(t,e),SA.addScaledVector(vA,-SA.dot(vA)),SA.lengthSq()<1e-8&&SA.set(vA.y,vA.z,-vA.x).addScaledVector(vA,-SA.dot(vA)),t.copy(e).addScaledVector(vA,o).addScaledVector(SA.normalize(),Math.sqrt(Math.max(0,r*r-o*o)))}var rM=mA(),iM=(e,t)=>({at:e.localToWorld(T0(599)),turn:new V().setFromAxisAngle(mA().copy(C0).applyQuaternion(e.getWorldQuaternion(new V)).normalize(),-t)}),aM=new H(1,0,0),oM=[15,5],sM=12,cM=.0147,lM=Array(27).fill(0),uM=[[0,2,4,6,7,8,9,12,17,19,21,22,23],[1,3,5,10,11,13,14,15,16,18,20,24,25,26]],dM=e=>e.map(e=>{let t=gA(e/.2,0,1);return t*t*(3-2*t)}),fM=new Set([`shirt`,`trousers`,`undersleeves`,`gloves`,`head`]),pM=class e{mesh=new mi;parts=new Map;rig;body=new C9;figure;eye;skeleton;turns={value:Array.from({length:2*hv.length},()=>new sr)};palms=[mA(),mA()];limp=!1;calm=new ow;fingers=new ow;then=NaN;fist=[0,0];cut=!0;constructor(e){this.figure={...tC,...e.figure},this.eye=e.eye??1.745;let t=hv.map(e=>{let t=new dc;return t.name=e,t.matrixAutoUpdate=t.matrixWorldAutoUpdate=!1,t});this.rig=new Cy(Object.fromEntries(t.map((e,t)=>[hv[t],e.matrixWorld])),this.bind=e.rest),this.skeleton=new hc(t,t.map(e=>e.matrixWorld.clone().invert())),this.mesh.name=`Rider 4`,this.mesh.visible=!1}static async open(t,n=gj){let{head:r}=xv(t),i=new e(r);await i.dress(t,void 0,n);for(let e of i.making())globalThis.document?.hidden||await new Promise(e=>setTimeout(e));return i}dispose(){for(let e of this.parts.values())e.dispose()}async dress(e,t,n=gj){let{head:r}=xv(e),i=4+new DataView(e).getUint32(0,!0);await Promise.all(r.parts.map(async a=>{let o=i;if(i+=a.bytes+a.pictures[0]+a.pictures[1],t&&!t.includes(a.name))return;let s=a.corners,{wide:c,bytes:l}=mM(e,o),u=Float32Array.from(c(s,3),e=>e*r.step),d=new So,f=hM(u),p=new Uint16Array(c(s,2).buffer);d.setAttribute(`uv`,new io(p,2,!0)),d.setAttribute(`skinIndex`,new io(l(s,4),4)),d.setAttribute(`skinWeight`,new io(l(s,4),4,!0));let m=Uint32Array.from(new Uint16Array(c(s,1).buffer)),h=new Uint16Array(c(a.triangles,3).buffer);d.setAttribute(`rough`,new io(l(s,1),1,!0));let g=a.shapes.map(()=>hM(c(s,3))),_=a.drapes.length?new Uint16Array(c(s,3).buffer):new Uint16Array,v=a.drapes.length?l(s,3):new Uint8Array,y=a.drapes.map(()=>hM(c(s,3))),b=a.drapes.map(()=>l(s,1)),x=o+a.bytes,[S,C]=await Promise.all([n(new Uint8Array(e.slice(x,x+a.pictures[0])),!0),n(new Uint8Array(e.slice(x+a.pictures[0],x+a.pictures[0]+a.pictures[1])),!1)]),w=new lj(a,f,m,h,d,hj(S,C,a.drapes.length>0,fM.has(a.name)?this.turns:void 0,a.name===`shirt`,a.name,fA(f,p,h),r.tall,r.sleeve,r.stuff?.[a.name]),r.fall,g,y,_,v,r.poses,this.skeleton,b,this.turns,r.tall),T=this.parts.get(a.name);if(T&&(this.mesh.remove(T.mesh),T.dispose()),fM.has(a.name)){let e=new pl;e.onBeforeCompile=e=>dj(e,this.turns),w.mesh.customDepthMaterial=e}w.mesh.userData.shadow=fj(fM.has(a.name)?this.turns:void 0),w.mesh.receiveShadow=!0,this.parts.set(a.name,w),this.mesh.add(w.mesh)}))}leave=new wj;shift(e,t){this.leave.shift(e,t)}roll=[0,0];firm=[0,0];grips=[mA(),mA()];pull=[0,0];bar=0;throws=!1;thrown=NaN;holding=[pS(),pS()];plain=new C9;lay0=[0,1].map(()=>({wrist:mA().set(0,.03,.09),elbow:mA().set(.1,.05,.3)}));lets=[0,0];reach=[0,0];index=[];firmly(){let[e,t]=this.lets.map(e=>1-e),[n,r]=this.pull;return[0,0,0,0,0,0,0,0,0,0,0,e,t,n>0||this.reach[0]>0?e:0,r>0||this.reach[1]>0?t:0]}start=NaN;seed=0;pose(e,t,n,r=0,i=NaN,a,o,s=1){let c=!!n,l=this.then;this.calm.time=c?i:NaN,this.calm.fell=c?NaN:i,this.fingers.time=i,this.cut=!(Math.abs(i-this.then)<.15),this.then=i,t.forEach((e,t)=>this.palms[t].copy(e)),this.rig.roll[0]=this.rig.roll[1]=0,this.throws=c&&this.bar!==0&&Math.abs(this.bar)<1;let u=this.throws?hS(this.bar):void 0,d=this.throws?this.unthrown(e):e;if(u&&(a&&={...a,spins:u.rises}),c&&!this.throws)for(let n=0;n<2;n++){let r=this.lay0[n];yA.copy(e.barsTurn).invert(),r.wrist.subVectors(e.wrists[n],t[n]).applyQuaternion(yA),r.elbow.subVectors(e.elbows[n],t[n]).applyQuaternion(yA)}if(eE(d,n?xA.copy(n).multiply(ij):xA.copy(e.pelvisTurn),this.body,+!!c,this.palms,c,r,this.calm,this.figure,a,dM(this.fist),void 0,c||this.cut?0:this.leave.astride(i)),c&&r&&Math.abs(this.start)<1.5&&wk(this.body,_k(this.start,this.seed),this.figure),c){v7(this.body,this.figure,hn.smoothstep(r,0,.3)),this.rig.roll[0]=lw[0]*(Y.over+.12),this.rig.roll[1]=lw[1]*(Y.over-.12);let n=this.cut?1/0:Math.abs(i-l),a=e=>Math.max(Math.max(lw[e],this.lets[e])*Y.curl*+!this.throws,gA((this.fist[e]-.2)/.35,0,1));if(this.throws)for(let e=0;e<2;e++)mS(this.bar,e,SA.copy(xy[e]).setX(xy[e].x+(e?1:-1)*nE(Y.outer,this.figure)),this.holding[e]);for(let e=0;e<2;e++){let t=this.firm[e]=1-hn.smoothstep(Math.max(lw[e],this.fist[e]),0,.35),r=this.body;if(t){let n=r.shoulders[e].distanceTo(r.wrists[e]);SA.set((e?1:-1)*t*nE(Y.outer,this.figure),0,0).applyQuaternion(r.barsTurn),r.wrists[e].add(SA),this.palms[e].add(SA),iE(r,e,this.palms[e],this.figure,t),SA.subVectors(r.wrists[e],r.shoulders[e]),r.shoulders[e].addScaledVector(SA,Y.reaches*(1-n/SA.length())),nM(r.shoulders[e],r.elbows[e],r.wrists[e],this.figure.upperArm,this.figure.forearm)}this.throws&&this.throwing(e,u.twist),this.grips[e].copy(this.palms[e]);let[i,a]=Y.lets.grip;SA.copy(xy[e]).applyQuaternion(r.barsTurn).add(r.bars);let o=hn.smoothstep(SA.distanceTo(this.palms[e]),i,a);this.lets[e]=Math.max(this.throws?this.holding[e].open:o,hn.smoothstep(this.fist[e],0,.35));let s=+(this.pull[e]>.02);this.reach[e]=gA(this.reach[e]+gA(s-this.reach[e],-n/Y.lever.back,n/Y.lever.out),0,1)}this.throws&&(this.body.bars.copy(e.bars),this.body.barsTurn.copy(e.barsTurn)),this.leave.keep(e,this.body,t,this.palms,i),this.rig.pace=this.cut||this.bare?9:Y.lets.turns*n+1e-6,this.settle(this.body,this.palms,c,[a(0),a(1)],void 0,void 0,this.firmly(),this.lets.map((e,t)=>1-e*(this.throws?1:1-Y.curl))),this.rig.pace=0,this.throws=!1;for(let e of this.rig.held)e.on=0;for(let e=0;e<2;e++)this.roll[e]=this.rig.rolled[e];return}let f=this.leave.go(this.body,this.palms,i,this.cut,this.figure);s9(e,this.body,this.palms,this.figure,(1-f)**2),this.calm.knees(this.body,this.figure),tM(this.body,f),this.limp&&this.calm.lies(this.body,this.palms),this.rig.place(this.body,this.palms);for(let e=0;e<2;e++)this.lets[e]=this.cut?1:gA(this.lets[e]+Math.abs(i-l)/Y.leaves,0,1);let p=this.cut?1:1-Math.exp(-Math.abs(i-l)/G.muscle.turn),m=this.cut?9:G.muscle.twist*Math.abs(i-l);for(let e=0;e<2;e++){let t=o?.[e],n=t?.normal.lengthSq()?this.rig.facing(this.body,e,this.palms[e],SA.lerpVectors(t.was,t.normal,s))+(t.roll??0):t?.roll??0;this.roll[e]+=gA(Math.atan2(Math.sin(n-this.roll[e]),Math.cos(n-this.roll[e]))*p,-m,m),this.rig.roll[e]=this.roll[e]=gA(this.roll[e],-G.muscle.palm,G.muscle.palm)}this.rig.pace=this.cut||this.bare?9:Y.lets.turns*Math.abs(i-l)+1e-6,this.settle(this.body,this.palms,c,[0,1].map(e=>o?.[e]?o[e].curlWas+(o[e].curl-o[e].curlWas)*s:0),void 0,void 0,this.loosely(o)),this.rig.pace=0}unthrown(e){let t=this.plain,n=Math.abs(this.bar),r=hn.smoothstep(n,.9,1);t.blend(e,e,0),gS(e,this.bar,t),yA.copy(e.barsTurn).invert();for(let n=0;n<2;n++){let i=this.lay0[n],a=(e,i,a)=>a.copy(i).lerp(vA.subVectors(e,this.palms[n]).applyQuaternion(yA),r).applyQuaternion(t.barsTurn).add(SA);SA.copy(xy[n]).applyQuaternion(t.barsTurn).add(t.bars),a(e.wrists[n],i.wrist,t.wrists[n]),a(e.elbows[n],i.elbow,t.elbows[n]),this.palms[n].copy(SA)}return t}throwing(e,t){let n=this.body,{turn:r}=this.rig.held[e],{figure:i}=this,a=this.holding[e],o=e?1:-1,s=this.plain.barsTurn,c=n.shoulders[e],l=n.wrists[e],u=this.palms[e],d=a.aside,f=i.upperArm+i.forearm;!e&&t&&(rj.setFromAxisAngle(vA.subVectors(n.neck,n.waist).normalize(),t),n.chestTurn.premultiply(rj)),t&&(rj.setFromAxisAngle(vA.subVectors(n.neck,n.waist).normalize(),t),c.sub(n.neck).applyQuaternion(rj).add(n.neck));let[p,m]=rE(tE.palm,i);yA.copy(s).invert(),_S(a.angle,r),TA.subVectors(u,l).normalize().applyQuaternion(yA).applyQuaternion(r).applyQuaternion(s),wA.copy(aM).applyQuaternion(r).applyQuaternion(s),ej.lerpVectors(c,l,.5),ej.subVectors(n.elbows[e],ej).normalize().lerp(vA.copy(a.elbow).normalize().applyQuaternion(s),a.bends).normalize(),SA.copy(a.place).applyQuaternion(s).add(this.plain.bars);for(let t=0;t<5;t++){if(t?(wC(c,l,ej,i.upperArm,i.forearm,n.elbows[e]),EA.subVectors(l,n.elbows[e]).normalize()):EA.copy(TA),t){tj.copy(a.arm).applyQuaternion(s);let e=tj.angleTo(EA);e>.001&&EA.lerp(tj,Math.sin(T9.bent*Math.tanh(e/T9.bent))/Math.sin(Math.min(e,1.5))).normalize()}CA.copy(wA).applyAxisAngle(EA,o*a.roll);let r=Math.asin(gA(CA.dot(EA),-1,1)),h=d*Math.tanh(r/d);CA.addScaledVector(EA,-CA.dot(EA)).normalize().multiplyScalar(Math.cos(h)).addScaledVector(EA,Math.sin(h)),CA.lerp(wA,1-a.own).normalize(),vA.copy(TA).lerp(EA,a.own),vA.addScaledVector(CA,-vA.dot(CA)).normalize(),a.back&&vA.multiplyScalar(Math.cos(a.back)).addScaledVector(nj.crossVectors(CA,vA).normalize(),Math.sin(a.back)),u.crossVectors(vA,CA).multiplyScalar(-m).addScaledVector(vA,i.grip-p).add(SA),l.copy(u).addScaledVector(vA,-i.grip),tj.subVectors(l,c);let g=tj.length()-f+.012;g>0&&c.addScaledVector(tj,g/tj.length())}wC(c,l,ej,i.upperArm,i.forearm,n.elbows[e]),this.rig.held[e].on=1,r.setFromUnitVectors(aM,CA)}loosely(e){if(!((this.parts.get(`gloves`)?.known??0)>6)||!e?.some(e=>e.lift)&&this.lets.every(e=>e===1))return;let[t,n]=[0,1].map(t=>({slack:e?.[t]?.slack??0,lift:e?.[t]?.lift??[0,0,0]})),[r,i]=[t,n].map((e,t)=>Math.min(1-this.lets[t],1-e.slack));return[t.slack,...t.lift,0,n.slack,0,0,...n.lift,r,i,this.reach[0]>0?r:0,this.reach[1]>0?i:0]}life;since=0;wait(e,t,n,r,i=0,a,o,s,c=1,l){this.cut=!i||!(Math.abs(i-this.then)<.5),this.cut&&(this.life=i?new hk(a??Math.round(i*1e3)):void 0,this.since=i),this.fingers.time=this.then=i||NaN,Number.isNaN(this.calm.time)||(this.calm=new ow);let u=this.life?.at(i-this.since)??lk();this.folds=bE(s,c),t.forEach((e,t)=>this.palms[t].copy(e)),yE(e,this.body,this.palms,n,r,c,i,this.figure,u,u.bars&&o?iM(o,u.bars):void 0,s,s&&o?.localToWorld(rM.copy(iv))),this.rest(u.spin),this.keeps(c,s,u.bars,u.spin,l),this.folds=void 0}folds;bare=!1;much=1;swing(e){return this.life&&Math.abs(e-this.then)<.5?this.life.at(e-this.since).bars:0}rest(e=0,t=this.body,n=this.palms){this.rig.place(t,n,aE.held);for(let r=0;r<2;r++)this.rig.roll[r]=aE.held[r]?0:this.rig.facing(t,r,n[r],aE.face[r])+e;this.settle(t,n,aE.held,aE.close,void 0,aE.most,aE.slack)}bind;hang(){for(let e of this.making());}*making(){let e=this.parts.get(`gloves`);if(!e||e.known!==6)return;let{base:t,index:n,shape:r}=e.read(2),i=new Float32Array(t.length),a=new ED(t,r,n,this.bind);if(!a.found){e.learn([r]);return}yield;let o=new ED(t,e.read(3).shape,n,this.bind,1),s=[0,1].map(t=>e.read(t).shape);yield;let c=a.wrap(rE(tE.palm,this.figure),cM,s[0],tE.loose);yield;let{fingers:l}=tE,u=a.shape(l),d=(e,t)=>[0,1,2].map(n=>{let r=e.shape({...l,bend:l.bend.map((e,t)=>t===n?[e[0]-oM[0],e[1]-oM[1],e[2]]:e)});for(let e=0;e<r.length;e++)r[e]-=t[e];return r}),f=d(a,u);yield;let p=o.found?o.shape(c,s[1]):i,m=o.found?o.shape(l):i,h=o.found?[o.lifted(p,0,sM),m]:[i,i],g=o.found?d(o,m):[i,i,i],_=a.shape(c,s[0]);yield;let v=this.firmHands(a,o,s);yield;for(let[e,t]of[a,o].entries())for(let n of[1/3,2/3,1]){let{round:r}=this.index[e],a=T9.hand,o=(e,t)=>e.map((e,r)=>e+(t[r]-e)*n);v.push(t.found?t.shape({...r,bend:r.bend.map((e,t)=>o(e,[a.bend[0]+t,a.bend[1],a.bend[2]])),under:o(r.under,a.under)},s[e]):i),yield}e.known===6&&e.learn([u,...f,...h,_,p,...g,...v])}firmHands(e,t,n){let r=e.wrap(rE(tE.palm,this.figure),cM,n[0],Y.firm),i=()=>new Float32Array(n[0].length);return this.index=[e,t].map((e,t)=>({hand:e,round:r,all:e.found?e.shape(r,n[t]):i(),fist:n[t],out:i(),only:e.found?e.of(0):[],bend:[]})),[this.index[0].all,this.index[1].all,i(),i()]}shown=lM.slice();before=lM.slice();at=NaN;gone=0;softly(){let e=this.parts.get(`gloves`),{then:t,shown:n,before:r}=this;if(e){if(t!==this.at&&(this.gone=Math.abs(t-this.at),this.at=t,n.forEach((e,t)=>r[t]=e)),this.cut||!(this.gone<.15))lM.forEach((e,t)=>n[t]=e);else for(let i=0;i<2;i++){let a=e.moved(lM,r,uM[i],i),o=Math.min(1,(Math.abs(t-this.thrown)<.06?T9.most:Y.lets.most)*this.gone/(a+1e-9));for(let e of uM[i])lM[e]=n[e]=r[e]+(lM[e]-r[e])*o}}}brakes(e){let t=this.parts.get(`gloves`);t&&this.index.forEach((n,r)=>{let i=this.reach[r];if(!n.only.length)return;let[a,o]=Y.lever.at,s=this.pull[r],c=hn.smoothstep(i,0,1),l=r?`1`:`-1`,u=hv.indexOf(`hand`+l);SA.set(0,a[1]+(o[1]-a[1])*s,-a[0]-(o[0]-a[0])*s).add(xy[r]).applyQuaternion(e.barsTurn).add(e.bars).applyMatrix4(_A.multiplyMatrices(this.rig.at[`hand`+l],this.skeleton.boneInverses[u]).invert());let d=n.hand.toward(0,SA),f=n.round.bend[0].map((e,t)=>e+(d[t]-e)*c-(t<2?112*c*(1-c):0));n.bend.length&&f.every((e,t)=>Math.abs(e-n.bend[t])<.4)||(n.bend=f,n.hand.shape({...n.round,bend:n.round.bend.map((e,t)=>t?e:f)},n.fist,n.out,n.only),t.redo(19+r,n.only,n.out,n.all))})}stood;keeps(e,t,n,r,i){let a=(e,t=[mA(),mA()])=>(e.forEach((e,n)=>t[n].copy(e)),t),o=this.stood;this.stood={body:(o?.body??new C9).blend(this.body,this.body,0),palms:a(this.palms,o?.palms),face:a(aE.face,o?.face),held:[...aE.held],slack:[...aE.slack],close:[...aE.close],most:[...aE.most],down:e,other:!!t?.other,sat:t?.hips.seat!==void 0,bars:n,spin:r,tip:i,folds:this.folds}}mount(e,t,n,r,i=0){let a=this.stood,o=this.body;if(!a||!(e<eO.whole))return t(),!1;this.bare=!0;try{t()}finally{this.bare=!1}this.cut=!1;let s=[0,1].map(e=>this.rig.looks(e,mA())),c=i-a.bars,l=c&&n?iM(n,c):void 0;this.grips.forEach((e,t)=>this.palms[t].copy(e));let u=bO(o,this.palms,a,e,this.figure,r,l&&(e=>e.sub(l.at).applyQuaternion(l.turn).add(l.at)));for(let e=0;e<2;e++)this.rig.share[e]=a.held[e]?1:hn.smootherstep(u[e],.4,.97);this.rig.place(o,this.palms,!0);for(let e=0;e<2;e++)this.rig.roll[e]=a.held[e]?0:this.rig.facing(o,e,this.palms[e],yO(mA(),a.face[e],s[e],hn.smoothstep(u[e],0,.8)))+(1-u[e])*a.spin;let d=hn.smoothstep,f=u.map((e,t)=>a.held[t]?e:d(e,.5,1)),p=u.map((e,t)=>a.held[t]?1-e:1-d(e,.03,.6)),m=e=>e<4||e===6||e===11||e===13?0:1;return this.folds=a.folds,this.much=1-hn.smootherstep(e/eO.whole,0,.97),this.settle(o,this.palms,!0,[0,1].map(e=>a.held[e]?0:.4*(1-p[e])),void 0,[0,1].map(e=>a.held[e]?a.most[e]+(1-a.most[e])*u[e]:f[e]),this.firmly().map((e,t)=>t>10?e*f[m(t)]:(a.slack[t]??0)*p[m(t)])),this.rig.share.fill(1),this.folds=void 0,this.much=1,!0}settle(e,t,n,r=[0,0],i=[0,0],a=[1,1],o=[0,0,0,0,0],s){if((o[0]||o[5]||o[6]||o[7]||o[11]||o[12])&&this.hang(),this.rig.place(e,t,n),this.bare)return;n&&(o[13]||o[14])&&this.brakes(e);let c=this.fingers.to(...[0,1].map(e=>Math.max(Math.min(this.rig.on[e],a[e]),r[e])));for(let e=0;e<2;e++){let t=2*Math.min(c[e],Math.max(s?.[e]??1,r[e]))-1;lM[e]=Math.max(0,t),lM[2+e]=gA(i[e],0,1),lM[4+e]=1-Math.abs(t)}for(let e=0;e<15;e++)lM[6+e]=o[e]??0;for(let e=0;e<6;e++)lM[e]*=1-(o[e%2?5:0]??0)-(o[e%2?7:6]??0)-(o[e%2?12:11]??0);lM.fill(0,21),this.throws&&(this.thrown=this.then),this.throws&&this.holding.forEach((e,t)=>{let n=3*e.open;for(let e of uM[t])lM[e]=0;lM[17+t]=Math.max(0,1-n);for(let e=1;e<4;e++)lM[20+3*t+e]=Math.max(0,1-Math.abs(n-e))}),this.softly(),this.skeleton.bones.forEach((e,t)=>{_A.multiplyMatrices(e.matrixWorld,this.skeleton.boneInverses[t]),SA.setFromMatrixPosition(_A);let{x:n,y:r,z:i,w:a}=xA.setFromRotationMatrix(_A),{x:o,y:s,z:c}=SA;this.turns.value[2*t].set(n,r,i,a),this.turns.value[2*t+1].set(.5*(o*a+s*i-c*r),.5*(s*a+c*n-o*i),.5*(c*a+o*r-s*n),-.5*(o*n+s*r+c*i))});let l,u=this.folds&&this.much<1?.03:.12,d=this.parts.get(`trousers`);d?.wear(e,lM,this.cut,void 0,this.folds?.trousers,this.much),d&&d.late>u&&d.fold();for(let t of this.parts.values())t!==d&&t.wear(e,lM,this.cut,d,this.folds?.shirt,this.much),t.late>u?t.fold():t.late>.001&&t.late>(l?.late??0)&&(l=t);l?.fold()}};function mM(e,t){return{wide(n,r){let i=n*r,a=new Uint8Array(e,t,2*i),o=new Int16Array(i);t+=2*i;for(let e=0;e<r;e++)for(let t=0,s=0;t<n;t++){let c=e*n+t,l=a[c]|a[i+c]<<8;o[t*r+e]=s+=l&1?-(l+1>>1):l>>1}return o},bytes(n,r){let i=new Uint8Array(e,t,n*r),a=new Uint8Array(n*r);t+=n*r;for(let e=0;e<r;e++)for(let t=0;t<n;t++)a[t*r+e]=i[e*n+t];return a}}}function hM(e){for(let t=0;t<e.length;t+=3){e[t]=-e[t];let n=e[t+1];e[t+1]=e[t+2],e[t+2]=n}return e}var gM=20,_M=-7;function vM(e,t,n,r,i){let a=n?e[t-1]:0,o=r?e[t-i]:0,s=n&&r?e[t-i-1]:0;return Math.max(Math.min(a,o),Math.min(Math.max(a,o),a+o-s))}function yM(e){let t=new DataView(e),n=t.getUint16(0,!0),r=t.getUint16(2,!0),i=t.getUint32(4,!0),a=n*r,o=n/2,s=8+i*10,c=(t,n)=>{let r=new Uint8Array(e,s,t);s+=t;for(let e=0,i=0;e<t;i++)for(let t=0;t<n;t++,e++)r[e]+=vM(r,e,t,i,n);return r},l=c(a,n),u=c(a/4,o),d=c(a/4,o),f=Uint16Array.from({length:512},(e,t)=>xd.toHalfFloat(2**((t-128)/gM+_M))),p=new Uint16Array(a*4),m=xd.toHalfFloat(1);for(let e=0,t=0;e<r;e++)for(let r=0;r<n;r++,t++){let n=(e>>1)*o+(r>>1);p[t*4]=f[l[t]+u[n]],p[t*4+1]=f[l[t]+128],p[t*4+2]=f[l[t]+d[n]],p[t*4+3]=m}for(let e=0;e<i;e++){let n=8+e*10,r=t.getUint32(n,!0);for(let e=0;e<3;e++)p[r*4+e]=t.getUint16(n+4+e*2,!0)}return{data:p,width:n,height:r}}var bM=new URL(`rider-lev-mobile-C_hWGi-7.bin`,import.meta.url).href,xM=new URL(`sky-C0GzESMQ.bin`,import.meta.url).href,SM=new URL(`soil-jlCFAqvL.webp`,import.meta.url).href,CM={pelvis:[0,0,0],waist:[-1e-4,.1459,-.0771],chest:[-2e-4,.2611,-.1952],neck:[-3e-4,.3345,-.343],head:[-3e-4,.4514,-.3874],eye:[-3e-4,.4541,-.4893],bars:[3e-4,-.2827,-.6399],shoulders:[[-.1603,.232,-.3651],[.1598,.232,-.3654]],elbows:[[-.4097,-.0064,-.3608],[.4097,-.0059,-.3609]],wrists:[[-.3042,-.1808,-.5455],[.3049,-.1808,-.5455]],hips:[[-.095,0,0],[.095,0,0]],knees:[[-.1816,-.4218,-.1309],[.1701,-.357,-.2635]],ankles:[[-.1311,-.7895,.0862],[.1314,-.7846,-.2406]],balls:[[-.1459,-.8925,-.0296],[.1466,-.8844,-.3592]],pelvisTurn:[-.3884,1e-4,2e-4,.9215],chestTurn:[-.417,1e-4,2e-4,.9089],headTurn:[-.0849,0,0,.9964],barsTurn:[.0124,0,0,.9999],toes:[[.0083,.0645,5e-4,.9979],[.0225,-.0661,-.0015,.9976]]},wM=(e=0,t=0,n=0)=>new H(e,t,n),TM=Math.PI/180,EM={flat:`Flat`,hill:`Hill`,jump:`Jump`,wall:`Wall`},eN=(e,t)=>{for(let n=1;n<t.length;n++){let[r,i]=t[n-1],[a,o]=t[n];if(e>=a)return e>=r?i:i+(o-i)*(r-e)/(r-a)}return t[t.length-1][1]},tN={flat:[[0,0]],wall:[[0,0]],hill:[[-1,0],[-36,-16]],jump:[[-3,0],[-6.5,1.5],[-8.5,1.5],[-13,0]]},nN=(e,t)=>eN(t,tN[e]),rN={bars:{name:`Over the bars`,speed:30,height:.6,spin:.9,axis:wM(-1),up:1.5,starts:0},back:{name:`On his back`,speed:22,height:1,spin:.5,axis:wM(1),up:1.5,starts:0},side:{name:`On his side`,speed:28,height:.3,spin:.6,axis:wM(0,0,-1),up:0,starts:0},head:{name:`Head first`,speed:24,height:1,spin:0,axis:wM(-1),up:0,starts:100},feet:{name:`Feet first`,speed:4,height:3,spin:0,axis:wM(-1),up:0,starts:0},screw:{name:`Corkscrew`,speed:30,height:1.5,spin:1.3,axis:wM(-.6,.55,-.6).normalize(),up:2.5,starts:0}},iN={tone:{name:`Body tension`,unit:`%`,min:0,max:100},resist:{name:`Joint resistance`,unit:`%`,min:25,max:250},elbow:{name:`Elbows bend to`,unit:`°`,min:70,max:140},wrist:{name:`Wrists bend to`,unit:`°`,min:15,max:70},knee:{name:`Knees bend to`,unit:`°`,min:60,max:130},ankle:{name:`Ankles bend to`,unit:`°`,min:10,max:50},turn:{name:`Legs turn out to`,unit:`°`,min:10,max:60},breaks:{name:`Bones break at`,unit:` m/s`,min:5,max:30}},{tendons:aN}=G.muscle,oN=structuredClone(aN),sN={tone:50,resist:100,elbow:Math.round(oN.elbow/TM),wrist:Math.round(oN.wrist.up/TM),knee:Math.round(oN.knee/TM),ankle:Math.round(oN.foot.down/TM),turn:Math.round(oN.turns/TM),breaks:oN.breaks[0][0]},cN=(e,t,n)=>Math.sqrt(e*e+t*t+2*e*t*Math.cos(Math.min(n,Math.PI)));function lN(e){let t=(t,n,r=TM)=>e[t]===sN[t]?n:e[t]*r,n=aN;n.tone=t(`tone`,oN.tone,.01),n.elbow=t(`elbow`,oN.elbow),n.knee=t(`knee`,oN.knee),n.turns=t(`turn`,oN.turns),n.folds=[e.elbow===sN.elbow?oN.folds[0]:Math.max(.196,cN(_9.upperArm,_9.forearm,n.elbow+26*TM)),e.knee===sN.knee?oN.folds[1]:Math.max(.276,cN(_9.thigh,_9.shin,n.knee+30*TM))];for(let t of[`arm`,`shin`,`thigh`])for(let r of[`stiff`,`damp`,`most`])n[t][r]=oN[t][r]*e.resist/100;let r=t(`ankle`,oN.foot.down)/oN.foot.down,i=t(`wrist`,oN.wrist.up)/oN.wrist.up;for(let e of Object.keys(oN.foot))n.foot[e]=oN.foot[e]*r;for(let e of[`up`,`down`])n.wrist[e]=oN.wrist[e]*i;n.breaks=oN.breaks.map(([t,n])=>[t,n].map(t=>t+e.breaks-sN.breaks))}function uN(){let e=new C9,t=(e,n)=>Array.isArray(e)?e.forEach((e,r)=>t(e,n[r])):e.fromArray(n);for(let[n,r]of Object.entries(CM))t(e[n],r);return e}var dN=e=>Object.values(e).flat().filter(e=>e instanceof H),fN=e=>Object.values(e).flat().filter(e=>e instanceof V),pN=class{place;kind;doll;was=new C9;time=0;hardest=0;held;felt;constructor(e,t,{speed:n,height:r,spin:i}){this.place=e,this.kind=t;let{axis:a,up:o,starts:s}=rN[t],c=uN(),l=new V().setFromAxisAngle(wM(-1),s*TM);for(let e of dN(c))e.applyQuaternion(l);for(let e of fN(c))e.premultiply(l);let u=(t,n)=>nN(e,n),d=Math.min(...[c.head,...c.balls,...c.ankles,...c.wrists,...c.knees,c.pelvis].map(e=>e.y-u(0,e.z)-(e===c.head?.16:.06)));for(let e of dN(c))e.y+=r-d;this.doll=new v5(c,c,wM(0,o,-n/3.6),a.clone().multiplyScalar(i*2*Math.PI),u,e===`wall`?(e,t,n)=>(n.set(0,0,-1),-7-e.z+t):void 0),t===`bars`&&this.doll.goesOver(),this.doll.limp=!0,this.was.blend(this.doll.pose,this.doll.pose,0),this.felt=[this.doll.mean(`v`),this.doll.spine.head.v.clone()]}get asleep(){return this.doll.asleep&&!this.held}step(){let{doll:e,held:t,felt:n}=this,{rises:r}=G;if(this.was.blend(e.pose,e.pose,0),t){Object.assign(e,{quiet:0,calmed:0});let n=e.parts[t.part],r=wM();e.step(6,i=>{for(let t of e.parts)t.v.y+=.8*sb*i;n.v.lerp(r.subVectors(t.to,n.p).multiplyScalar(14).clampLength(0,9),.9)})}else e.step();this.time+=ib;let i=(e,[t,n])=>Math.min(1,Math.max(0,(e-t)/(n-t)));[e.mean(`v`),e.spine.head.v].forEach((a,o)=>{let s=n[o].distanceTo(a);!t&&e.parts.some(e=>e.hit)&&(this.hardest=Math.max(this.hardest,s),e.broken=Math.max(e.broken,i(s,aN.breaks[o])),e.blow=Math.max(e.blow,i(s,o?r.head:r.felt))),n[o].lerp(a,1-Math.exp(-ib/.05))})}},mN=wM(),hN=wM(),gN=new V;function _N(e,t){let n={elbow:0,wrist:0,knee:0,ankle:0,turn:0},r=(e,t)=>{n[e]=Math.max(n[e],t/TM)},i=(e,t,n)=>Math.PI-mN.subVectors(e,t).angleTo(hN.subVectors(n,t));for(let n=0;n<2;n++){r(`elbow`,i(e.shoulders[n],e.elbows[n],e.wrists[n])),r(`knee`,i(e.hips[n],e.knees[n],e.ankles[n])),r(`wrist`,i(e.elbows[n],e.wrists[n],t[n])),mN.subVectors(e.knees[n],e.ankles[n]).normalize().applyQuaternion(gN.copy(e.toes[n]).invert()),r(`ankle`,Math.abs(Math.atan2(-mN.z,mN.y)));let a=wM().subVectors(e.knees[n],e.hips[n]).normalize(),o=wM().subVectors(e.ankles[n],e.knees[n]).normalize().cross(a),s=wM(1).applyQuaternion(e.pelvisTurn);s.addScaledVector(a,-s.dot(a)),o.length()>.4&&s.length()>.3&&r(`turn`,o.angleTo(s))}return n}var vN=e=>document.getElementById(e),yN=async e=>{let t=await fetch(e);if(!t.ok||!t.body)throw Error(`Missing `+e);return new Response(t.body.pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()},bN={speed:{name:`Speed`,unit:` km/h`,min:0,max:60,step:1},height:{name:`Height`,unit:` m`,min:.2,max:5,step:.1},spin:{name:`Turns a second`,unit:``,min:0,max:3,step:.1}},xN=`1moreline-ragdoll-lab`,SN=(()=>{try{return JSON.parse(localStorage.getItem(xN)??`{}`)}catch{return{}}})(),CN={...sN};for(let e of Object.keys(iN))Number.isFinite(SN[e])&&(CN[e]=hn.clamp(SN[e],iN[e].min,iN[e].max));var wN=()=>{try{localStorage.setItem(xN,JSON.stringify(CN))}catch{}};(async function(){let[e,n,r]=await Promise.all([yN(bM).then(e=>pM.open(e)),yN(xM).then(yM),new mu().loadAsync(SM)]),i=new o1({antialias:!0}),a=new wi,o=new ed(42,1,.05,200);i.toneMapping=4,i.shadowMap.enabled=!0,i.shadowMap.type=1;let c=new fc(n.data,n.width,n.height,T,_);c.colorSpace=dt,c.minFilter=c.magFilter=s,c.flipY=!0,c.mapping=303,c.needsUpdate=!0,a.environment=a.background=c,a.environmentIntensity=.6,a.fog=new Ci(0xb9c6c2,30,95);let l=new rd(0xffedd7,2.2);l.castShadow=!0,l.shadow.mapSize.setScalar(1024),Object.assign(l.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:.1,far:20}),l.shadow.normalBias=.01,l.shadow.bias=-3e-4,a.add(l,l.target,e.mesh),e.mesh.visible=e.limp=!0,e.mesh.traverse(e=>{e instanceof Ts&&(e.castShadow=!0)}),r.wrapS=r.wrapT=t,r.colorSpace=ut,r.anisotropy=8;let u=new dl({map:r,roughness:1}),d=new ss({color:0xffcf14,transparent:!0,opacity:.55}),f=new dl({color:9136968,roughness:.9}),p=Object.fromEntries(Object.keys(EM).map(e=>{let t=new mi,n=new el(90,110,1,440).rotateX(-Math.PI/2).translate(0,0,-35),r=n.attributes.position,i=n.attributes.uv;for(let t=0;t<r.count;t++)r.setY(t,nN(e,r.getZ(t))),i.setXY(t,r.getX(t)/3,r.getZ(t)/3);n.computeVertexNormals();let o=new Ts(n,u);o.receiveShadow=!0,t.add(o);for(let n=0;n<=20;n++){let r=-n,i=Math.atan2(nN(e,r-.05)-nN(e,r+.05),.1),a=new Ts(new Ec(n%5?.25:.8,.006,.03),d);a.position.set(2,nN(e,r)+.004,r),a.rotation.x=i,t.add(a)}if(e===`wall`){let e=new Ts(new Ec(14,5,.3),f);e.position.set(0,2.5,-7.15),e.receiveShadow=e.castShadow=!0,t.add(e)}return t.visible=!1,a.add(t),[e,t]}));document.body.prepend(i.domElement);let m=`flat`,h=`bars`,g={...rN.bars},v,y=!1,b=!1,x=0,S={elbow:0,wrist:0,knee:0,ankle:0,turn:0},C=new C9,w=[new H,new H],E=new H,D=new Map,O=new Map,k=(e,t,{name:n,unit:r,min:i,max:a,step:o=1},s,c)=>{let l=document.createElement(`label`);l.className=`row`;let u=document.createElement(`span`),d=document.createElement(`input`),f=document.createElement(`output`),p=document.createElement(`i`);u.textContent=n,Object.assign(d,{type:`range`,min:i,max:a,step:o}),d.value=String(s());let m=()=>{f.textContent=(o<1?s().toFixed(1):String(Math.round(s())))+r};return d.oninput=()=>{c(+d.value),m()},m(),l.append(u,d,f,p),e.append(l),D.set(t,p),O.set(t,d),()=>{d.value=String(s()),m()}},A=Object.keys(bN).map(e=>k(vN(`force`),e,bN[e],()=>g[e],t=>{g[e]=t})),j=Object.keys(iN).map(e=>k(vN(`limits`),e,iN[e],()=>CN[e],t=>{CN[e]=t,lN(CN),wN()})),ee=(e,t,n,r)=>{let i=()=>{for(let t of e.children)t.setAttribute(`aria-pressed`,String(t.dataset.pick===n()))};for(let n of Object.keys(t)){let a=document.createElement(`button`);a.textContent=t[n],a.dataset.pick=n,a.onclick=()=>{r(n),i(),M()},e.append(a)}i()},M=()=>{v=new pN(m,h,g),x=0,N=void 0;for(let e in S)S[e]=0;for(let[e,t]of Object.entries(p))t.visible=e===m;E.copy(v.doll.spine.pelvis.p),P=!1},N,P=!1;ee(vN(`kinds`),{...Object.fromEntries(Object.entries(rN).map(([e,t])=>[e,t.name])),any:`Random`},()=>h,e=>{if(e===`any`){let e=Math.random,t=Object.keys(rN);h=t[Math.floor(e()*t.length)],g={speed:Math.round(10+e()*40),height:.3+e()*2.7,spin:e()*2}}else h=e,g={speed:rN[h].speed,height:rN[h].height,spin:rN[h].spin};for(let e of A)e()}),ee(vN(`places`),EM,()=>m,e=>{m=e});let F=(e,t)=>{let n=vN(e);n.onclick=()=>{let e=n.getAttribute(`aria-pressed`)!==`true`;n.setAttribute(`aria-pressed`,String(e)),t(e)}};F(`slow`,e=>{y=e}),F(`loop`,e=>{b=e}),vN(`throw`).onclick=M,addEventListener(`keydown`,e=>{e.code===`Space`&&!e.repeat&&!(e.target instanceof HTMLButtonElement)&&(e.preventDefault(),M())});let te=e=>{vN(`joints`).hidden=!e,vN(`throws`).hidden=e,vN(`to-joints`).setAttribute(`aria-pressed`,String(e)),vN(`to-throws`).setAttribute(`aria-pressed`,String(!e))};vN(`to-joints`).onclick=()=>te(!0),vN(`to-throws`).onclick=()=>te(!1),vN(`hide`).onclick=()=>{let e=vN(`panel`);e.hidden=!e.hidden,document.body.classList.toggle(`bare`,e.hidden),vN(`hide`).textContent=e.hidden?`Show panel`:`Hide panel`,le()},vN(`reset`).onclick=()=>{Object.assign(CN,sN),lN(CN),wN();for(let e of j)e()},vN(`copy`).onclick=async()=>{let e=`Ragdoll: `+Object.keys(iN).map(e=>e+` `+CN[e]).join(`, `),t=vN(`copy`);try{await navigator.clipboard.writeText(e),t.textContent=`Copied`}catch{prompt(`Copy these values`,e)}setTimeout(()=>{t.textContent=`Copy values`},1500)};let I=1.15,ne=.2,re=4.4,ie=i.domElement,ae=new Map,oe=new H,L=new H,se=(e,t,n,r)=>(L.set(e/innerWidth*2-1,1-t/innerHeight*2,.5).unproject(o).sub(o.position).normalize(),r.copy(o.position).addScaledVector(L,n/L.dot(o.getWorldDirection(oe))));ie.onpointerdown=e=>{if(ie.setPointerCapture(e.pointerId),ae.set(e.pointerId,new gn(e.clientX,e.clientY)),ae.size>1){ce();return}let t=e.pointerType===`touch`?38:26,n=-1;if(v.doll.parts.forEach((r,i)=>{oe.copy(r.p).project(o);let a=Math.hypot((oe.x+1)/2*innerWidth-e.clientX,(1-oe.y)/2*innerHeight-e.clientY);a<t&&(t=a,n=i)}),n<0)return;let r=oe.copy(v.doll.parts[n].p).sub(o.position).dot(o.getWorldDirection(L));N={id:e.pointerId,depth:r},v.held={part:n,to:v.doll.parts[n].p.clone()}};let ce=()=>{N=void 0,v.held=void 0};ie.onpointermove=e=>{let t=ae.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y,i=[...ae].filter(([t])=>t!==e.pointerId);if(i.length){let n=i[0][1],r=t.distanceTo(n);t.set(e.clientX,e.clientY),re=hn.clamp(re*r/Math.max(20,t.distanceTo(n)),1.3,14)}else t.set(e.clientX,e.clientY),N?.id===e.pointerId&&v.held?(se(e.clientX,e.clientY,N.depth,v.held.to),v.held.to.y=Math.max(v.held.to.y,nN(m,v.held.to.z)+.05)):(I-=n*.008,ne=hn.clamp(ne+r*.006,-.05,1.45))},ie.onpointerup=ie.onpointercancel=e=>{ae.delete(e.pointerId),N?.id===e.pointerId&&ce()},ie.onwheel=e=>{e.preventDefault(),re=hn.clamp(re*Math.exp(e.deltaY*.001),1.3,14)};let le=()=>{i.setPixelRatio(Math.min(2,devicePixelRatio)),i.setSize(innerWidth,innerHeight),o.aspect=innerWidth/innerHeight;let e=vN(`panel`).hidden?void 0:vN(`panel`).getBoundingClientRect(),t=innerHeight>innerWidth;o.setViewOffset(innerWidth,innerHeight,e&&!t?-e.width/2:0,t?((e?.height??0)+84)/2:0,innerWidth,innerHeight)};addEventListener(`resize`,le),le();let ue=performance.now(),de=0,fe=0,pe=t=>{requestAnimationFrame(pe);let n=Math.min(.05,(t-ue)/1e3);for(ue=t,P?de+=n*(y?.2:1):(de=0,P=!0);de>=ib;)de-=ib,v.asleep||v.step();let{doll:r}=v,s=v.asleep?1:de/ib;C.blend(v.was,r.pose,s);for(let e=0;e<2;e++)w[e].lerpVectors(r.previousPalms[e],r.palms[e],s);e.pose(C,w,void 0,0,v.time+(v.asleep?0:de-ib)+1,void 0,r.turns,s);let c=_N(e.body,w);for(let e of Object.keys(S))S[e]=Math.max(S[e],c[e]);if(t-fe>100){fe=t;for(let e of Object.keys(S)){let t=D.get(e);t.textContent=Math.round(S[e])+`°`,t.className=S[e]>CN[e]+10?`over`:``}D.get(`breaks`).textContent=v.hardest.toFixed(1),vN(`state`).innerHTML=(v.held?`You hold him`:v.asleep?`At rest after `+v.time.toFixed(1)+` s`:v.time.toFixed(1)+` s`)+(r.broken?`<br><b>Broken: `+Math.round(r.broken*100)+`%</b>`:``),document.body.dataset.state=v.asleep?`rest`:`falls`}v.asleep&&b?(x+=n)>1.2&&M():x=0,oe.lerpVectors(v.was.pelvis,r.pose.pelvis,s),E.lerp(oe,1-Math.exp(-n*(y?5:16))),v.time<.05&&E.copy(oe),o.position.set(Math.sin(I)*Math.cos(ne),Math.sin(ne),Math.cos(I)*Math.cos(ne)).multiplyScalar(re*Math.max(1,1/o.aspect)).add(E),o.position.y=Math.max(o.position.y,nN(m,o.position.z)+.12),m===`wall`&&(o.position.z=Math.max(o.position.z,-6.7)),o.lookAt(E),o.updateProjectionMatrix(),o.updateMatrixWorld(),l.target.position.copy(E),l.position.copy(E).add(oe.set(3,7,2.5)),i.render(a,o)};lN(CN),M(),vN(`wait`).remove(),requestAnimationFrame(pe)})().catch(e=>{vN(`wait`).textContent=`The test could not start: `+(e instanceof Error?e.message:e)});