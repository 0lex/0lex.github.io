import{d as e,o as t,t as n}from"./sunspot-BkfB7QTS.js";import{c as r,l as i,o as a,s as o}from"./workshop-D8m7qDYb.js";import{B as s,D as c,Dt as l,E as u,Ft as d,G as f,J as p,M as m,N as h,O as g,Pt as _,Q as v,St as y,T as b,Tt as x,Ut as S,V as ee,X as C,Z as te,b as w,ct as T,ht as ne,it as re,j as E,n as ie,nt as ae,ot as D,rt as O,t as k,tt as A,ut as j,vt as M,w as N,zt as P}from"./BufferGeometryUtils-Bqqk44GA.js";var F=[[18,-15,40,16],[150,-15,44,16],[297,13,13,13],[415,15,38,16],[555,-14,40,16],[720,-14,44,16],[752,12.4,12,12],[905,-17,40,18],[1025,-15,46,16],[1125,15,44,16],[1207,0,30,26]].map(([e,t,n,r])=>{let a=i.world(0,e),o=i.heading(e);return{x:a.right+t*Math.cos(o),z:-a.forward+t*Math.sin(o),sin:Math.sin(o),cos:Math.cos(o),long:n/2,wide:r/2}}),I=512,L=Math.min(...F.map(e=>e.x))-30,R=Math.min(...F.map(e=>e.z))-30,oe=Math.max(...F.map(e=>e.x))+30-L,z=Math.max(...F.map(e=>e.z))+30-R,B=e=>e.toFixed(3),se=`
  uniform sampler2D bloomMap;
  float poppyField(vec2 p,float ragged){
    return 1.-smoothstep(.5,1.,2.*texture2D(bloomMap,(p-vec2(${B(L)},${B(R)}))/vec2(${B(oe)},${B(z)})).r+ragged);
  }
`;function ce(e){let t=(t,n,r,i,a)=>{let o=[0,-.02,0],l=[.1,.015,.02],u=[];for(let t=0;t<e;t++){let n=t*2*Math.PI/e;o.push(.052*Math.sin(n),.02,.052*Math.cos(n)),l.push(.86,.07,.03),u.push(0,1+(t+1)%e,1+t)}if(e>3){u.push(e+1,e+2,e+3),o.push(-.006,0,0,.006,0,0,0,-n,0);for(let e=0;e<3;e++)l.push(.13,.22,.06)}let d=new c().setAttribute(`position`,new s(o,3)).setAttribute(`color`,new s(l,3));return d.setIndex(u),d.computeVertexNormals(),d.rotateX(i).rotateY(a).translate(t,n,r)};return k([t(0,.36,0,.25,0),t(.1,.27,.05,-.3,2.1),t(-.08,.22,-.09,.35,4.2)])}function le(t,n){let r=new p(ce(5),function(){let t=new D({vertexColors:!0,side:2,emissive:3015680});return t.onBeforeCompile=t=>e(t,.55,.07),t.customProgramCacheKey=()=>`poppies`,t}(),t.length),i={unit:1,per:n?700:1500,near:n?50:42,least:.03,last:n?110:190,grow:`size`,far:ce(3),swap:.7};return t.forEach((e,t)=>r.setMatrixAt(t,e)),r.name=`Poppies`,r.userData.thin=i,r}function ue(e,t,n,r){let i=new j,a=[];for(let o of F){let s=Math.round(Math.PI*o.long*o.wide*(n?1.6:4)),c=0;for(let n=0;n<s*4&&c<s;n++){let n=2*r()-1,s=2*r()-1,l=Math.hypot(n,s);if(l>1||r()<A.smoothstep(l,.45,1))continue;let u=o.x+n*o.long*o.sin+s*o.wide*o.cos,d=o.z-n*o.long*o.cos+s*o.wide*o.sin,f=e.local(u,-d);f.d<e.finish+5&&(Math.abs(f.x)<2.7||t.away(u,d)<2.7)||(i.position.set(u,(Math.abs(f.x)<6?e.soil(f.x,f.d):t.height(u,d))-.02,d),i.rotation.set(0,r()*6.3,0),i.scale.setScalar(.85+.6*r()),i.updateMatrix(),a.push(i.matrix.clone()),c++)}}return a}var V=new S(-.52,.387,.6).normalize(),de=new S(-.74,.391,-.51).normalize(),et={light:6e-4,medium:.00105,strong:.0017},tt=e=>`vec3(${e.toArray().map(e=>e.toFixed(5)).join(`,`)})`,H=`
  vec3 horizonTone(vec3 ray,vec3 sun){
    float mu=max(0.,dot(normalize(vec3(ray.x,1e-4,ray.z)),sun));
    return mix(vec3(.56,.70,.95),vec3(1.12,.92,.68),.10+.66*mu*mu)+vec3(1.,.76,.44)*.24*pow(mu,6.);
  }
`;function U(e,n=et.medium){let r=w;r.fog_pars_vertex=`
    #ifdef USE_FOG
      varying vec4 haze; uniform float fogDensity;
      ${H}
      // Red to blue is the colour of the air, alpha how much of it lies in between.
      vec4 airBetween(vec3 ray){
        float away=length(ray),rise=ray.y*.0062;
        // Thicker low in the valley: the mean of a density that falls with height.
        float thick=exp(-(cameraPosition.y+75.)*.0062)*(abs(rise)<.002 ? 1. : (1.-exp(-rise))/rise);
        // Clear around the rider and as far as the next landing.
        float through=away*away/(away+150.);
        return vec4(horizonTone(ray,fogDensity<0. ? ${tt(de)} : ${tt(V)}),1.-exp(-abs(fogDensity)*through*thick));
      }
    #endif`,r.fog_vertex=`
    #ifdef USE_FOG
      haze=airBetween((vec4(mvPosition.xyz,0.)*viewMatrix).xyz);
    #endif`,r.fog_pars_fragment=`
    #ifdef USE_FOG
      varying vec4 haze;
    #endif`,r.fog_fragment=`
    #ifdef USE_FOG
    {
      vec4 air=vec4(haze.rgb,1.);
      #ifdef TONE_MAPPING
        air.rgb=toneMapping(air.rgb);
      #endif
      gl_FragColor.rgb=mix(gl_FragColor.rgb,linearToOutputTexel(air).rgb,haze.a);
    }
    #endif`;let i=new ee(0xffffff,n),a=n;Object.defineProperty(i,"density",{get:()=>t.z<0?-a:a,set:e=>{a=Math.abs(e)}}),e.fog=i}var{sin:nt,cos:rt,hypot:it,floor:W,abs:G,exp:at}=Math,K=A.smoothstep,q=A.lerp,ot=Array.from({length:Math.ceil(i.finish/8)},(e,t)=>i.world(0,t*8)),st=e=>[Math.min(...e),Math.max(...e)],[ct,lt]=st(ot.map(e=>e.right)),[ut,dt]=st(ot.map(e=>e.forward)),J={x:(ct+lt)/2,z:-(ut+dt)/2},Y={x:(lt-ct)/2+170,z:(dt-ut)/2+170},en=Math.atan2(ot.at(-1).right-ot[0].right,ot.at(-1).forward-ot[0].forward),tn=(e,t)=>{let n=nt(e*127.1+t*311.7)*43758.5453;return n-W(n)};function nn(e,t){let n=W(e),r=W(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a);return q(q(tn(n,r),tn(n+1,r),o),q(tn(n,r+1),tn(n+1,r+1),o),s)*2-1}var rn=(e,t)=>.62*nn(e,t)+.27*nn(2.1*e+7,2.1*t-3)+.11*nn(4.3*e-11,4.3*t+5),an=(e,t)=>{let n=G(rn(e,t));return Math.min(1,2.6*n)-.55};function on(e,t){let n=it(e-J.x,t-J.z),r=Math.atan2(e-J.x,J.z-t),i=.5-.5*rt(r-en),a=1-K(n,260,760),o=-146+118*i*a;o+=(26+44*K(n,300,900))*rn(e*.0042,t*.0042)*K(n,150,420),o+=17*an(e*.0085,t*.0085+4)*K(n,180,380)*(1-.6*K(n,1100,2400));let s=(e,t)=>.5+.5*nt(e*r+t)+.35*nt((2*e+1)*r-t);return o+=(74+58*s(3,1.2))*at(-(((n-980)/330)**2)),o+=(128+92*s(4,2.6))*at(-(((n-1900)/520)**2)),o+=(215+130*s(5,.4))*at(-(((n-3300)/760)**2))}var sn={bloomMap:{value:function(){let e=new Uint8Array(I*I);for(let t=0;t<I;t++)for(let n=0;n<I;n++){let r=L+(n+.5)*oe/I,i=R+(t+.5)*z/I,a=2;for(let e of F)a=Math.min(a,Math.hypot(((r-e.x)*e.sin-(i-e.z)*e.cos)/e.long,((r-e.x)*e.cos+(i-e.z)*e.sin)/e.wide));e[t*I+n]=Math.round(a*127.5)}let t=new h(e,I,I,y);return t.magFilter=t.minFilter=v,t.needsUpdate=!0,t}()}},cn=se+`
  vec3 pasture(sampler2D blades,vec3 at,float dist){
    vec3 fine=texture2D(blades,at.xz*.19).rgb,mid=texture2D(blades,mat2(.8,.6,-.6,.8)*at.xz*.037).rgb;
    float wide=texture2D(blades,at.xz*.0071+.4).g,broad=texture2D(blades,at.xz*.0017).g;
    vec3 n=normalize(cross(dFdx(at),dFdy(at)));
    float slope=length(n.xz)/max(.05,abs(n.y));
    float close=1.-smoothstep(30.,140.,dist);
    float grain=mix(mid.g,mix(mid.g,fine.g,.6),close);
    // Fresh green in the folds, straw on the dry shoulders.
    float dry=smoothstep(.16,.58,wide*.95+broad*.8-.18+.35*(mid.r-.3));
    vec3 tone=mix(vec3(.125,.198,.040),vec3(.265,.262,.082),dry);
    tone*=.50+1.62*grain;
    // Cattle walk the hillside along the level. Their paths make small steps.
    float h=at.y*1.28+1.6*wide+.9*mid.g,w=fwidth(h);
    float step_=abs(fract(h)-.5)*2.;
    float path=smoothstep(.70,.93,step_+.25*(mid.r-.3))*smoothstep(.20,.42,slope)*(1.-smoothstep(.22,.7,w));
    tone=mix(tone,vec3(.21,.155,.088)*(.6+1.1*grain),path*(.28+.4*smoothstep(.4,.7,broad+wide*.4)));
    tone*=1.+.16*smoothstep(.35,.1,step_)*smoothstep(.2,.42,slope)*(1.-smoothstep(.22,.7,w));
    // Poppy fields: a wash of red from far away, fainter under the flowers that stand close by.
    float poppies=poppyField(at.xz,.9*(wide-.3)+.5*(mid.g-.3));
    // Flowers grow in clusters, so the wash is uneven.
    float cluster=smoothstep(.16,.40,.55*mid.g+.45*fine.g);
    tone=mix(tone,vec3(.78,.040,.012)*(.7+.9*grain),poppies*mix(.80*(.35+.65*cluster),.12,1.-smoothstep(10.,45.,dist)));
    return tone;
  }
`;function ln(e){let t=new T({map:e,roughness:1});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,sn),e.vertexShader=`varying vec3 ranchAt;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 ranchAt=position;`),e.fragmentShader=`varying vec3 ranchAt;
`+e.fragmentShader.replace(`void main() {`,cn+`void main() {`).replace(`#include <map_fragment>`,`diffuseColor.rgb=pasture(map,ranchAt,length(vViewPosition));`)},t.customProgramCacheKey=()=>`ranch`,t}function un(e,t){let n=new c,r=new N,i=new S,{position:a}=e.attributes;for(let[t,r]of Object.entries(e.attributes))n.setAttribute(t,r);n.setIndex(t);for(let e of t)r.expandByPoint(i.fromBufferAttribute(a,e));return n.boundingBox=r,n.boundingSphere=r.getBoundingSphere(new _),n}var X=4,dn=96;function er(e,t,n,r,i,a){let o=t+1,s=Math.ceil(t/X),c=Math.ceil(n/X),l=new Uint8Array(s*c).fill(1),{normal:u}=e.attributes,d=(e,t,n)=>{for(let a=0;a<=X;a++)for(let s=0;s<=X;s++){let c=Math.min(W(s/n),X/n-1)*n,l=Math.min(W(a/n),X/n-1)*n,d=(s-c)/n,f=(a-l)/n,p=(r,i)=>(t+l+i*n)*o+e+c+r*n,m=(t+a)*o+e+s,[h,g,_]=d+f<1?[p(0,0),d,f]:[p(1,1),1-d,1-f],[v,y]=d+f<1?[p(1,0),p(0,1)]:[p(0,1),p(1,0)],b=e=>e(h)+(e(v)-e(h))*g+(e(y)-e(h))*_,x=Math.max(0,r[m]-22);if(G(b(e=>i[e])-i[m])>.0035*x||it(b(e=>u.getX(e))-u.getX(m),b(e=>u.getZ(e))-u.getZ(m))>.0034*x)return!0}return!1};if(a)for(let e=0;e+X<=n;e+=X)for(let n=0;n+X<=t;n+=X)l[e/X*s+n/X]=d(n,e,4)?d(n,e,2)?1:2:4;let f=(e,t)=>e<0||t<0||e>=s||t>=c?1:l[t*s+e],p=(e,t)=>{let n=W(e/X),r=W(t/X);return e%X===0&&t%X?t-=t%Math.max(f(n,r),f(n-1,r)):t%X===0&&e%X&&(e-=e%Math.max(f(n,r),f(n,r-1))),t*o+e},m=new Map;for(let e=0;e<c;e++)for(let r=0;r<s;r++){let i=f(r,e),a=W(e*X/dn)*1e3+W(r*X/dn),o=m.get(a)??m.set(a,[]).get(a);for(let a=e*X;a<Math.min(n,(e+1)*X);a+=i)for(let e=r*X;e<Math.min(t,(r+1)*X);e+=i){let t=p(e,a),n=p(e,a+i),r=p(e+i,a+i),s=p(e+i,a);for(let e of[[t,n,s],[n,r,s]])e[0]!==e[1]&&e[1]!==e[2]&&e[2]!==e[0]&&o.push(...e)}}return[...m.values()].map(t=>un(e,t))}function tr(e,t,n,i,o){let l=[];for(let e=-46;e<t.finish+90;e+=4){let n=t.world(0,e),r=t.heading(e);l.push({x:n.right,z:-n.forward,y:t.base(e),sin:nt(r),cos:rt(r),b:a(e)})}let u=new ae,d=new S,f=[0,0,0,0,0,0];for(let e of l){let t=e.x-J.x,n=e.z-J.z;f[0]+=t*t,f[1]+=t*n,f[2]+=t,f[3]+=n*n,f[4]+=n,f[5]++,d.add(new S(t*e.y,n*e.y,e.y))}u.set(f[0],f[1],f[2],f[1],f[3],f[4],f[2],f[4],f[5]);let p=d.applyMatrix3(u.invert()),m=(e,t)=>p.x*(e-J.x)+p.y*(t-J.z)+p.z;for(let e of l)e.y-=m(e.x,e.z);let h=2*Y.x,g=2*Y.z,_=i?3.4:2.7,v=Math.round(h/_),y=Math.round(g/_),b=new ne(h,g,v,y).rotateX(-Math.PI/2).translate(J.x,0,J.z),{position:x}=b.attributes,ee=new Float32Array(x.count),C=new Float32Array(x.count);for(let e=0;e<x.count;e++){let n=x.getX(e),i=x.getZ(e),o=0,s=1/3600**2,c=1/0;for(let e of l){let t=(n-e.x)**2+(i-e.z)**2,a=1/(t+44)**2;if(s+=a,o+=e.y*a,t<7225){let s=(n-e.x)*e.cos+(i-e.z)*e.sin,c=+(s>0);o+=a*r(Math.sqrt(t),e.b[c],e.b[3+c]*Math.min(1,G(s)/Math.sqrt(t+.01)))}t<c&&(c=t)}let u=Math.sqrt(c),d=m(n,i)+o/s;if(u<13){let e=t.local(n,-i),o=a(e.d),s=+(e.x>0);d=q(t.base(e.d)+r(G(e.x),o[s],o[3+s]),d,K(u,6,13))}d+=K(u,9,52)*(5.4*an(n*.021,i*.021)+1.1*rn(n*.09,i*.09))+.22*K(u,7,14)*rn(n*.31,i*.31),d=q(d,on(n,i),K(u,70,215)),x.setY(e,d),C[e]=u,ee[e]=3*(1-K(u,4.5,8.5))}let te=(e,t)=>{let n=A.clamp((e-J.x+h/2)*v/h,0,v-.001),r=A.clamp((t-J.z+g/2)*y/g,0,y-.001);return{n:W(r)*(v+1)+W(n),u:n%1,v:r%1}},w=(e,t,n)=>{let{n:r,u:i,v:a}=te(t,n),o=e(r),s=e(r+1),c=e(r+v+1),l=e(r+v+2);return i+a<1?o+(s-o)*i+(c-o)*a:l+(s-l)*(1-a)+(c-l)*(1-i)},T=(e,t)=>w(e=>x.getY(e),e,t),E=o.attributes.position,ie=o.attributes.uv;for(let e=0;e<E.count;e++){let n=G(ie.getX(e))/.35,r=t.smooth(7,13,n);r&&E.setY(e,q(E.getY(e),T(E.getX(e),E.getZ(e)),r)-.05*t.smooth(16,22,n))}b.computeVertexNormals();let D=Float32Array.from({length:x.count},(e,t)=>x.getY(t));for(let e=0;e<x.count;e++)x.setY(e,D[e]-ee[e]);let O=ln(n);for(let t of er(b,v,y,C,D,i)){let n=new re(t,O);n.name=`Ranch hills`,n.receiveShadow=!0,e.add(n)}let k=[],j=[],M=[],N=i?216:432,P=[170];for(let e=230;e<4600;e+=(e<700?16:e<1500?34:82)*(i?1.4:1))P.push(e);for(let[e,t]of P.entries())for(let e=0;e<N;e++){let n=e*2*Math.PI/N,r=J.x+t*nt(n),i=J.z-t*rt(n),a=Math.min(h/2-G(r-J.x),g/2-G(i-J.z));k.push(r,on(r,i)-30*K(a,0,14)-.4,i),j.push(a>40)}for(let e=1;e<P.length;e++)for(let t=0;t<N;t++){let n=e*N+t,r=e*N+(t+1)%N;for(let e of[[n-N,r-N,n],[n,r-N,r]])e.every(e=>j[e])||M.push(...e)}let F=new c;F.setAttribute(`position`,new s(k,3)),F.setAttribute(`uv`,new s(new Float32Array(k.length/3*2),2)),F.setIndex(M),F.computeVertexNormals();let I=new re(F,O);return I.name=`Ranch valley`,I.frustumCulled=!1,e.add(I),{height:(e,t)=>w(e=>D[e],e,t),away:(e,t)=>w(e=>C[e],e,t)}}function nr(e){let n=new re(new d(1,40,20),new l({side:1,depthWrite:!1,uniforms:{sunRay:{value:t}},vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*ray,1.);
        gl_Position=p.xyww;
      }`,fragmentShader:`
      varying vec3 ray;
      uniform vec3 sunRay;
      ${H}
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);
      }
      void main(){
        vec3 d=normalize(ray);
        float mu=max(0.,dot(d,sunRay)),h=clamp(d.y,0.,1.);
        // The haze over the hills goes on into the sky and thins out upwards.
        vec3 tone=horizonTone(d,sunRay);
        vec3 air=mix(vec3(.62,.79,1.05),vec3(.27,.50,.95),smoothstep(.05,.42,h));
        air=mix(air,vec3(.10,.26,.68),smoothstep(.36,1.,h));
        air=mix(air,tone,exp(-h*11.));
        // Cirrus: long streaks combed by one wind.
        vec2 q=d.xz/(h+.16);
        q=mat2(.86,.51,-.51,.86)*q;
        float warp=noise(q*1.3)*1.4;
        float streak=noise(vec2(q.x*.8+warp,q.y*4.6))*.55+noise(vec2(q.x*2.3+warp,q.y*11.))*.3+noise(q*vec2(6.,26.))*.15;
        float patchy=smoothstep(.36,.78,noise(q*.55+3.));
        air=mix(air,vec3(1.22,1.2,1.18),.62*smoothstep(.42,.86,streak)*patchy*smoothstep(.03,.22,h));
        air+=vec3(1.,.82,.55)*(.28*pow(mu,6.)*(1.-exp(-h*11.))+1.3*pow(mu,90.)+7.*pow(mu,1400.));
        gl_FragColor=vec4(air,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));n.name=`Ranch sky`,n.frustumCulled=!1,n.renderOrder=10,e.add(n)}var Z=e=>o.find(t=>t.id===e),rr=6011,ir=()=>(rr=rr*16807%0x7fffffff)/0x7fffffff,Q=(e,t)=>e+(t-e)*ir();function ar(e,t){let n=Array.from({length:15},(e,t)=>{let n=t*2.4+ir(),r=t<2?1:Q(-.45,.75);return{n:new S(Math.cos(n)*Math.sqrt(Math.max(0,1-r*r)),r,Math.sin(n)*Math.sqrt(Math.max(0,1-r*r))),at:Q(.56,.84)}}),r=new S,i=[1,2,3].map(()=>new S(Q(2,5),Q(2,5),Q(2,5)));return[e,t].map(e=>{let t=ie(new f(1,e).deleteAttribute(`uv`).deleteAttribute(`normal`)),a=t.attributes.position;for(let e=0;e<a.count;e++){r.fromBufferAttribute(a,e);let t=1;for(let{n:e,at:i}of n){let n=r.dot(e);n>0&&(t=Math.min(t,i/n))}t*=1+.035*Math.sin(r.dot(i[0])*2)+.025*Math.sin(r.dot(i[1])*4)+.02*Math.sin(r.y*17+3*r.x),a.setXYZ(e,r.x*t,r.y*t,r.z*t)}return t.computeVertexNormals(),t})}var or=`
  // The last value is the share of moss: none where tires wear the stone.
  vec3 limestone(sampler2D grit,vec3 at,vec3 n,float mossy){
    vec3 w=abs(n);
    vec2 q=w.y>max(w.x,w.z) ? at.xz : w.x>w.z ? at.zy : at.xy;
    vec3 a=texture2D(grit,q*.31).rgb,b=texture2D(grit,q*.077+.3).rgb;
    float bed=.5+.5*sin(at.y*9.+6.*b.g+at.x*.7);
    vec3 tone=mix(vec3(.25,.235,.205),vec3(.56,.53,.465),smoothstep(.08,.42,a.g*.6+b.g));
    tone*=.80+.24*bed;
    // Dark lichen on top, clay washed onto the foot.
    tone=mix(tone,vec3(.22,.21,.17),.62*smoothstep(.34,.5,b.r+.35*a.r)*smoothstep(.1,.8,n.y));
    // Moss where the stone stays damp: away from the afternoon sun and on top, in patches.
    float damp=smoothstep(-.6,.4,dot(n,vec3(.50,.30,-.58)))*smoothstep(.090,.130,texture2D(grit,q*.17+.7).r+.3*a.r);
    tone=mix(tone,mix(vec3(.045,.085,.012),vec3(.17,.25,.035),clamp(a.g*11.,0.,1.)),.88*damp*mossy);
    return mix(tone,vec3(.60,.42,.16),.30*smoothstep(.40,.47,a.r+.4*b.g));
  }
`;function sr(e){let t=new T({map:e,roughness:.93,flatShading:!0});t.onBeforeCompile=e=>{e.vertexShader=`varying vec3 rockAt;
`+e.vertexShader.replace(`#include <project_vertex>`,`
      #include <project_vertex>
      {
        vec4 w=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          w=instanceMatrix*w;
        #endif
        rockAt=w.xyz;
      }`),e.fragmentShader=`varying vec3 rockAt;
`+e.fragmentShader.replace(`void main() {`,or+`void main() {`).replace(`#include <map_fragment>`,`vec3 rockUp=normalize(cross(dFdx(rockAt),dFdy(rockAt)));
 diffuseColor.rgb*=limestone(map,rockAt,rockUp,1.);`)};let n=t.onBeforeCompile;return t.onBeforeCompile=(e,t)=>{n(e,t),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_maps>`,`
      #include <normal_fragment_maps>
      {
        vec3 w=abs(rockUp);w=pow(w,vec3(4.));w/=w.x+w.y+w.z;
        #define grit(s,o) (texture2D(map,rockAt.zy*s+o).g*w.x+texture2D(map,rockAt.xz*s+o).g*w.y+texture2D(map,rockAt.xy*s+o).g*w.z)
        float deep=.16*grit(.13,.2)+.06*grit(.42,.7)+.018*sin(rockAt.y*13.+9.*grit(.09,.1));
        vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,normal),r2=cross(normal,px);
        float det=dot(px,r1);
        normal=normalize(abs(det)*normal-sign(det)*(dFdx(deep)*r1+dFdy(deep)*r2)*(1.-smoothstep(14.,60.,length(vViewPosition))));
      }`)},t.customProgramCacheKey=()=>`limestone`,t}var cr=i.jumps.find(e=>e.face===`wood`&&!e.drop),lr=i.world(0,cr.lip-cr.ramp/2),ur={gap:.012,coated:()=>!1,finish:`
  float rust=1.-smoothstep(7.,8.,distance(boardWorld.xz,vec2(${lr.right.toFixed(2)},${(-lr.forward).toFixed(2)})));
  vec3 iron=mix(vec3(.050,.020,.012),vec3(.155,.062,.030),clamp(grainy*1.5+.16*sin(boardWorld.x*3.1+boardWorld.y*7.),0.,1.));
  iron=mix(iron,vec3(.33,.25,.18)*(.6+grainy),path*.55);
  vec3 grey=vec3(.225,.135,.085)*(.42+grainy*1.5)*(1.-.25*path);
  diffuseColor.rgb=mix(mix(diffuseColor.rgb,grey,.72),iron,rust);`};function dr(e,t,n,r,{timber:i,gravel:a}){rr=6011;let o=new j,l=new E,u=(e,r)=>{if(n.away(e,r)>11)return n.height(e,r);let i=t.local(e,-r);return Math.abs(i.x)<7?t.soil(i.x,i.d):A.lerp(t.soil(i.x,i.d),n.height(e,r),t.smooth(7,11,Math.abs(i.x)))},d=(e,n)=>{let r=t.world(e,n);return new S(r.right,u(r.right,-r.forward),-r.forward)},f=(e,t)=>Math.abs(e-J.x)<Y.x-16&&Math.abs(t-J.z)<Y.z-16,m=(e,t)=>f(e,t)?u(e,t):on(e,t),h=[0,1,2,3,4].map(e=>e<3?ar(r?5:8,r?2:4):ar(r?2:3,1)),g=[[],[],[],[],[]],_=0,v=(e,t,n,r,i,a,s=!1)=>{o.position.copy(e),o.position.y+=t,o.rotation.set(0,a,Q(-.12,.12),`YXZ`),o.scale.set(n,r,i),o.updateMatrix(),g[s?3+_++%2:_++%3].push(o.matrix.clone())},y=(e,n,r,i,a,o)=>v(d(e,n),r,i,a,o,-t.heading(n)+Q(-.4,.4));for(let[e,t,n]of[[-3.6,-13,1.5],[3.9,-11,1.1],[-4.4,-6,.9],[4.6,-4,1.7],[-3.5,1,.7],[3.7,4,.8],[-5.6,7,1.4],[5.4,12,1],[-4.3,15,.6],[6.9,-15,2.3],[-7.5,-17,2.6],[1.8,-21,1.7],[-2.2,-22,1.3]])y(e,t,.1*n,n*1.25,n*.72,n);let x=(e,n=0)=>t.jumps.filter(t=>{let n=Z(e);return t.lip>n.from&&t.lip<n.to})[n],ee=x(`K4`);for(let[e,t,n,r,i,a]of[[-2.9,2.6,.55,1.7,1.5,2.5],[2.85,2.9,.45,1.6,1.35,2.7],[-3.6,5.2,.1,1.5,1.2,1.6],[3.5,.7,.1,.9,.9,1.1]])y(e,ee.lip+t,n,r,i,a);let w=x(`K19`);for(let[e,t,n,r,i,a]of[[-3.3,-.7,-.8,1.6,1.6,1.5],[3.4,-.9,-.7,1.7,1.6,1.7],[-4.6,-3,-.2,1.6,1.3,2],[4.8,-3.6,-.2,1.8,1.4,2],[-3.6,1.7,.1,1.1,.9,1.2],[3.7,1.9,0,1.3,1,1.1],[-5.2,.8,0,1.2,.8,1.1],[4.9,3.4,0,.8,.6,.8]])y(e,w.lip+t,n-.75,r,i,a);for(let e of[w,x(`K35`)])for(let[n,r,i]of[[-2.3,.8,1.3],[-.6,.72,1.75],[1.25,.78,1.5],[2.6,1,1.1],[-1.6,1.75,1.8],[.5,1.7,1.6],[2,1.85,1.6],[-.4,2.6,1.9],[1.5,2.7,1.5]]){let a=t.world(n,e.lip-.25+.32*r+Q(-.12,.2));r<e.rise+.5&&v(new S(a.right,t.profile(e.lip-.01,!1)-r,-a.forward),0,.98*i,.6*i,.7*i,-t.heading(e.lip)+Q(-.25,.25))}for(let e of[w,x(`K35`)])for(let n of[-1,1])for(let[r,i,a]of[[-.5,1,1.4],[-1.9,.95,1.2],[-1.1,1.7,1.7],[-3.1,.9,1]]){let o=n*((e.half??1.9)+.55+.35*i),s=t.world(o,e.lip+r);v(new S(s.right,t.profile(e.lip-.01,!1)-i,-s.forward),0,.75*a,.6*a,a,-t.heading(e.lip)+Q(-.3,.3))}let ne=t.bends.find(e=>e.from>w.lip+20),re=(ne.from+ne.to)/2;for(let[e,t,n,r,i,a]of[[-4.2,3.5,1.1,1.3,2.5,1.6],[-5.2,.6,.4,1.4,1.4,1.5],[-4.6,6.6,.3,1.1,1.2,1.3]])y(e,re+t,n,r,i,a);let ie=x(`K35`);for(let[e,t,n,r,i,a]of[[-3,-.6,-.8,1.4,1.6,1.5],[3.1,-.8,-.7,1.5,1.7,1.4],[-4.3,-1.6,-.2,1.8,1.5,1.7],[4.4,-2,0,1.7,1.6,1.9],[-3.4,1.4,0,1.2,.9,1],[3.7,1.6,0,1.1,.8,1.2]])y(e,ie.lip+t,n-.75,r,i,a);for(let e=0,t=0;e<(r?26:44)&&t<900;t++){let t=J.x+Q(-1,1)*(Y.x-50),r=J.z+Q(-1,1)*(Y.z-50);if(n.away(t,r)<13)continue;let i=n.height(t+3,r)-n.height(t-3,r),a=n.height(t,r+3)-n.height(t,r-3);if(Math.hypot(i,a)/6<.34)continue;e++;let o=Math.atan2(a,i)+Math.PI/2;for(let e=0;e<4;e++){let e=Q(.5,2.1),n=Q(-6,6),i=t+Math.cos(o)*n,a=r+Math.sin(o)*n;v(new S(i,u(i,a),a),.05*e,e*1.5,e*.8,e,-o+Q(-.3,.3),!0)}}let ae=sr(a);h.forEach(([t,n],i)=>{let a=new p(t,ae,g[i].length);g[i].forEach((e,t)=>a.setMatrixAt(t,e)),a.castShadow=a.receiveShadow=!0,a.name=`Limestone`,Object.assign(a.userData,{far:n,swap:i<3?r?90:150:190,per:i<3?12:r?60:26}),e.add(a)});let D=[],k=new S(0,1,0);function M(e,t,n,r,i,a=new S(0,0,1)){let o=t.clone().sub(e),s=o.length();o.divideScalar(s);let c=a.clone().addScaledVector(o,-o.dot(a)).normalize(),l=new S().crossVectors(o,c),u=new O().makeBasis(l,o,c);u.scale(new S(n,s,r)),D.push({m:u.setPosition(e.clone().add(t).multiplyScalar(.5)),c:i})}let N=(e,n,r)=>{let i=t.world(e,r);return new S(i.right,n,-i.forward)},P=x(`K16`,1),F=t.rampHalf,I=e=>t.heading(e),L=e=>new S(Math.sin(I(e)),0,-Math.cos(I(e))),R=e=>t.profile(e,!1)-.16,oe=(e,t)=>d(e,t).y-.25,z=P.lip-P.ramp+.5;for(let e=-F-.1;e<F+.12;e+=.148){let t=R(z)+.05-.04*ir(),n=oe(e,z);t-n>.15&&M(N(e,n,z),N(e,t,z),.136,.026,0xa98b6a,L(z))}let B=[];function se(e){e.forEach((t,n)=>{let r=new S(Q(-.07,.07),1.25,Q(-.07,.07));if(M(t.clone().addScaledVector(k,-.4),t.clone().add(r),.105,.09,[9140838,0x9a8a75,7299410][n%3]),!n)return;let i=e[n-1];if(!(i.distanceTo(t)>7))for(let e of[.32,.62,.92,1.16])for(let n=0;n<3;n++){let r=n=>{let r=i.clone().lerp(t,n);return r.y+=e-.05*Math.sin(Math.PI*n),r},a=r(n/3),o=r((n+1)/3);B.push(a.x,a.y,a.z,o.x,o.y,o.z)}})}let ce=(e,t,n,r=3.1)=>{let i=[];for(let a=t;a<=n;a+=r)i.push(d(e,a+Q(-.2,.2)));return i};se(ce(-7.4,Z(`K12`).from-5,Z(`K14`).to-4)),se(ce(8.4,Z(`K22`).from-6,Z(`K22`).to+2));let le=[];for(let e=-150;e<=170;e+=3.6){let t=e,r=78+.16*e+5*Math.sin(e*.021);n.away(t,r)>10&&le.push(new S(t,u(t,r),r))}se(le);let ue=new te(new c().setAttribute(`position`,new s(B,3)),new C({color:7170659,transparent:!0,opacity:.7}));e.add(ue);let V=[];for(let e=0;e<9;e++){let t=-330+e*82,n=-215-34*e+e%2*9;V.push(new S(t,m(t,n),n))}let de=[];V.forEach((e,t)=>{M(e.clone().addScaledVector(k,-1),e.clone().addScaledVector(k,10.5),.3,.3,5982778);let n=new S(.38,0,.92);if(M(e.clone().addScaledVector(k,9.7).addScaledVector(n,-1.2),e.clone().addScaledVector(k,9.7).addScaledVector(n,1.2),.16,.12,5982778,k),t)for(let r of[-1.1,0,1.1])for(let i=0;i<10;i++){let a=i=>{let a=V[t-1].clone().lerp(e,i).addScaledVector(n,r);return a.y+=9.85-9*i*(1-i),a},o=a(i/10),s=a((i+1)/10);de.push(o.x,o.y,o.z,s.x,s.y,s.z)}}),e.add(new te(new c().setAttribute(`position`,new s(de,3)),new C({color:2829875,transparent:!0,opacity:.55})));let et=new T({map:i,roughness:.9}),tt=new b(1,1,1),H=tt.attributes.uv;for(let e=0;e<H.count;e++)H.setXY(e,H.getX(e)*.11+.115,H.getY(e)*.8);let U=new p(tt,et,D.length);D.forEach((e,t)=>{U.setMatrixAt(t,e.m),U.setColorAt(t,l.setHex(e.c).multiplyScalar(Q(1.5,2.3)))}),U.castShadow=U.receiveShadow=!0,U.name=`Ranch lumber`,U.userData.per=70,e.add(U),ei(e,t,u)}function ei(e,t,n){let r=[],i=(e,t)=>r.push({g:e,c:t}),a=(e,t,n,r)=>{let a=new S(...e),o=new S(...t),s=o.clone().sub(a);i(new m(n,n,s.length(),7).applyQuaternion(new M().setFromUnitVectors(new S(0,1,0),s.clone().normalize())).translate((a.x+o.x)/2,(a.y+o.y)/2,(a.z+o.z)/2),r)},o=(e,t)=>[e[0],e[1],t],s=3116948,c=1513755,l=[-.5,.34,0],d=[.56,.34,0],f=[-.09,.33,0],p=[.33,.8,0],h=[.36,.68,0],g=[-.22,.62,0];for(let e of[l,d]){i(new P(.31,.03,8,30).translate(e[0],e[1],0),c),i(new P(.275,.011,5,30).translate(e[0],e[1],0),4869456);for(let t=0;t<9;t++){let n=t*Math.PI/4.5;a([e[0],e[1],.02*(t%2*2-1)],[e[0]+.27*Math.cos(n),e[1]+.27*Math.sin(n),0],.0022,0x9b9ea1)}}a(f,h,.026,s),a(g,p,.02,s),a(f,g,.02,s);for(let e of[-.05,.05])a(o(l,e),o(f,e*.6),.012,s),a(o(l,e),o(g,e*.4),.01,s),a(o(d,e*1.2),[.4,.62,e*1.2],.017,c);a([.4,.62,0],[.315,.86,0],.019,c),a([.325,.87,0],[.37,.89,0],.018,c),a([.33,.93,-.38],[.37,.89,-.12],.012,c),a([.37,.89,-.12],[.37,.89,.12],.012,c),a([.37,.89,.12],[.33,.93,.38],.012,c),a([.325,.93,-.39],[.335,.93,-.27],.017,9263674),a([.335,.93,.27],[.325,.93,.39],.017,9263674),a(g,[-.25,.71,0],.013,c),i(new b(.25,.035,.11).rotateZ(.22).translate(-.25,.73,0),c),i(new m(.062,.062,.012,20).rotateX(Math.PI/2).translate(f[0],f[1],.05),5593179),a([f[0]-.12,f[1]+.11,.07],o(f,.07),.01,c),a(o(f,-.07),[f[0]+.12,f[1]-.11,-.07],.01,c),i(new b(.09,.018,.1).translate(f[0]-.12,f[1]+.11,.13),c),i(new b(.09,.018,.1).translate(f[0]+.12,f[1]-.11,-.13),c);for(let[e,t]of[[-.05,.35],[.13,-.35]])a([e-t*.1,-.12,.24-t*.2],[e+t*.35,1.02,.2+t*.12],.035,8021584);let _=r.map(({g:e,c:t})=>{let n=e.index?e.toNonIndexed():e,r=new E(t),i=new Float32Array(n.attributes.position.count*3);n.deleteAttribute(`uv`);for(let e=0;e<i.length;e+=3)r.toArray(i,e);return n.setAttribute(`color`,new u(i,3))}),v=new re(k(_),new T({vertexColors:!0,roughness:.5,metalness:.15})),y=(Z(`K18`).from+Z(`K18`).to)/2+5,x=t.world(3.5,y);v.position.set(x.right,n(x.right,-x.forward)+.01,-x.forward),v.rotation.set(-.15,-t.heading(y)+Math.PI/2-.25,0,`YXZ`),v.castShadow=v.receiveShadow=!0,v.name=`Spare bike`,e.add(v)}var ti=e=>{let t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function ni(e,t,n,r){let i=9181,a=()=>(i=i*16807%0x7fffffff)/0x7fffffff,s=(e,t)=>e+(t-e)*a(),c=(e,t)=>Math.abs(e-J.x)<Y.x-14&&Math.abs(t-J.z)<Y.z-14,l=(e,t)=>c(e,t)?n.height(e,t):on(e,t),u=(e,t,n)=>(l(e+n,t)+l(e-n,t)+l(e,t+n)+l(e,t-n))/4-l(e,t),d=new j,f=new E,h=[],g=r?420:760;for(let e=0;e<9e3&&h.length<g;e++){let e=95+1050*a()**1.5,t=a()*Math.PI*2,r=J.x+e*Math.sin(t),i=J.z-e*Math.cos(t);if(c(r,i)&&n.away(r,i)<34||u(r,i,14)<.9+.9*a())continue;let o=1+Math.floor(a()*5);for(let e=0;e<o;e++){let e=r+s(-9,9),t=i+s(-9,9);(!c(e,t)||n.away(e,t)>30)&&h.push([e,t,s(2.6,5.2)])}}for(let[e,r]of[[232,-31],[300,-27],[420,24],[545,-24],[640,-30],[752,-34]]){let i=t.world(0,e),a=t.heading(e),o=i.right+r*Math.cos(a),c=-i.forward+r*Math.sin(a);n.away(o,c)>13&&h.push([o,c,s(3,4.4)])}let _=new ne(1,1),v=new S,y=(e,t)=>{let n=[];for(let r=0;r<e;r++){let e=r*2.4,i=.2+1.15*ti(r+3);n.push(_.clone().scale(.95*t,.85,1).rotateX(-.35+ti(r)*.5).translate(0,.42,.26*t).rotateX(-i*.5).rotateY(e))}let r=k(n),i=r.attributes.normal,a=r.attributes.position;for(let e=0;e<i.count;e++)v.fromBufferAttribute(a,e).add(new S(0,.1,0)).normalize(),i.setXYZ(e,v.x,v.y,v.z);return r},b=ri(a),x=k([y(r?7:11,1.15).scale(1.5,1.5,1.5).translate(0,.5,0),y(r?3:5,1).translate(.62,.62,.2),y(r?3:5,1).translate(-.6,.5,-.35)]),ee=new D({map:b,side:2,alphaTest:.5}),C=new D({color:3024157}),te=new m(.07,.12,1.1,5,1,!0).translate(0,.45,0),w=h.map(([e,t])=>Math.floor((Math.atan2(e-J.x,t-J.z)/Math.PI+1)*2)%4),T=new p(te,C,h.length),re=Array.from({length:4},(t,n)=>{let r=w.filter(e=>e===n).length,i=new p(x,ee,r);return i.castShadow=i.receiveShadow=!0,i.name=`Oaks`,r&&e.add(i),{trees:i,n:0}});T.castShadow=!0,T.name=`Trunks`,e.add(T),h.forEach(([e,t,n],r)=>{let i=re[w[r]],{trees:o}=i,c=i.n++;d.position.set(e,l(e,t)-.12*n,t),d.rotation.set(0,a()*6.3,0),d.scale.set(n*s(.85,1.1),n*s(1,1.3),n*s(.85,1.1)),d.updateMatrix(),o.setMatrixAt(c,d.matrix),T.setMatrixAt(r,d.matrix),o.setColorAt(c,f.setHSL(s(.21,.27),s(.22,.36),s(.26,.37)))});let ie=y(r?9:15,1),ae=[],O=e=>o.find(t=>t.id===e),A=(e,t,n,r=2.9,i=5)=>{for(let o=0;o<n;o++)ae.push([(a()<.5?-1:1)*(r+i*a()**1.4),s(e,t),s(.45,1.15)])};A(O(`K17`).from,O(`K17`).to,14,3.1),A(O(`K19`).from+6,O(`K20`).to,46,3.4),A(O(`K24`).to-14,O(`K27`).from+4,34,3.3),A(O(`K29`).from-6,O(`K29`).to,14,3.6),A(O(`K31`).from,O(`K33`).to,70,3.4,9),A(O(`K34`).from,O(`K35`).to,64,2.9,7),A(O(`K18`).from,O(`K18`).to,26,3.2,8),A(O(`K1`).from,O(`K1`).to,10,3.5,6),A(O(`K9`).from,O(`K10`).to,12,4.2,6);let M=ae.filter(([e,n])=>{let r=t.world(e,n);return Math.abs(t.local(r.right,r.forward).d-n)<2}),N=[];for(let e=0;e<4e3&&N.length<(r?160:320);e++){let e=J.x+s(-1,1)*(Y.x-60),t=J.z+s(-1,1)*(Y.z-60);n.away(e,t)>12&&u(e,t,7)>.22&&N.push([e,t,s(.6,1.5)])}let P=new p(ie,new D({map:b,side:2,alphaTest:.45}),M.length+N.length);[...M.map(([e,r,i])=>{let a=t.world(e,r),o=Math.abs(e)<6?t.soil(e,r):n.height(a.right,-a.forward);return[a.right,o,-a.forward,i]}),...N.map(([e,t,r])=>[e,n.height(e,t),t,r])].forEach(([e,t,n,r],i)=>{d.position.set(e,t-.08*r,n),d.rotation.set(0,a()*6.3,0),d.scale.set(r*s(.9,1.7),r*s(.65,1.05),r*s(.9,1.7)),d.updateMatrix(),P.setMatrixAt(i,d.matrix),P.setColorAt(i,f.setHSL(s(.17,.27),s(.16,.34),s(.42,.62)))}),P.castShadow=P.receiveShadow=!0,P.name=`Brush`,P.userData.per=r?500:150,e.add(P);let F=ue(t,n,r,a),I=r?500:1e3,L=0,R=[[-4.5,-8],[4.2,-1],[-4,9],[4.8,18],[-4.4,26],[4.5,46],[-5,70],[4.6,143],[-4.8,190],[5,300],[-4.6,405],[4.4,548],[-4.8,712],[4.9,1052],[-4.4,1122]];for(let e=0;L<I&&e<6e3;e++){let[e,n]=R[Math.floor(R.length*a()**1.35)],r=e+s(-1,1)*2.2*a(),i=n+s(-1,1)*8*a();if(Math.abs(r)<2.7)continue;let o=t.world(r,i);d.position.set(o.right,t.soil(r,i)-.01,-o.forward),d.rotation.set(0,a()*6,0),d.scale.setScalar(s(.8,1.3)),d.updateMatrix(),F.push(d.matrix.clone()),L++}e.add(le(F,r)),ii(e,n,a)}function ri(e){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`);n.scale(2,2);for(let t=0;t<950;t++){let t=e()*Math.PI*2,r=e()**.62*(44+15*Math.sin(3*t+1)+5*Math.sin(7*t)),i=64+r*Math.cos(t),a=66+r*.94*Math.sin(t),o=.45+.75*e()*(1.25-a/128);n.fillStyle=`rgb(${Math.round(150*o)},${Math.round(168*o)},${Math.round(104*o)})`,n.beginPath(),n.ellipse(i,a,1.2+2*e(),.7+1.1*e(),e()*3,0,7),n.fill()}let r=new g(t);return r.colorSpace=x,r}function ii(e,t,n){let r=(e,t,n,r,i,a)=>new d(.5,8,6).scale(e,t,n).translate(r,i,a),i=(e,t)=>new m(.07,.05,.75,5).translate(e,.37,t),a=k([r(.72,.86,1.9,0,1.05,0),r(.62,.72,.8,0,1.12,.62),r(.34,.4,.62,0,.82,1.22),r(.26,.3,.5,0,.52,1.46),i(-.22,.68),i(.22,.68),i(-.22,-.7),i(.22,-.7)]),o=new p(a,new T({roughness:.9}),16),s=new j,c=new E,l=0;for(let e=0;e<600&&l<o.count;e++){let[e,r]=[[-90,60],[-330,-60],[70,-60],[60,-250]][l%4],i=e+(n()-.5)*44,a=r+(n()-.5)*40;t.away(i,a)<20||(s.position.set(i,t.height(i,a)-.03,a),s.rotation.y=n()*6.3,s.scale.setScalar(.92+.2*n()),s.updateMatrix(),o.setMatrixAt(l,s.matrix),o.setColorAt(l++,c.setHex([1841173,3874835,2235416,5910553][l%4])))}o.count=l,o.castShadow=!0,o.name=`Cattle`,e.add(o)}function ai(e,r,i){r.target.position.set(J.x,-60,J.z);let{away:a,box:o}=n(V,r.target.position,i);r.position.copy(r.target.position).addScaledVector(V,a),Object.assign(r.shadow.camera,o),r.shadow.camera.updateProjectionMatrix(),t.copy(V),r.color.setHex(0xffd8a6),r.intensity=5.8,r.userData.haze=.35,U(e)}var $=e=>i.jumps.find(t=>{let n=o.find(t=>t.id===e);return t.lip>n.from&&t.lip<n.to}),oi=[[$(`K4`).lip-.15,$(`K4`).lip+$(`K4`).deck-1.2,9],[$(`K19`).lip-2.2,$(`K19`).lip+2.4,4],[$(`K35`).lip-2,$(`K35`).lip+2.2,4],[-40,-8,9]],si=-40,ci=i.finish+40;function li(){let e=2048,t=(ci-si)/e,n=new Uint8Array(e*4),r=Array.from({length:e},(e,n)=>i.soil(0,si+(n+.5)*t)),a=Math.round(9/t),o=[0];for(let e of r)o.push(o.at(-1)+e);let s=r.map((t,n)=>{let r=Math.max(0,n-a),i=Math.min(e,n+a+1);return(o[i]-o[r])/(i-r)});for(let i=0;i<e;i++){let e=Math.max(0,i-2),a=Math.min(2047,i+2),o=(r[a]-s[a]-(r[e]-s[e]))/((a-e)*t);n.set([A.clamp(128+(r[i]-s[i])*120,0,255),A.clamp(128+o*260,0,255),0,255],i*4)}let c=new h(n,e,1);return c.magFilter=c.minFilter=v,c.needsUpdate=!0,{shape:{value:c},...sn}}var ui=cn+or+`
  uniform sampler2D shape;
  float bedrock(float d,float side){
    float sum=0.;
    ${oi.map(([e,t,n])=>`sum=max(sum,smoothstep(${e.toFixed(2)}-.5,${e.toFixed(2)}+.3,d)*(1.-smoothstep(${t.toFixed(2)},${t.toFixed(2)}+1.1,d))*(1.-smoothstep(${n}.-3.,${n}.,side)));`).join(`
    `)}
    return sum;
  }
`,di=`
  float dryEdge=smoothstep(.5,2.3,roughEdge);
  vec3 clayTone=soilColor*vec3(.80,.90,.93)+vec3(.030,.021,.013)*(.5+dryEdge);
  clayTone*=mix(vec3(1.),vec3(.66,.60,.55),wall);
  // Packed and damp in the middle, drier towards the grass.
  clayTone*=mix(vec3(.60,.585,.57),vec3(.84,.83,.80),max(dryEdge,.8*wall));
  // The shape of the ground shows in the dirt: crests and lips dry out pale,
  // hollows hold the water, and a face that rises is packed dark by the tires.
  vec2 form=texture2D(shape,vec2((-st.y-(${si}.))/${(ci-si).toFixed(1)},.5)).rg-.502;
  float dryTop=smoothstep(.02,.30,form.r*2.1+.25*(fine.g-.16)),hollow=smoothstep(.03,.34,-form.r*2.1);
  float rising=smoothstep(.04,.42,form.g*2.)*(1.-smoothstep(1.3,2.3,roughEdge));
  clayTone*=1.+.42*dryTop-.30*hollow*(1.-dryTop)-.16*rising*(1.-dryTop);
  clayTone=mix(clayTone,vec3(dot(clayTone,vec3(.33)))*vec3(1.16,1.02,.86),.30*dryTop);
  // A hard edge: the turf ends in a cut step, with a dark line of shade under it.
  float turfEdge=roughEdge+.5*(fine.g-.16);
  clayTone*=1.-.34*smoothstep(2.12,2.40,turfEdge);
  // Bare dirt skips the grass, which is the dearest part.
  vec3 verge=clayTone;
  if(turfEdge>2.3){
    vec3 field=pasture(sward,dirtWorld,length(vViewPosition));
    vec3 bitten=mix(clayTone*vec3(1.1,1.16,.9),field,.55)*(.72+1.1*fine.g);
    verge=mix(bitten,field,smoothstep(2.75,3.7,roughEdge));
  }
  diffuseColor.rgb=mix(clayTone,verge,smoothstep(2.40,2.52,turfEdge));
  float slab=bedrock(-st.y+.5*(broad.g-.2)*4.,abs(st.x));
  if(slab>0.){
    vec3 up=normalize(cross(dFdx(dirtWorld),dFdy(dirtWorld)));up*=sign(up.y);
    float dust=smoothstep(.55,.95,up.y)*(1.-smoothstep(.3,1.5,abs(st.x)+.8*(fine.r-.2)));
    diffuseColor.rgb=mix(diffuseColor.rgb,mix(limestone(gravel,dirtWorld,up,smoothstep(2.2,3.4,abs(st.x))),clayTone,.5*dust),slab*smoothstep(.52,.80,.45*slab+2.6*(broad.r-.12)+.9*(1.-up.y)));
  }
`;export{de as ahead,dr as build,ai as daylight,ur as decking,di as dirt,nr as heavens,tr as hills,ni as plants,li as shape,ui as tools};