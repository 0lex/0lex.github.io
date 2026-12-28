import{A as e,Ba as t,Dt as n,Hn as r,L as i,La as a,Lt as o,O as s,Qi as c,Rn as l,Rt as u,U as d,Wi as f,Wr as p,an as m,ar as h,ct as g,ft as _,ir as v,j as y,jt as b,mr as x,no as S,on as C,or as w,pa as T,pn as E,qt as ee,ro as D,sn as te,ta as ne,z as re}from"./three.core-DN3qcTQh.js";function ie(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new y;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=ae(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=ae(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function ae(t){let n,r,i,a=-1,o=0;for(let e=0;e<t.length;++e){let s=t[e];if(n===void 0&&(n=s.array.constructor),n!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(r===void 0&&(r=s.itemSize),r!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(i===void 0&&(i=s.normalized),i!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?u:s.gpuType;if(a===-1&&(a=c),a!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;o+=s.count*r}let s=new n(o),c=new e(s,r,i),l=0;for(let e=0;e<t.length;++e){let n=t[e];if(n.isInterleavedBufferAttribute){let e=l/r;for(let t=0,i=n.count;t<i;t++)for(let i=0;i<r;i++){let r=n.getComponent(t,i);c.setComponent(t+e,i,r)}}else s.set(n.array,l);l+=n.count*r}return a!==void 0&&(c.gpuType=a),c}new Int32Array(new Float64Array(1).buffer);function oe(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var se=Math.PI*2,ce=(e,t,n)=>new D(e,t,n),O=(e,t)=>new x({color:e,...t}),le=O(0xffc56b,{metalness:.48,roughness:.27}),ue=O(0xcf8b43,{metalness:.4,roughness:.36}),de=O(7422251),et=O(2431257),tt=O(0xffefd7,{roughness:.25}),nt=O(0xc02336,{roughness:.28}),rt=O(1337432,{roughness:.25});function it(e){return()=>(e=Math.imul(1664525,e)+0x3c6ef35f>>>0)/4294967296}function at(e,t=0,n=0,r=0){let i=new ee;return i.position.set(t,n,r),e.add(i),i}function k(e,t,n,r=0,i=0,a=0){let o=new h(t,n);return e.add(o),o.position.set(r,i,a),o}var ot=new s,st=new T(1,12,8),ct=new T(1,7,5),lt=new g(1,1,1,16);function ut(e,t,n,r,i,a,o,s){let c=k(e,ot,t,n,r,i);return c.scale.set(a,o,s),c}function dt(e,t,n,r,i,a,o=a,s=a){let c=k(e,st,t,n,r,i);return c.scale.set(a,o,s),c}function en(e,t,n,r,i,a,o){let s=k(e,lt,t,n,r,i);return s.scale.set(a,o,a),s}function tn(e,n,r,i,a=20){let o=new re(r);return k(e,new t(o,a,i,6),n)}function nn(e,t,n,r,i,a,o=a,s=a){let c=k(e,Math.max(a,o,s)<.055?ct:st,t,n,r,i);return c.scale.set(a,o,s),c}function rn(e,t,n,r,i,a=1,o=.036){for(let s=0;s<n;s++){let n=i()*se,c=Math.sqrt(i())*r;ut(e,t[s%t.length],Math.sin(n)*c,.02+i()*.04,Math.cos(n)*c,(.05+i()*.11)*a,o*a,(.06+i()*.05)*a).rotation.set(i()*.4,i()*se,i()*.4)}}function an(e,t){e.visible=t>.12,e.scale.setScalar(Math.min(1,t*1.6))}function on(e){let t=new Map;e.updateWorldMatrix(!0,!0);let n=e.matrixWorld.clone().invert();e.traverse(e=>{if(!e.isMesh||e.isInstancedMesh||e.material.transparent)return;let n=[e.material.id,e.geometry.id,e.castShadow].join(`/`);t.has(n)||t.set(n,[]),t.get(n).push(e)});for(let r of t.values()){if(r.length<2)continue;let{geometry:t,material:i,castShadow:a}=r[0],o=new te(t,i,r.length);o.castShadow=a,r.forEach((e,t)=>{o.setMatrixAt(t,e.matrixWorld.premultiply(n)),e.removeFromParent()}),e.add(o)}}var sn={matte:O(0xffffff,{vertexColors:!0,roughness:.85}),gloss:O(0xffffff,{vertexColors:!0,roughness:.27}),metal:O(0xffffff,{vertexColors:!0,metalness:.45,roughness:.31}),warm:O(0xffffff,{vertexColors:!0,roughness:.4,emissive:4860928}),light:new w({vertexColors:!0,toneMapped:!1})};function cn(e){let t=new Map([le,ue,de,et,tt,nt,rt,...Object.values(sn)].map(e=>[e,null]));e.traverse(e=>{t.has(e.material)&&(t.get(e.material)||t.set(e.material,e.material.clone()),e.material=t.get(e.material))})}var ln=e=>e.isMeshBasicMaterial?`light`:e.metalness>.1?`metal`:e.roughness<.5?`gloss`:`matte`;function un(t,n){let r=new Map;t.updateWorldMatrix(!0,!0);let i=t.matrixWorld.clone().invert();t.traverse(e=>{let t=e.material;if(!e.isMesh||e.isInstancedMesh||t.transparent||t.map)return;let i=n||(e.castShadow?`gloss+`:ln(t));r.has(i)||r.set(i,[]),r.get(i).push(e)});for(let[a,o]of r){let r=o.map(t=>{let n=t.geometry,r=new y,a=n.attributes.position.count;r.setAttribute(`position`,n.attributes.position.clone()),r.setAttribute(`normal`,n.attributes.normal.clone());let{r:o,g:s,b:c}=t.material.color,l=new Float32Array(a*3);for(let e=0;e<a*3;e+=3)l.set([o,s,c],e);return r.setAttribute(`color`,new e(l,3)),r.setIndex(n.index?n.index.clone():Array.from({length:a},(e,t)=>t)),t.removeFromParent(),r.applyMatrix4(t.matrixWorld.premultiply(i))}),s=new h(ie(r),sn[a.replace(`+`,``)]);s.castShadow=n?o.some(e=>e.castShadow):a.endsWith(`+`),t.add(s)}}var{sin:A,cos:j,floor:dn,abs:er,max:tr,min:nr,PI:rr}=Math,ir=(e,t=0,n=1)=>nr(n,tr(t,e)),ar=(e,t,n)=>e+(t-e)*n,or=(e,t=0,n=1)=>{let r=ir((e-t)/(n-t));return r*r*(3-2*r)},sr=rr/180,cr={mint:4634786,deep:1929064,cream:0xfff0d2,coral:0xf0533c,night:2761780,ink:1314844,steel:0x9aa2b4,iron:5922674,yellow:0xffc02e,window:0xffd07a,red:0xd8233c},lr=O(0xffffff,{vertexColors:!0,roughness:.36,metalness:.06}),ur=new Map,dr=e=>(ur.has(e)||ur.set(e,O(e)),ur.get(e));function ei(e){let t=new Map,n=new Set([lr,...ur.values()]);e.traverse(e=>{n.has(e.material)&&(t.has(e.material)||t.set(e.material,e.material.clone()),e.material=t.get(e.material))})}function ti(t,{material:n=lr,shadow:r=!0}={}){t.updateMatrixWorld(!0);let i=t.matrixWorld.clone().invert(),a=[],o=[];t.traverse(t=>{if(!t.isMesh)return;let n=t.geometry,r=n.attributes.position.count,s=new y;if(s.setAttribute(`position`,n.attributes.position.clone()),s.setAttribute(`normal`,n.attributes.normal.clone()),n.attributes.color)s.setAttribute(`color`,n.attributes.color.clone());else{let{r:n,g:i,b:a}=t.material.color,o=new Float32Array(r*3);for(let e=0;e<r*3;e+=3)o[e]=n,o[e+1]=i,o[e+2]=a;s.setAttribute(`color`,new e(o,3))}s.setIndex(n.index?n.index.clone():Array.from({length:r},(e,t)=>t)),a.push(s.applyMatrix4(i.clone().multiply(t.matrixWorld))),o.push(t)});for(let e of o)e.removeFromParent();let s=new h(ie(a),n);s.castShadow=s.receiveShadow=r,t.add(s);for(let e of[...t.children])e!==s&&!e.children.length&&e.isGroup&&e.removeFromParent();return s}function ni(e,t,n,r,i,{smooth:a=!1,closed:s=!1,caps:c=!1,warp:l}={}){let u=s?[...e,e[0]]:e,f=[],p=[],m=[],h=new d,g=a?[u.map((e,t)=>t)]:u.slice(1).map((e,t)=>[t,t+1]);for(let e of g){let a=f.length/3,o=e.length;for(let a=0;a<=r;a++){let o=ar(t,n,a/r);for(let t of e){let[e,n]=u[t],r=[e*A(o),n,e*j(o)];l?.(r,o,t),f.push(...r),h.set(typeof i==`function`?i(o,t,r):i),p.push(h.r,h.g,h.b)}}for(let e=0;e<r;e++)for(let t=0;t<o-1;t++){let n=a+e*o+t;m.push(n,n+o,n+1,n+1,n+o,n+o+1)}}if(c)for(let[r,a]of[[t,1],[n,-1]]){let t=f.length/3;e.forEach(([e,n],o)=>{f.push(e*A(r),n,e*j(r)),h.set(typeof i==`function`?i(r,o,[0,0,0]):i),p.push(h.r,h.g,h.b),o>1&&m.push(...a>0?[t,t+o-1,t+o]:[t,t+o,t+o-1])})}let _=new y;if(_.setAttribute(`position`,new o(f,3)),_.setAttribute(`color`,new o(p,3)),_.setIndex(m),_.computeVertexNormals(),er(n-t-se)<1e-6){let e=_.attributes.normal,t=u.length;if(a)for(let n=0;n<t;n++){let i=r*t+n,a=new D(e.getX(n)+e.getX(i),e.getY(n)+e.getY(i),e.getZ(n)+e.getZ(i)).normalize();e.setXYZ(n,a.x,a.y,a.z),e.setXYZ(i,a.x,a.y,a.z)}}return _}function ri(e,t,n,r,i,a,s){let c=[],l=[],u=[],f=new d,p=(n-t)/r,m=e.length,h=e[m-1][1]-e[0][1];for(let o=-2;o<r+2;o++){let r=c.length/3;for(let r=0;r<=6;r++)for(let[u,d]of e){let m=ir(t+(o+r/6)*p+i*(d-e[0][1])/h,t,n);c.push(u*A(m),d,u*j(m)),f.set((o%2+2)%2?a:s),l.push(f.r,f.g,f.b)}for(let e=0;e<6;e++)for(let t=0;t<m-1;t++){let n=r+e*m+t;u.push(n,n+m,n+1,n+1,n+m,n+m+1)}}let g=new y;return g.setAttribute(`position`,new o(c,3)),g.setAttribute(`color`,new o(l,3)),g.setIndex(u),g.computeVertexNormals(),g}function ii(e,t,n,r=0,i=5){let a=new D(...e),o=new D(...t),s=o.clone().sub(a),c=s.length(),l=new g(r,n,c,i,1);return l.applyQuaternion(new p().setFromUnitVectors(new D(0,1,0),s.normalize())),l.translate(...a.add(o).multiplyScalar(.5).toArray())}var ai=.136,oi=.62,M=[[1.232,.318],[1.25,.36],[1.243,.42],[1.215,.49],[1.165,.55],[1.1,.595],[1.02,.617],[.955,oi]],si=[.9,.165],ci=1.17;function li(e,t=.016){let n=e+.012,r=1;for(;r<M.length-1;r++){let e=Math.hypot(M[r+1][0]-M[r][0],M[r+1][1]-M[r][1]);if(n<=e||r===M.length-2)break;n-=e}let[i,a]=M[r],[o,s]=M[r+1],c=Math.hypot(o-i,s-a),l=n/c,u=(s-a)/c,d=(i-o)/c;return[ar(i,o,l)+u*t,ar(a,s,l)+d*t]}var ui=(e,t,n)=>{let[r,i]=li(t,n);return new D(r*A(e),i,r*j(e))};function di(e,t){let n=at(e);for(let e of[1,-1]){let t=k(n,new a(.085,.017,6,22),dr(cr.red),e*.125,.085,0);t.scale.set(1.35,.85,4),t.rotation.set(-.3,e*.42,e*.4),ut(n,dr(cr.red),e*.11,.014,.13,.085,.018,.2).rotation.set(.05,e*.55,0)}return dt(n,dr(0xff5a5e),0,.085,.01,.062,.055,.062),n.scale.setScalar(t),n}var ea={scan:0,aim:1,charge:2,dizzy:3,hungry:4,cough:5,cross:6,sleep:7,happy:8,flat:9},ta={scan:4975103,aim:0xff7a1c,charge:0xff2b1f,dizzy:0xffd23d,hungry:0xff4fc4,cough:0x9dff4a,cross:0xff5a48,sleep:4975103,happy:8257488,flat:0xff5a48},na=`
  attribute vec3 plan;   // place on the visor or ring in metres, which one
  varying vec3 vPlan;
  varying vec3 vView;
  varying vec3 vNormalView;
  void main(){
    vPlan=plan;
    vec4 view=modelViewMatrix*vec4(position,1.);
    vView=-view.xyz;
    vNormalView=normalMatrix*normal;
    gl_Position=projectionMatrix*view;
  }
`,ra=`
  uniform float uTime,uMode,uFrom,uMix,uPower,uLook,uBroken,uFill,uBlink;
  uniform vec3 uColor;
  uniform vec2 uHalf;
  varying vec3 vPlan,vView,vNormalView;
  float hash(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5453);}
  float boxy(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
  // Signed distance to one eye. x points away from the nose. m is the mood.
  float eye(vec2 p,float m,float side){
    float t=uTime;
    if(m<.5){
      p.x-=uLook*.1*side;
      return boxy(p,vec2(.088,mix(.012,.122,uBlink)),.05);
    }
    if(m<2.5){
      // Two wedges that lean on the nose.
      float hot=step(1.5,m),lid=dot(p-vec2(-.02,mix(.012,.05,hot)),normalize(vec2(-.62,1.)));
      float d=boxy(p,vec2(.135,.118),.045);
      return max(max(d,lid),-(p.y+mix(.07,.11,hot)));
    }
    if(m<3.5){
      float r=length(p),a=atan(p.y,p.x*side);
      float wave=abs(fract((a*side+r*62.-t*7.)/6.2832)-.5);
      return max(r-.132,(.21-wave)*.08);
    }
    if(m<4.5){
      float r=length(p),beat=.01*sin(t*22.);
      float ring=abs(r-.108-beat)-.022,run=abs(fract(r*14.+t*3.2)-.5)*.07-.012;
      return min(min(ring,r-.034-beat),max(run,r-.1)+.004);
    }
    if(m<5.5){
      p.y+=.012*sin(t*47.);
      return max(abs(p.x+.075-abs(p.y)*1.25)*.62-.021,abs(p.y)-.115);
    }
    if(m<6.5)return max(min(abs(p.x-p.y),abs(p.x+p.y))*.707-.021,max(abs(p.x),abs(p.y))-.105);
    if(m<7.5)return max(abs(length(p-vec2(0.,.075))-.115)-.017,p.y-.02);
    if(m<8.5)return max(abs(length(p+vec2(0.,.055))-.108)-.021,-p.y-.025);
    return 1.;
  }
  float face(vec2 p,float m){
    if(m>8.5){
      // One last heartbeat, then a flat line.
      float x=p.x-uFill*1.9+.95,beat=.13*exp(-abs(x)*22.)*cos(x*85.);
      return abs(p.y-beat)-.014+step(.85,abs(p.x));
    }
    float side=p.x<0.?-1.:1.;
    return eye(vec2(abs(p.x)-.4,p.y),m,side);
  }
  float glowOf(vec2 p){
    float now=face(p,uMode);
    return uMix>=1.?now:mix(face(p,uFrom),now,step(hash(floor(p*30.)),uMix));
  }
  // The light ring: angle and distance from its middle line.
  float ring(float a,float m){
    float t=uTime,n=24.,cell=(floor(a/6.2832*n)+.5)/n;
    if(m<.5){float d=fract(cell-t*.55);return max(pow(d,3.5),.06)+pow(fract(cell+.5-t*.55),9.)*.4;}
    if(m<1.5)return step(abs(cell-.5)*2.,uFill)*(.75+.25*sin(t*26.))+.05;
    if(m<2.5)return .55+.45*step(.5,fract(t*7.));
    if(m<3.5)return step(.55,fract(cell*4.-t*1.3))*.95+.05;
    if(m<4.5)return .15+.85*pow(.5+.5*cos(abs(cell-.5)*37.7-t*17.),2.);
    if(m<5.5)return .3+.7*pow(.5+.5*sin(t*9.),2.);
    if(m<6.5)return step(.93,fract(t*.6))*.7*step(.4,hash(vec2(floor(cell*n),3.)));
    if(m<7.5)return .05+.5*pow(.5+.5*sin(t*1.25),2.);
    if(m<8.5)return .75;
    return step(abs(cell-.5),.05)*.8*step(uFill,.96);
  }
  void main(){
    vec3 toEye=normalize(vView),n=normalize(vNormalView);
    float rim=pow(1.-max(0.,dot(toEye,n)),3.);
    vec3 color=vec3(.007,.008,.015);
    if(vPlan.z<.5){
      vec2 p=vPlan.xy;
      if(boxy(p,uHalf,.13)>0.)discard;
      float cell=.0225,wide=fwidth(p.x)/cell;
      vec2 grid=p/cell,at=(floor(grid)+.5)*cell;
      vec2 near=mix(at,p,smoothstep(.2,.5,wide));
      float d=glowOf(near),lit=1.-smoothstep(-.004,.006+fwidth(p.x)*.6,d);
      float lamp=mix(1.-smoothstep(.3,.5,length(fract(grid)-.5)),.82,smoothstep(.12,.36,wide));
      // Broken columns and a crack appear with the damage.
      float dead=step(.5,uBroken)*step(hash(vec2(floor(grid.x),7.)),uBroken*.17)*step(.2,hash(vec2(floor(uTime*9.),grid.x-fract(grid.x))));
      float power=uPower*(1.-dead);
      color+=uColor*(lit*lamp*1.5+.012*lamp)*power;
      color+=mix(uColor,vec3(1.),.6)*lit*lamp*.35*power;
      color+=uColor*exp(-max(0.,glowOf(p))*15.)*.2*uPower;
      if(uBroken>.5){
        float bend=p.x-.72+.35*p.y+.05*sin(p.y*40.),c=min(abs(bend),abs(p.x-.55-.9*p.y+.03*sin(p.y*70.)));
        color+=vec3(.45,.5,.6)*(1.-smoothstep(.003,.009,c))*step(.1,p.x);
      }
      // A window's worth of reflection on the glass.
      float sheen=smoothstep(.02,.0,abs(p.x+p.y*.9+.67)-.05)+smoothstep(.015,.0,abs(p.x+p.y*.9+.55)-.012);
      color+=vec3(.05,.065,.1)*sheen*smoothstep(-.18,.18,p.y)+vec3(.09,.12,.2)*rim;
    }else{
      float a=vPlan.x,q=fract(a/6.2832*24.);
      float lamp=smoothstep(0.,.12,q)*smoothstep(1.,.88,q)*(1.-smoothstep(.7,1.,abs(vPlan.y)));
      float on=ring(a,uMode)*uPower;
      color+=(uColor*1.35+.25*on)*on*lamp+uColor*on*.12+vec3(.05,.06,.1)*rim;
    }
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
  }
`;function ia(e,t,n,r,i){let a=[],s=[],c=[];for(let r=0;r<=36;r++)for(let i=0;i<=10;i++){let o=(r/36*2-1)*t[0],l=i/10*2*t[1],u=o/n,[d,f]=e(l);if(a.push(d*A(u),f,d*j(u)),s.push(o,l-t[1],0),r&&i){let e=r*11+i;c.push(e-11-1,e-1,e,e-11-1,e,e-11)}}let l=a.length/3;for(let e=0;e<=72;e++)for(let t of[0,1]){let n=e/72*Math.PI*2,o=r[t];if(a.push(o*A(n),i,o*j(n)),s.push(n,t*2-1,1),e&&t){let n=l+e*2+t;c.push(n-3,n-2,n,n-3,n,n-1)}}let u=new y;u.setAttribute(`position`,new o(a,3)),u.setAttribute(`plan`,new o(s,3)),u.setIndex(c),u.computeVertexNormals();let f={uTime:{value:0},uMode:{value:0},uFrom:{value:0},uMix:{value:1},uPower:{value:1},uLook:{value:0},uBlink:{value:1},uBroken:{value:0},uFill:{value:0},uColor:{value:new d(ta.scan)},uHalf:{value:new S(...t)}},p=new h(u,new ne({vertexShader:na,fragmentShader:ra,uniforms:f,toneMapped:!1}));p.name=`led face`;let m=new d(ta.scan),g=`scan`;return{mesh:p,uniforms:f,get mood(){return g},show(e,t){e!==g&&(f.uFrom.value=ea[g],f.uMode.value=ea[e],f.uMix.value=0,m.set(ta[e]),g=e),t&&(f.uMix.value=1,f.uColor.value.copy(m))},step(e,t){f.uTime.value=t%600,f.uMix.value=Math.min(1,f.uMix.value+e*7),f.uColor.value.lerp(m,1-Math.exp(-e*16));let n=t%4.7,r=e=>Math.max(0,1-Math.abs(n-e)*14);f.uBlink.value=1-Math.max(r(3.1),r(3.42))}}}var{sin:N,cos:P,PI:F}=Math,I=F*2;function aa(e){let t=document.createElement(`canvas`),n=t.width=t.height=e?1024:512,r=t.getContext(`2d`),a=it(5);r.scale(n/1024,n/1024),r.translate(512,512);let o=512/.957,s=(e,t,n,i)=>{r.beginPath(),r.arc(0,0,e*o,0,I),t&&(r.fillStyle=t,r.fill()),n&&(r.strokeStyle=n,r.lineWidth=i,r.stroke())};if(s(1,`#46b8a2`),e){for(let e=0;e<8;e++)r.beginPath(),r.moveTo(0,0),r.arc(0,0,.957*o,e*F/4+.39,(e+1)*F/4+.39),r.closePath(),r.fillStyle=[`#43b09b`,`#4bbfa9`,`#3fa693`,`#48b8a3`][e*3%4],r.fill();r.lineWidth=5,r.strokeStyle=`#1f6c62`;for(let e=0;e<8;e++){let t=e*F/4+.39;r.beginPath(),r.moveTo(P(t)*.7*o,N(t)*.7*o),r.lineTo(P(t)*o,N(t)*o),r.stroke()}s(.7,null,`#1f6c62`,5),r.fillStyle=`#d7dbe6`;for(let e=0;e<8;e++)for(let t of[-1,1])for(let n=0;n<4;n++){let i=e*F/4+.39,a=(.735+n*.06)*o;r.beginPath(),r.arc(P(i)*a-N(i)*t*14,N(i)*a+P(i)*t*14,4.6,0,I),r.fill()}for(let e=0;e<46;e++){let e=a()*I,t=(.55+.38*a())*o,n=e+1.2+a(),i=20+70*a();r.strokeStyle=a()<.6?`#a9b3c2aa`:`#1f6c6288`,r.lineWidth=1.5+3*a(),r.beginPath(),r.moveTo(P(e)*t,N(e)*t),r.lineTo(P(e)*t+P(n)*i,N(e)*t+N(n)*i),r.stroke()}for(let e=0;e<9;e++){let e=a()*I,t=(.74+.16*a())*o;r.save(),r.translate(P(e)*t,N(e)*t),r.rotate(a()*I),r.fillStyle=`#a4aebc`,r.beginPath();for(let e=0;e<9;e++){let t=e/9*I,n=10+18*a();r.lineTo(P(t)*n*1.5,N(t)*n)}r.fill(),r.restore()}}s(.915,null,`#fff0d2`,e?13:18);let l=e?.665:.53;if(s(l,e?`#ffc02e`:`#fff0d2`),e){r.save(),r.beginPath(),r.arc(0,0,l*o,0,I),r.arc(0,0,.61*o,0,I,!0),r.clip(),r.fillStyle=`#14101c`;for(let e=0;e<30;e++){let t=e/30*I;r.beginPath(),r.moveTo(P(t)*.6*o,N(t)*.6*o),r.lineTo(P(t+.105)*.6*o,N(t+.105)*.6*o),r.lineTo(P(t+.205)*.68*o,N(t+.205)*.68*o),r.lineTo(P(t+.1)*.68*o,N(t+.1)*.68*o),r.fill()}r.restore(),s(.607,`#ffc02e`),s(.48,`#2a2434`),d(`DO NOT PRESS`,.545,68,`#14101c`,F/2,1.95),d(`DO NOT PRESS`,.545,68,`#14101c`,-F/2,1.95),function(e,t,n){r.save(),r.translate(e,t),r.fillStyle=`#fff0d2`,r.beginPath(),r.arc(0,0,n,0,I),r.fill(),r.fillStyle=`#2a2434`,r.beginPath(),r.ellipse(0,n*.14,n*.52,n*.44,0,0,I),r.fill();for(let e of[1,-1])r.beginPath(),r.moveTo(e*n*.5,n*.08),r.lineTo(e*n*.5,-78*.58),r.lineTo(e*n*.08,-18.72),r.fill();r.fillStyle=`#fff0d2`;for(let e of[1,-1])r.beginPath(),r.ellipse(e*n*.22,n*.08,n*.1,n*.13,0,0,I),r.fill();r.strokeStyle=`#e8402f`,r.lineWidth=n*.17,r.beginPath(),r.arc(0,0,n*.9,0,I),r.stroke(),r.beginPath(),r.moveTo(-48.36,-48.36),r.lineTo(n*.62,n*.62),r.stroke(),r.restore()}(-.79*o*.98,.12*o,78)}else s(.49,`#2a2434`);r.fillStyle=`#fff0d2`,r.textAlign=`center`,r.textBaseline=`middle`,r.save(),r.translate(0,.785*o),r.font=`700 `+(e?98:112)+`px "Fredoka Variable","Fredoka","Arial Rounded MT Bold","Trebuchet MS",sans-serif`,r.fillStyle=`#14514a`,r.fillText(`CRUMBS`,0,e?3:4,e?430:470),r.fillStyle=`#fff0d2`,r.fillText(`CRUMBS`,0,e?-3:-2,e?430:470),r.restore();let u=new i(t);return u.colorSpace=c,u.anisotropy=8,u;function d(e,t,n,i,a,s){r.save(),r.font=`700 `+n+`px "Fredoka Variable","Fredoka","Arial Rounded MT Bold","Trebuchet MS",sans-serif`,r.fillStyle=i,r.textAlign=`center`,r.textBaseline=`middle`,[...e].forEach((n,i)=>{let c=a-((i+.5)/e.length-.5)*s;r.save(),r.translate(P(c)*t*o,N(c)*t*o),r.rotate(c-F/2),r.fillText(n,0,2),r.restore()}),r.restore()}}var oa=new D;function L(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;oa.copy(t),oa[r]=0,oa.normalize();let l=.5*o/(o+s),u=1-oa.angleTo(e)/c;return Math.sign(oa[n])===1?u*l:s/(o+s)+l+l*(1-u)}var sa=class e extends s{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new D,c=new D,l=new D(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new D,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=L(m,c,`z`,`y`,i,n),f[a+1]=1-L(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-L(m,c,`z`,`y`,i,n),f[a+1]=1-L(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-L(m,c,`x`,`z`,i,e),f[a+1]=L(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-L(m,c,`x`,`z`,i,e),f[a+1]=1-L(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-L(m,c,`x`,`y`,i,e),f[a+1]=1-L(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=L(m,c,`x`,`y`,i,e),f[a+1]=1-L(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},{sin:R,cos:z,PI:B,abs:V,min:H,max:U,sqrt:W,round:ca}=Math,la=(e,t=0,n=1)=>e<t?t:e>n?n:e,G=(e,t,n)=>{let r=la((e-t)/(n-t));return r*r*(3-2*r)},K=(e,t,n)=>e+(t-e)*n,q=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],ua=new Map,J=e=>{let t=ua.get(e);return t||ua.set(e,t=new d(e).toArray()),t},Y=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],da=(e,t,n,r,i)=>Math.exp(-(((e-r[0])/i[0])**2+((t-r[1])/i[1])**2+((n-r[2])/i[2])**2)),eo=14;function to(e,t,{blend:n=.05,cut:r=!1}={}){let[i,a,o]=t.length?t:[t,t,t];return[0,...e,U(i,a,o),n,+!!r,1/i,1/a,1/o,0,0,0,0]}function no(e,t,n,r=n,{blend:i=.05,cut:a=!1}={}){let o=t[0]-e[0],s=t[1]-e[1],c=t[2]-e[2],l=o*o+s*s+c*c||1e-9;return[1,...e,W(l)+U(n,r),i,+!!a,o,s,c,1/l,n,r-n,0]}function ro(e){let t=new Float64Array(e.flat()),n=t.length;return(e,r,i)=>{let a=9;for(let o=0;o<n;o+=eo){let n=e-t[o+1],s=r-t[o+2],c=i-t[o+3],l=t[o+5],u=t[o+6]===1,d=(u?l-a:l+a)+t[o+4],f=n*n+s*s+c*c;if(d<=0||f>d*d)continue;let p=t[o+7],m=t[o+8],h=t[o+9],g;if(t[o]===0){let e=n*p,r=s*m,i=c*h,a=W(e*e+r*r+i*i),l=W(e*e*p*p+r*r*m*m+i*i*h*h);g=l<1e-9?-t[o+4]:a*(a-1)/l}else{let e=(n*p+s*m+c*h)*t[o+10];e=e<0?0:e>1?1:e;let r=n-p*e,i=s-m*e,a=c-h*e;g=W(r*r+i*i+a*a)-t[o+11]-t[o+12]*e}if(u){let e=l-V(a+g);a=U(a,-g)+(e>0?e*e/l*.25:0)}else{let e=l-V(a-g);a=H(a,g)-(e>0?e*e/l*.25:0)}}return a}}function io(e,t=.012){let n=[9,9,9],r=[-9,-9,-9];for(let i of e)for(let e=0;e<3;e++){let a=i[e+1],o=i[0]?a+i[e+7]:a,s=(i[0]?U(i[11],i[11]+i[12]):1/i[e+7])+t;n[e]=H(n[e],a-s,o-s),r[e]=U(r[e],a+s,o+s)}return[n,r]}var ao=[0,0,0];function oo(e,t,n,r,i){let a=e(t+i,n-i,r-i),o=e(t-i,n-i,r+i),s=e(t-i,n+i,r-i),c=e(t+i,n+i,r+i),l=a-o-s+c,u=s+c-a-o,d=o+c-a-s,f=W(l*l+u*u+d*d)||1;return ao[0]=l/f,ao[1]=u/f,ao[2]=d/f,ao}function so(e,t,n=0,r=.004){let[i,a,o]=t,s;for(let t=0;t<3;t++){let t=e(i,a,o);if(s=oo(e,i,a,o,r),i-=s[0]*t,a-=s[1]*t,o-=s[2]*t,V(t)<.004)break}return{at:[i+s[0]*n,a+s[1]*n,o+s[2]*n],normal:[s[0],s[1],s[2]]}}function co(e,t,n,r=.45){for(let i=0;i<24;i++){let i=e(t,n,r);if(r-=i*.9,V(i)<4e-4)break}return r}function lo(){return{at:[],normal:[],color:[],index:[]}}function uo(e,t,n,r,i,a,o,s){return e.at.push(t,n,r),e.normal.push(i,a,o),e.color.push(s[0],s[1],s[2]),e.at.length/3-1}function es(e,t,n,{shadow:r=!1,morphs:i,uv:a}={}){let s=new y,c=(e,t,n)=>s.setAttribute(e,new o(t,n));c(`position`,t.at,3),c(`normal`,t.normal,3),c(`color`,t.color,3),a&&c(`uv`,a,2),s.setIndex(t.index),i&&(s.morphTargetsRelative=!0,s.morphAttributes.position=i.map(e=>new o(e.at,3)),s.morphAttributes.normal=i.map(e=>new o(e.normal||new Float32Array(t.at.length),3)));let l=new h(s,n);return l.castShadow=r,l.receiveShadow=r,e.add(l),l}var ts=(e,t)=>{let n=new Float32Array(e.length);for(let r=0;r<n.length;r++)n[r]=e[r]-t[r];return n},ns=(e,t)=>({at:ts(t.at,e.at),normal:ts(t.normal,e.normal)});function rs(e,t,n,r=!1){let i=e.at.length/3,a=n?.elements,o=r?-1:1;for(let n=0;n<t.at.length;n+=3){let r=t.at[n]*o,i=t.at[n+1],s=t.at[n+2],c=t.normal[n]*o,l=t.normal[n+1],u=t.normal[n+2];a?(e.at.push(a[0]*r+a[4]*i+a[8]*s+a[12],a[1]*r+a[5]*i+a[9]*s+a[13],a[2]*r+a[6]*i+a[10]*s+a[14]),e.normal.push(a[0]*c+a[4]*l+a[8]*u,a[1]*c+a[5]*l+a[9]*u,a[2]*c+a[6]*l+a[10]*u)):(e.at.push(r,i,s),e.normal.push(c,l,u))}for(let n=0;n<t.color.length;n++)e.color.push(t.color[n]);let s=r?2:1,c=r?1:2;for(let n=0;n<t.index.length;n+=3)e.index.push(i+t.index[n],i+t.index[n+s],i+t.index[n+c])}function is(e,t,{cols:n=80,rows:r=60,close:i=.45,paint:a,hide:o,start:s=.3}={}){let c=e.at.length/3,l=new Uint8Array((r+1)*n),u=n/2,d=new Float32Array(u+1).fill(s),f=Array(u+1);for(let s=0;s<=r;s++){let c=-B/2+B*s/r,p=R(c),m=z(c);for(let e=0;e<=u;e++){let r=2*B*e/n,s=r-i*R(r),c=m*R(s),l=m*z(s),u=d[e]+.004;for(let e=0;e<12;e++){let e=t(c*u,p*u,l*u);if(u-=e*.94,V(e)<.0012)break}d[e]=u;let h=c*u,g=p*u,_=l*u;if(o&&o(h,g,_)&&o(-h,g,_)){f[e]=[h,g,_,0,1,0,[0,0,0],1];continue}let v=oo(t,h,g,_,.004);f[e]=[h,g,_,v[0],v[1],v[2],a(h,g,_,v),0]}for(let t=0;t<n;t++){let r=t>u?-1:1,i=f[t>u?n-t:t];l[s*n+t]=i[7],uo(e,i[0]*r,i[1],i[2],i[3]*r,i[4],i[5],i[6])}}for(let t=0;t<r;t++)for(let i=0;i<n;i++){let a=t*n+i,o=t*n+(i+1)%n,s=a+n,u=o+n;l[a]||l[o]||l[s]||l[u]||(t&&e.index.push(c+a,c+o,c+u),t<r-1&&e.index.push(c+a,c+u,c+s))}}var as=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];function os(e,t,n,r,i,{paint:a,hide:o,fine:s=.004,twin:c=!1}={}){c&&(n=[-i/2,n[1],n[2]]);let l=ca((r[0]-n[0])/i)+1,u=ca((r[1]-n[1])/i)+1,d=ca((r[2]-n[2])/i)+1,f=l,p=l*u,m=new Float32Array(l*u*d),h=i*3;for(let e=0;e<d;e+=4)for(let r=0;r<u;r+=4)for(let a=0;a<l;a+=4){let o=t(n[0]+(a+1.5)*i,n[1]+(r+1.5)*i,n[2]+(e+1.5)*i),s=V(o)<h;for(let c=e;c<H(d,e+4);c++)for(let e=r;e<H(u,r+4);e++)for(let r=a;r<H(l,a+4);r++)m[r+f*e+p*c]=s?t(n[0]+r*i,n[1]+e*i,n[2]+c*i):o}let g=new Int32Array(l*u*d).fill(-1),_=e.at.length/3,v=e.index.length,y=new Float32Array(8),b=[];for(let r=0;r<d-1;r++)for(let d=0;d<u-1;d++)for(let u=0;u<l-1;u++){let l=u+f*d+p*r,h=0;for(let e=0;e<8;e++)y[e]=m[l+(e&1)+f*(e>>1&1)+p*(e>>2)],y[e]<0&&(h|=1<<e);if(!h||h===255)continue;let _=0,v=0,x=0,S=0;for(let e=0;e<12;e++){let t=as[e][0],n=as[e][1];if(y[t]<0==y[n]<0)continue;let r=y[t]/(y[t]-y[n]);_+=K(t&1,n&1,r),v+=K(t>>1&1,n>>1&1,r),x+=K(t>>2,n>>2,r),S++}if(_=n[0]+(u+_/S)*i,v=n[1]+(d+v/S)*i,x=n[2]+(r+x/S)*i,o&&o(_,v,x))continue;let C=c&&!u;C&&(_=0);let w=y[1]+y[3]+y[5]+y[7]-y[0]-y[2]-y[4]-y[6],T=y[2]+y[3]+y[6]+y[7]-y[0]-y[1]-y[4]-y[5],E=y[4]+y[5]+y[6]+y[7]-y[0]-y[1]-y[2]-y[3],ee=W(w*w+T*T+E*E)||1,D=la(t(_,v,x),-i,i)/ee;C||(_-=w*D),v-=T*D,x-=E*D;let te=oo(t,_,v,x,s);g[l]=uo(e,_,v,x,C?0:te[0],te[1],te[2],a(_,v,x,te)),b.push(C)}let x=(t,n,r,i,a)=>{t<0||n<0||r<0||i<0||(a?e.index.push(t,r,n,t,i,r):e.index.push(t,n,r,t,r,i))};for(let e=1;e<d-1;e++)for(let t=1;t<u-1;t++)for(let n=1;n<l-1;n++){let r=n+f*t+p*e,i=m[r]<0;i!==m[r+1]<0&&x(g[r-f-p],g[r-p],g[r],g[r-f],!i),i!==m[r+f]<0&&x(g[r-1-p],g[r-1],g[r],g[r-p],!i),i!==m[r+p]<0&&x(g[r-1-f],g[r-f],g[r],g[r-1],!i)}if(!c)return;let S=b.map((t,n)=>{let r=(_+n)*3;return t?_+n:uo(e,-e.at[r],e.at[r+1],e.at[r+2],-e.normal[r],e.normal[r+1],e.normal[r+2],[e.color[r],e.color[r+1],e.color[r+2]])});for(let t=v,n=e.index.length;t<n;t+=3)e.index.push(S[e.index[t]-_],S[e.index[t+2]-_],S[e.index[t+1]-_])}function X(e,t,n){let r=t.length,i=t[0].length,a=new Float64Array(r*i*3),o=0;for(let e of t)for(let t of e)a[o]=t[0],a[o+1]=t[1],a[o+2]=t[2],o+=3;cs(e,a,r,i,n)}var ss=[];function cs(e,t,n,r,{closed:i=!0,flip:a=!1,paint:o,split:s=ss,lean:c}){let l=new Float64Array(n*r*3),u=i?r:r-1,d=a?-1:1;for(let e=0;e<n-1;e++)for(let n=0;n<u;n++){let i=(e*r+n)*3,a=(e*r+(n+1)%r)*3,o=a+r*3,s=i+r*3,c=t[o]-t[i],u=t[o+1]-t[i+1],f=t[o+2]-t[i+2],p=t[s]-t[a],m=t[s+1]-t[a+1],h=t[s+2]-t[a+2],g=(u*h-f*m)*d,_=(f*p-c*h)*d,v=(c*m-u*p)*d;l[i]+=g,l[i+1]+=_,l[i+2]+=v,l[a]+=g,l[a+1]+=_,l[a+2]+=v,l[o]+=g,l[o+1]+=_,l[o+2]+=v,l[s]+=g,l[s+1]+=_,l[s+2]+=v}for(let e=0;e<=n-1;e+=U(1,n-1)){let n=e*r*3,i=n+(r>>1)*3;if(V(t[n]-t[i])+V(t[n+1]-t[i+1])+V(t[n+2]-t[i+2])>2e-5)continue;let a=0,o=0,s=0;for(let e=n;e<n+r*3;e+=3)a+=l[e],o+=l[e+1],s+=l[e+2];for(let e=n;e<n+r*3;e+=3)l[e]=a,l[e+1]=o,l[e+2]=s}let f,p=(n,i)=>{let a=e.at.length/3;for(let a=0;a<r;a++){let s=(n*r+a)*3,u=c&&c(n,a),d=u?u[0]:l[s],f=u?u[1]:l[s+1],p=u?u[2]:l[s+2],m=W(d*d+f*f+p*p)||1;uo(e,t[s],t[s+1],t[s+2],d/m,f/m,p/m,o(n,a,i))}return a};for(let t=0;t<n;t++){let n=p(t,0);if(t)for(let t=0;t<u;t++){let i=f+t,o=f+(t+1)%r,s=n+(t+1)%r,c=n+t;a?e.index.push(i,s,o,i,c,s):e.index.push(i,o,s,i,s,c)}f=s.includes(t)?p(t,1):n}}var ls=e=>new re(e.map(e=>new D(...e)));function us(e,t,{size:n,out:r,around:i=12,steps:a=12,groove:o=0,lines:s=2,paint:c}){let l=ls(t),u=a+1,d=new Float64Array(u*i*3),f=new Float64Array(u*3),p=new Float64Array(u),m=new D,h=new D,g=new D;for(let e=0;e<u;e++){let t=e/a,n=p[e]=o?t-.55*R(2*B*t)/(2*B):t;l.getPoint(n,m),f[e*3]=m.x,f[e*3+1]=m.y,f[e*3+2]=m.z}let _=new Float64Array(i),v=new Float64Array(i),y=new Float64Array(i);for(let e=0;e<i;e++){let t=o?e<i-2?-B/2+B*K(e/(i-3),.5-.5*z(B*e/(i-3)),.4):B*(e===i-2?.8:1.2):2*B*e/i;_[e]=R(t),v[e]=z(t),y[e]=v[e]*(1+(v[e]>0?o*(z(_[e]*B*s)-1)*.5:0))}let b=0;for(let e=0;e<u;e++){let t=U(0,e-1)*3,o=H(a,e+1)*3;m.set(f[e*3],f[e*3+1],f[e*3+2]),h.set(f[o]-f[t],f[o+1]-f[t+1],f[o+2]-f[t+2]).normalize();let s=r(m,p[e]);g.set(s[0],s[1],s[2]),g.addScaledVector(h,-g.dot(h)).normalize();let c=g.y*h.z-g.z*h.y,l=g.z*h.x-g.x*h.z,u=g.x*h.y-g.y*h.x,[v,x]=n(p[e]);for(let e=0;e<i;e++){let t=v*_[e],n=x*y[e];d[b++]=m.x+c*t+g.x*n,d[b++]=m.y+l*t+g.y*n,d[b++]=m.z+u*t+g.z*n}}cs(e,d,u,i,{paint:(e,t)=>c(p[e],_[t],v[t]),flip:!0})}function ds(e,t,n,r,{steps:i=16,across:a=5,thick:o=.016,puff:s=0,paint:c,flip:l=!1,ends:u=!0}){let d=ls(n),f=ls(r),p=[];for(let e=0;e<=i;e++){let n=e/i,r=d.getPoint(n),c=f.getPoint(n),l=[];for(let n=0;n<=a;n++){let d=n===0?0:n===a?1:K(.05,.95,(n-1)/(a-2)),f=n===0||n===a||u&&(e===0||e===i),p=so(t,[K(r.x,c.x,d),K(r.y,c.y,d),K(r.z,c.z,d)],f?-.004:o+s*R(B*d));l.push(p.at)}p.push(l)}X(e,p,{closed:!1,flip:l,paint:(e,t)=>c(e/i,t/a)})}function ec(e,t,n,r,{around:i=18,paint:a,split:o,squash:s=1,face:c}={}){let l=new D(n[0]-t[0],n[1]-t[1],n[2]-t[2]).normalize(),u=new D(...c||(V(l.y)>.9?[0,0,1]:[0,1,0])).cross(l).normalize(),d=new D().crossVectors(u,l);X(e,r.map(([e,n])=>Array.from({length:i},(r,a)=>{let o=2*B*a/i,c=e*R(o),f=e*z(o)*s;return[t[0]+u.x*c+d.x*f+l.x*n,t[1]+u.y*c+d.y*f+l.y*n,t[2]+u.z*c+d.z*f+l.z*n]})),{paint:a,split:o,flip:r[0][1]>r.at(-1)[1]})}var{sin:Z,cos:Q,PI:tc,abs:nc,min:rc,max:ic,sqrt:ac}=Math,oc=(...e)=>new D(...e),sc=new x({color:0xffffff,vertexColors:!0,roughness:.78}),cc=new x({color:0xffffff,vertexColors:!0,roughness:.16}),lc=J(2167837),uc=J(0xfff6ea),dc=J(0xe8707a);function el(e,t,n,r){let[i,a]=io(t.filter(e=>!e[6]),n*2.2);os(e,ro(t),i,a,n,{fine:.005,paint:r})}var tl=(e,t)=>(n,r,i,a)=>q(e,t,.3+.7*G(a[1]*.55+a[2]*.45,-.75,.35));function nl(e,t,n){let r=J(t.skin),i=J(t.blush),[a,o,s]=t.blushAt,{at:c,size:l}=t.nose;is(e,n,{cols:60,rows:44,paint:(e,t,n,c)=>{let l=Math.exp(-(((nc(e)-a)/.05)**2+((t-o)/.04)**2+((n-s)/.09)**2));return Y(q(r,i,.72*G(l,.3,.8)),1-.2*G(-c[1],.4,1))}});let u=q(r,i,.2);el(e,[to(c,l)],l[0]*.35,(e,t,n,r)=>Y(u,1-.16*G(-r[1],.3,1)))}function rl(e,t,{y:n,w:r,smile:i=.011,big:a=1,lip:o},{open:s=0,round:c=0}){let l=J(o),u=r*K(1,.68,c)-.004*s,d=.0015+a*(.007*s+.016*c),f=.0025+a*(.045*s+.024*c),p=i*(1-.75*ic(s*.6,c)),m=(e,r,i)=>{let a=2*tc*e/32,o=Q(a),s=Z(a),c=o*(u+r),l=s>0?1-.2*Math.exp(-((c/.012)**2)):1,m=n+p*(o*o-.4)+s*((s>0?d:f)+r*l*(s>0?1.1:.85));return[c,m,co(t,c,m)+i]},h=(e,t)=>Array.from({length:32},(n,r)=>m(r,e,t)),g=h(0,.003),_=n+(d-f)/2-p*.1,v=e=>g.map(n=>{let r=n[0]*e,i=K(_,n[1],e);return[r,i,co(t,r,i)+.0025]});X(e,[v(0),v(.4),v(.75),g,h(.002,.0075),h(.0062,.0085),h(.0105,.005),h(.0125,-.003)],{flip:!0,split:[3],paint:(e,t,n)=>e<3||e===3&&!n?lc:Y(l,e===3?.7:e>6?.85:1)});let y=rc(1,s+.4*c);X(e,[0,.5,1].map(e=>Array.from({length:18},(r,i)=>{let a=2*tc*i/18,o=u*.62*e*Q(a),s=n-f*.98+f*.5*y*(1+e*Z(a))*.98;return[o,s,co(t,o,s)+K(-.006,.0052-.0022*e*e,G(y,0,.3))]})),{flip:!0,paint:()=>dc})}function il(e,{color:t,at:n,lift:r,size:i,z:a},o){let s=J(t);for(let t of[-1,1])us(e,n.map(([e,n],i)=>[t*e,n+r[i]*o,a(e)+.018*o]),{out:e=>[e.x,.2,1],around:10,steps:16,paint:()=>s,size:e=>{let t=ac(ic(4e-4,1-nc(2*e-1)**2.6))*K(1.15,.9,e);return[i*t,i*.76*t]}})}function al(e,t,n){let r=(e,r=0)=>{let i=lo();return rl(i,n,t.mouth,e),il(i,t.brows,r),i},i=r({});return es(e,i,sc,{morphs:[r({open:1}),r({round:1}),r({},1)].map(e=>ns(i,e))}).morphTargetInfluences}function ol(e,{skin:t,blush:n,eye:{at:[r,i,a],size:o,yaw:s=.2,lash:c=!0}}){let l=lo(),u=lo(),d=(e,t=1,n=0,r=0)=>Array.from({length:26},(i,a)=>{let o=2*tc*a/26;return oc(t*Z(e)*Z(o),t*Z(e)*Q(o),t*Q(e)).applyEuler(new b(-r,n,0)).toArray()});X(l,[0,.3,.5,.53,1,1.35,1.75].map(e=>d(e)),{split:[2],paint:(e,t,n)=>e<2||e===2&&!n?lc:uc});for(let[e,t,n]of[[-.17,.2,.135],[.2,-.17,.06]])X(l,[0,n*.7,n].map((n,r)=>d(n,1.03-.012*r,e,t)),{paint:()=>[1.7,1.65,1.55]});let f=(e,t)=>Array.from({length:19},(n,r)=>{let i=K(-1.5,1.5,r/18);return[e*Z(i),e*Q(i)*Z(t),e*Q(i)*Q(t)]}),p=Y(q(J(t),J(n),.2),.95);X(u,[[1.02,0],[1.09,0],[1.1,.2],[1.1,.7],[1.1,1.3],[1.08,1.9],[1,2.5]].map(([e,t])=>f(e,t)),{closed:!1,paint:e=>e<1?Y(p,.7):p});let m=[-1.35,-.9,-.45,0,.45,.9,1.3].map(e=>[1.1*Z(e),0,1.1*Q(e)]);c&&m.push([1.38,.12,.12]);let h=[-1,1].map(t=>{let n=new ee;n.position.set(t*r,i,a),n.rotation.y=t*s,n.scale.set(...o),e.add(n);let d=new ee,f=new ee;n.add(d,f),es(d,l,cc);let p={...u,at:[...u.at],normal:[...u.normal],color:[...u.color],index:[...u.index]},h=c?.085:.066;return us(p,m.map(([e,n,r])=>[t*e,n,r]),{size:e=>{let t=h*(1-.75*e**6)*rc(1,.3+4*e);return[t,t]},out:()=>[0,0,1],around:6,steps:16,paint:()=>lc}),es(f,p,sc),{turning:d,lid:f}});return(e,t=0,n=0)=>h.forEach(({turning:r,lid:i})=>{r.visible=e>.02,r.rotation.set(-n,t,0),i.rotation.x=K(.95,-.78,e)})}function sl(e,t,n=.0115){let r=lo();return os(r,ro([no([0,.07,0],[0,-.02,0],.043,.046),to([0,-.055,0],[.063,.064,.042],{blend:.03}),...[.045,.0155,-.0145,-.043].map((e,t)=>no([e,-.085,0],[e*1.06,[-.138,-.15,-.146,-.128][t],.022],.0225,.0205,{blend:.004})),no([.045,-.03,.012],[.078,-.082,.024],.025,.022,{blend:.02})]),[-.1,-.2,-.075],[.13,.085,.085],n,{fine:.004,hide:(e,t)=>t>.066,paint:(n,r,i,a)=>Y(q(e,t,.3*G(-r,.1,.17)),1-.12*G(-a[1],.2,1))}),r}function cl(e,t,n){let r=oc(...t).negate().normalize(),i=oc(...n);return i.addScaledVector(r,-i.dot(r)).normalize(),new v().makeBasis(new D().crossVectors(r,i),r,i).setPosition(...e)}var ll=.93,ul;function dl(){if(ul)return ul;let e=it(77),t=new Uint8Array(262144),n=(t,n=t)=>{let r=Float32Array.from({length:t*n},e),i=t/256,a=n/256;return(e,o)=>{let s=e*i,c=o*a,l=Math.floor(s),u=Math.floor(c),d=s-l,f=c-u,p=d*d*(3-2*d),m=f*f*(3-2*f),h=(e,i)=>r[i%n*t+e%t];return(h(l,u)*(1-p)+h(l+1,u)*p)*(1-m)+(h(l,u+1)*(1-p)+h(l+1,u+1)*p)*m}},i=[4,8,16,32,64,128].map(e=>n(e)),a=n(32,4),o=n(128,32);for(let n=0,r=0;n<256;n++)for(let s=0;s<256;s++,r+=4)t[r]=255*(.35*i[4](s,n)+.35*i[5](s,n)+.3*e()),t[r+1]=255*(.42*i[0](s,n)+.27*i[1](s,n)+.17*i[2](s,n)+.09*i[3](s,n)+.05*i[4](s,n)),t[r+2]=255*(.6*a(s,n)+.4*o(s,n)),t[r+3]=255*(.5*i[2](s,n)+.3*i[3](s,n)+.2*i[4](s,n));let s=new _(t,256,256);return s.wrapS=s.wrapT=f,s.magFilter=l,s.minFilter=r,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,ul=s}var eu=`
  vec3 surfSize=vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz)),surfFrom=vec3(0.);
  #ifdef USE_BATCHING
  surfSize*=vec3(length(batchingMatrix[0].xyz),length(batchingMatrix[1].xyz),length(batchingMatrix[2].xyz));
  #endif
  #ifdef USE_INSTANCING
  surfSize*=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
  surfFrom=instanceMatrix[3].xyz;
  #endif
  surfPos=position*surfSize+surfFrom;
  surfNormal=normal/max(surfSize,vec3(1e-4));
`,tu=({open:e,at:t})=>`
  #if defined(STANDARD) && !defined(FLAT_SHADED)
  // Too far away to see a grain: the plain finish.
  float surfFar=smoothstep(7.,13.,vViewPosition.z);
  bool rough=roughness>.79,metal=metalness>.2,textile=abs(roughness-${ll.toFixed(2)})<.004;
  #ifdef USE_MAP
  // Floors, rugs and wallpaper have a grain in their picture. Only snow and cloth get more.
  if(surfFar<1. && (textile || (rough && ${e}>.5))){
  #else
  if(surfFar<1.){
  #endif
    vec3 side=abs(surfNormal),ink=diffuseColor.rgb;
    vec2 q=side.y>max(side.x,side.z)?surfPos.xz:side.x>side.z?surfPos.zy:surfPos.xy;
    #ifdef USE_MAP
    float bare=.45;bool woody=false;
    #else
    float bare=1.;bool woody=!metal && !textile && roughness>.4 && ink.b*1.25<ink.g && ink.g<ink.r*.62 && ink.g>ink.r*.14 && ink.r<.45;
    #endif
    float white=metal || !rough?0.:smoothstep(.38,.62,min(ink.r,min(ink.g,ink.b)))*(${e});
    float lift=0.;
    vec4 a=mix(texture2D(surfNoise,metal?q.yx*vec2(5.,.6):woody?q.yx*vec2(1.9,.5):q*1.6),vec4(.5),surfFar);
    float line=a.b,grain=a.r;
    if(metal)roughnessFactor*=.72+.56*line;
    else if(textile){
      // Threads over and under, as long as they are wider than a pixel.
      vec2 t=q*560.;
      float seen=clamp(1.6-vViewPosition.z*.34,0.,1.),weave=sin(t.x)*sin(t.y)*seen;
      lift=.22+.5*weave;
      diffuseColor.rgb*=1.+.10*weave;
      diffuseColor.rgb*=.86+.28*grain;
      float rim=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      diffuseColor.rgb+=ink*rim*rim*(1.1+.5*(a.g-.5))*(1.-surfFar);
    }else if(woody){
      diffuseColor.rgb*=.74+.36*line+.16*grain;
      roughnessFactor*=1.12-.24*line;
    }else if(rough){
      diffuseColor.rgb*=mix(1.,mix(.89+.12*a.g+.10*grain,.80+.40*a.g,white),bare);
      lift=mix(.08,.55,white)*bare;
      if(white>.02){
        // A flake flashes while the eye moves past it.
        vec3 p=${t};vec2 cell=floor(q*120.+a.rg*11.);
        float pick=fract(sin(dot(cell,vec2(41.3,289.1))+floor(dot(cameraPosition,vec3(2.3,1.7,1.9)))*1.7)*43758.5453);
        diffuseColor.rgb+=step(.9972,pick)*white*(1.-smoothstep(5.,13.,distance(p,cameraPosition)))*1.3;
      }
    }else roughnessFactor=max(.06,roughnessFactor+(a.g-.5)*.16);
    // The noise leans the surface by itself. Slopes from dFdx cost twice as much, and are
    // garbage at the border of a branch.
    if(lift!=0.)normal=normalize(normal+(vec3(a.r,.7*a.a+.15,1.-a.r)-.5)*lift);
  }
  #endif
`,nu=({open:e,at:t})=>`
  #if defined(STANDARD) && !defined(FLAT_SHADED)
  if(abs(roughness-${ll.toFixed(2)})<.004){
    float rim=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
    diffuseColor.rgb+=diffuseColor.rgb*rim*rim*1.1;
  }
  #ifndef USE_MAP
  else if(roughness>.79 && diffuseColor.r>.38 && ${e}>.5 && vViewPosition.z<14.){
    vec4 a=texture2D(surfNoise,${t}.xz*1.6);
    diffuseColor.rgb*=1.+(a.g-.5)*.4*max(0.,dot(normal,viewMatrix[1].xyz))*smoothstep(14.,9.,vViewPosition.z);
    diffuseColor.rgb+=step(.90,a.r)*step(.66,fract(a.a*9.+dot(cameraPosition,vec3(2.3,1.7,1.9))))*smoothstep(8.,3.,vViewPosition.z)*.5;
  }
  #endif
  #endif
`,ru={puff:0,star:1,spark:2,ring:3,drop:4,bolt:5,paper:6,suck:7,pow:8,tuft:9,lens:10,mark:11,mist:12,print:13,feather:14},iu=`
  attribute vec4 born;    // xyz, birth
  attribute vec4 drift;   // velocity xyz, life
  attribute vec4 kind;    // kind, size, seed, strength
  attribute vec4 tint;    // color, extra
  uniform float uTime;
  varying vec2 vAt;
  varying vec4 vCard;     // kind, age, seed, strength
  varying vec4 vTint;     // color, light on a sheet of paper
  mat2 spin(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
  void main(){
    float t=uTime-born.w,age=t/drift.w;
    if(age<0.||age>=1.||kind.w<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
    vec2 at=position.xy;
    float k=kind.x,size=kind.y,seed=kind.z,extra=tint.w,bias=0.;
    vec3 p=(modelMatrix*vec4(born.xyz,1.)).xyz,v=mat3(modelMatrix)*drift.xyz;
    float ground=modelMatrix[3].y+.03;
    vec4 view;
    vTint=vec4(tint.rgb,1.);
    if(k>13.5)k=6.;
    if(k>12.5){
      vec2 way=normalize(v.xz);
      p.xz+=(way*at.y+vec2(-way.y,way.x)*at.x)*size;
      view=viewMatrix*vec4(p,1.);
      bias=.04;
    }else if(k>11.5){
      p+=v*(1.-exp(-t*2.4))/2.4;
      p.y+=extra*t;
      view=viewMatrix*vec4(p,1.);
      view.xy+=at*size*mix(.3,1.,1.-pow(1.-age,2.));
      bias=size*.5;
    }else if(k<.5){
      float slow=3.4;
      p+=v*(1.-exp(-t*slow))/slow;
      p.y+=extra*t;
      p.y=max(p.y,ground+size*.2);
      view=viewMatrix*vec4(p,1.);
      float grow=mix(.4,1.,1.-pow(1.-age,3.));
      view.xy+=spin(seed*6.283+(seed-.5)*t*1.4)*at*size*grow;
      bias=size*.8;
    }else if(k>8.5&&k<9.5){
      // Hair weighs nothing: the air stops it at once, then it sways and sinks.
      p+=v*(1.-exp(-t*2.6))/2.6;
      p.y+=extra*max(0.,t-.35);
      p.xz+=vec2(sin(t*1.9+seed*30.),cos(t*1.5+seed*17.))*.09*min(t,1.);
      p.y=max(p.y,ground+size*.4);
      view=viewMatrix*vec4(p,1.);
      float lean=seed*37.+.8*sin(t*1.7+seed*9.);
      view.xy+=spin(lean)*at*size*smoothstep(0.,.05,age);
      vTint.w=lean;
      bias=size;
    }else if(k<1.5||k>9.5&&k<10.5){
      p+=v*(1.-exp(-t*2.2))/2.2;
      p.y-=extra*t*t;
      view=viewMatrix*vec4(p,1.);
      float beat=k<1.5?sin(3.1416*pow(age,.6))*(.75+.25*sin(t*31.+seed*40.)):1.;
      view.xy+=spin(k<1.5?(seed-.5)*.7:0.)*at*size*beat;
      bias=size*.5;
    }else if(k<2.5){
      p+=v*t;
      p.y-=.5*extra*t*t;
      v.y-=extra*t;
      // One bounce on the ground.
      if(p.y<ground){p.y=ground+(ground-p.y)*.4;v.y*=-.4;}
      view=viewMatrix*vec4(p,1.);
      vec3 run=mat3(viewMatrix)*v;
      float fast=length(run.xy);
      vec2 along=run.xy/max(fast,.001);
      view.xy+=along*at.x*size*(1.+fast*.5)+vec2(-along.y,along.x)*at.y*size*.34*(1.-age);
      bias=.03;
    }else if(k<3.5){
      float r=size*(1.-pow(1.-age,2.6));
      p.xz+=at*r;
      view=viewMatrix*vec4(p,1.);
      bias=.02;
    }else if(k<4.5){
      p+=v*t;
      p.y-=.5*extra*t*t;
      float lying=step(p.y,ground+size*.4);
      p.y=max(p.y,ground+size*.4);
      view=viewMatrix*vec4(p,1.);
      view.xy+=spin(seed*6.283)*at*size*mix(1.,.8,lying)*(1.-smoothstep(.7,1.,age));
      bias=size;
    }else if(k<5.5){
      vec4 a=viewMatrix*vec4(p,1.),b=viewMatrix*vec4(p+v,1.);
      view=mix(a,b,at.x*.5+.5);
      vec2 across=normalize(vec2(a.y-b.y,b.x-a.x)+1e-5);
      view.xy+=across*at.y*size;
      bias=.1;
    }else if(k<6.5){
      p+=v*(1.-exp(-t*1.9))/1.9;
      p.y-=extra*t;
      float low=1.-smoothstep(0.,.12,p.y-ground);
      p.y=max(p.y,ground);
      p.xz+=vec2(sin(t*3.1+seed*30.),cos(t*2.7+seed*17.))*.09*(1.-low);
      float a=seed*6.283+t*(2.+3.*seed)*(1.-low),b=(sin(t*4.3+seed*50.)*1.1)*(1.-low)+1.5708*low;
      vec3 u=vec3(cos(a),0.,sin(a)),w=vec3(-sin(a)*sin(b),cos(b),cos(a)*sin(b));
      p+=(u*at.x*.72+w*at.y)*size*(1.-smoothstep(.85,1.,age));
      vTint.w=.62+.38*abs(cross(u,w).y);
      view=viewMatrix*vec4(p,1.);
      bias=.03;
    }else if(k<7.5){
      // It lifts off slowly, circles the way in and ends inside.
      vec3 goal=(modelMatrix*vec4(drift.xyz,1.)).xyz;
      float go=age*age*(1.4-.4*age);
      vec3 way=normalize(goal-p),side=normalize(cross(way,vec3(0.,1.,0.)));
      float turn=seed*6.283+age*9.,wide=.52*(1.-go)*smoothstep(0.,.25,age);
      p=mix(p,goal,go);
      p+=(side*cos(turn)+vec3(0.,1.,0.)*sin(turn)*.7)*wide;
      p.y=max(p.y,ground);
      view=viewMatrix*vec4(p,1.);
      vec2 lean=spin(turn*1.3)*at;
      view.xy+=lean*vec2(1.,mix(1.,.62,extra))*size*(1.-.75*go);
      bias=size;
    }else if(k>10.5){
      p.y+=v.y*sin(min(1.,age*1.6)*3.1416)+.02;
      view=viewMatrix*vec4(p,1.);
      view.xy+=spin((seed-.5)*.7)*at*size*smoothstep(0.,.08,age)*(1.-smoothstep(.85,1.,age));
      bias=size*2.;
    }else{
      p+=v*t;
      view=viewMatrix*vec4(p,1.);
      float pop=age<.22?1.25*sin(age/.22*1.5708):mix(1.25,.92,smoothstep(.22,.5,age));
      view.xy+=spin((seed-.5)*.9)*at*size*pop;
      bias=size*1.2;
    }
    vAt=at;
    vCard=vec4(kind.x,age,seed,kind.w);
    gl_Position=projectionMatrix*view;
    // Draw a cloud a little nearer than it is, so the ground does not slice it.
    vec4 near=projectionMatrix*vec4(view.xy,min(view.z+bias,-.2),1.);
    gl_Position.z=near.z/near.w*gl_Position.w;
  }
`,au=`
  uniform float uTime;
  varying vec2 vAt;
  varying vec4 vCard;
  varying vec4 vTint;
  float hash(float n){return fract(sin(n*91.345)*47453.5453);}
  float jag(float x,float s){float i=floor(x),f=fract(x);return mix(hash(i+s),hash(i+1.+s),f)*2.-1.;}
  // Premultiplied: cover hides what is behind, glow only adds light.
  void finish(vec3 color,float cover,float glow){
    if(cover+glow<.004)discard;
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
    gl_FragColor=vec4(gl_FragColor.rgb*(cover+glow),cover);
  }
  void main(){
    float k=vCard.x,age=vCard.y,seed=vCard.z,much=vCard.w;
    vec3 color=vTint.rgb;
    float r=length(vAt),a=atan(vAt.y,vAt.x);
    if(k>13.5){
      // Curved, wider at the foot, with a quill and a frayed rim.
      vec2 q=vec2(vAt.x+.30*vAt.y*vAt.y*(seed>.5?1.:-1.),vAt.y);
      float wide=.50*sqrt(max(0.,1.-q.y*q.y))*(1.-.30*q.y)*(1.-.10*step(.55,fract(q.y*4.+abs(q.x)*3.+seed*7.)));
      float body=1.-smoothstep(wide-.14,wide,abs(q.x));
      float quill=1.-smoothstep(.03,.09,abs(q.x));
      finish(color*vTint.w*(1.-.16*quill),max(body*.94,quill*step(abs(q.y),.96)*.8)*much*(1.-smoothstep(.9,1.,age)),0.);
    }else if(k>12.5){
      // One pad and four toes.
      vec2 q=vec2(abs(vAt.x),vAt.y);
      float d=length((q-vec2(0.,-.30))*vec2(.92,1.15))-.40;
      d=min(d,min(length((q-vec2(.24,.56))*vec2(1.2,1.))-.20,length((q-vec2(.62,.22))*vec2(1.2,1.))-.19));
      float soft=max(fwidth(d)*1.2,.05);
      finish(color,(1.-smoothstep(-soft,soft,d))*much*(1.-smoothstep(.55,1.,age)),0.);
    }else if(k>11.5){
      float body=max(0.,1.-r);
      finish(color,body*body*(1.8-.8*body)*much*smoothstep(0.,.14,age)*(1.-age)*(1.-age),0.);
    }else if(k<.5){
      // A few round lobes, lit from above, blue underneath. A hole opens as it ages.
      float lobes=floor(3.+seed*2.99);
      float rim=.7+.2*sqrt(abs(sin(a*lobes*.5+seed*20.)))+.05*sin(a*2.-seed*9.);
      // It thins out from one side, so that it never looks like a ring.
      float hole=age*age*1.05-.12,away=length(vAt-.42*vec2(cos(seed*40.),sin(seed*40.)));
      float cover=(1.-smoothstep(rim-.38,rim,r))*smoothstep(hole-.4,hole+.1,away);
      cover*=much*(1.-smoothstep(.5,1.,age))*smoothstep(0.,.06,age);
      float turn=seed*6.283+(seed-.5)*age;
      float up=vAt.x*sin(turn)+vAt.y*cos(turn);
      finish(mix(color*vec3(.5,.56,.8),color,smoothstep(-.6,.35,up)),cover,0.);
    }else if(k<1.5){
      vec2 q=abs(vAt);
      float star=smoothstep(0.,.5,1.-pow(q.x,.55)-pow(q.y,.55));
      float halo=exp(-r*r*9.)*.3*(1.-smoothstep(.7,1.,r));
      float cover=(star+halo)*much;
      finish(mix(color,vec3(1.),star*.45),cover*.9,cover*.6);
    }else if(k<2.5){
      float along=vAt.x*.5+.5;
      float cover=(1.-smoothstep(.15,1.,abs(vAt.y)))*smoothstep(0.,.7,along)*(1.-smoothstep(.86,1.,along));
      cover*=much*(1.-age*age);
      finish(mix(color,vec3(1.,.97,.85),smoothstep(.5,.95,along)*(1.-age)),cover,cover*.6);
    }else if(k<3.5){
      float wide=mix(.26,.05,age),fade=(1.-age*age)*(1.-age)*much;
      float line=smoothstep(1.-wide,1.-wide*.35,r)*(1.-smoothstep(1.-wide*.3,1.,r));
      float veil=smoothstep(.45,.97,r)*step(r,.97)*.2;
      finish(mix(color,vec3(1.),line*line*.25),min(1.,line*1.05+veil)*fade,line*fade*.3);
    }else if(k<4.5){
      float rim=.84+.06*sin(a*3.+seed*30.);
      float up=vAt.y*.6+vAt.x*.3;
      finish(mix(color*vec3(.55,.62,.85),color,smoothstep(-.4,.3,up)),(1.-smoothstep(rim-.2,rim,r))*much,0.);
    }else if(k<5.5){
      float x=vAt.x*.5+.5,frame=floor(uTime*24.)+seed*70.;
      float ends=smoothstep(0.,.18,x)*smoothstep(1.,.82,x);
      float path=(jag(x*6.,frame)*.6+jag(x*15.,frame+9.)*.28)*ends;
      float gap=abs(vAt.y-path);
      float core=1.-smoothstep(.02,.1,gap),halo=exp(-gap*7.)*.55*(1.-smoothstep(.75,1.,abs(vAt.y)));
      float on=step(.28,hash(frame*1.7))*much*(1.-smoothstep(.7,1.,age));
      finish(mix(color,vec3(1.),core*.8),core*on,halo*on);
    }else if(k<6.5){
      vec2 q=abs(vAt);
      float text=step(.55,fract(vAt.y*4.5+.2))*step(q.x,.72)*step(q.y,.8)*step(vAt.x,.72-.5*hash(floor(vAt.y*4.5+.2)+seed*20.));
      finish(color*vTint.w*(1.-.38*text),much*(1.-smoothstep(.9,1.,age)),0.);
    }else if(k<7.5){
      float rim=.86+.05*sin(a*4.+seed*30.);
      finish(mix(color*vec3(.6,.66,.9),color,smoothstep(-.4,.3,vAt.y)),(1.-smoothstep(rim-.3,rim,r))*much*smoothstep(0.,.1,age),0.);
    }else if(k<8.5){
      float spike=abs(fract(a/6.2832*9.+seed)*2.-1.);
      float edge=mix(.5,.98,pow(spike,1.3)*(.8+.2*sin(floor(a/6.2832*9.+seed)*7.)));
      float on=much*(1.-smoothstep(.55,1.,age));
      float inside=1.-smoothstep(edge-.03,edge,r),heart=1.-smoothstep(edge*.62-.03,edge*.62,r);
      finish(mix(color,vec3(1.,.98,.9),heart),inside*on,inside*on*.25);
    }else if(k<9.5){
      // Two of three are a ball of down, the third one is a few curled hairs. The
      // moon catches the ends, so that black hair shows on a dark street too.
      float cover,tip;
      if(fract(seed*7.31)<.58){
        float turn=a+(seed-.3)*2.2*r;
        float hair=.5+.3*sin(turn*13.+seed*40.+2.*sin(turn*4.))+.2*sin(turn*23.-seed*25.);
        float body=1.-smoothstep(.12,.74+.08*sin(a*2.+seed*20.),r);
        cover=min(1.,body*1.25+.5*hair*(1.-smoothstep(.5,.98,r)));
        tip=smoothstep(.1,.75,r);
      }else{
        cover=0.;
        float x=vAt.x*.5+.5;
        for(int i=0;i<5;i++){
          float f=float(i),h=hash(f+seed*9.);
          float y=vAt.y+.42-(1.5+.5*h)*x*(1.-x*.72)*(.8+.1*f)-(f-2.)*.09*x;
          cover=max(cover,(1.-smoothstep(.02,.13-.05*x,abs(y)))*smoothstep(.0,.12,x)*(1.-smoothstep(.62+.3*h,.98,x)));
        }
        tip=smoothstep(.2,.9,x);
      }
      float up=vAt.x*sin(vTint.w)+vAt.y*cos(vTint.w);
      float moon=tip*(.35+.65*smoothstep(-.5,.6,up));
      vec3 lit=mix(color*1.2+vec3(.014,.014,.022),color*.6+vec3(.27,.32,.55),moon*.7);
      finish(lit,cover*much*(1.-smoothstep(.72,1.,age)),0.);
    }else if(k>10.5){
      vec2 q=vAt;
      float bar=length(vec2(q.x*(1.7-q.y*.5),max(abs(q.y-.25)-.42,0.)))-.17,dot_=length(q-vec2(0.,-.66))-.17;
      float d=min(bar,dot_);
      finish(mix(vec3(.05,.02,.08),color,1.-smoothstep(-.02,.02,d)),1.-smoothstep(.08,.12,d),0.);
    }else{
      float glow=pow(max(0.,1.-r),2.)*much*sin(3.1416*pow(age,.5));
      finish(color,0.,glow);
    }
  }
`,ou=`
  attribute vec4 born;    // xyz, birth
  attribute vec4 drift;   // velocity xyz, life
  attribute vec4 kind;    // drag, size, pull to the ground, strength
  attribute vec4 tint;    // color, how much of the size it has at birth
  uniform float uTime;
  varying vec2 vAt;
  varying vec4 vTint;
  void main(){
    float t=max(uTime-born.w,0.),life=max(drift.w,.01),age=clamp(t/life,0.,1.);
    float on=step(born.w,uTime)*(1.-step(1.,age));
    vec3 p=born.xyz+drift.xyz*((1.-exp(-t*kind.x))/kind.x);
    p.y=max(p.y-.5*kind.z*t*t,.02);
    vec4 view=viewMatrix*(modelMatrix*vec4(p,1.));
    view.xy+=position.xy*(kind.y*mix(tint.w,1.,age*(2.-age))*on);
    vAt=position.xy;
    vTint=vec4(tint.rgb,kind.w*on*(1.-age*age));
    gl_Position=projectionMatrix*view;
  }
`,su=`
  varying vec2 vAt;
  varying vec4 vTint;
  void main(){
    float cover=vTint.a*(1.-smoothstep(.45,1.,length(vAt)));
    gl_FragColor=vec4(vTint.rgb,1.);
    #include <colorspace_fragment>
    gl_FragColor=vec4(gl_FragColor.rgb*cover,cover);
  }
`,cu=Object.fromEntries(Object.entries({puff:[3.4,e=>-e*.5,.8,.8,.4],star:[2.2,e=>e*2,.4,1,.6],spark:[.4,e=>e,.5,1,1],drop:[.05,e=>e,.8,1,1],paper:[1.9,()=>.5,.6,1,1],suck:[.05,()=>0,.6,1,1],pow:[1,()=>0,.7,.7,.5],tuft:[2.6,()=>.2,.6,.8,.6],lens:[2.2,()=>0,.7,.35,.8],mark:[1.5,()=>0,.5,1,1],mist:[2.4,e=>-e*.5,.9,.6,.3],feather:[1.9,()=>.5,.6,1,1]}).map(([e,t])=>[ru[e],t])),lu=!1;function uu(e=!0){lu=e}var du=()=>lu,$=16;function ed(t,r=`cards`){let i=lu,a=new Float32Array(t*$),o=new C(a,$).setUsage(n),s=new m;s.setAttribute(`position`,new e(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),s.setIndex([0,1,2,0,2,3]);for(let[e,t]of[`born`,`drift`,`kind`,`tint`].entries())s.setAttribute(t,new E(o,4,e*4));s.instanceCount=0;let c={uTime:{value:0}},l=new h(s,new ne({vertexShader:i?ou:iu,fragmentShader:i?su:au,uniforms:c,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,toneMapped:!1,blending:5,blendSrc:201,blendDst:205}));Object.assign(l,{name:r,frustumCulled:!1,renderOrder:4,visible:!1});let u=new d,f={start:0,count:0},p=0,g=0,_=0,v=1,y=()=>(v=v*16807%0x7fffffff)/0x7fffffff;function b(){p=g=_=s.instanceCount=0,l.visible=!1}return{mesh:l,card:function(e,n,r,c,d,m,h,v,b,x,S=1,C=0,w=0){let T=g*$,E=i&&cu[e];if(!i||E){if(u.setHex(x),a[T]=n,a[T+1]=r,a[T+2]=c,a[T+3]=p+w,a[T+4]=d,a[T+5]=m,a[T+6]=h,a[T+7]=v,a[T+8]=e,a[T+9]=b,a[T+10]=y(),a[T+11]=S,a[T+12]=u.r,a[T+13]=u.g,a[T+14]=u.b,a[T+15]=C,E&&(e===ru.suck&&(a[T+4]=(d-n)/v,a[T+5]=(m-r)/v,a[T+6]=(h-c)/v),a[T+8]=E[0],a[T+9]=b*E[2],a[T+10]=E[1](C),a[T+11]=S*E[3],a[T+15]=E[4]),o.updateRanges.length){let e=Math.max(f.start+f.count,T+$);f.start=Math.min(f.start,T),f.count=e-f.start}else f.start=T,f.count=$,o.updateRanges.push(f);o.needsUpdate=!0,g=(g+1)%t,s.instanceCount=Math.max(s.instanceCount,g||t),_=Math.max(_,p+w+v),l.visible=!0}},step:function(e){l.visible&&(p+=e,c.uTime.value=p,p>=_&&b())},reset:b,random:y}}export{ar as $,q as A,rn as At,ia as B,la as C,tt as Ct,K as D,k as Dt,ro as E,nn as Et,us as F,ie as Ft,j as G,er as H,J as I,oe as It,si as J,sr as K,ec as L,so as M,ce as Mt,Y as N,tn as Nt,no as O,it as Ot,os as P,de as Pt,nr as Q,sa as R,es as S,at as St,G as T,cn as Tt,ir as U,rr as V,cr as W,di as X,ti as Y,tr as Z,sc as _,ue as _t,dl as a,ai as at,to as b,le as bt,eu as c,ni as ct,nl as d,ci as dt,ui as et,ol as f,se as ft,el as g,ut as gt,cl as h,nt as ht,uu as i,A as it,ds as j,an as jt,X as k,en as kt,ll as l,dr as lt,tl as m,on as mt,du as n,li as nt,tu as o,ii as ot,cc as p,un as pt,or as q,ru as r,M as rt,nu as s,ri as st,ed as t,ei as tt,al as u,oi as ut,sl as v,et as vt,lo as w,dt as wt,da as x,rt as xt,rs as y,O as yt,aa as z};