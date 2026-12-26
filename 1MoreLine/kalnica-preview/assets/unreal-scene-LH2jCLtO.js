import{h as e,i as t,r as n,t as r,u as i}from"./sunspot-Bd2n46fw.js";import{c as a,l as o,o as s,s as c}from"./workshop-VxpSCKol.js";import{$ as l,B as u,Bt as d,Ct as f,D as p,E as m,Et as h,It as g,K as _,M as v,N as y,O as b,Ot as x,Q as ee,T as S,V as C,Wt as w,Y as T,Z as E,at as te,b as D,dt as ne,gt as re,it as O,j as ie,lt as k,n as A,nt as j,rt as M,st as N,t as P,yt as F}from"./BufferGeometryUtils-Ds4cTYwa.js";var I=[[18,-15,40,16],[150,-15,44,16],[297,13,13,13],[415,15,38,16],[555,-14,40,16],[720,-14,44,16],[752,12.4,12,12],[905,-17,40,18],[1025,-15,46,16],[1125,15,44,16],[1207,0,30,26]].map(([e,t,n,r])=>{let i=o.world(0,e),a=o.heading(e);return{x:i.right+t*Math.cos(a),z:-i.forward+t*Math.sin(a),sin:Math.sin(a),cos:Math.cos(a),long:n/2,wide:r/2}}),L=512,R=Math.min(...I.map(e=>e.x))-30,z=Math.min(...I.map(e=>e.z))-30,ae=Math.max(...I.map(e=>e.x))+30-R,B=Math.max(...I.map(e=>e.z))+30-z,V=e=>e.toFixed(3),oe=`
  uniform sampler2D bloomMap;
  float poppyField(vec2 p,float ragged){
    return 1.-smoothstep(.5,1.,2.*texture2D(bloomMap,(p-vec2(${V(R)},${V(z)}))/vec2(${V(ae)},${V(B)})).r+ragged);
  }
`;function se(e){let t=(t,n,r,i,a)=>{let o=[0,-.02,0],s=[.1,.015,.02],c=[];for(let t=0;t<e;t++){let n=t*2*Math.PI/e;o.push(.052*Math.sin(n),.02,.052*Math.cos(n)),s.push(.86,.07,.03),c.push(0,1+(t+1)%e,1+t)}if(e>3){c.push(e+1,e+2,e+3),o.push(-.006,0,0,.006,0,0,0,-n,0);for(let e=0;e<3;e++)s.push(.13,.22,.06)}let l=new p().setAttribute(`position`,new u(o,3)).setAttribute(`color`,new u(s,3));return l.setIndex(c),l.computeVertexNormals(),l.rotateX(i).rotateY(a).translate(t,n,r)};return P([t(0,.36,0,.25,0),t(.1,.27,.05,-.3,2.1),t(-.08,.22,-.09,.35,4.2)])}function ce(t,n){let r=new T(se(5),function(){let t=new N({vertexColors:!0,side:2,emissive:3015680});return t.onBeforeCompile=t=>e(t,.55,.07),t.customProgramCacheKey=()=>`poppies`,t}(),t.length),i={unit:1,per:n?700:1500,near:n?50:42,least:.03,last:n?110:190,grow:`size`,far:se(3),swap:.7};return t.forEach((e,t)=>r.setMatrixAt(t,e)),r.name=`Poppies`,r.userData.thin=i,r}function le(e,t,n,r){let i=new ne,a=[];for(let o of I){let s=Math.round(Math.PI*o.long*o.wide*(n?1.6:4)),c=0;for(let n=0;n<s*4&&c<s;n++){let n=2*r()-1,s=2*r()-1,l=Math.hypot(n,s);if(l>1||r()<j.smoothstep(l,.45,1))continue;let u=o.x+n*o.long*o.sin+s*o.wide*o.cos,d=o.z-n*o.long*o.cos+s*o.wide*o.sin,f=e.local(u,-d);f.d<e.finish+5&&(Math.abs(f.x)<2.7||t.away(u,d)<2.7)||(i.position.set(u,(Math.abs(f.x)<6?e.soil(f.x,f.d):t.height(u,d))-.02,d),i.rotation.set(0,r()*6.3,0),i.scale.setScalar(.85+.6*r()),i.updateMatrix(),a.push(i.matrix.clone()),c++)}}return a}var H=new w(-.52,.387,.6).normalize(),ue=new w(-.74,.391,-.51).normalize(),de={light:6e-4,medium:.00105,strong:.0017},et=e=>`vec3(${e.toArray().map(e=>e.toFixed(5)).join(`,`)})`,U=`
  vec3 horizonTone(vec3 ray,vec3 sun){
    float mu=max(0.,dot(normalize(vec3(ray.x,1e-4,ray.z)),sun));
    return mix(vec3(.56,.70,.95),vec3(1.12,.92,.68),.10+.66*mu*mu)+vec3(1.,.76,.44)*.24*pow(mu,6.);
  }
`;function W(e,t=de.medium){let n=D;n.fog_pars_vertex=`
    #ifdef USE_FOG
      varying vec4 haze; uniform float fogDensity;
      ${U}
      // Red to blue is the colour of the air, alpha how much of it lies in between.
      vec4 airBetween(vec3 ray){
        float away=length(ray),rise=ray.y*.0062;
        // Thicker low in the valley: the mean of a density that falls with height.
        float thick=exp(-(cameraPosition.y+75.)*.0062)*(abs(rise)<.002 ? 1. : (1.-exp(-rise))/rise);
        // Clear around the rider and as far as the next landing.
        float through=away*away/(away+150.);
        return vec4(horizonTone(ray,fogDensity<0. ? ${et(ue)} : ${et(H)}),1.-exp(-abs(fogDensity)*through*thick));
      }
    #endif`,n.fog_vertex=`
    #ifdef USE_FOG
      haze=airBetween((vec4(mvPosition.xyz,0.)*viewMatrix).xyz);
    #endif`,n.fog_pars_fragment=`
    #ifdef USE_FOG
      varying vec4 haze;
    #endif`,n.fog_fragment=`
    #ifdef USE_FOG
    {
      vec4 air=vec4(haze.rgb,1.);
      #ifdef TONE_MAPPING
        air.rgb=toneMapping(air.rgb);
      #endif
      gl_FragColor.rgb=mix(gl_FragColor.rgb,linearToOutputTexel(air).rgb,haze.a);
    }
    #endif`;let r=new C(0xffffff,t),a=t;Object.defineProperty(r,"density",{get:()=>i.z<0?-a:a,set:e=>{a=Math.abs(e)}}),e.fog=r}var{sin:tt,cos:nt,hypot:rt,floor:it,abs:G,exp:at}=Math,K=j.smoothstep,q=j.lerp,J=Array.from({length:Math.ceil(o.finish/8)},(e,t)=>o.world(0,t*8)),ot=e=>[Math.min(...e),Math.max(...e)],[st,ct]=ot(J.map(e=>e.right)),[lt,ut]=ot(J.map(e=>e.forward)),Y={x:(st+ct)/2,z:-(lt+ut)/2},X={x:(ct-st)/2+170,z:(ut-lt)/2+170},dt=Math.atan2(J.at(-1).right-J[0].right,J.at(-1).forward-J[0].forward),en=(e,t)=>{let n=tt(e*127.1+t*311.7)*43758.5453;return n-it(n)};function tn(e,t){let n=it(e),r=it(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a);return q(q(en(n,r),en(n+1,r),o),q(en(n,r+1),en(n+1,r+1),o),s)*2-1}var nn=(e,t)=>.62*tn(e,t)+.27*tn(2.1*e+7,2.1*t-3)+.11*tn(4.3*e-11,4.3*t+5),rn=(e,t)=>{let n=G(nn(e,t));return Math.min(1,2.6*n)-.55};function an(e,t){let n=rt(e-Y.x,t-Y.z),r=Math.atan2(e-Y.x,Y.z-t),i=.5-.5*nt(r-dt),a=1-K(n,260,760),o=-146+118*i*a;o+=(26+44*K(n,300,900))*nn(e*.0042,t*.0042)*K(n,150,420),o+=17*rn(e*.0085,t*.0085+4)*K(n,180,380)*(1-.6*K(n,1100,2400));let s=(e,t)=>.5+.5*tt(e*r+t)+.35*tt((2*e+1)*r-t);return o+=(74+58*s(3,1.2))*at(-(((n-980)/330)**2)),o+=(128+92*s(4,2.6))*at(-(((n-1900)/520)**2)),o+=(215+130*s(5,.4))*at(-(((n-3300)/760)**2))}var on={bloomMap:{value:function(){let e=new Uint8Array(L*L);for(let t=0;t<L;t++)for(let n=0;n<L;n++){let r=R+(n+.5)*ae/L,i=z+(t+.5)*B/L,a=2;for(let e of I)a=Math.min(a,Math.hypot(((r-e.x)*e.sin-(i-e.z)*e.cos)/e.long,((r-e.x)*e.cos+(i-e.z)*e.sin)/e.wide));e[t*L+n]=Math.round(a*127.5)}let t=new y(e,L,L,f);return t.magFilter=t.minFilter=l,t.needsUpdate=!0,t}()}},sn=oe+`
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
`;function cn(e){let t=new k({map:e,roughness:1});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,on),e.vertexShader=`varying vec3 ranchAt;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 ranchAt=position;`),e.fragmentShader=`varying vec3 ranchAt;
`+e.fragmentShader.replace(`void main() {`,sn+`void main() {`).replace(`#include <map_fragment>`,`diffuseColor.rgb=pasture(map,ranchAt,length(vViewPosition));`)},t.customProgramCacheKey=()=>`ranch`,t}function ln(e,r,i,o,c){let l=[];for(let e=-46;e<r.finish+90;e+=4){let t=r.world(0,e),n=r.heading(e);l.push({x:t.right,z:-t.forward,y:r.base(e),sin:tt(n),cos:nt(n),b:s(e)})}let d=new M,f=new w,m=[0,0,0,0,0,0];for(let e of l){let t=e.x-Y.x,n=e.z-Y.z;m[0]+=t*t,m[1]+=t*n,m[2]+=t,m[3]+=n*n,m[4]+=n,m[5]++,f.add(new w(t*e.y,n*e.y,e.y))}d.set(m[0],m[1],m[2],m[1],m[3],m[4],m[2],m[4],m[5]);let h=f.applyMatrix3(d.invert()),g=(e,t)=>h.x*(e-Y.x)+h.y*(t-Y.z)+h.z;for(let e of l)e.y-=g(e.x,e.z);let _=2*X.x,v=2*X.z,y=o?3.4:2.7,b=Math.round(_/y),x=Math.round(v/y),ee=new re(_,v,b,x).rotateX(-Math.PI/2).translate(Y.x,0,Y.z),{position:S}=ee.attributes,C=new Float32Array(S.count),T=new Float32Array(S.count);for(let e=0;e<S.count;e++){let t=S.getX(e),n=S.getZ(e),i=0,o=1/3600**2,c=1/0;for(let e of l){let r=(t-e.x)**2+(n-e.z)**2,s=1/(r+44)**2;if(o+=s,i+=e.y*s,r<7225){let o=(t-e.x)*e.cos+(n-e.z)*e.sin,c=+(o>0);i+=s*a(Math.sqrt(r),e.b[c],e.b[3+c]*Math.min(1,G(o)/Math.sqrt(r+.01)))}r<c&&(c=r)}let u=Math.sqrt(c),d=g(t,n)+i/o;if(u<13){let e=r.local(t,-n),i=s(e.d),o=+(e.x>0);d=q(r.base(e.d)+a(G(e.x),i[o],i[3+o]),d,K(u,6,13))}d+=K(u,9,52)*(5.4*rn(t*.021,n*.021)+1.1*nn(t*.09,n*.09))+.22*K(u,7,14)*nn(t*.31,n*.31),d=q(d,an(t,n),K(u,70,215)),S.setY(e,d),T[e]=u,C[e]=3*(1-K(u,4.5,8.5))}let E=(e,t)=>{let n=j.clamp((e-Y.x+_/2)*b/_,0,b-.001),r=j.clamp((t-Y.z+v/2)*x/v,0,x-.001);return{n:it(r)*(b+1)+it(n),u:n%1,v:r%1}},D=(e,t,n)=>{let{n:r,u:i,v:a}=E(t,n),o=e(r),s=e(r+1),c=e(r+b+1),l=e(r+b+2);return i+a<1?o+(s-o)*i+(c-o)*a:l+(s-l)*(1-a)+(c-l)*(1-i)},ne=(e,t)=>D(e=>S.getY(e),e,t),O=c.attributes.position,ie=c.attributes.uv;for(let e=0;e<O.count;e++){let t=G(ie.getX(e))/.35,n=r.smooth(7,13,t);n&&O.setY(e,q(O.getY(e),ne(O.getX(e),O.getZ(e)),n)-.05*r.smooth(16,22,t))}ee.computeVertexNormals();let k=Float32Array.from({length:S.count},(e,t)=>S.getY(t));for(let e=0;e<S.count;e++)S.setY(e,k[e]-C[e]);let A=cn(i);n(e,`Ranch hills`,A,ee,T,o);let N=[],P=[],F=[],I=o?216:432,L=[170];for(let e=230;e<4600;e+=(e<700?16:e<1500?34:82)*(o?1.4:1))L.push(e);for(let[e,t]of L.entries())for(let e=0;e<I;e++){let n=e*2*Math.PI/I,r=Y.x+t*tt(n),i=Y.z-t*nt(n),a=Math.min(_/2-G(r-Y.x),v/2-G(i-Y.z));N.push(r,an(r,i)-30*K(a,0,14)-.4,i),P.push(a>40)}for(let e=1;e<L.length;e++)for(let t=0;t<I;t++){let n=e*I+t,r=e*I+(t+1)%I;for(let e of[[n-I,r-I,n],[n,r-I,r]])e.every(e=>P[e])||F.push(...e)}let R=new p;R.setAttribute(`position`,new u(N,3)),R.setAttribute(`uv`,new u(new Float32Array(N.length/3*2),2)),R.setIndex(F),R.computeVertexNormals();let z=new te(R,A);return z.name=`Ranch valley`,t(e,z,I,L),{height:(e,t)=>D(e=>k[e],e,t),away:(e,t)=>D(e=>T[e],e,t)}}function un(e){let t=new te(new g(1,40,20),new x({side:1,depthWrite:!1,uniforms:{sunRay:{value:i}},vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*ray,1.);
        gl_Position=p.xyww;
      }`,fragmentShader:`
      varying vec3 ray;
      uniform vec3 sunRay;
      ${U}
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
      }`}));t.name=`Ranch sky`,t.frustumCulled=!1,t.renderOrder=10,e.add(t)}var Z=e=>c.find(t=>t.id===e),dn=6011,er=()=>(dn=dn*16807%0x7fffffff)/0x7fffffff,Q=(e,t)=>e+(t-e)*er();function tr(e,t){let n=Array.from({length:15},(e,t)=>{let n=t*2.4+er(),r=t<2?1:Q(-.45,.75);return{n:new w(Math.cos(n)*Math.sqrt(Math.max(0,1-r*r)),r,Math.sin(n)*Math.sqrt(Math.max(0,1-r*r))),at:Q(.56,.84)}}),r=new w,i=[1,2,3].map(()=>new w(Q(2,5),Q(2,5),Q(2,5)));return[e,t].map(e=>{let t=A(new _(1,e).deleteAttribute(`uv`).deleteAttribute(`normal`)),a=t.attributes.position;for(let e=0;e<a.count;e++){r.fromBufferAttribute(a,e);let t=1;for(let{n:e,at:i}of n){let n=r.dot(e);n>0&&(t=Math.min(t,i/n))}t*=1+.035*Math.sin(r.dot(i[0])*2)+.025*Math.sin(r.dot(i[1])*4)+.02*Math.sin(r.y*17+3*r.x),a.setXYZ(e,r.x*t,r.y*t,r.z*t)}return t.computeVertexNormals(),t})}var nr=`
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
`;function rr(e){let t=new k({map:e,roughness:.93,flatShading:!0});t.onBeforeCompile=e=>{e.vertexShader=`varying vec3 rockAt;
`+e.vertexShader.replace(`#include <project_vertex>`,`
      #include <project_vertex>
      {
        vec4 w=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          w=instanceMatrix*w;
        #endif
        rockAt=w.xyz;
      }`),e.fragmentShader=`varying vec3 rockAt;
`+e.fragmentShader.replace(`void main() {`,nr+`void main() {`).replace(`#include <map_fragment>`,`vec3 rockUp=normalize(cross(dFdx(rockAt),dFdy(rockAt)));
 diffuseColor.rgb*=limestone(map,rockAt,rockUp,1.);`)};let n=t.onBeforeCompile;return t.onBeforeCompile=(e,t)=>{n(e,t),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_maps>`,`
      #include <normal_fragment_maps>
      {
        vec3 w=abs(rockUp);w=pow(w,vec3(4.));w/=w.x+w.y+w.z;
        #define grit(s,o) (texture2D(map,rockAt.zy*s+o).g*w.x+texture2D(map,rockAt.xz*s+o).g*w.y+texture2D(map,rockAt.xy*s+o).g*w.z)
        float deep=.16*grit(.13,.2)+.06*grit(.42,.7)+.018*sin(rockAt.y*13.+9.*grit(.09,.1));
        vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,normal),r2=cross(normal,px);
        float det=dot(px,r1);
        normal=normalize(abs(det)*normal-sign(det)*(dFdx(deep)*r1+dFdy(deep)*r2)*(1.-smoothstep(14.,60.,length(vViewPosition))));
      }`)},t.customProgramCacheKey=()=>`limestone`,t}var ir=o.jumps.find(e=>e.face===`wood`&&!e.drop),ar=o.world(0,ir.lip-ir.ramp/2),or={gap:.012,coated:()=>!1,finish:`
  float rust=1.-smoothstep(7.,8.,distance(boardWorld.xz,vec2(${ar.right.toFixed(2)},${(-ar.forward).toFixed(2)})));
  vec3 iron=mix(vec3(.050,.020,.012),vec3(.155,.062,.030),clamp(grainy*1.5+.16*sin(boardWorld.x*3.1+boardWorld.y*7.),0.,1.));
  iron=mix(iron,vec3(.33,.25,.18)*(.6+grainy),path*.55);
  vec3 grey=vec3(.225,.135,.085)*(.42+grainy*1.5)*(1.-.25*path);
  diffuseColor.rgb=mix(mix(diffuseColor.rgb,grey,.72),iron,rust);`};function sr(e,t,n,r,{timber:i,gravel:a}){dn=6011;let o=new ne,s=new ie,c=(e,r)=>{if(n.away(e,r)>11)return n.height(e,r);let i=t.local(e,-r);return Math.abs(i.x)<7?t.soil(i.x,i.d):j.lerp(t.soil(i.x,i.d),n.height(e,r),t.smooth(7,11,Math.abs(i.x)))},l=(e,n)=>{let r=t.world(e,n);return new w(r.right,c(r.right,-r.forward),-r.forward)},d=(e,t)=>Math.abs(e-Y.x)<X.x-16&&Math.abs(t-Y.z)<X.z-16,f=(e,t)=>d(e,t)?c(e,t):an(e,t),m=[0,1,2,3,4].map(e=>e<3?tr(r?5:8,r?2:4):tr(r?2:3,1)),h=[[],[],[],[],[]],g=0,_=(e,t,n,r,i,a,s=!1)=>{o.position.copy(e),o.position.y+=t,o.rotation.set(0,a,Q(-.12,.12),`YXZ`),o.scale.set(n,r,i),o.updateMatrix(),h[s?3+g++%2:g++%3].push(o.matrix.clone())},v=(e,n,r,i,a,o)=>_(l(e,n),r,i,a,o,-t.heading(n)+Q(-.4,.4));for(let[e,t,n]of[[-3.6,-13,1.5],[3.9,-11,1.1],[-4.4,-6,.9],[4.6,-4,1.7],[-3.5,1,.7],[3.7,4,.8],[-5.6,7,1.4],[5.4,12,1],[-4.3,15,.6],[6.9,-15,2.3],[-7.5,-17,2.6],[1.8,-21,1.7],[-2.2,-22,1.3]])v(e,t,.1*n,n*1.25,n*.72,n);let y=(e,n=0)=>t.jumps.filter(t=>{let n=Z(e);return t.lip>n.from&&t.lip<n.to})[n],b=y(`K4`);for(let[e,t,n,r,i,a]of[[-2.9,2.6,.55,1.7,1.5,2.5],[2.85,2.9,.45,1.6,1.35,2.7],[-3.6,5.2,.1,1.5,1.2,1.6],[3.5,.7,.1,.9,.9,1.1]])v(e,b.lip+t,n,r,i,a);let x=y(`K19`);for(let[e,t,n,r,i,a]of[[-3.3,-.7,-.8,1.6,1.6,1.5],[3.4,-.9,-.7,1.7,1.6,1.7],[-4.6,-3,-.2,1.6,1.3,2],[4.8,-3.6,-.2,1.8,1.4,2],[-3.6,1.7,.1,1.1,.9,1.2],[3.7,1.9,0,1.3,1,1.1],[-5.2,.8,0,1.2,.8,1.1],[4.9,3.4,0,.8,.6,.8]])v(e,x.lip+t,n-.75,r,i,a);for(let e of[x,y(`K35`)])for(let[n,r,i]of[[-2.3,.8,1.3],[-.6,.72,1.75],[1.25,.78,1.5],[2.6,1,1.1],[-1.6,1.75,1.8],[.5,1.7,1.6],[2,1.85,1.6],[-.4,2.6,1.9],[1.5,2.7,1.5]]){let a=t.world(n,e.lip-.25+.32*r+Q(-.12,.2));r<e.rise+.5&&_(new w(a.right,t.profile(e.lip-.01,!1)-r,-a.forward),0,.98*i,.6*i,.7*i,-t.heading(e.lip)+Q(-.25,.25))}for(let e of[x,y(`K35`)])for(let n of[-1,1])for(let[r,i,a]of[[-.5,1,1.4],[-1.9,.95,1.2],[-1.1,1.7,1.7],[-3.1,.9,1]]){let o=n*((e.half??1.9)+.55+.35*i),s=t.world(o,e.lip+r);_(new w(s.right,t.profile(e.lip-.01,!1)-i,-s.forward),0,.75*a,.6*a,a,-t.heading(e.lip)+Q(-.3,.3))}let C=t.bends.find(e=>e.from>x.lip+20),te=(C.from+C.to)/2;for(let[e,t,n,r,i,a]of[[-4.2,3.5,1.1,1.3,2.5,1.6],[-5.2,.6,.4,1.4,1.4,1.5],[-4.6,6.6,.3,1.1,1.2,1.3]])v(e,te+t,n,r,i,a);let D=y(`K35`);for(let[e,t,n,r,i,a]of[[-3,-.6,-.8,1.4,1.6,1.5],[3.1,-.8,-.7,1.5,1.7,1.4],[-4.3,-1.6,-.2,1.8,1.5,1.7],[4.4,-2,0,1.7,1.6,1.9],[-3.4,1.4,0,1.2,.9,1],[3.7,1.6,0,1.1,.8,1.2]])v(e,D.lip+t,n-.75,r,i,a);for(let e=0,t=0;e<(r?26:44)&&t<900;t++){let t=Y.x+Q(-1,1)*(X.x-50),r=Y.z+Q(-1,1)*(X.z-50);if(n.away(t,r)<13)continue;let i=n.height(t+3,r)-n.height(t-3,r),a=n.height(t,r+3)-n.height(t,r-3);if(Math.hypot(i,a)/6<.34)continue;e++;let o=Math.atan2(a,i)+Math.PI/2;for(let e=0;e<4;e++){let e=Q(.5,2.1),n=Q(-6,6),i=t+Math.cos(o)*n,a=r+Math.sin(o)*n;_(new w(i,c(i,a),a),.05*e,e*1.5,e*.8,e,-o+Q(-.3,.3),!0)}}let re=rr(a);m.forEach(([t,n],i)=>{let a=new T(t,re,h[i].length);h[i].forEach((e,t)=>a.setMatrixAt(t,e)),a.castShadow=a.receiveShadow=!0,a.name=`Limestone`,Object.assign(a.userData,{far:n,swap:i<3?r?90:150:190,per:i<3?12:r?60:26}),e.add(a)});let A=[],M=new w(0,1,0);function N(e,t,n,r,i,a=new w(0,0,1)){let o=t.clone().sub(e),s=o.length();o.divideScalar(s);let c=a.clone().addScaledVector(o,-o.dot(a)).normalize(),l=new w().crossVectors(o,c),u=new O().makeBasis(l,o,c);u.scale(new w(n,s,r)),A.push({m:u.setPosition(e.clone().add(t).multiplyScalar(.5)),c:i})}let P=(e,n,r)=>{let i=t.world(e,r);return new w(i.right,n,-i.forward)},F=y(`K16`,1),I=t.rampHalf,L=e=>t.heading(e),R=e=>new w(Math.sin(L(e)),0,-Math.cos(L(e))),z=e=>t.profile(e,!1)-.16,ae=(e,t)=>l(e,t).y-.25,B=F.lip-F.ramp+.5;for(let e=-I-.1;e<I+.12;e+=.148){let t=z(B)+.05-.04*er(),n=ae(e,B);t-n>.15&&N(P(e,n,B),P(e,t,B),.136,.026,0xa98b6a,R(B))}let V=[];function oe(e){e.forEach((t,n)=>{let r=new w(Q(-.07,.07),1.25,Q(-.07,.07));if(N(t.clone().addScaledVector(M,-.4),t.clone().add(r),.105,.09,[9140838,0x9a8a75,7299410][n%3]),!n)return;let i=e[n-1];if(!(i.distanceTo(t)>7))for(let e of[.32,.62,.92,1.16])for(let n=0;n<3;n++){let r=n=>{let r=i.clone().lerp(t,n);return r.y+=e-.05*Math.sin(Math.PI*n),r},a=r(n/3),o=r((n+1)/3);V.push(a.x,a.y,a.z,o.x,o.y,o.z)}})}let se=(e,t,n,r=3.1)=>{let i=[];for(let a=t;a<=n;a+=r)i.push(l(e,a+Q(-.2,.2)));return i};oe(se(-7.4,Z(`K12`).from-5,Z(`K14`).to-4)),oe(se(8.4,Z(`K22`).from-6,Z(`K22`).to+2));let ce=[];for(let e=-150;e<=170;e+=3.6){let t=e,r=78+.16*e+5*Math.sin(e*.021);n.away(t,r)>10&&ce.push(new w(t,c(t,r),r))}oe(ce);let le=new ee(new p().setAttribute(`position`,new u(V,3)),new E({color:7170659,transparent:!0,opacity:.7}));e.add(le);let H=[];for(let e=0;e<9;e++){let t=-330+e*82,n=-215-34*e+e%2*9;H.push(new w(t,f(t,n),n))}let ue=[];H.forEach((e,t)=>{N(e.clone().addScaledVector(M,-1),e.clone().addScaledVector(M,10.5),.3,.3,5982778);let n=new w(.38,0,.92);if(N(e.clone().addScaledVector(M,9.7).addScaledVector(n,-1.2),e.clone().addScaledVector(M,9.7).addScaledVector(n,1.2),.16,.12,5982778,M),t)for(let r of[-1.1,0,1.1])for(let i=0;i<10;i++){let a=i=>{let a=H[t-1].clone().lerp(e,i).addScaledVector(n,r);return a.y+=9.85-9*i*(1-i),a},o=a(i/10),s=a((i+1)/10);ue.push(o.x,o.y,o.z,s.x,s.y,s.z)}}),e.add(new ee(new p().setAttribute(`position`,new u(ue,3)),new E({color:2829875,transparent:!0,opacity:.55})));let de=new k({map:i,roughness:.9}),et=new S(1,1,1),U=et.attributes.uv;for(let e=0;e<U.count;e++)U.setXY(e,U.getX(e)*.11+.115,U.getY(e)*.8);let W=new T(et,de,A.length);A.forEach((e,t)=>{W.setMatrixAt(t,e.m),W.setColorAt(t,s.setHex(e.c).multiplyScalar(Q(1.5,2.3)))}),W.castShadow=W.receiveShadow=!0,W.name=`Ranch lumber`,W.userData.per=70,e.add(W),cr(e,t,c)}function cr(e,t,n){let r=[],i=(e,t)=>r.push({g:e,c:t}),a=(e,t,n,r)=>{let a=new w(...e),o=new w(...t),s=o.clone().sub(a);i(new v(n,n,s.length(),7).applyQuaternion(new F().setFromUnitVectors(new w(0,1,0),s.clone().normalize())).translate((a.x+o.x)/2,(a.y+o.y)/2,(a.z+o.z)/2),r)},o=(e,t)=>[e[0],e[1],t],s=3116948,c=1513755,l=[-.5,.34,0],u=[.56,.34,0],f=[-.09,.33,0],p=[.33,.8,0],h=[.36,.68,0],g=[-.22,.62,0];for(let e of[l,u]){i(new d(.31,.03,8,30).translate(e[0],e[1],0),c),i(new d(.275,.011,5,30).translate(e[0],e[1],0),4869456);for(let t=0;t<9;t++){let n=t*Math.PI/4.5;a([e[0],e[1],.02*(t%2*2-1)],[e[0]+.27*Math.cos(n),e[1]+.27*Math.sin(n),0],.0022,0x9b9ea1)}}a(f,h,.026,s),a(g,p,.02,s),a(f,g,.02,s);for(let e of[-.05,.05])a(o(l,e),o(f,e*.6),.012,s),a(o(l,e),o(g,e*.4),.01,s),a(o(u,e*1.2),[.4,.62,e*1.2],.017,c);a([.4,.62,0],[.315,.86,0],.019,c),a([.325,.87,0],[.37,.89,0],.018,c),a([.33,.93,-.38],[.37,.89,-.12],.012,c),a([.37,.89,-.12],[.37,.89,.12],.012,c),a([.37,.89,.12],[.33,.93,.38],.012,c),a([.325,.93,-.39],[.335,.93,-.27],.017,9263674),a([.335,.93,.27],[.325,.93,.39],.017,9263674),a(g,[-.25,.71,0],.013,c),i(new S(.25,.035,.11).rotateZ(.22).translate(-.25,.73,0),c),i(new v(.062,.062,.012,20).rotateX(Math.PI/2).translate(f[0],f[1],.05),5593179),a([f[0]-.12,f[1]+.11,.07],o(f,.07),.01,c),a(o(f,-.07),[f[0]+.12,f[1]-.11,-.07],.01,c),i(new S(.09,.018,.1).translate(f[0]-.12,f[1]+.11,.13),c),i(new S(.09,.018,.1).translate(f[0]+.12,f[1]-.11,-.13),c);for(let[e,t]of[[-.05,.35],[.13,-.35]])a([e-t*.1,-.12,.24-t*.2],[e+t*.35,1.02,.2+t*.12],.035,8021584);let _=r.map(({g:e,c:t})=>{let n=e.index?e.toNonIndexed():e,r=new ie(t),i=new Float32Array(n.attributes.position.count*3);n.deleteAttribute(`uv`);for(let e=0;e<i.length;e+=3)r.toArray(i,e);return n.setAttribute(`color`,new m(i,3))}),y=new te(P(_),new k({vertexColors:!0,roughness:.5,metalness:.15})),b=(Z(`K18`).from+Z(`K18`).to)/2+5,x=t.world(3.5,b);y.position.set(x.right,n(x.right,-x.forward)+.01,-x.forward),y.rotation.set(-.15,-t.heading(b)+Math.PI/2-.25,0,`YXZ`),y.castShadow=y.receiveShadow=!0,y.name=`Spare bike`,e.add(y)}var lr=e=>{let t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function ur(e,t,n,r){let i=9181,a=()=>(i=i*16807%0x7fffffff)/0x7fffffff,o=(e,t)=>e+(t-e)*a(),s=(e,t)=>Math.abs(e-Y.x)<X.x-14&&Math.abs(t-Y.z)<X.z-14,l=(e,t)=>s(e,t)?n.height(e,t):an(e,t),u=(e,t,n)=>(l(e+n,t)+l(e-n,t)+l(e,t+n)+l(e,t-n))/4-l(e,t),d=new ne,f=new ie,p=[],m=r?420:760;for(let e=0;e<9e3&&p.length<m;e++){let e=95+1050*a()**1.5,t=a()*Math.PI*2,r=Y.x+e*Math.sin(t),i=Y.z-e*Math.cos(t);if(s(r,i)&&n.away(r,i)<34||u(r,i,14)<.9+.9*a())continue;let c=1+Math.floor(a()*5);for(let e=0;e<c;e++){let e=r+o(-9,9),t=i+o(-9,9);(!s(e,t)||n.away(e,t)>30)&&p.push([e,t,o(2.6,5.2)])}}for(let[e,r]of[[232,-31],[300,-27],[420,24],[545,-24],[640,-30],[752,-34]]){let i=t.world(0,e),a=t.heading(e),s=i.right+r*Math.cos(a),c=-i.forward+r*Math.sin(a);n.away(s,c)>13&&p.push([s,c,o(3,4.4)])}let h=new re(1,1),g=new w,_=(e,t)=>{let n=[];for(let r=0;r<e;r++){let e=r*2.4,i=.2+1.15*lr(r+3);n.push(h.clone().scale(.95*t,.85,1).rotateX(-.35+lr(r)*.5).translate(0,.42,.26*t).rotateX(-i*.5).rotateY(e))}let r=P(n),i=r.attributes.normal,a=r.attributes.position;for(let e=0;e<i.count;e++)g.fromBufferAttribute(a,e).add(new w(0,.1,0)).normalize(),i.setXYZ(e,g.x,g.y,g.z);return r},y=dr(a),b=P([_(r?7:11,1.15).scale(1.5,1.5,1.5).translate(0,.5,0),_(r?3:5,1).translate(.62,.62,.2),_(r?3:5,1).translate(-.6,.5,-.35)]),x=new N({map:y,side:2,alphaTest:.5}),ee=new N({color:3024157}),S=new v(.07,.12,1.1,5,1,!0).translate(0,.45,0),C=p.map(([e,t])=>Math.floor((Math.atan2(e-Y.x,t-Y.z)/Math.PI+1)*2)%4),E=new T(S,ee,p.length),te=Array.from({length:4},(t,n)=>{let r=C.filter(e=>e===n).length,i=new T(b,x,r);return i.castShadow=i.receiveShadow=!0,i.name=`Oaks`,r&&e.add(i),{trees:i,n:0}});E.castShadow=!0,E.name=`Trunks`,e.add(E),p.forEach(([e,t,n],r)=>{let i=te[C[r]],{trees:s}=i,c=i.n++;d.position.set(e,l(e,t)-.12*n,t),d.rotation.set(0,a()*6.3,0),d.scale.set(n*o(.85,1.1),n*o(1,1.3),n*o(.85,1.1)),d.updateMatrix(),s.setMatrixAt(c,d.matrix),E.setMatrixAt(r,d.matrix),s.setColorAt(c,f.setHSL(o(.21,.27),o(.22,.36),o(.26,.37)))});let D=_(r?9:15,1),O=[],k=e=>c.find(t=>t.id===e),A=(e,t,n,r=2.9,i=5)=>{for(let s=0;s<n;s++)O.push([(a()<.5?-1:1)*(r+i*a()**1.4),o(e,t),o(.45,1.15)])};A(k(`K17`).from,k(`K17`).to,14,3.1),A(k(`K19`).from+6,k(`K20`).to,46,3.4),A(k(`K24`).to-14,k(`K27`).from+4,34,3.3),A(k(`K29`).from-6,k(`K29`).to,14,3.6),A(k(`K31`).from,k(`K33`).to,70,3.4,9),A(k(`K34`).from,k(`K35`).to,64,2.9,7),A(k(`K18`).from,k(`K18`).to,26,3.2,8),A(k(`K1`).from,k(`K1`).to,10,3.5,6),A(k(`K9`).from,k(`K10`).to,12,4.2,6);let j=O.filter(([e,n])=>{let r=t.world(e,n);return Math.abs(t.local(r.right,r.forward).d-n)<2}),M=[];for(let e=0;e<4e3&&M.length<(r?160:320);e++){let e=Y.x+o(-1,1)*(X.x-60),t=Y.z+o(-1,1)*(X.z-60);n.away(e,t)>12&&u(e,t,7)>.22&&M.push([e,t,o(.6,1.5)])}let F=new T(D,new N({map:y,side:2,alphaTest:.45}),j.length+M.length);[...j.map(([e,r,i])=>{let a=t.world(e,r),o=Math.abs(e)<6?t.soil(e,r):n.height(a.right,-a.forward);return[a.right,o,-a.forward,i]}),...M.map(([e,t,r])=>[e,n.height(e,t),t,r])].forEach(([e,t,n,r],i)=>{d.position.set(e,t-.08*r,n),d.rotation.set(0,a()*6.3,0),d.scale.set(r*o(.9,1.7),r*o(.65,1.05),r*o(.9,1.7)),d.updateMatrix(),F.setMatrixAt(i,d.matrix),F.setColorAt(i,f.setHSL(o(.17,.27),o(.16,.34),o(.42,.62)))}),F.castShadow=F.receiveShadow=!0,F.name=`Brush`,F.userData.per=r?500:150,e.add(F);let I=le(t,n,r,a),L=r?500:1e3,R=0,z=[[-4.5,-8],[4.2,-1],[-4,9],[4.8,18],[-4.4,26],[4.5,46],[-5,70],[4.6,143],[-4.8,190],[5,300],[-4.6,405],[4.4,548],[-4.8,712],[4.9,1052],[-4.4,1122]];for(let e=0;R<L&&e<6e3;e++){let[e,n]=z[Math.floor(z.length*a()**1.35)],r=e+o(-1,1)*2.2*a(),i=n+o(-1,1)*8*a();if(Math.abs(r)<2.7)continue;let s=t.world(r,i);d.position.set(s.right,t.soil(r,i)-.01,-s.forward),d.rotation.set(0,a()*6,0),d.scale.setScalar(o(.8,1.3)),d.updateMatrix(),I.push(d.matrix.clone()),R++}e.add(ce(I,r)),ei(e,n,a)}function dr(e){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`);n.scale(2,2);for(let t=0;t<950;t++){let t=e()*Math.PI*2,r=e()**.62*(44+15*Math.sin(3*t+1)+5*Math.sin(7*t)),i=64+r*Math.cos(t),a=66+r*.94*Math.sin(t),o=.45+.75*e()*(1.25-a/128);n.fillStyle=`rgb(${Math.round(150*o)},${Math.round(168*o)},${Math.round(104*o)})`,n.beginPath(),n.ellipse(i,a,1.2+2*e(),.7+1.1*e(),e()*3,0,7),n.fill()}let r=new b(t);return r.colorSpace=h,r}function ei(e,t,n){let r=(e,t,n,r,i,a)=>new g(.5,8,6).scale(e,t,n).translate(r,i,a),i=(e,t)=>new v(.07,.05,.75,5).translate(e,.37,t),a=P([r(.72,.86,1.9,0,1.05,0),r(.62,.72,.8,0,1.12,.62),r(.34,.4,.62,0,.82,1.22),r(.26,.3,.5,0,.52,1.46),i(-.22,.68),i(.22,.68),i(-.22,-.7),i(.22,-.7)]),o=new T(a,new k({roughness:.9}),16),s=new ne,c=new ie,l=0;for(let e=0;e<600&&l<o.count;e++){let[e,r]=[[-90,60],[-330,-60],[70,-60],[60,-250]][l%4],i=e+(n()-.5)*44,a=r+(n()-.5)*40;t.away(i,a)<20||(s.position.set(i,t.height(i,a)-.03,a),s.rotation.y=n()*6.3,s.scale.setScalar(.92+.2*n()),s.updateMatrix(),o.setMatrixAt(l,s.matrix),o.setColorAt(l++,c.setHex([1841173,3874835,2235416,5910553][l%4])))}o.count=l,o.castShadow=!0,o.name=`Cattle`,e.add(o)}function ti(e,t,n){t.target.position.set(Y.x,-60,Y.z);let{away:a,box:o}=r(H,t.target.position,n);t.position.copy(t.target.position).addScaledVector(H,a),Object.assign(t.shadow.camera,o),t.shadow.camera.updateProjectionMatrix(),i.copy(H),t.color.setHex(0xffd8a6),t.intensity=5.8,t.userData.haze=.35,W(e)}var $=e=>o.jumps.find(t=>{let n=c.find(t=>t.id===e);return t.lip>n.from&&t.lip<n.to}),ni=[[$(`K4`).lip-.15,$(`K4`).lip+$(`K4`).deck-1.2,9],[$(`K19`).lip-2.2,$(`K19`).lip+2.4,4],[$(`K35`).lip-2,$(`K35`).lip+2.2,4],[-40,-8,9]],ri=-40,ii=o.finish+40;function ai(){let e=2048,t=(ii-ri)/e,n=new Uint8Array(e*4),r=Array.from({length:e},(e,n)=>o.soil(0,ri+(n+.5)*t)),i=Math.round(9/t),a=[0];for(let e of r)a.push(a.at(-1)+e);let s=r.map((t,n)=>{let r=Math.max(0,n-i),o=Math.min(e,n+i+1);return(a[o]-a[r])/(o-r)});for(let i=0;i<e;i++){let e=Math.max(0,i-2),a=Math.min(2047,i+2),o=(r[a]-s[a]-(r[e]-s[e]))/((a-e)*t);n.set([j.clamp(128+(r[i]-s[i])*120,0,255),j.clamp(128+o*260,0,255),0,255],i*4)}let c=new y(n,e,1);return c.magFilter=c.minFilter=l,c.needsUpdate=!0,{shape:{value:c},...on}}var oi=sn+nr+`
  uniform sampler2D shape;
  float bedrock(float d,float side){
    float sum=0.;
    ${ni.map(([e,t,n])=>`sum=max(sum,smoothstep(${e.toFixed(2)}-.5,${e.toFixed(2)}+.3,d)*(1.-smoothstep(${t.toFixed(2)},${t.toFixed(2)}+1.1,d))*(1.-smoothstep(${n}.-3.,${n}.,side)));`).join(`
    `)}
    return sum;
  }
`,si=`
  float dryEdge=smoothstep(.5,2.3,roughEdge);
  vec3 clayTone=soilColor*vec3(.80,.90,.93)+vec3(.030,.021,.013)*(.5+dryEdge);
  clayTone*=mix(vec3(1.),vec3(.66,.60,.55),wall);
  // Packed and damp in the middle, drier towards the grass.
  clayTone*=mix(vec3(.60,.585,.57),vec3(.84,.83,.80),max(dryEdge,.8*wall));
  // The shape of the ground shows in the dirt: crests and lips dry out pale,
  // hollows hold the water, and a face that rises is packed dark by the tires.
  vec2 form=texture2D(shape,vec2((-st.y-(${ri}.))/${(ii-ri).toFixed(1)},.5)).rg-.502;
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
`;export{ue as ahead,sr as build,ti as daylight,or as decking,si as dirt,un as heavens,ln as hills,ur as plants,ai as shape,oi as tools};