import{$ as e,B as t,C as n,En as r,Et as i,Hn as a,I as o,J as s,K as c,P as l,Rn as u,U as d,X as f,Y as p,_n as m,b as h,bt as g,c as _,ct as v,et as y,h as b,ht as x,kn as S,kt as C,lt as w,o as T,ot as E,pt as D,rr as O,s as k,st as A,tt as j,u as M}from"./three.core-jb_Nv5bH.js";import{t as N}from"./sunspot-tQjkO2dN.js";import{i as P}from"./shadow-BypM30DK.js";import{n as F,t as I}from"./terrain-tiles-BKblOPLL.js";import{i as L,n as R,r as z,t as ee}from"./unreal-DloEVfqy.js";import{t as B}from"./wind-BW60K5ep.js";import{a as V,n as H,t as U}from"./BufferGeometryUtils-BI0Aavvy.js";var te=[[16,-7.6,34,8.5],[405,-7.4,26,8],[566,-7.4,30,8],[1024,-7.4,34,8],[1124,8.5,34,10]].map(([e,t,n,r])=>({...ie(t,e),long:n/2,wide:r/2})),ne=[[-3.4,-3,16],[3.2,12,12],[-3.4,49,18],[-3.4,92,12],[-3.3,147,20],[3.2,155,10],[-3.4,206,12],[-3.4,256,10],[-3.3,392,18],[3.2,413,12],[-3.4,474,16],[-3.3,552,22],[-3.4,673,14],[-3.3,714,18],[-3.4,905,16],[-3.4,993,14],[-3.3,1074,18],[3.3,1112,14],[-4,1204,24],[4.2,1210,14]],re=1.05;function ie(e,t){let n=L.world(0,t),r=L.heading(t);return{x:n.right+e*Math.cos(r),z:-n.forward+e*Math.sin(r),sin:Math.sin(r),cos:Math.cos(r)}}function ae(e){let t=()=>(e=e*16807%0x7fffffff)/0x7fffffff;return{next:t,span:(e,n)=>e+(n-e)*t(),bell:()=>2*(t()+t()+t())-3}}var oe;function se(){if(oe)return oe;let{next:e,span:t,bell:n}=ae(40961),r=[],i=0,a=(a,o,s,c)=>{let l=L.local(a,-o);if(l.d<L.finish+5&&Math.abs(l.x)<2.75)return 0;let u=1+ +(e()<.38)+ +(e()<.14);for(let l=0;l<u;l++){let u=e()+s,d=u<.17?`bud`:u<.42?`cup`:u<.8?`open`:u<.9?`worn`:`seed`,f=c*(l?t(.6,.95):1);r.push({x:a+(l?t(-.05,.05):0),z:o+(l?t(-.05,.05):0),group:i,kind:d,tall:Math.max(.16,(.4+.13*n())*f),size:Math.max(.036,(.07+.018*n())*(.5+.5*f)),seed:1+Math.floor(e()*2e9)})}return u};for(let r of te){let o=Math.round(Math.PI*r.long*r.wide*re),s=0;for(;s<o;){let c=Math.min(o-s,5+Math.round(48*e()**2.6)),l=.42*n(),u=.42*n(),d=.16+.055*c**.72*t(.7,1.4),f=e()*3.2,p=t(1,2.1),m=t(-.14,.14),h=t(.75,1.25);i++;for(let e=0,t=0;e<c&&t<c*4;t++){let t=.6*n()*d*p,i=.6*n()*d,o=l*r.long+t*Math.cos(f)-i*Math.sin(f),s=u*r.wide+t*Math.sin(f)+i*Math.cos(f);e+=a(r.x+o*r.sin+s*r.cos,r.z-o*r.cos+s*r.sin,m,h)}if(s+=c,e()<.7){let e=t(-1.15,1.15)*r.long,n=t(-1.2,1.2)*r.wide;s+=a(r.x+e*r.sin+n*r.cos,r.z-e*r.cos+n*r.sin,m,t(.6,1.1))}}}for(let[e,r,o]of ne){i++;for(let i=0,s=0;i<o&&s<60;s++){let o=ie(e+.27*n(),r+.42*n());i+=a(o.x,o.z,.05*n(),t(.65,1.2))}}return oe=r}var W=512,G=se(),ce=Math.min(...G.map(e=>e.x))-8,le=Math.min(...G.map(e=>e.z))-8,ue=Math.max(...G.map(e=>e.x))+8-ce,K=Math.max(...G.map(e=>e.z))+8-le,de=e=>e.toFixed(3),et=`
  uniform sampler2D bloomMap;
  float poppyField(vec2 p,float ragged){
    float share=texture2D(bloomMap,(p-vec2(${de(ce)},${de(le)}))/vec2(${de(ue)},${de(K)})).r;
    return clamp(share*(1.+ragged),0.,1.);
  }
`,tt=class{at;small;index=[];n=0;heart=new O;foot=new O;loose=!1;constructor(e=768){this.at=new Float32Array(e*3),this.small=new Int8Array(e*12)}add(e,t,n=1){let r=this.n++,i=r*3,a=r*12;this.grow(this.n);let o=this.at,s=this.small,c=this.heart,l=e=>127*Math.min(1,Math.max(0,e))+.5;return o[i]=e.x,o[i+1]=e.y,o[i+2]=e.z,s[a]=l(Math.sqrt(t.r*n)),s[a+1]=l(Math.sqrt(t.g*n)),s[a+2]=l(Math.sqrt(t.b*n)),s[a+3]=l(e.y-this.foot.y),s[a+4]=0,this.loose||(s[a+5]=nt(e.x-c.x),s[a+6]=nt(e.y-c.y),s[a+7]=nt(e.z-c.z)),r}face(...e){for(let t of e)this.index.push(t)}round(){let{n:e,index:t,at:n,small:r}=this,i=new Float32Array(e*3);for(let e=0;e<t.length;e+=3){let r=t[e]*3,a=t[e+1]*3,o=t[e+2]*3,s=n[a]-n[r],c=n[a+1]-n[r+1],l=n[a+2]-n[r+2],u=n[o]-n[r],d=n[o+1]-n[r+1],f=n[o+2]-n[r+2],p=c*f-l*d,m=l*u-s*f,h=s*d-c*u;i[r]+=p,i[r+1]+=m,i[r+2]+=h,i[a]+=p,i[a+1]+=m,i[a+2]+=h,i[o]+=p,i[o+1]+=m,i[o+2]+=h}for(let e=0,t=8;e<i.length;e+=3,t+=12){let n=127/Math.max(1e-12,Math.sqrt(i[e]*i[e]+i[e+1]*i[e+1]+i[e+2]*i[e+2]));r[t]=Math.round(i[e]*n),r[t+1]=Math.round(i[e+1]*n),r[t+2]=Math.round(i[e+2]*n)}return this}grow(e){let t=this.at.length;for(;t<e*3;)t*=2;if(t===this.at.length)return;let n=new Float32Array(t),r=new Int8Array(t*4);n.set(this.at),r.set(this.small),this.at=n,this.small=r}stamp(e,t,n,r,i,a,o){let s=this.n,c=Math.cos(a),l=Math.sin(a),u=e.n;this.grow(s+u);let{at:d,small:f}=this,p=e.at,m=e.small,h=Math.round(o*127),g=e=>Math.max(-127,Math.min(127,Math.round(e)));for(let e=0,a=0,o=0,_=s*3,v=s*12;e<u;e++,a+=3,o+=12,_+=3,v+=12)d[_]=t+i*(p[a]*c+p[a+2]*l),d[_+1]=n+i*p[a+1],d[_+2]=r+i*(p[a+2]*c-p[a]*l),f[v]=m[o],f[v+1]=m[o+1],f[v+2]=m[o+2],f[v+3]=g(m[o+3]*i),f[v+4]=h,f[v+5]=g(i*(m[o+5]*c+m[o+7]*l)),f[v+6]=g(i*m[o+6]),f[v+7]=g(i*(m[o+7]*c-m[o+5]*l)),f[v+8]=g(m[o+8]*c+m[o+10]*l),f[v+9]=m[o+9],f[v+10]=g(m[o+10]*c-m[o+8]*l);for(let t of e.index)this.index.push(s+t);this.n+=u}build(){let{n:e,index:t}=this,n=this.at.slice(0,e*3),r=this.small.slice(0,e*12),i=new _,a=new s(r,12);return i.setAttribute(`position`,new k(n,3)),i.setAttribute(`tint`,new p(a,3,0,!0)),i.setAttribute(`stem`,new p(a,2,3,!0)),i.setAttribute(`away`,new p(a,3,5,!0)),i.setAttribute(`normal`,new p(a,3,8,!0)),i.setIndex(new k(e<65536?new Uint16Array(t):new Uint32Array(t),1)),i.computeBoundingSphere(),i.boundingSphere.radius+=.15,i}},nt=e=>Math.round(127*Math.max(-1,Math.min(1,e/.16))),q=new b(.115,.185,.05),J=new b(.2,.26,.095),rt=new b(.36,.28,.13),it=new b(.012,.006,.014),Y=new O(0,1,0);function at(e,t,n){let{next:r,span:i,bell:a}=ae(t.seed),o=e.foot.set(0,-.02,0);e.loose=!0;let s=r()*6.283,c=.1+.16*Math.abs(a()),l=new O(Math.sin(s),0,Math.cos(s)),u=new O(l.z,0,-l.x),d=.05*a(),f=t.kind===`bud`,p=t.kind===`seed`,m=(e,n=new O)=>n.copy(o).addScaledVector(l,t.tall*c*e*e*(1.5-.5*e)).addScaledVector(u,t.tall*d*Math.sin(3.6*e)).addScaledVector(Y,t.tall*e),h=m(1),g=m(.86),_=h.clone().sub(g).normalize(),v=p?rt:J.clone().lerp(q,r()),y=[m(0),...n===2?[m(.3),m(.6),m(.84)]:n?[m(.38),m(.75)]:[],h.clone()];if(f){let e=.028+.02*r(),t=n?[.9,1.9,2.9]:[2.4];for(let n of t)y.push(h.clone().addScaledVector(l,e*(1-Math.cos(n))).addScaledVector(Y,e*Math.sin(n)));_.copy(y[y.length-1]).sub(y[y.length-2]).normalize(),h.copy(y[y.length-1])}let x=(n?.0026:.0045)*(.7+t.tall);if(n){let t=y.map((t,n)=>{let r=1-.35*n/y.length;return[0,1,2].map(i=>e.add(t.clone().addScaledVector(l,x*r*Math.sin(i*2.094)).addScaledVector(u,x*r*Math.cos(i*2.094)),v,.75+.35*n/y.length))});for(let n=1;n<t.length;n++)for(let r=0;r<3;r++){let[i,a,o,s]=[t[n-1][r],t[n-1][(r+1)%3],t[n][r],t[n][(r+1)%3]];e.face(i,a,s,i,s,o)}}else{let t=e.add(y[0].clone().addScaledVector(u,-x),v,.8),n=e.add(y[0].clone().addScaledVector(u,x),v,.8);e.face(t,n,e.add(y[y.length-1],v))}if(n===2)for(let t=0;t<(f?13:9);t++){let t=m(.25+.72*r()),n=r()*6.283,i=l.clone().multiplyScalar(Math.sin(n)).addScaledVector(u,Math.cos(n)),a=e.add(t.clone().addScaledVector(Y,.0012),v),o=e.add(t.clone().addScaledVector(Y,-.0012),v);e.face(a,o,e.add(t.addScaledVector(i,.0085),v,1.5))}if(n){let t=1+Math.floor(r()*(n===2?3.2:2.2));for(let c=0;c<t;c++){let l=c<t-1||t===1,u=s+1.9+2.3*c+.5*a(),d=l?o.clone().addScaledVector(Y,.02):m(.42),f=new O(Math.sin(u),0,Math.cos(u)),p=new O(f.z,0,-f.x),h=(l?.15:.085)*i(.7,1.35),g=i(.35,.9),_=e=>d.clone().addScaledVector(f,h*e).addScaledVector(Y,h*(g*e-.75*e*e)),v=.75+.5*r(),y=e.add(_(0),q,v*.8),b=n===2?4:3;for(let t=1;t<=b;t++){let n=t/b,r=e.add(_(n),q,v),a=h*.3*(1.15-n)*i(.8,1.25);if(t<b)for(let t of[-1,1]){let i=e.add(_(Math.min(1,n+.16)).addScaledVector(p,t*a).addScaledVector(Y,-.004),q,v*1.2);t>0?e.face(y,i,r):e.face(y,r,i)}else{let t=e.add(_(n-.5/b).addScaledVector(p,.012),q,v);e.face(y,t,r)}y=r}}}e.loose=!1,e.heart.copy(h),f||_.multiplyScalar(.5).addScaledVector(Y,.55).addScaledVector(l,.3*Math.abs(a())).addScaledVector(u,.22*a()).normalize();let S=u.clone().addScaledVector(_,-u.dot(_)).normalize(),C=new O().crossVectors(S,_),w=(e,t,n)=>h.clone().addScaledVector(S,e*Math.cos(t)).addScaledVector(C,e*Math.sin(t)).addScaledVector(_,n),T=(t,n,r)=>{let i;for(let[r,a,o,s]of n){let n=Array.from({length:t},(n,i)=>e.add(w(r,i*6.283/t,a),o,s*(i%2?1:.8)));if(i)for(let r=0;r<t;r++){let a=(r+1)%t;e.face(i[r],n[r],n[a],i[r],n[a],i[a])}i=n}let a=e.add(w(0,0,r[0]),r[1],r[2]);i.forEach((n,r)=>e.face(n,a,i[(r+1)%t]))},E=r(),D=new b(i(.5,.74),E<.12?.036:i(.004,.015),E>.88?.03:.006);if(f){let e=.5+.5*t.size/.06,i=.024*e,a=.0095*e,o=r()<.4;n?T(5,[[a*.55,0,q,1.1],[a,i*.35,J,.8],[a*.85,i*.72,o?D:J,.8]],[i,o?D:q,.9]):T(3,[[a,i*.2,J,.7]],[i,o?D:J,.8]);return}if(p||t.kind===`worn`){let e=.6+.5*t.size/.06,r=.021*e,i=.0085*e,a=p?rt:J;if(n?T(6,[[i*.35,0,a,.8],[i*.95,r*.55,a,1],[i*.85,r*.9,a,.9],[i*1.25,r,a,.55]],[r*1.12,a,.8]):T(3,[[i*.4,0,a,.8],[i*1.2,r,a,.9]],[r*1.1,a,.6]),p)return}let k=t.kind===`open`?i(.16,.6):t.kind===`worn`?i(-.75,-.1):i(.72,1.12),A=r()*6.283,j=r()<.8?i(.65,1):0,M=n===2?9:n?5:2,N=n===2?5:n?3:1,P=t.kind===`worn`?.35:.12*r(),F=D.clone().lerp(new b(.62,.22,.12),P);for(let o=0;o<4;o++){if(t.kind===`worn`&&r()<.45)continue;let s=o%2,c=A+o*1.5708+.14*a(),l=(s?1.02:1.26)*i(.9,1.1),u=t.size*(s?.92:1)*i(.88,1.1),d=k+.1*s+.1*a(),f=i(-.42,.05),p=r()*6,m=r()*6,h=i(.5,1.2),g=.84+.3*r(),_=[];for(let t=0;t<=N;t++){let r=N===1?t:t===0?0:t===1?.3:.3+.7*(t-1)/(N-1),i=[],o=d+.55*(1-r)+f*r*r;for(let d=0;d<=M;d++){let f=2*d/M-1;if(t===0&&d){i.push(i[0]);continue}let _=1-.3*f**6-.07*f*f,v=1+r*r*(.07*Math.sin(5.1*f+p)+.05*Math.sin(9.7*f+m)+(n?.035*a():0)),y=u*r*_*v,b=u*r*r*h*(.1*Math.sin(4.3*f+m)+.065*Math.sin(8.3*f+p)),x=c+f*l*(.72+.28*Math.sin(1.571*Math.min(1,r*1.3))),S=y*Math.sin(o)+b+.16*y*f*f+(s?.0022:0),C=r>.95?1.12:1,T=r<.2?1:r<.35?j*(1-.55*f*f):0,E=F.clone().multiplyScalar(g*C*(.86+.16*r+.07*Math.sin(7*f+p))).lerp(it,n?T:t?0:.45);i.push(e.add(w(y*Math.cos(o),x,S),E))}_.push(i)}for(let t=0;t<N;t++)for(let n=0;n<M;n++){let[r,i,a,o]=[_[t][n],_[t][n+1],_[t+1][n],_[t+1][n+1]];t&&e.face(r,o,i),e.face(r,a,o)}}if(!n||t.kind===`worn`)return;let I=t.size/.06;T(5,[[.004*I,.001,q,.7],[.0062*I,.0095*I,J,.9]],[.0115*I,J,.6]);let L=n===2?9:5;for(let t=0;t<L;t++){let n=t*6.283/L+.3*a(),r=.0135*I*i(.8,1.2);e.face(e.add(w(.004*I,n-.35,.002),it),e.add(w(r,n,.0085*I*i(.7,1.3)),it,2.2),e.add(w(.004*I,n+.35,.002),it))}}var ot={open:36,cup:24,bud:16,worn:16,seed:10};function st(e){let{next:t,bell:n}=ae(7703);return Object.fromEntries(Object.entries(ot).map(([r,i])=>[r,Array.from({length:i},()=>{let i={kind:r,tall:Math.max(.2,.42+.1*n()),size:Math.max(.045,.07+.013*n()),seed:1+Math.floor(t()*2e9)},a=new tt(256);return at(a,i,e),{b:a.round(),tall:i.tall}})]))}function ct(e){let t=new D({side:2});return t.onBeforeCompile=t=>{Object.assign(t.uniforms,B),t.vertexShader=`attribute vec3 tint,away; attribute vec2 stem; varying vec3 petal; uniform float windClock;
`+t.vertexShader.replace(`#include <begin_vertex>`,`
      #include <begin_vertex>
      petal=tint*tint;
      {
        vec3 at=(modelMatrix*vec4(position,1.)).xyz;
        float far=distance(cameraPosition,at),own=stem.y*40.;
        // Farther ones are drawn a little larger, or they would flicker. The last ones shrink away.
        float size=(1.+.9*smoothstep(4.,22.,far)+.5*smoothstep(22.,70.,far))*(1.-smoothstep(.72,.97,far/${e.toFixed(1)}+.12*stem.y));
        transformed+=away*.16*(size-1.);
        // The same gusts as in the grass. A stem bends more toward its tip.
        float front=dot(at.xz,vec2(.11,.17))-windClock*1.15;
        float gust=.45+.55*smoothstep(-.35,.95,sin(front)+.45*sin(front*2.3+1.7)),bend=stem.x*stem.x*gust;
        transformed.z+=bend*(.20*(.55+sin(windClock*2.1+own))+.018*sin(windClock*9.+own));
        transformed.x+=bend*.11*sin(windClock*1.6+own*1.7);
        // Thin petals flutter.
        transformed+=normal*length(away)*.006*gust*sin(windClock*11.+own+away.x*9.);
      }
    `),t.fragmentShader=`varying vec3 petal;
`+t.fragmentShader.replace(`#include <color_fragment>`,`diffuseColor.rgb*=petal;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance+=petal*.22*smoothstep(.1,.5,petal.r-petal.g);`)},t.customProgramCacheKey=()=>`poppies`+e,t}function lt(e,n,r){let i=new t,a=r?60:150,o=ct(a),s=new Map,c=r?12:9;i.name=`Poppies`;let l=st(r?1:2),u=st(0);for(let t of se()){let r=e.local(t.x,-t.z);if(r.d<e.finish+5&&n.away(t.x,t.z)<2.7)continue;let i=Math.floor(r.d/c)+` `+(r.x>0),a=s.get(i);a?a.push(t):s.set(i,[t])}for(let t of s.values()){let s=new tt(4096),c=new tt,d=new O,p=t.map(t=>{let r=e.local(t.x,-t.z);return Math.abs(r.x)<6?e.soil(r.x,r.d):n.height(t.x,t.z)});t.forEach((e,t)=>d.add(new O(e.x,p[t],e.z))),d.divideScalar(t.length),t.forEach((e,t)=>{let n=e.seed%ot[e.kind],r=e.seed%6283/1e3,i=e.seed%127/127,a=Math.max(.5,Math.min(1.45,.5*e.tall/l[e.kind][n].tall+.5*e.size/.07));s.stamp(l[e.kind][n].b,e.x-d.x,p[t]-d.y,e.z-d.z,a,r,i),c.stamp(u[e.kind][n].b,e.x-d.x,p[t]-d.y,e.z-d.z,a,r,i)});let m=Math.max(...t.map(e=>Math.hypot(e.x-d.x,e.z-d.z))),h=new f;h.position.copy(d);let _=(e,t)=>{let n=new w(e.build(),o);n.name=`Poppies`,n.receiveShadow=!0,h.addLevel(n,t,.04)};_(s,0),_(c,m+(r?11:19)),h.addLevel(new g,m+a),h.traverse(e=>{e.updateMatrix(),e.matrixAutoUpdate=!1}),i.add(h)}return i}var ut=new O(-.52,.387,.6).normalize(),dt=new O(-.74,.391,-.51).normalize(),en={light:6e-4,medium:.00105,strong:.0017},tn=e=>`vec3(${e.toArray().map(e=>e.toFixed(5)).join(`,`)})`,nn=`
  vec3 horizonTone(vec3 ray,vec3 sun){
    float mu=max(0.,dot(normalize(vec3(ray.x,1e-4,ray.z)),sun));
    return mix(vec3(.56,.70,.95),vec3(1.12,.92,.68),.10+.66*mu*mu)+vec3(1.,.76,.44)*.24*pow(mu,6.);
  }
`;function rn(e,t=en.medium){let n=V;n.fog_pars_vertex=`
    #ifdef USE_FOG
      varying vec4 haze; uniform float fogDensity;
      ${nn}
      // Red to blue is the colour of the air, alpha how much of it lies in between.
      vec4 airBetween(vec3 ray){
        float away=length(ray),rise=ray.y*.0062;
        // Thicker low in the valley: the mean of a density that falls with height.
        float thick=exp(-(cameraPosition.y+75.)*.0062)*(abs(rise)<.002 ? 1. : (1.-exp(-rise))/rise);
        // Clear around the rider and as far as the next landing.
        float through=away*away/(away+150.);
        return vec4(horizonTone(ray,fogDensity<0. ? ${tn(dt)} : ${tn(ut)}),1.-exp(-abs(fogDensity)*through*thick));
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
    #endif`;let r=new o(0xffffff,t),i=t;Object.defineProperty(r,"density",{get:()=>P.z<0?-i:i,set:e=>{i=Math.abs(e)}}),e.fog=r}var{sin:an,cos:on,hypot:sn,floor:cn,abs:ln,exp:un}=Math,X=E.smoothstep,dn=E.lerp,er=Array.from({length:Math.ceil(L.finish/8)},(e,t)=>L.world(0,t*8)),tr=e=>[Math.min(...e),Math.max(...e)],[nr,rr]=tr(er.map(e=>e.right)),[ir,ar]=tr(er.map(e=>e.forward)),Z={x:(nr+rr)/2,z:-(ir+ar)/2},Q={x:(rr-nr)/2+170,z:(ar-ir)/2+170},or=Math.atan2(er.at(-1).right-er[0].right,er.at(-1).forward-er[0].forward),sr=(e,t)=>{let n=an(e*127.1+t*311.7)*43758.5453;return n-cn(n)};function cr(e,t){let n=cn(e),r=cn(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a);return dn(dn(sr(n,r),sr(n+1,r),o),dn(sr(n,r+1),sr(n+1,r+1),o),s)*2-1}var lr=(e,t)=>.62*cr(e,t)+.27*cr(2.1*e+7,2.1*t-3)+.11*cr(4.3*e-11,4.3*t+5),ur=(e,t)=>{let n=ln(lr(e,t));return Math.min(1,2.6*n)-.55};function dr(e,t){let n=sn(e-Z.x,t-Z.z),r=Math.atan2(e-Z.x,Z.z-t),i=.5-.5*on(r-or),a=1-X(n,260,760),o=-146+118*i*a;o+=(26+44*X(n,300,900))*lr(e*.0042,t*.0042)*X(n,150,420),o+=17*ur(e*.0085,t*.0085+4)*X(n,180,380)*(1-.6*X(n,1100,2400));let s=(e,t)=>.5+.5*an(e*r+t)+.35*an((2*e+1)*r-t);return o+=(74+58*s(3,1.2))*un(-(((n-980)/330)**2)),o+=(128+92*s(4,2.6))*un(-(((n-1900)/520)**2)),o+=(215+130*s(5,.4))*un(-(((n-3300)/760)**2))}var ei={bloomMap:{value:function(){let e=new Float32Array(W*W),t=new Uint8Array(W*W),r=ue/W,i=K/W;for(let t of G){if(t.kind===`bud`||t.kind===`seed`)continue;let n=(t.x-ce)/r-.5,a=(t.z-le)/i-.5,o=1.5;for(let s=Math.ceil(a-o/i);s<=a+o/i;s++)for(let c=Math.ceil(n-o/r);c<=n+o/r;c++){let l=Math.hypot((c-n)*r,(s-a)*i)/o;l<1&&c>=0&&s>=0&&c<W&&s<W&&(e[s*W+c]+=(1-l*l)**2*(t.size/.06)**2)}}for(let n=0;n<t.length;n++)t[n]=Math.round(255*(1-Math.exp(-.085*e[n])));let a=new n(t,W,W,m);return a.magFilter=a.minFilter=j,a.needsUpdate=!0,a}()}},ti=et+`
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
    // Keep the leaf veins and patches of straw near the rider. The same
    // world-space sample covers both sides of the trail mesh boundary.
    float nearField=1.-smoothstep(5.,24.,dist);
    float straw=clamp((fine.r-fine.g)*3.2,-.32,.42);
    float leaves=clamp((fine.g-mid.g)*2.8,-.34,.40);
    tone*=1.+nearField*(leaves+vec3(.58,.14,-.38)*straw);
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
    tone=mix(tone,vec3(.78,.040,.012)*(.7+.9*grain),poppies*cluster*.85*smoothstep(18.,70.,dist));
    return tone;
  }
`;function ni(e){let t=new x({map:e,roughness:1});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,ei),e.vertexShader=`varying vec3 ranchAt;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 ranchAt=position;`),e.fragmentShader=`varying vec3 ranchAt;
`+e.fragmentShader.replace(`void main() {`,ti+`void main() {`).replace(`#include <map_fragment>`,`diffuseColor.rgb=pasture(map,ranchAt,length(vViewPosition));`)},t.customProgramCacheKey=()=>`ranch`,t}function ri(e,t,n,r,a){let o=[];for(let e=-46;e<t.finish+90;e+=4){let n=t.world(0,e),r=t.heading(e);o.push({x:n.right,z:-n.forward,y:t.base(e),sin:an(r),cos:on(r),b:ee(e)})}let s=new A,c=new O,u=[0,0,0,0,0,0];for(let e of o){let t=e.x-Z.x,n=e.z-Z.z;u[0]+=t*t,u[1]+=t*n,u[2]+=t,u[3]+=n*n,u[4]+=n,u[5]++,c.add(new O(t*e.y,n*e.y,e.y))}s.set(u[0],u[1],u[2],u[1],u[3],u[4],u[2],u[4],u[5]);let d=c.applyMatrix3(s.invert()),f=(e,t)=>d.x*(e-Z.x)+d.y*(t-Z.z)+d.z;for(let e of o)e.y-=f(e.x,e.z);let p=2*Q.x,m=2*Q.z,h=r?3.4:2.7,g=Math.round(p/h),v=Math.round(m/h),y=new i(p,m,g,v).rotateX(-Math.PI/2).translate(Z.x,0,Z.z),{position:b}=y.attributes,x=new Float32Array(b.count),S=new Float32Array(b.count);for(let e=0;e<b.count;e++){let n=b.getX(e),r=b.getZ(e),i=0,a=1/3600**2,s=1/0;for(let e of o){let t=(n-e.x)**2+(r-e.z)**2,o=1/(t+44)**2;if(a+=o,i+=e.y*o,t<7225){let a=(n-e.x)*e.cos+(r-e.z)*e.sin,s=+(a>0);i+=o*z(Math.sqrt(t),e.b[s],e.b[3+s]*Math.min(1,ln(a)/Math.sqrt(t+.01)))}t<s&&(s=t)}let c=Math.sqrt(s),l=f(n,r)+i/a;if(c<13){let e=t.local(n,-r),i=ee(e.d),a=+(e.x>0);l=dn(t.base(e.d)+z(ln(e.x),i[a],i[3+a]),l,X(c,6,13))}l+=X(c,9,52)*(5.4*ur(n*.021,r*.021)+1.1*lr(n*.09,r*.09))+.22*X(c,7,14)*lr(n*.31,r*.31),l=dn(l,dr(n,r),X(c,70,215)),b.setY(e,l),S[e]=c,x[e]=3*(1-X(c,4.5,8.5))}let C=(e,t)=>{let n=E.clamp((e-Z.x+p/2)*g/p,0,g-.001),r=E.clamp((t-Z.z+m/2)*v/m,0,v-.001);return{n:cn(r)*(g+1)+cn(n),u:n%1,v:r%1}},T=(e,t,n)=>{let{n:r,u:i,v:a}=C(t,n),o=e(r),s=e(r+1),c=e(r+g+1),l=e(r+g+2);return i+a<1?o+(s-o)*i+(c-o)*a:l+(s-l)*(1-a)+(c-l)*(1-i)},D=(e,t)=>T(e=>b.getY(e),e,t),k=a.attributes.position,j=a.attributes.uv;for(let e=0;e<k.count;e++){let n=ln(j.getX(e))/.35,r=t.smooth(7,13,n);r&&k.setY(e,dn(k.getY(e),D(k.getX(e),k.getZ(e)),r)-.05*t.smooth(16,22,n))}y.computeVertexNormals();let M=Float32Array.from({length:b.count},(e,t)=>b.getY(t));for(let e=0;e<b.count;e++)b.setY(e,M[e]-x[e]);let N=ni(n);I(e,`Ranch hills`,N,y,S,r);let P=[],L=[],R=[],B=r?216:432,V=[170];for(let e=230;e<4600;e+=(e<700?16:e<1500?34:82)*(r?1.4:1))V.push(e);for(let[e,t]of V.entries())for(let e=0;e<B;e++){let n=e*2*Math.PI/B,r=Z.x+t*an(n),i=Z.z-t*on(n),a=Math.min(p/2-ln(r-Z.x),m/2-ln(i-Z.z));P.push(r,dr(r,i)-30*X(a,0,14)-.4,i),L.push(a>40)}for(let e=1;e<V.length;e++)for(let t=0;t<B;t++){let n=e*B+t,r=e*B+(t+1)%B;for(let e of[[n-B,r-B,n],[n,r-B,r]])e.every(e=>L[e])||R.push(...e)}let H=new _;H.setAttribute(`position`,new l(P,3)),H.setAttribute(`uv`,new l(new Float32Array(P.length/3*2),2)),H.setIndex(R),H.computeVertexNormals();let U=new w(H,N);return U.name=`Ranch valley`,F(e,U,B,V),{height:(e,t)=>T(e=>M[e],e,t),away:(e,t)=>T(e=>S[e],e,t)}}function ii(e){let t=new w(new u(1,40,20),new S({side:1,depthWrite:!1,uniforms:{sunRay:{value:P}},vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*ray,1.);
        gl_Position=p.xyww;
      }`,fragmentShader:`
      varying vec3 ray;
      uniform vec3 sunRay;
      ${nn}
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
      }`}));t.name=`Ranch sky`,t.frustumCulled=!1,t.renderOrder=10,e.add(t)}var ai=e=>R.find(t=>t.id===e),oi=6011,si=()=>(oi=oi*16807%0x7fffffff)/0x7fffffff,$=(e,t)=>e+(t-e)*si();function ci(e,t){let n=Array.from({length:15},(e,t)=>{let n=t*2.4+si(),r=t<2?1:$(-.45,.75);return{n:new O(Math.cos(n)*Math.sqrt(Math.max(0,1-r*r)),r,Math.sin(n)*Math.sqrt(Math.max(0,1-r*r))),at:$(.56,.84)}}),r=new O,i=[1,2,3].map(()=>new O($(2,5),$(2,5),$(2,5)));return[e,t].map(e=>{let t=H(new d(1,e).deleteAttribute(`uv`).deleteAttribute(`normal`)),a=t.attributes.position;for(let e=0;e<a.count;e++){r.fromBufferAttribute(a,e);let t=1;for(let{n:e,at:i}of n){let n=r.dot(e);n>0&&(t=Math.min(t,i/n))}t*=1+.035*Math.sin(r.dot(i[0])*2)+.025*Math.sin(r.dot(i[1])*4)+.02*Math.sin(r.y*17+3*r.x),a.setXYZ(e,r.x*t,r.y*t,r.z*t)}return t.computeVertexNormals(),t})}var li=`
  // a and b are the grit, fine and coarse, and c is where moss can grow.
  // The last value is the share of moss: none where tires wear the stone.
  vec3 stoneTone(vec3 a,vec3 b,float c,vec3 at,vec3 n,float mossy){
    float bed=.5+.5*sin(at.y*9.+6.*b.g+at.x*.7);
    vec3 tone=mix(vec3(.25,.235,.205),vec3(.56,.53,.465),smoothstep(.08,.42,a.g*.6+b.g));
    tone*=.80+.24*bed;
    // Dark lichen on top, clay washed onto the foot.
    tone=mix(tone,vec3(.22,.21,.17),.62*smoothstep(.34,.5,b.r+.35*a.r)*smoothstep(.1,.8,n.y));
    // Moss where the stone stays damp: away from the afternoon sun and on top, in patches.
    float damp=smoothstep(-.6,.4,dot(n,vec3(.50,.30,-.58)))*smoothstep(.090,.130,c+.3*a.r);
    tone=mix(tone,mix(vec3(.045,.085,.012),vec3(.17,.25,.035),clamp(a.g*11.,0.,1.)),.88*damp*mossy);
    return mix(tone,vec3(.60,.42,.16),.30*smoothstep(.40,.47,a.r+.4*b.g));
  }
  // The ridden ground turns slowly, so one side of the grit is enough there.
  vec3 limestone(sampler2D grit,vec3 at,vec3 n,float mossy){
    vec3 w=abs(n);
    vec2 q=w.y>max(w.x,w.z) ? at.xz : w.x>w.z ? at.zy : at.xy;
    return stoneTone(texture2D(grit,q*.31).rgb,texture2D(grit,q*.077+.3).rgb,texture2D(grit,q*.17+.7).r,at,n,mossy);
  }
`;function ui(e){let t=new x({map:e,roughness:.93,flatShading:!0});t.onBeforeCompile=e=>{e.vertexShader=`varying vec3 rockAt,rockWay;
`+e.vertexShader.replace(`#include <project_vertex>`,`
      #include <project_vertex>
      {
        vec4 w=vec4(transformed,1.);
        rockWay=normal;
        #ifdef USE_INSTANCING
          w=instanceMatrix*w;
          mat3 turn=mat3(instanceMatrix);
          rockWay=turn*(normal/vec3(dot(turn[0],turn[0]),dot(turn[1],turn[1]),dot(turn[2],turn[2])));
        #endif
        rockAt=w.xyz;
      }`),e.fragmentShader=`varying vec3 rockAt,rockWay;
`+e.fragmentShader.replace(`void main() {`,li+`void main() {`).replace(`#include <map_fragment>`,`
        vec3 rockUp=normalize(rockWay),rockSide=pow(abs(rockUp),vec3(4.));
        rockSide/=rockSide.x+rockSide.y+rockSide.z;
        #define grit(s,o) (texture2D(map,rockAt.zy*(s)+(o)).rgb*rockSide.x+texture2D(map,rockAt.xz*(s)+(o)).rgb*rockSide.y+texture2D(map,rockAt.xy*(s)+(o)).rgb*rockSide.z)
        diffuseColor.rgb*=stoneTone(grit(.31,0.),grit(.077,.3),grit(.17,.7).r,rockAt,rockUp,1.);`)};let n=t.onBeforeCompile;return t.onBeforeCompile=(e,t)=>{n(e,t),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_maps>`,`
      #include <normal_fragment_maps>
      {
        // Corners of broken rock, with their light eased round.
        normal=normalize(mix(normal,normalize((viewMatrix*vec4(rockUp,0.)).xyz),.6));
        float deep=.16*grit(.13,.2).g+.06*grit(.42,.7).g+.018*sin(rockAt.y*13.+9.*grit(.09,.1).g);
        vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,normal),r2=cross(normal,px);
        float det=dot(px,r1);
        normal=normalize(abs(det)*normal-sign(det)*(dFdx(deep)*r1+dFdy(deep)*r2)*(1.-smoothstep(14.,60.,length(vViewPosition))));
      }`)},t.customProgramCacheKey=()=>`limestone`,t}var di=L.jumps.find(e=>e.face===`wood`&&!e.drop),ea=L.world(0,di.lip-di.ramp/2),ta={gap:.012,coated:()=>!1,finish:`
  float rust=1.-smoothstep(7.,8.,distance(boardWorld.xz,vec2(${ea.right.toFixed(2)},${(-ea.forward).toFixed(2)})));
  vec3 iron=mix(vec3(.050,.020,.012),vec3(.155,.062,.030),clamp(grainy*1.5+.16*sin(boardWorld.x*3.1+boardWorld.y*7.),0.,1.));
  iron=mix(iron,vec3(.33,.25,.18)*(.6+grainy),path*.55);
  vec3 grey=vec3(.225,.135,.085)*(.42+grainy*1.5)*(1.-.25*path);
  diffuseColor.rgb=mix(mix(diffuseColor.rgb,grey,.72),iron,rust);`};function na(t,n,r,i,{timber:a,gravel:o}){oi=6011;let s=new g,u=new b,d=(e,t)=>{if(r.away(e,t)>11)return r.height(e,t);let i=n.local(e,-t);return Math.abs(i.x)<7?n.soil(i.x,i.d):E.lerp(n.soil(i.x,i.d),r.height(e,t),n.smooth(7,11,Math.abs(i.x)))},f=(e,t)=>{let r=n.world(e,t);return new O(r.right,d(r.right,-r.forward),-r.forward)},p=(e,t)=>Math.abs(e-Z.x)<Q.x-16&&Math.abs(t-Z.z)<Q.z-16,m=(e,t)=>p(e,t)?d(e,t):dr(e,t),h=[0,1,2,3,4].map(e=>e<3?ci(i?5:8,i?2:4):ci(i?2:3,1)),S=[[],[],[],[],[]],C=0,w=(e,t,n,r,i,a,o=!1)=>{s.position.copy(e),s.position.y+=t,s.rotation.set(0,a,$(-.12,.12),`YXZ`),s.scale.set(n,r,i),s.updateMatrix(),S[o?3+C++%2:C++%3].push(s.matrix.clone())},D=(e,t,r,i,a,o)=>w(f(e,t),r,i,a,o,-n.heading(t)+$(-.4,.4));for(let[e,t,n]of[[-3.6,-13,1.5],[3.9,-11,1.1],[-4.4,-6,.9],[4.6,-4,1.7],[-3.5,1,.7],[3.7,4,.8],[-5.6,7,1.4],[5.4,12,1],[-4.3,15,.6],[6.9,-15,2.3],[-7.5,-17,2.6],[1.8,-21,1.7],[-2.2,-22,1.3]])D(e,t,.1*n,n*1.25,n*.72,n);let k=(e,t=0)=>n.jumps.filter(t=>{let n=ai(e);return t.lip>n.from&&t.lip<n.to})[t],A=k(`K4`);for(let[e,t,n,r,i,a]of[[-2.9,2.6,.55,1.7,1.5,2.5],[2.85,2.9,.45,1.6,1.35,2.7],[-3.6,5.2,.1,1.5,1.2,1.6],[3.5,.7,.1,.9,.9,1.1]])D(e,A.lip+t,n,r,i,a);let j=k(`K19`);for(let[e,t,n,r,i,a]of[[-3.3,-.7,-.8,1.6,1.6,1.5],[3.4,-.9,-.7,1.7,1.6,1.7],[-4.6,-3,-.2,1.6,1.3,2],[4.8,-3.6,-.2,1.8,1.4,2],[-3.6,1.7,.1,1.1,.9,1.2],[3.7,1.9,0,1.3,1,1.1],[-5.2,.8,0,1.2,.8,1.1],[4.9,3.4,0,.8,.6,.8]])D(e,j.lip+t,n-.75,r,i,a);for(let e of[j,k(`K35`)])for(let[t,r,i]of[[-2.3,.8,1.3],[-.6,.72,1.75],[1.25,.78,1.5],[2.6,1,1.1],[-1.6,1.75,1.8],[.5,1.7,1.6],[2,1.85,1.6],[-.4,2.6,1.9],[1.5,2.7,1.5]]){let a=n.world(t,e.lip-.25+.32*r+$(-.12,.2));r<e.rise+.5&&w(new O(a.right,n.profile(e.lip-.01,!1)-r,-a.forward),0,.98*i,.6*i,.7*i,-n.heading(e.lip)+$(-.25,.25))}for(let e of[j,k(`K35`)])for(let t of[-1,1])for(let[r,i,a]of[[-.5,1,1.4],[-1.9,.95,1.2],[-1.1,1.7,1.7],[-3.1,.9,1]]){let o=t*((e.half??1.9)+.55+.35*i),s=n.world(o,e.lip+r);w(new O(s.right,n.profile(e.lip-.01,!1)-i,-s.forward),0,.75*a,.6*a,a,-n.heading(e.lip)+$(-.3,.3))}let M=n.bends.find(e=>e.from>j.lip+20),N=(M.from+M.to)/2;for(let[e,t,n,r,i,a]of[[-4.2,3.5,1.1,1.3,2.5,1.6],[-5.2,.6,.4,1.4,1.4,1.5],[-4.6,6.6,.3,1.1,1.2,1.3]])D(e,N+t,n,r,i,a);let P=k(`K35`);for(let[e,t,n,r,i,a]of[[-3,-.6,-.8,1.4,1.6,1.5],[3.1,-.8,-.7,1.5,1.7,1.4],[-4.3,-1.6,-.2,1.8,1.5,1.7],[4.4,-2,0,1.7,1.6,1.9],[-3.4,1.4,0,1.2,.9,1],[3.7,1.6,0,1.1,.8,1.2]])D(e,P.lip+t,n-.75,r,i,a);for(let e=0,t=0;e<(i?26:44)&&t<900;t++){let t=Z.x+$(-1,1)*(Q.x-50),n=Z.z+$(-1,1)*(Q.z-50);if(r.away(t,n)<13)continue;let i=r.height(t+3,n)-r.height(t-3,n),a=r.height(t,n+3)-r.height(t,n-3);if(Math.hypot(i,a)/6<.34)continue;e++;let o=Math.atan2(a,i)+Math.PI/2;for(let e=0;e<4;e++){let e=$(.5,2.1),r=$(-6,6),i=t+Math.cos(o)*r,a=n+Math.sin(o)*r;w(new O(i,d(i,a),a),.05*e,e*1.5,e*.8,e,-o+$(-.3,.3),!0)}}let F=ui(o);h.forEach(([e,n],r)=>{let a=new c(e,F,S[r].length);S[r].forEach((e,t)=>a.setMatrixAt(t,e)),a.castShadow=a.receiveShadow=!0,a.name=`Limestone`,Object.assign(a.userData,{far:n,swap:r<3?i?90:150:190,per:r<3?12:i?60:26}),t.add(a)});let I=[],L=new O(0,1,0);function R(e,t,n,r,i,a=new O(0,0,1)){let o=t.clone().sub(e),s=o.length();o.divideScalar(s);let c=a.clone().addScaledVector(o,-o.dot(a)).normalize(),l=new O().crossVectors(o,c),u=new v().makeBasis(l,o,c);u.scale(new O(n,s,r)),I.push({m:u.setPosition(e.clone().add(t).multiplyScalar(.5)),c:i})}let z=(e,t,r)=>{let i=n.world(e,r);return new O(i.right,t,-i.forward)},ee=k(`K16`,1),B=n.rampHalf,V=e=>n.heading(e),H=e=>new O(Math.sin(V(e)),0,-Math.cos(V(e))),U=e=>n.profile(e,!1)-.16,te=(e,t)=>f(e,t).y-.25,ne=ee.lip-ee.ramp+.5;for(let e=-B-.1;e<B+.12;e+=.148){let t=U(ne)+.05-.04*si(),n=te(e,ne);t-n>.15&&R(z(e,n,ne),z(e,t,ne),.136,.026,0xa98b6a,H(ne))}let re=[];function ie(e){e.forEach((t,n)=>{let r=new O($(-.07,.07),1.25,$(-.07,.07));if(R(t.clone().addScaledVector(L,-.4),t.clone().add(r),.105,.09,[9140838,0x9a8a75,7299410][n%3]),!n)return;let i=e[n-1];if(!(i.distanceTo(t)>7))for(let e of[.32,.62,.92,1.16])for(let n=0;n<3;n++){let r=n=>{let r=i.clone().lerp(t,n);return r.y+=e-.05*Math.sin(Math.PI*n),r},a=r(n/3),o=r((n+1)/3);re.push(a.x,a.y,a.z,o.x,o.y,o.z)}})}let ae=(e,t,n,r=3.1)=>{let i=[];for(let a=t;a<=n;a+=r)i.push(f(e,a+$(-.2,.2)));return i};ie(ae(-7.4,ai(`K12`).from-5,ai(`K14`).to-4)),ie(ae(8.4,ai(`K22`).from-6,ai(`K22`).to+2));let oe=[];for(let e=-150;e<=170;e+=3.6){let t=e,n=78+.16*e+5*Math.sin(e*.021);r.away(t,n)>10&&oe.push(new O(t,d(t,n),n))}ie(oe);let se=new y(new _().setAttribute(`position`,new l(re,3)),new e({color:7170659,transparent:!0,opacity:.7}));t.add(se);let W=[];for(let e=0;e<9;e++){let t=-330+e*82,n=-215-34*e+e%2*9;W.push(new O(t,m(t,n),n))}let G=[];W.forEach((e,t)=>{R(e.clone().addScaledVector(L,-1),e.clone().addScaledVector(L,10.5),.3,.3,5982778);let n=new O(.38,0,.92);if(R(e.clone().addScaledVector(L,9.7).addScaledVector(n,-1.2),e.clone().addScaledVector(L,9.7).addScaledVector(n,1.2),.16,.12,5982778,L),t)for(let r of[-1.1,0,1.1])for(let i=0;i<10;i++){let a=i=>{let a=W[t-1].clone().lerp(e,i).addScaledVector(n,r);return a.y+=9.85-9*i*(1-i),a},o=a(i/10),s=a((i+1)/10);G.push(o.x,o.y,o.z,s.x,s.y,s.z)}}),t.add(new y(new _().setAttribute(`position`,new l(G,3)),new e({color:2829875,transparent:!0,opacity:.55})));let ce=new x({map:a,roughness:.9}),le=new T(1,1,1),ue=le.attributes.uv;for(let e=0;e<ue.count;e++)ue.setXY(e,ue.getX(e)*.11+.115,ue.getY(e)*.8);let K=new c(le,ce,I.length);I.forEach((e,t)=>{K.setMatrixAt(t,e.m),K.setColorAt(t,u.setHex(e.c).multiplyScalar($(1.5,2.3)))}),K.castShadow=K.receiveShadow=!0,K.name=`Ranch lumber`,K.userData.per=70,t.add(K),ra(t,n,d)}function ra(e,t,n){let r=[],i=(e,t)=>r.push({g:e,c:t}),o=(e,t,n,r)=>{let a=new O(...e),o=new O(...t),s=o.clone().sub(a);i(new h(n,n,s.length(),7).applyQuaternion(new C().setFromUnitVectors(new O(0,1,0),s.clone().normalize())).translate((a.x+o.x)/2,(a.y+o.y)/2,(a.z+o.z)/2),r)},s=(e,t)=>[e[0],e[1],t],c=3116948,l=1513755,u=[-.5,.34,0],d=[.56,.34,0],f=[-.09,.33,0],p=[.33,.8,0],m=[.36,.68,0],g=[-.22,.62,0];for(let e of[u,d]){i(new a(.31,.03,8,30).translate(e[0],e[1],0),l),i(new a(.275,.011,5,30).translate(e[0],e[1],0),4869456);for(let t=0;t<9;t++){let n=t*Math.PI/4.5;o([e[0],e[1],.02*(t%2*2-1)],[e[0]+.27*Math.cos(n),e[1]+.27*Math.sin(n),0],.0022,0x9b9ea1)}}o(f,m,.026,c),o(g,p,.02,c),o(f,g,.02,c);for(let e of[-.05,.05])o(s(u,e),s(f,e*.6),.012,c),o(s(u,e),s(g,e*.4),.01,c),o(s(d,e*1.2),[.4,.62,e*1.2],.017,l);o([.4,.62,0],[.315,.86,0],.019,l),o([.325,.87,0],[.37,.89,0],.018,l),o([.33,.93,-.38],[.37,.89,-.12],.012,l),o([.37,.89,-.12],[.37,.89,.12],.012,l),o([.37,.89,.12],[.33,.93,.38],.012,l),o([.325,.93,-.39],[.335,.93,-.27],.017,9263674),o([.335,.93,.27],[.325,.93,.39],.017,9263674),o(g,[-.25,.71,0],.013,l),i(new T(.25,.035,.11).rotateZ(.22).translate(-.25,.73,0),l),i(new h(.062,.062,.012,20).rotateX(Math.PI/2).translate(f[0],f[1],.05),5593179),o([f[0]-.12,f[1]+.11,.07],s(f,.07),.01,l),o(s(f,-.07),[f[0]+.12,f[1]-.11,-.07],.01,l),i(new T(.09,.018,.1).translate(f[0]-.12,f[1]+.11,.13),l),i(new T(.09,.018,.1).translate(f[0]+.12,f[1]-.11,-.13),l);for(let[e,t]of[[-.05,.35],[.13,-.35]])o([e-t*.1,-.12,.24-t*.2],[e+t*.35,1.02,.2+t*.12],.035,8021584);let _=r.map(({g:e,c:t})=>{let n=e.index?e.toNonIndexed():e,r=new b(t),i=new Float32Array(n.attributes.position.count*3);n.deleteAttribute(`uv`);for(let e=0;e<i.length;e+=3)r.toArray(i,e);return n.setAttribute(`color`,new k(i,3))}),v=new w(U(_),new x({vertexColors:!0,roughness:.5,metalness:.15})),y=(ai(`K18`).from+ai(`K18`).to)/2+5,S=t.world(3.5,y);v.position.set(S.right,n(S.right,-S.forward)+.01,-S.forward),v.rotation.set(-.15,-t.heading(y)+Math.PI/2-.25,0,`YXZ`),v.castShadow=v.receiveShadow=!0,v.name=`Spare bike`,e.add(v)}var ia=e=>{let t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function aa(e,t,n,r){let a=9181,o=()=>(a=a*16807%0x7fffffff)/0x7fffffff,s=(e,t)=>e+(t-e)*o(),l=(e,t)=>Math.abs(e-Z.x)<Q.x-14&&Math.abs(t-Z.z)<Q.z-14,u=(e,t)=>l(e,t)?n.height(e,t):dr(e,t),d=(e,t,n)=>(u(e+n,t)+u(e-n,t)+u(e,t+n)+u(e,t-n))/4-u(e,t),f=new g,p=new b,m=[],_=r?420:760;for(let e=0;e<9e3&&m.length<_;e++){let e=95+1050*o()**1.5,t=o()*Math.PI*2,r=Z.x+e*Math.sin(t),i=Z.z-e*Math.cos(t);if(l(r,i)&&n.away(r,i)<34||d(r,i,14)<.9+.9*o())continue;let a=1+Math.floor(o()*5);for(let e=0;e<a;e++){let e=r+s(-9,9),t=i+s(-9,9);(!l(e,t)||n.away(e,t)>30)&&m.push([e,t,s(2.6,5.2)])}}for(let[e,r]of[[232,-31],[300,-27],[420,24],[545,-24],[640,-30],[752,-34]]){let i=t.world(0,e),a=t.heading(e),o=i.right+r*Math.cos(a),c=-i.forward+r*Math.sin(a);n.away(o,c)>13&&m.push([o,c,s(3,4.4)])}let v=new i(1,1),y=new O,x=(e,t)=>{let n=[];for(let r=0;r<e;r++){let e=r*2.4,i=.2+1.15*ia(r+3);n.push(v.clone().scale(.95*t,.85,1).rotateX(-.35+ia(r)*.5).translate(0,.42,.26*t).rotateX(-i*.5).rotateY(e))}let r=U(n),i=r.attributes.normal,a=r.attributes.position;for(let e=0;e<i.count;e++)y.fromBufferAttribute(a,e).add(new O(0,.1,0)).normalize(),i.setXYZ(e,y.x,y.y,y.z);return r},S=oa(o),C=U([x(r?7:11,1.15).scale(1.5,1.5,1.5).translate(0,.5,0),x(r?3:5,1).translate(.62,.62,.2),x(r?3:5,1).translate(-.6,.5,-.35)]),w=new D({map:S,side:2,alphaTest:.5}),T=new D({color:3024157}),E=new h(.07,.12,1.1,5,1,!0).translate(0,.45,0),k=m.map(([e,t])=>Math.floor((Math.atan2(e-Z.x,t-Z.z)/Math.PI+1)*2)%4),A=new c(E,T,m.length),j=Array.from({length:4},(t,n)=>{let r=k.filter(e=>e===n).length,i=new c(C,w,r);return i.castShadow=i.receiveShadow=!0,i.name=`Oaks`,r&&e.add(i),{trees:i,n:0}});A.castShadow=!0,A.name=`Trunks`,e.add(A),m.forEach(([e,t,n],r)=>{let i=j[k[r]],{trees:a}=i,c=i.n++;f.position.set(e,u(e,t)-.12*n,t),f.rotation.set(0,o()*6.3,0),f.scale.set(n*s(.85,1.1),n*s(1,1.3),n*s(.85,1.1)),f.updateMatrix(),a.setMatrixAt(c,f.matrix),A.setMatrixAt(r,f.matrix),a.setColorAt(c,p.setHSL(s(.21,.27),s(.22,.36),s(.26,.37)))});let M=x(r?9:15,1),N=[],P=e=>R.find(t=>t.id===e),F=(e,t,n,r=2.9,i=5)=>{for(let a=0;a<n;a++)N.push([(o()<.5?-1:1)*(r+i*o()**1.4),s(e,t),s(.45,1.15)])};F(P(`K17`).from,P(`K17`).to,14,3.1),F(P(`K19`).from+6,P(`K20`).to,46,3.4),F(P(`K24`).to-14,P(`K27`).from+4,34,3.3),F(P(`K29`).from-6,P(`K29`).to,14,3.6),F(P(`K31`).from,P(`K33`).to,70,3.4,9),F(P(`K34`).from,P(`K35`).to,64,2.9,7),F(P(`K18`).from,P(`K18`).to,26,3.2,8),F(P(`K1`).from,P(`K1`).to,10,3.5,6),F(P(`K9`).from,P(`K10`).to,12,4.2,6);let I=N.filter(([e,n])=>{let r=t.world(e,n);return Math.abs(t.local(r.right,r.forward).d-n)<2}),L=[];for(let e=0;e<4e3&&L.length<(r?160:320);e++){let e=Z.x+s(-1,1)*(Q.x-60),t=Z.z+s(-1,1)*(Q.z-60);n.away(e,t)>12&&d(e,t,7)>.22&&L.push([e,t,s(.6,1.5)])}let z=new c(M,new D({map:S,side:2,alphaTest:.45}),I.length+L.length);[...I.map(([e,r,i])=>{let a=t.world(e,r),o=Math.abs(e)<6?t.soil(e,r):n.height(a.right,-a.forward);return[a.right,o,-a.forward,i]}),...L.map(([e,t,r])=>[e,n.height(e,t),t,r])].forEach(([e,t,n,r],i)=>{f.position.set(e,t-.08*r,n),f.rotation.set(0,o()*6.3,0),f.scale.set(r*s(.9,1.7),r*s(.65,1.05),r*s(.9,1.7)),f.updateMatrix(),z.setMatrixAt(i,f.matrix),z.setColorAt(i,p.setHSL(s(.17,.27),s(.16,.34),s(.42,.62)))}),z.castShadow=z.receiveShadow=!0,z.name=`Brush`,z.userData.per=r?500:150,e.add(z),e.add(lt(t,n,r)),sa(e,n,o)}function oa(e){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`);n.scale(2,2);for(let t=0;t<950;t++){let t=e()*Math.PI*2,r=e()**.62*(44+15*Math.sin(3*t+1)+5*Math.sin(7*t)),i=64+r*Math.cos(t),a=66+r*.94*Math.sin(t),o=.45+.75*e()*(1.25-a/128);n.fillStyle=`rgb(${Math.round(150*o)},${Math.round(168*o)},${Math.round(104*o)})`,n.beginPath(),n.ellipse(i,a,1.2+2*e(),.7+1.1*e(),e()*3,0,7),n.fill()}let i=new M(t);return i.colorSpace=r,i}function sa(e,t,n){let r=(e,t,n,r,i,a)=>new u(.5,8,6).scale(e,t,n).translate(r,i,a),i=(e,t)=>new h(.07,.05,.75,5).translate(e,.37,t),a=U([r(.72,.86,1.9,0,1.05,0),r(.62,.72,.8,0,1.12,.62),r(.34,.4,.62,0,.82,1.22),r(.26,.3,.5,0,.52,1.46),i(-.22,.68),i(.22,.68),i(-.22,-.7),i(.22,-.7)]),o=new c(a,new x({roughness:.9}),16),s=new g,l=new b,d=0;for(let e=0;e<600&&d<o.count;e++){let[e,r]=[[-90,60],[-330,-60],[70,-60],[60,-250]][d%4],i=e+(n()-.5)*44,a=r+(n()-.5)*40;t.away(i,a)<20||(s.position.set(i,t.height(i,a)-.03,a),s.rotation.y=n()*6.3,s.scale.setScalar(.92+.2*n()),s.updateMatrix(),o.setMatrixAt(d,s.matrix),o.setColorAt(d++,l.setHex([1841173,3874835,2235416,5910553][d%4])))}o.count=d,o.castShadow=!0,o.name=`Cattle`,e.add(o)}function ca(e,t,n){t.target.position.set(Z.x,-60,Z.z);let{away:r,box:i}=N(ut,t.target.position,n);t.position.copy(t.target.position).addScaledVector(ut,r),Object.assign(t.shadow.camera,i),t.shadow.camera.updateProjectionMatrix(),P.copy(ut),t.color.setHex(0xffd8a6),t.intensity=5.8,t.userData.haze=.35,rn(e)}var la=e=>L.jumps.find(t=>{let n=R.find(t=>t.id===e);return t.lip>n.from&&t.lip<n.to}),ua=[[la(`K4`).lip-.15,la(`K4`).lip+la(`K4`).deck-1.2,9],[la(`K19`).lip-2.2,la(`K19`).lip+2.4,4],[la(`K35`).lip-2,la(`K35`).lip+2.2,4],[-40,-8,9]],da=-40,eo=L.finish+40;function to(){let e=2048,t=(eo-da)/e,r=new Uint8Array(e*4),i=Array.from({length:e},(e,n)=>L.soil(0,da+(n+.5)*t)),a=Math.round(9/t),o=[0];for(let e of i)o.push(o.at(-1)+e);let s=i.map((t,n)=>{let r=Math.max(0,n-a),i=Math.min(e,n+a+1);return(o[i]-o[r])/(i-r)});for(let n=0;n<e;n++){let e=Math.max(0,n-2),a=Math.min(2047,n+2),o=(i[a]-s[a]-(i[e]-s[e]))/((a-e)*t);r.set([E.clamp(128+(i[n]-s[n])*120,0,255),E.clamp(128+o*260,0,255),0,255],n*4)}let c=new n(r,e,1);return c.magFilter=c.minFilter=j,c.needsUpdate=!0,{shape:{value:c},...ei}}var no=ti+li+`
  uniform sampler2D shape;
  float bedrock(float d,float side){
    float sum=0.;
    ${ua.map(([e,t,n])=>`sum=max(sum,smoothstep(${e.toFixed(2)}-.5,${e.toFixed(2)}+.3,d)*(1.-smoothstep(${t.toFixed(2)},${t.toFixed(2)}+1.1,d))*(1.-smoothstep(${n}.-3.,${n}.,side)));`).join(`
    `)}
    return sum;
  }
`,ro=`
  float dryEdge=smoothstep(.5,2.3,roughEdge);
  vec3 clayTone=soilColor*vec3(.80,.90,.93)+vec3(.030,.021,.013)*(.5+dryEdge);
  clayTone*=mix(vec3(1.),vec3(.66,.60,.55),wall);
  // Packed and damp in the middle, drier towards the grass.
  clayTone*=mix(vec3(.60,.585,.57),vec3(.84,.83,.80),max(dryEdge,.8*wall));
  // The shape of the ground shows in the dirt: crests and lips dry out pale,
  // hollows hold the water, and a face that rises is packed dark by the tires.
  vec2 form=texture2D(shape,vec2((-st.y-(${da}.))/${(eo-da).toFixed(1)},.5)).rg-.502;
  float dryTop=smoothstep(.02,.30,form.r*2.1+.25*(fine.g-.16)),hollow=smoothstep(.03,.34,-form.r*2.1);
  float rising=smoothstep(.04,.42,form.g*2.)*(1.-smoothstep(1.3,2.3,roughEdge));
  clayTone*=1.+.42*dryTop-.30*hollow*(1.-dryTop)-.16*rising*(1.-dryTop);
  clayTone=mix(clayTone,vec3(dot(clayTone,vec3(.33)))*vec3(1.16,1.02,.86),.30*dryTop);
  // A broken fringe of dry clods and grass roots. Use the existing dirt
  // and gravel samples so these small shapes follow the ground in motion.
  float nearEdge=1.-smoothstep(5.,21.,length(vViewPosition));
  float crumbs=clamp((detail-.16)*2.+.45*grit,-.38,.55);
  float turfEdge=roughEdge+.5*(fine.g-.16)+nearEdge*.48*crumbs;
  float lipShade=smoothstep(2.10,2.52,turfEdge);
  clayTone*=1.-.34*lipShade;
  // Bare dirt skips the grass, which is the dearest part.
  vec3 verge=clayTone;
  if(turfEdge>2.24){
    vec3 field=pasture(sward,dirtWorld,length(vViewPosition));
    vec3 bitten=mix(clayTone*vec3(1.1,1.16,.9),field,.55)*(.72+1.1*fine.g);
    float roots=nearEdge*(1.-smoothstep(2.54,3.52,turfEdge));
    bitten*=1.+roots*(vec3(.13,.01,-.14)+crumbs*.72);
    verge=mix(bitten,field,smoothstep(2.62,3.52,turfEdge));
  }
  diffuseColor.rgb=mix(clayTone,verge,smoothstep(2.24,2.66,turfEdge));
  float slab=bedrock(-st.y+.5*(broad.g-.2)*4.,abs(st.x));
  if(slab>0.){
    vec3 up=normalize(cross(dFdx(dirtWorld),dFdy(dirtWorld)));up*=sign(up.y);
    float dust=smoothstep(.55,.95,up.y)*(1.-smoothstep(.3,1.5,abs(st.x)+.8*(fine.r-.2)));
    diffuseColor.rgb=mix(diffuseColor.rgb,mix(limestone(gravel,dirtWorld,up,smoothstep(2.2,3.4,abs(st.x))),clayTone,.5*dust),slab*smoothstep(.52,.80,.45*slab+2.6*(broad.r-.12)+.9*(1.-up.y)));
  }
`;export{dt as ahead,na as build,ca as daylight,ta as decking,ro as dirt,ii as heavens,ri as hills,aa as plants,to as shape,no as tools};