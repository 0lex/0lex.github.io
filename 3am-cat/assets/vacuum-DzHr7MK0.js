import{$n as e,A as t,Bt as n,F as r,Jn as i,K as a,Kn as o,Kt as s,L as c,Ot as l,S as u,St as d,U as f,Un as p,Vt as m,X as h,Y as g,br as _,bt as v,c as y,d as b,et as x,g as S,it as ee,j as C,l as w,m as te,or as ne,p as re,qn as ie,s as T,sr as ae,xt as E,yr as oe}from"./three.core-CnKuKFay.js";import{S as D,_ as se,a as ce,c as le,d as O,g as k,p as A,t as j,v as M}from"./props-geometry-oqoE44rK.js";var{sin:N,cos:P,floor:F,abs:ue,max:I,min:de,PI:L}=Math,et=(e,t=0,n=1)=>de(n,I(t,e)),R=(e,t,n)=>e+(t-e)*n,z=(e,t=0,n=1)=>{let r=et((e-t)/(n-t));return r*r*(3-2*r)},B=L/180,V={mint:4634786,deep:1929064,cream:0xfff0d2,coral:0xf0533c,night:2761780,ink:1314844,steel:0x9aa2b4,iron:5922674,yellow:0xffc02e,window:0xffd07a,red:0xd8233c},H=le(0xffffff,{vertexColors:!0,roughness:.36,metalness:.06}),tt=new Map,U=e=>(tt.has(e)||tt.set(e,le(e)),tt.get(e));function W(e,{material:t=H,shadow:n=!0}={}){e.updateMatrixWorld(!0);let r=e.matrixWorld.clone().invert(),i=[],a=[];e.traverse(e=>{if(!e.isMesh)return;let t=e.geometry,n=t.attributes.position.count,o=new w;if(o.setAttribute(`position`,t.attributes.position.clone()),o.setAttribute(`normal`,t.attributes.normal.clone()),t.attributes.color)o.setAttribute(`color`,t.attributes.color.clone());else{let{r:t,g:r,b:i}=e.material.color,a=new Float32Array(n*3);for(let e=0;e<n*3;e+=3)a[e]=t,a[e+1]=r,a[e+2]=i;o.setAttribute(`color`,new y(a,3))}o.setIndex(t.index?t.index.clone():Array.from({length:n},(e,t)=>t)),i.push(o.applyMatrix4(r.clone().multiply(e.matrixWorld))),a.push(e)});for(let e of a)e.removeFromParent();let o=new E(D(i),t);o.castShadow=o.receiveShadow=n,e.add(o);for(let t of[...e.children])t!==o&&!t.children.length&&t.isGroup&&t.removeFromParent();return o}function G(e,t,n,r,i,{smooth:a=!1,closed:o=!1,caps:s=!1,warp:l}={}){let u=o?[...e,e[0]]:e,d=[],f=[],p=[],m=new S,h=a?[u.map((e,t)=>t)]:u.slice(1).map((e,t)=>[t,t+1]);for(let e of h){let a=d.length/3,o=e.length;for(let a=0;a<=r;a++){let o=R(t,n,a/r);for(let t of e){let[e,n]=u[t],r=[e*N(o),n,e*P(o)];l?.(r,o,t),d.push(...r),m.set(typeof i==`function`?i(o,t,r):i),f.push(m.r,m.g,m.b)}}for(let e=0;e<r;e++)for(let t=0;t<o-1;t++){let n=a+e*o+t;p.push(n,n+o,n+1,n+1,n+o,n+o+1)}}if(s)for(let[r,a]of[[t,1],[n,-1]]){let t=d.length/3;e.forEach(([e,n],o)=>{d.push(e*N(r),n,e*P(r)),m.set(typeof i==`function`?i(r,o,[0,0,0]):i),f.push(m.r,m.g,m.b),o>1&&p.push(...a>0?[t,t+o-1,t+o]:[t,t+o,t+o-1])})}let g=new w;if(g.setAttribute(`position`,new c(d,3)),g.setAttribute(`color`,new c(f,3)),g.setIndex(p),g.computeVertexNormals(),ue(n-t-j)<1e-6){let e=g.attributes.normal,t=u.length;if(a)for(let n=0;n<t;n++){let i=r*t+n,a=new _(e.getX(n)+e.getX(i),e.getY(n)+e.getY(i),e.getZ(n)+e.getZ(i)).normalize();e.setXYZ(n,a.x,a.y,a.z),e.setXYZ(i,a.x,a.y,a.z)}}return g}function nt(e,t,n,r,i,a,o){let s=[],l=[],u=[],d=new S,f=(n-t)/r,p=e.length,m=e[p-1][1]-e[0][1];for(let c=-2;c<r+2;c++){let r=s.length/3;for(let r=0;r<=6;r++)for(let[u,p]of e){let h=et(t+(c+r/6)*f+i*(p-e[0][1])/m,t,n);s.push(u*N(h),p,u*P(h)),d.set((c%2+2)%2?a:o),l.push(d.r,d.g,d.b)}for(let e=0;e<6;e++)for(let t=0;t<p-1;t++){let n=r+e*p+t;u.push(n,n+p,n+1,n+1,n+p,n+p+1)}}let h=new w;return h.setAttribute(`position`,new c(s,3)),h.setAttribute(`color`,new c(l,3)),h.setIndex(u),h.computeVertexNormals(),h}function rt(e,t,n,r=0,i=5){let a=new _(...e),o=new _(...t),c=o.clone().sub(a),l=c.length(),d=new u(r,n,l,i,1);return d.applyQuaternion(new s().setFromUnitVectors(new _(0,1,0),c.normalize())),d.translate(...a.add(o).multiplyScalar(.5).toArray())}var it={scan:0,aim:1,charge:2,dizzy:3,hungry:4,cough:5,cross:6,sleep:7,happy:8,flat:9},at={scan:4975103,aim:0xff7a1c,charge:0xff2b1f,dizzy:0xffd23d,hungry:0xff4fc4,cough:0x9dff4a,cross:0xff5a48,sleep:4975103,happy:8257488,flat:0xff5a48},ot=`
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
`,st=`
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
`;function ct(e,t,n,r,i){let a=[],s=[],l=[];for(let r=0;r<=36;r++)for(let i=0;i<=10;i++){let o=(r/36*2-1)*t[0],c=i/10*2*t[1],u=o/n,[d,f]=e(c);if(a.push(d*N(u),f,d*P(u)),s.push(o,c-t[1],0),r&&i){let e=r*11+i;l.push(e-11-1,e-1,e,e-11-1,e,e-11)}}let u=a.length/3;for(let e=0;e<=72;e++)for(let t of[0,1]){let n=e/72*Math.PI*2,o=r[t];if(a.push(o*N(n),i,o*P(n)),s.push(n,t*2-1,1),e&&t){let n=u+e*2+t;l.push(n-3,n-2,n,n-3,n,n-1)}}let d=new w;d.setAttribute(`position`,new c(a,3)),d.setAttribute(`plan`,new c(s,3)),d.setIndex(l),d.computeVertexNormals();let f={uTime:{value:0},uMode:{value:0},uFrom:{value:0},uMix:{value:1},uPower:{value:1},uLook:{value:0},uBlink:{value:1},uBroken:{value:0},uFill:{value:0},uColor:{value:new S(at.scan)},uHalf:{value:new oe(...t)}},p=new E(d,new o({vertexShader:ot,fragmentShader:st,uniforms:f,toneMapped:!1}));p.name=`led face`;let m=new S(at.scan),h=`scan`;return{mesh:p,uniforms:f,get mood(){return h},show(e,t){e!==h&&(f.uFrom.value=it[h],f.uMode.value=it[e],f.uMix.value=0,m.set(at[e]),h=e),t&&(f.uMix.value=1,f.uColor.value.copy(m))},step(e,t){f.uTime.value=t%600,f.uMix.value=Math.min(1,f.uMix.value+e*7),f.uColor.value.lerp(m,1-Math.exp(-e*16));let n=t%4.7,r=e=>Math.max(0,1-Math.abs(n-e)*14);f.uBlink.value=1-Math.max(r(3.1),r(3.42))}}}var K=(e,t,n)=>new o({vertexShader:e,fragmentShader:t,uniforms:n,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,toneMapped:!1,blending:5,blendSrc:201,blendDst:205}),lt=`varying vec2 vUv;varying vec3 vAt;void main(){vUv=uv;vAt=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,ut=`
  void finish(vec3 color,float cover,float glow){
    if(cover+glow<.004)discard;
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
    gl_FragColor=vec4(gl_FragColor.rgb*(cover+glow),cover);
  }`;function dt(e){let t={uTime:{value:0},uPath:{value:0},uScan:{value:0},uFill:{value:0},uFrom:{value:0},uHot:{value:0},uLook:{value:0}},r=new n(4.4,8.6).rotateX(-L/2).translate(0,0,4.3),i=k(e,r,K(lt,`
    uniform float uTime,uPath,uScan,uFill,uFrom,uHot,uLook;varying vec3 vAt;${ut}
    void main(){
      float x=vAt.x,z=vAt.z-1.15;
      vec3 color=vec3(0.);float cover=0.,glow=0.;
      if(uPath>.001){
        // As wide as the machine. Arrows run away from it and the light fills up.
        float along=z/${7 .toFixed(1)},side=abs(x)/1.28;
        float inside=step(uFrom,along)*step(0.,z)*(1.-smoothstep(.985,1.,side))*(1.-smoothstep(.975,1.,along))*(1.-smoothstep(uFill-.01,uFill,along));
        float edge=smoothstep(.86,.9,side)+smoothstep(.955,.965,along);
        float arrow=fract((z+side*.42)*1.15-uTime*2.6);
        float chevron=smoothstep(.0,.05,arrow)*(1.-smoothstep(.40,.45,arrow))*step(side,.72)*step(.1,side*2.+.2);
        float front=exp(-abs(along-uFill)*26.);
        float body=.34+.4*chevron+.6*edge+.8*front*step(uFill,.99)+.25*uHot;
        color=mix(vec3(.85,.015,.02),vec3(1.,.13,.04),clamp(chevron*.75+front+edge*.5+uHot*.5,0.,1.));
        cover=inside*clamp(body*.95,0.,.95)*uPath;glow=inside*body*.16*uPath;
      }
      if(uScan>.001){
        // A fan like the head light of a car, with a line that sweeps through.
        vec2 p=vec2(x-uLook*z*.25,z+.55);float r=length(p),a=atan(p.x,p.y);
        float fan=(1.-smoothstep(.40,.56,abs(a)))*smoothstep(.4,.8,r)*(1.-smoothstep(1.4,3.1,r));
        float line=exp(-pow((a-.44*sin(uTime*1.9))*17.,2.));
        float lit=fan*(.2+.32*line)*uScan;
        color=mix(color,vec3(.3,.9,1.),step(cover+glow,lit*.5));
        glow+=lit;
      }
      finish(color,cover,glow);
    }`,t),0,.075,0);return i.renderOrder=1,i.name=`floor light`,{mesh:i,uniforms:t}}function en(e){let t={uTime:{value:0},uPower:{value:0}},n=[],r=[],i=[];for(let e=0;e<2;e++){let t=n.length/3;for(let a=0;a<=40;a++)for(let o=0;o<=16;o++){let s=o/16,c=a/40*j,l=(e?.62:1)*R(.62,1.62,s**1.25),u=(e?.6:1)*R(.3,1.02,s**1.2);if(n.push(l*P(c),Math.max(.03,R(.42,.8,s)+u*N(c)),1.02+3.5*s),r.push(a/40+e*2,s),a&&o){let e=t+a*17+o;i.push(e-17-1,e-1,e,e-17-1,e,e-17)}}}let a=new w;a.setAttribute(`position`,new c(n,3)),a.setAttribute(`uv`,new c(r,2)),a.setIndex(i);let o=k(e,a,K(lt,`
    uniform float uTime,uPower;varying vec2 vUv;${ut}
    void main(){
      float layer=step(1.5,vUv.x),u=vUv.x-layer*2.,v=vUv.y;
      float turn=u*mix(5.,4.,layer)+v*mix(1.7,2.4,layer)+uTime*mix(2.1,3.3,layer);
      float f=fract(turn),band=smoothstep(.0,.42,f)*(1.-smoothstep(.42,.5,f));
      float fine=smoothstep(.62,1.,fract(turn*3.+v*2.))*.35;
      // Rings of air run into the mouth.
      float pulse=smoothstep(.7,1.,fract(v*2.2+uTime*2.4))*.3;
      float fade=smoothstep(1.,.52,v)*smoothstep(0.,.07,v)*uPower;
      float lit=(band*.62+fine*.5+pulse+.03)*fade*(gl_FrontFacing?1.:.45);
      finish(mix(vec3(1.,.38,.74),vec3(.72,.86,1.),smoothstep(.0,.65,v)),lit*.3,lit*.1);
    }`,t));return o.renderOrder=5,o.name=`inhale`,{mesh:o,uniforms:t}}function tn(e){let t={uTime:{value:0},uPower:{value:0},uColor:{value:new S(4063098)}},n=new u(1.18,1,1,40,1,!0).translate(0,.5,0),r=k(e,n,K(lt,`
    uniform float uTime,uPower;uniform vec3 uColor;varying vec2 vUv;${ut}
    void main(){
      float v=vUv.y,up=pow(1.-v,1.7);
      float ray=.6+.4*sin(vUv.x*6.2832*9.+sin(uTime*1.3)*2.),ring=smoothstep(.75,1.,fract(v*2.-uTime*1.4+.5))*.8;
      finish(uColor,0.,(up*ray*.5+ring*up*.7)*uPower);
    }`,t));return r.renderOrder=6,r.name=`beam`,{mesh:r,uniforms:t}}function nn(e,t){let r={uPower:{value:1},uColor:{value:new S(0xff7a14)}},i=new n(2.6,1.3).rotateX(-L/2),a=K(lt,`
    uniform float uPower;uniform vec3 uColor;varying vec2 vUv;${ut}
    void main(){
      vec2 p=(vUv-.5)*2.;
      float r=abs(p.x),a=abs(p.y)/max(r,.02);
      float lit=(1.-smoothstep(.12,.62,a))*pow(max(0.,1.-r),1.6)+.8*exp(-dot(p*vec2(2.,1.),p*vec2(2.,1.))*24.);
      finish(mix(uColor,vec3(1.,.9,.7),exp(-r*9.)),0.,lit*uPower*.8);
    }`,r);return{fans:t.map(t=>{let n=k(e,i,a,...t);return n.renderOrder=5,n}),uniforms:r}}function rn(t){let n=O(t),i=1.5;n.name=`hatch`;let a=O(n);k(a,G([[1.73,.002],[1.7,.045],[1.56,.055],[1.52,.03]],0,j,72,V.iron),U(0xffffff)),k(a,nt([[1.695,.049],[1.565,.0585]],0,j,40,.09,V.yellow,V.ink),U(0xffffff));for(let t=0;t<4;t++){let n=L/4+t*L/2;k(a,new u(.07,.1,.09,12),U(V.steel),1.78*N(n),.045,1.78*P(n)),k(a,new e(.05,10,6),U(V.coral),1.78*N(n),.09,1.78*P(n))}W(a,{shadow:!1}).receiveShadow=!0;let o=new te(1.55,56).rotateX(-L/2),s=o.attributes.position,c=new Float32Array(s.count*3);for(let e=0;e<s.count;e++)c.set(e?[.42,.1,.02]:[.015,.004,.01],e*3);o.setAttribute(`color`,new y(c,3));let l=k(n,o,new d({vertexColors:!0,toneMapped:!1}),0,.012,0),f=[1,-1].map(e=>{let t=O(n),a=new ie;a.moveTo(0,-1.5),a.absarc(0,0,i,-L/2,L/2,!1),a.lineTo(0,-1.5),k(t,new r(a,{depth:.03,bevelEnabled:!1,curveSegments:28}).rotateX(-L/2),U(V.iron),0,.018,0);for(let e=0;e<14;e++){let n=(e+.5)/14*2*i-i,r=Math.min(.2,Math.sqrt(Math.max(0,i*i-n*n)));if(r<.1)continue;let a=k(t,new T(r,.006,2*i/14),U(e%2?V.yellow:V.ink),r/2+.004,.051,n);a.receiveShadow=!0}for(let e=0;e<6;e++)for(let n=0;n<5;n++){let r=.36+e*.2,i=(n-2)*.42+e%2*.2;if(Math.hypot(r,i)>1.34)continue;let a=k(t,new T(.13,.008,.026),U(V.steel),r,.052,i);a.rotation.y=(e+n)%2?.8:-.8}return W(t,{shadow:!1}).receiveShadow=!0,t.rotation.y=e>0?0:L,t});return{root:n,shaft:l,open(e){f.forEach((t,n)=>t.position.x=(n?-1:1)*e*1.42),l.visible=e>.002}}}var q={puff:0,star:1,spark:2,ring:3,drop:4,bolt:5,paper:6,suck:7,pow:8,tuft:9,lens:10,mark:11},an=`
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
    if(k<.5||k>8.5&&k<9.5){
      float slow=k<.5?3.4:2.4;
      p+=v*(1.-exp(-t*slow))/slow;
      p.y+=extra*t;
      p.y=max(p.y,ground+size*.2);
      view=viewMatrix*vec4(p,1.);
      float grow=k<.5?mix(.4,1.,1.-pow(1.-age,3.)):1.;
      view.xy+=spin(seed*6.283+(seed-.5)*t*(k<.5?1.4:7.))*at*size*grow;
      bias=size*.8;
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
    vCard=vec4(k,age,seed,kind.w);
    gl_Position=projectionMatrix*view;
    // Draw a cloud a little nearer than it is, so the ground does not slice it.
    vec4 near=projectionMatrix*vec4(view.xy,min(view.z+bias,-.2),1.);
    gl_Position.z=near.z/near.w*gl_Position.w;
  }
`,on=`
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
    if(k<.5){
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
      // Six hairs that share a root and part at the tip.
      float x=vAt.x*.5+.5,cover=0.;
      for(int i=0;i<6;i++){
        float f=float(i),bend=(f-2.5)*.17+.25*(hash(f+seed*9.)-.5);
        float y=vAt.y-bend*x*x*1.6-.14*sin(x*3.+seed*6.);
        cover=max(cover,(1.-smoothstep(.0,.03+.06*(1.-x),abs(y)))*smoothstep(.02,.1,x)*(1.-smoothstep(.75,1.,x)));
      }
      finish(color*(.75+.5*x),cover*much*(1.-smoothstep(.75,1.,age)),0.);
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
`,sn=16;function cn(e,t=`cards`){let n=new Float32Array(e*sn),r=new h(n,sn).setUsage(C),i=new g;i.setAttribute(`position`,new y(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),i.setIndex([0,1,2,0,2,3]);for(let[e,t]of[`born`,`drift`,`kind`,`tint`].entries())i.setAttribute(t,new x(r,4,e*4));i.instanceCount=0;let a={uTime:{value:0}},s=new E(i,new o({vertexShader:an,fragmentShader:on,uniforms:a,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,toneMapped:!1,blending:5,blendSrc:201,blendDst:205}));Object.assign(s,{name:t,frustumCulled:!1,renderOrder:4,visible:!1});let c=new S,l={start:0,count:0},u=0,d=0,f=0,p=1,m=()=>(p=p*16807%0x7fffffff)/0x7fffffff;function _(){u=d=f=i.instanceCount=0,s.visible=!1}return{mesh:s,card:function(t,a,o,p,h,g,_,v,y,b,x=1,S=0,ee=0){let C=d*sn;if(c.setHex(b),n[C]=a,n[C+1]=o,n[C+2]=p,n[C+3]=u+ee,n[C+4]=h,n[C+5]=g,n[C+6]=_,n[C+7]=v,n[C+8]=t,n[C+9]=y,n[C+10]=m(),n[C+11]=x,n[C+12]=c.r,n[C+13]=c.g,n[C+14]=c.b,n[C+15]=S,r.updateRanges.length){let e=Math.max(l.start+l.count,C+sn);l.start=Math.min(l.start,C),l.count=e-l.start}else l.start=C,l.count=sn,r.updateRanges.push(l);r.needsUpdate=!0,d=(d+1)%e,i.instanceCount=Math.max(i.instanceCount,d||e),f=Math.max(f,u+ee+v),s.visible=!0},step:function(e){s.visible&&(u+=e,a.uTime.value=u,u>=f&&_())},reset:_,random:m}}var{sin:J,cos:Y,PI:X}=Math,Z=X*2;function ln(e){let t=document.createElement(`canvas`),n=t.width=t.height=e?1024:512,r=t.getContext(`2d`),i=se(5);r.scale(n/1024,n/1024),r.translate(512,512);let a=512/.957,o=(e,t,n,i)=>{r.beginPath(),r.arc(0,0,e*a,0,Z),t&&(r.fillStyle=t,r.fill()),n&&(r.strokeStyle=n,r.lineWidth=i,r.stroke())};if(o(1,`#46b8a2`),e){for(let e=0;e<8;e++)r.beginPath(),r.moveTo(0,0),r.arc(0,0,.957*a,e*X/4+.39,(e+1)*X/4+.39),r.closePath(),r.fillStyle=[`#43b09b`,`#4bbfa9`,`#3fa693`,`#48b8a3`][e*3%4],r.fill();r.lineWidth=5,r.strokeStyle=`#1f6c62`;for(let e=0;e<8;e++){let t=e*X/4+.39;r.beginPath(),r.moveTo(Y(t)*.7*a,J(t)*.7*a),r.lineTo(Y(t)*a,J(t)*a),r.stroke()}o(.7,null,`#1f6c62`,5),r.fillStyle=`#d7dbe6`;for(let e=0;e<8;e++)for(let t of[-1,1])for(let n=0;n<4;n++){let i=e*X/4+.39,o=(.735+n*.06)*a;r.beginPath(),r.arc(Y(i)*o-J(i)*t*14,J(i)*o+Y(i)*t*14,4.6,0,Z),r.fill()}for(let e=0;e<46;e++){let e=i()*Z,t=(.55+.38*i())*a,n=e+1.2+i(),o=20+70*i();r.strokeStyle=i()<.6?`#a9b3c2aa`:`#1f6c6288`,r.lineWidth=1.5+3*i(),r.beginPath(),r.moveTo(Y(e)*t,J(e)*t),r.lineTo(Y(e)*t+Y(n)*o,J(e)*t+J(n)*o),r.stroke()}for(let e=0;e<9;e++){let e=i()*Z,t=(.74+.16*i())*a;r.save(),r.translate(Y(e)*t,J(e)*t),r.rotate(i()*Z),r.fillStyle=`#a4aebc`,r.beginPath();for(let e=0;e<9;e++){let t=e/9*Z,n=10+18*i();r.lineTo(Y(t)*n*1.5,J(t)*n)}r.fill(),r.restore()}}o(.915,null,`#fff0d2`,e?13:18);let s=e?.665:.53;if(o(s,e?`#ffc02e`:`#fff0d2`),e){r.save(),r.beginPath(),r.arc(0,0,s*a,0,Z),r.arc(0,0,.61*a,0,Z,!0),r.clip(),r.fillStyle=`#14101c`;for(let e=0;e<30;e++){let t=e/30*Z;r.beginPath(),r.moveTo(Y(t)*.6*a,J(t)*.6*a),r.lineTo(Y(t+.105)*.6*a,J(t+.105)*.6*a),r.lineTo(Y(t+.205)*.68*a,J(t+.205)*.68*a),r.lineTo(Y(t+.1)*.68*a,J(t+.1)*.68*a),r.fill()}r.restore(),o(.607,`#ffc02e`),o(.48,`#2a2434`),l(`DO NOT PRESS`,.545,68,`#14101c`,X/2,1.95),l(`DO NOT PRESS`,.545,68,`#14101c`,-X/2,1.95),function(e,t,n){r.save(),r.translate(e,t),r.fillStyle=`#fff0d2`,r.beginPath(),r.arc(0,0,n,0,Z),r.fill(),r.fillStyle=`#2a2434`,r.beginPath(),r.ellipse(0,n*.14,n*.52,n*.44,0,0,Z),r.fill();for(let e of[1,-1])r.beginPath(),r.moveTo(e*n*.5,n*.08),r.lineTo(e*n*.5,-78*.58),r.lineTo(e*n*.08,-18.72),r.fill();r.fillStyle=`#fff0d2`;for(let e of[1,-1])r.beginPath(),r.ellipse(e*n*.22,n*.08,n*.1,n*.13,0,0,Z),r.fill();r.strokeStyle=`#e8402f`,r.lineWidth=n*.17,r.beginPath(),r.arc(0,0,n*.9,0,Z),r.stroke(),r.beginPath(),r.moveTo(-48.36,-48.36),r.lineTo(n*.62,n*.62),r.stroke(),r.restore()}(-.79*a*.98,.12*a,78)}else o(.49,`#2a2434`);r.fillStyle=`#fff0d2`,r.textAlign=`center`,r.textBaseline=`middle`,r.save(),r.translate(0,.785*a),r.font=`700 `+(e?98:112)+`px "Fredoka Variable","Fredoka","Arial Rounded MT Bold","Trebuchet MS",sans-serif`,r.fillStyle=`#14514a`,r.fillText(`CRUMBS`,0,e?3:4,e?430:470),r.fillStyle=`#fff0d2`,r.fillText(`CRUMBS`,0,e?-3:-2,e?430:470),r.restore();let c=new b(t);return c.colorSpace=p,c.anisotropy=8,c;function l(e,t,n,i,o,s){r.save(),r.font=`700 `+n+`px "Fredoka Variable","Fredoka","Arial Rounded MT Bold","Trebuchet MS",sans-serif`,r.fillStyle=i,r.textAlign=`center`,r.textBaseline=`middle`,[...e].forEach((n,i)=>{let c=o-((i+.5)/e.length-.5)*s;r.save(),r.translate(Y(c)*t*a,J(c)*t*a),r.rotate(c-X/2),r.fillText(n,0,2),r.restore()}),r.restore()}}var un=.136,dn=.62,Q=[[1.232,.318],[1.25,.36],[1.243,.42],[1.215,.49],[1.165,.55],[1.1,.595],[1.02,.617],[.955,dn]],er=[.9,.165],tr=1.17;function nr(e,t=.016){let n=e+.012,r=1;for(;r<Q.length-1;r++){let e=Math.hypot(Q[r+1][0]-Q[r][0],Q[r+1][1]-Q[r][1]);if(n<=e||r===Q.length-2)break;n-=e}let[i,a]=Q[r],[o,s]=Q[r+1],c=Math.hypot(o-i,s-a),l=n/c,u=(s-a)/c,d=(i-o)/c;return[R(i,o,l)+u*t,R(a,s,l)+d*t]}var $=(e,t,n)=>{let[r,i]=nr(t,n);return new _(r*N(e),i,r*P(e))};function rr(e,t){let n=O(e);for(let e of[1,-1]){let t=k(n,new ne(.085,.017,6,22),U(V.red),e*.125,.085,0);t.scale.set(1.35,.85,4),t.rotation.set(-.3,e*.42,e*.4),ce(n,U(V.red),e*.11,.014,.13,.085,.018,.2).rotation.set(.05,e*.55,0)}return A(n,U(0xff5a5e),0,.085,.01,.062,.055,.062),n.scale.setScalar(t),n}function ir(e,t){let n=O(e),r=O(n);k(r,new u(.1,.125,.07,16),U(t?V.steel:V.night),0,.02,0),A(r,U(V.coral),0,.06,0,.062,.04,.062);let i=t?6:5;for(let e=0;e<i;e++){let n=e/i*j,a=O(r);a.rotation.y=n,ce(a,U(t?V.iron:V.coral),0,.02,.15,t?.075:.05,.045,.15);for(let e=0;e<5;e++){let t=(e-2)/2,n=.5-.05*ue(t);k(a,rt([t*.025,.02,.2],[t*.085-.07,-.045,n],.021,.008,4),U(e%2?V.cream:V.coral))}t&&(ce(a,U(V.yellow),0,.045,.19,.085,.012,.03),k(a,rt([.045,.03,.16],[.075,.075,.36],.022,.002,4),U(V.steel)))}return W(r),n}function ar(){let e=new f,t=O(e),n=se(41);k(t,new a(.27,2),U(0xd8d4dc));for(let e=0;e<340;e++){let r=1-2*(e+.5)/340,i=Math.sqrt(1-r*r),a=e*2.39996+n()*.5,o=i*P(a),s=i*N(a),c=.3+.1*n(),l=.17,u=[0xc4bfca,0xe6e2ea,0xffffff,0xa7a2b0][e%4];k(t,rt([o*.2,r*.2,s*.2],[o*c-s*l,r*c+l*(n()-.5),s*c+o*l],.026,.004,3),U(u))}return e}function or(){let e=new f,t=new re([[0,.1,0],[.02,.13,.24],[0,.12,.44],[-.08,.1,.58],[-.26,.09,.66],[-.44,.08,.66]].map(e=>new _(...e))),n=t.computeFrenetFrames(66),r=[],i=[],a=[],o=new S,s=new _;for(let e=0;e<=66;e++){let c=e/66,l=e===66?.01:(.13+.025*N(c*9))*de(1,(66-e)/6+.35);t.getPointAt(c,s);for(let t=0;t<=12;t++){let c=t/12*j,{normals:u,binormals:d}=n,f=P(c)*l,p=N(c)*l;if(r.push(s.x+u[e].x*f+d[e].x*p,I(.012,s.y+(u[e].y*f+d[e].y*p)*.62),s.z+u[e].z*f+d[e].z*p),o.set(e<8||e>55||e>28&&e<36?3116911:Math.floor(e/4)%2?V.cream:V.red),i.push(o.r,o.g,o.b),e&&t){let n=e*13+t;a.push(n-13-1,n,n-1,n-13-1,n-13,n)}}}let l=new w;return l.setAttribute(`position`,new c(r,3)),l.setAttribute(`color`,new c(i,3)),l.setIndex(a),l.computeVertexNormals(),k(e,l,U(0xffffff)),e}function sr(){let e=new f,n=se(23),r=or();e.add(r),r.position.set(-.42,0,.34),r.rotation.y=-.5,r.scale.setScalar(1.2);let i=O(e,.42,0,.62);i.rotation.y=.7;let o=U(9275288);A(i,o,0,.1,0,.1,.1,.17),A(i,o,0,.09,.15,.065,.065,.09),A(i,U(0xff8fa8),0,.09,.24,.02);for(let e of[1,-1]){let t=A(i,U(0xff8fa8),e*.075,.2,.1,.055,.06,.018);t.rotation.y=e*.4,A(i,U(V.ink),e*.045,.125,.2,.014)}k(i,new ae(new re([[0,.08,-.15],[.05,.04,-.28],[-.05,.025,-.4],[.04,.025,-.52]].map(e=>new _(...e))),16,.016,5),U(0xff8fa8));for(let r=0;r<26;r++){let i=(n()-.5)*2,a=.15+.85*n(),o=.02+.035*n();k(e,new t(o),U([0xd99a52,0xb9743a,0xe8b974][r%3]),N(i)*a,o*.6,P(i)*a*.8).rotation.set(n()*3,n()*3,0)}for(let[t,r,i]of[[.06,.3,.15],[-.16,.14,.11],[.26,.16,.1],[.66,.28,.09]]){k(e,new a(i*.84,1),U(0xa49eae),t,i*.6,r);for(let a=0;a<70;a++){let o=1-2*(a+.5)/70,s=Math.sqrt(1-o*o),c=a*2.4,l=i*(.8+.3*n());k(e,rt([t,i*.6,r],[t+s*P(c)*l-s*N(c)*i,I(.01,i*.6+o*l*.8),r+s*N(c)*l+s*P(c)*i],i*.12,.003,3),U(a%2?0xc9c3d2:0x9a94a4))}}return e}var cr=new l({color:0xffffff,vertexColors:!0,roughness:.9,side:2});function lr(e){let t=new f,n=O(t),r=O(n),i=O(n),a=se(e?77:12),o=36*B,s=[0,.33,-1.08];i.position.set(...s);let c=O(i,0,-s[1],-s[2]);c.name=`lid`;let p=e?Array.from({length:13},(e,t)=>({a:(62+t*18.5+a()*8)*B,y:t%3?.555+.03*a():.22,size:.13+.12*a(),deep:.022+.024*a()})):[],m=(e,t)=>{for(let n of p){let r=Math.atan2(N(t-n.a),P(t-n.a))*1.2,i=Math.exp(-(r*r+(e[1]-n.y)**2)/(n.size*n.size*.5));e[0]-=N(t)*n.deep*i,e[2]-=P(t)*n.deep*i,e[1]-=e[1]>.5?n.deep*i*.8:0}},h=new S(V.mint),g=new S(V.deep),v=new S(V.steel),y=new S,b=(t,n,r)=>{if(y.copy(h),e){let e=0;for(let n of p)e=I(e,Math.exp(-((Math.atan2(N(t-n.a),P(t-n.a))*1.2)**2+(r[1]-n.y)**2)/(n.size*n.size*.16)));y.lerp(v,e*.75).lerp(g,.16+.12*N(t*9)*N(t*23))}return y};k(r,G([[0,.062],[1.1,.062],[1.19,.09]],0,j,48,V.ink),U(0xffffff)),k(r,G([[1.19,.09],[1.225,.13],[1.235,.2],[1.232,.31],[1.17,.312]],0,j,e?120:72,(e,t)=>t>3?V.ink:b(e,t,[0,.2,0]),{smooth:!0,warp:m}),U(0xffffff));for(let e of[1,-1])M(r,U(V.ink),e*.82,.13,-.1,.13,.16).rotation.z=L/2;let x=O(n),C=[[1.2,.1],[1.285,.112],[1.305,.15],[1.305,.255],[1.285,.29],[1.2,.3]];for(let e of[1,-1])k(x,G(C,...e>0?[o,108*B]:[-108*B,-o],26,V.night,{caps:!0}),U(0xffffff));if(k(x,G([[1.2,.262],[1.3,.264],[1.305,.28],[1.285,.3],[1.2,.304]],-o,o,24,V.night),U(0xffffff)),k(x,G([[1.2,.086],[1.29,.092],[1.305,.11],[1.3,.132],[1.2,.134]],-o,o,24,V.night),U(0xffffff)),e)for(let e of[1,-1])k(x,nt([[1.309,.142],[1.309,.263]],...e>0?[o+.05,104*B]:[-104*B,-o-.05],15,e*.1,V.yellow,V.ink),U(0xffffff));else k(x,G([[1.309,.185],[1.309,.225]],-108*B,-o,20,V.coral),U(0xffffff)),k(x,G([[1.309,.185],[1.309,.225]],o,108*B,20,V.coral),U(0xffffff));for(let t=0;t<9;t++){let n=(t-4)*7.6*B,r=k(x,new u(e?.034:.02,.02,.15,6),U(e?V.cream:V.iron),1.268*N(n),.198,1.268*P(n));r.rotation.y=n}W(x);let w=new d({vertexColors:!0,toneMapped:!1}),ie=(e,t)=>{let n=et((t*P(e)+.2)/1.3);return y.setRGB(.02+1.1*n**1.4,.004+.42*n**3,.03+.05*n)},T=O(r);if(k(T,G([[1.17,.313],[.8,.314],[.4,.315],[0,.315]],0,j,40,(e,t)=>ie(e,[1.17,.8,.4,0][t]),{smooth:!0}),U(0xffffff)),k(T,G([[1.24,.128],[1.245,.2],[1.24,.27]],-o,o,20,(e,t)=>y.setRGB(1,.16+.3*(t===1),.05),{smooth:!0}),U(0xffffff)),e)for(let e of[1,-1]){let t=L+e*26*B;A(T,U(0xff2a1c),1.24*N(t),.2,1.24*P(t),.05,.05,.02).rotation.y=t}if(T.removeFromParent(),W(T,{material:w,shadow:!1}),e)for(let e=0;e<15;e++){let t=(e-7)*6.4*B;k(r,rt([1.13*N(t),.3,1.13*P(t)],[1.09*N(t),.42,1.09*P(t)],.04,.004,4),U(V.steel))}if(e){for(let e=0;e<9;e++){let t=L+(e-4)*4.4*B;k(r,G([[1.24,.13],[1.243,.275]],t-.022,t+.022,2,V.ink),U(0xffffff))}for(let e of[1,-1])k(r,G([[1.23,.115],[1.255,.118],[1.255,.13],[1.23,.133]],L-20*B,L+20*B,10,V.cream).translate(0,e>0?0:.157,0),U(0xffffff));for(let e of[-.055,.055])k(r,rt([1.262*N(2.42+e),.07,1.262*P(2.42+e)],[1.262*N(2.42+e),.33,1.262*P(2.42+e)],.011,.011,5),U(V.cream));for(let e=0;e<5;e++)k(r,rt([1.262*N(2.365),.1+e*.05,1.262*P(2.365)],[1.262*N(2.475),.1+e*.05,1.262*P(2.475)],.009,.009,4),U(V.cream));k(r,G([[1.24,.1],[1.246,.27]],-2.5,-2.36,3,V.coral),U(0xffffff)),A(r,U(V.yellow),1.25*N(-2.39),.18,1.25*P(-2.39),.012)}W(r),r.add(T);let E=O(n,0,.3,.72);M(E,U(V.night),0,0,0,.075,1.2).rotation.z=L/2;for(let e=0;e<4;e++)for(let t=0;t<12;t++){let n=e*L/2+t*.32,r=n+.32,i=(t-5.5)*.1,a=ce(E,U(t%2?V.coral:V.cream),i,P((n+r)/2)*.1,N((n+r)/2)*.1,.11,.09,.022);a.rotation.x=(n+r)/2}W(E,{shadow:!1});let D=O(c);k(D,G([[1.16,.316],[0,.316]].reverse(),0,j,40,V.ink).scale(1,1,1),U(0xffffff)),k(D,G(Q,0,j,e?144:96,(e,t,n)=>b(e,t,n),{smooth:!0,warp:m}),U(0xffffff)),k(D,G([[1.236,.312],[1.262,.324],[1.264,.345],[1.25,.356]],0,j,96,V.cream,{smooth:!0}),U(0xffffff));let le=[];for(let e=0;e<72;e++){let t=e/72*j,n=P(t),r=N(t),i=er[0]+.012,a=er[1]+.01,o=Math.sign(n)*ue(n)**.32*i,s=Math.sign(r)*ue(r)**.42*a;le.push($(o/tr,s+er[1],.014))}if(k(D,new ae(new re(le,!0),120,e?.027:.03,8,!0),U(V.cream)),k(D,G([[.345,dn],[.345,.655],[.325,.665],[.3,.66],[.298,dn]],0,j,48,e?V.iron:V.cream),U(0xffffff)),k(D,new te(.31,32).rotateX(-L/2),U(V.ink),0,.624,0),e){let e=O(c);e.name=`guts`,e.position.y=.6245,k(D,G([[.94,.6245],[.57,.6245]],L-27*B,L+27*B,18,V.ink),U(0xffffff));for(let[t,n,r,i]of[[-.18,-.72,.1,8222600],[0,-.8,.13,9406872],[.17,-.7,.09,6972532],[.24,-.8,.06,9406872]])A(e,U(i),t,0,n,r,r*.55,r*.8);k(e,new ne(.055,.02,6,12).rotateX(L/2),U(V.coral),-.3,.015,-.72),W(e,{shadow:!1});for(let e=0;e<27;e++){let t=(e-13)*3.9*B;k(D,rt([1.16*N(t),.33,1.16*P(t)],[1.13*N(t+.01),.16+e%2*.03,1.13*P(t)],.026,.008,4),U(e%3?V.coral:V.cream))}for(let e=0;e<46;e++){let t=(52+e*5.65)*B;A(D,U(V.steel),1.045*N(t),.617,1.045*P(t),.014,.01,.014)}for(let e of[1,-1]){let t=L-e*40*B,n=N(t),r=P(t);k(D,new u(.095,.12,.1,14),U(V.iron),1.06*n,.62,1.06*r);let i=O(D,1.06*n,.64,1.06*r);i.rotation.set(-.24,0,-e*.12),k(i,new u(.062,.068,.5,12),U(V.steel),0,.22,0),k(i,new u(.074,.076,.07,12),U(V.coral),0,.16,0),k(i,new u(.098,.066,.13,12,1,!0),U(V.night),0,.51,0),k(i,new u(.092,.06,.12,12,1).scale(.95,.9,.95),U(V.ink),0,.508,0),k(D,new u(.1,.12,.05,14),U(V.night),+e,.635,-.18);let a=[];for(let t=0;t<7;t++){let n=e*(50+t*8.2)*B,r=[.985*N(n),dn,.985*P(n)];t<6&&M(D,U(V.cream),r[0],.67,r[2],.009,.1),t<6&&a.push(new _(r[0],.72,r[2]))}k(D,new ae(new re(a),20,.012,5),U(V.cream))}}W(D);let F=ln(e),de=new l({map:F,roughness:.42,metalness:.04,emissive:0xffffff,emissiveMap:F,emissiveIntensity:.13}),R=k(c,new te(.957,e?72:56).rotateX(-L/2),de,0,.621,0);R.receiveShadow=!0;let z=ct(e=>nr(e),er,tr,[.385,.475],.632);c.add(z.mesh);let H=O(c,0,dn,0),tt=O(H),it=new l({color:V.coral,roughness:.3,emissive:V.coral,emissiveIntensity:.4});k(tt,new ee([[.27,-.05],[.283,0],[.283,.035],[.268,.062],[.23,.078],[.12,.088],[0,.09]].map(e=>new oe(...e)),40),it);let at=O(tt,0,.088,0);k(at,new ne(.115,.021,8,30,j*.78).rotateX(-L/2).rotateY(L/2+j*.11),U(0xffffff)),ce(at,U(0xffffff),0,.004,-.095,.042,.034,.13);let ot=new d({color:0xffffff,vertexColors:!0,toneMapped:!1});W(at,{material:ot,shadow:!1});let st=O(H),K=Array.from({length:61},(e,t)=>new _(.13*P(t/60*j*5),t/60,.13*N(t/60*j*5))),lt=k(st,new ae(new re(K),110,.026,6),U(V.steel));lt.castShadow=!0;let ut=k(H,new u(.15,.15,1,20).translate(0,-.5,0),U(V.steel));ut.scale.y=.01;let dt=O(c,0,dn,-.94),en=O(dt,0,-.62,.94);k(en,G([[.94,.625],[.95,.648],[.56,.652],[.555,.625]],L-25*B,L+25*B,20,V.cream,{caps:!0,closed:!0}),U(0xffffff));for(let e=0;e<3;e++)k(en,G([[.66+e*.03,.655],[.673+e*.03,.655]].reverse(),L-13*B,L+13*B,8,V.night),U(0xffffff));let tn=rr(en,e?1.45:1.35);return tn.position.set(e?.06:0,.65,-.84),tn.rotation.y=L+(e?.22:0),W(en),{place:t,chassis:n,lower:r,upper:i,lid:c,bumper:x,roller:E,maw:w,face:z,button:H,knob:tt,buttonPaint:it,ink:ot,spring:st,piston:ut,cover:dt,brushes:[1,-1].map(t=>{let r=O(n,t*.99,.1,.88),i=ir(r,e);return r.name=`brush`,{s:t,holder:r,arms:i}}),hinge:s}}function ur(t){let{lid:n,place:i,chassis:a}=t,o=O(n),s=se(9);for(let[e,t]of[[.012,4.4],[.092,4.4]])for(let n=0;n<=57;n++){let r=(54+n*t)*B;if(r>306*B||s()<.06)continue;let i=$(r,e,.004),a=$(r,e+.05,.004),c=new E(new T(.05,.052,.016),U(s()<.24?2896720:[V.window,0xffb347,0xffe2a0][Math.floor(s()*3)]));c.position.copy(i).add(a).multiplyScalar(.5),c.rotation.order=`YXZ`,c.rotation.set(-Math.atan2(i.distanceTo(a)&&Math.hypot(i.x,i.z)-Math.hypot(a.x,a.z),a.y-i.y),r,0),o.add(c)}let c=new d({vertexColors:!0,toneMapped:!1});W(o,{material:c,shadow:!1});let l=[1,-1].map(e=>{let t=e*.42/tr,r=O(n),i=O(r);r.position.copy($(t,.325,.045));let a=$(t,.33).sub($(t,.25)).normalize(),o=new _,s=new _(P(t),0,-N(t));o.crossVectors(s,a),r.quaternion.setFromRotationMatrix(new v().makeBasis(s,a,o));let c=new T(1,1,1,14,1,2),l=c.attributes.position,u=new _,d=new v;r.updateMatrix(),d.copy(r.matrix).invert();for(let n=0;n<l.count;n++){let r=l.getX(n),i=.5-r*e,a=R(.055,.115,i)*(1-.55*Math.max(0,ue(r)*2-.8)/.2);u.copy($(t+r*.62/tr,.318+l.getY(n)*a+.05*(1-4*r*r),.055+l.getZ(n)*.07+.03*i)).applyMatrix4(d),l.setXYZ(n,u.x,u.y,u.z)}c.computeVertexNormals(),k(i,c,U(V.coral));for(let n of[-.36,.36])A(i,U(V.cream),...$(t+n*.62/tr,.318+.05*(1-4*n*n),.09+.03*(.5-n*e)).applyMatrix4(d).toArray(),.017);return W(i),{s:e,brow:i}}),f=O(n),p=[];for(let t of[1,-1])k(f,new u(.072,.08,.07,14),U(0xffffff),t,.69,-.18),k(f,new e(.072,14,6,0,j,0,L/2),U(0xffffff),t,.725,-.18),p.push([t,.72,-.18]);let h=new d({vertexColors:!0,toneMapped:!1,color:0xff8a1c});W(f,{material:h,shadow:!1});let{fans:g,uniforms:y}=nn(n,p),b=new d({color:0xffffff,vertexColors:!0,toneMapped:!1}),x=O(i,0,1.2,0),S=new ie;for(let e=0;e<10;e++){let t=e*L/5,n=e%2?.055:.125;S[e?`lineTo`:`moveTo`](n*N(t),n*P(t))}let ee=new r(S,{depth:.03,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:1});for(let e=0;e<5;e++){let t=e*j/5;k(x,ee,U(e%2?0xfff0b0:0xffcb2e),.92*N(t),.09*N(e*2.6),.92*P(t)).rotation.set(-.35,t,e)}W(x,{material:b,shadow:!1});let C=ar();a.add(C),C.position.set(0,.33,1.2);let w=cr.clone();w.defines={...w.defines,FUR:``},W(C,{material:w});let te=sr();a.add(te),W(te,{material:cr});let ne=new m(0xff4a1c,0,4.2,1.7);return i.add(ne),{windowGlow:c,brows:l,domeGlow:h,fans:g,fanLight:y,stars:x,ball:C,hair:w,loot:te,lamp:ne,floor:dt(i),inhale:en(i),beam:tn(i)}}var dr={off:{mood:`scan`,maw:0,brush:0,brow:0,beacon:0,open:0,up:0},arrive:{mood:`scan`,maw:.5,brush:0,brow:.1,beacon:7,open:0,up:0},prowl:{mood:`scan`,maw:.55,brush:9,brow:.06,beacon:4,open:0,up:0},aim:{mood:`aim`,maw:1.1,brush:30,brow:.42,beacon:13,open:.03,up:0},charge:{mood:`charge`,maw:1.4,brush:36,brow:.5,beacon:18,open:.075,up:0},stun:{mood:`dizzy`,maw:.07,brush:0,brow:-.34,beacon:0,open:.012,up:1},inhale:{mood:`hungry`,maw:1.7,brush:26,brow:-.2,beacon:10,open:.3,up:0},choke:{mood:`cough`,maw:.2,brush:3,brow:-.4,beacon:0,open:.03,up:1},beaten:{mood:`cross`,maw:.04,brush:0,brow:-.42,beacon:0,open:0,up:0},sleep:{mood:`sleep`,maw:0,brush:0,brow:0,beacon:0,open:0,up:0},clean:{mood:`scan`,maw:0,brush:12,brow:0,beacon:0,open:0,up:0},happy:{mood:`happy`,maw:0,brush:0,brow:0,beacon:0,open:0,up:0}},ei=8222344,ti=0xe8f0ff,ni=0xcfc6da;function ri({giant:e=!1,fur:t=0xa9a3ad}={}){let n=new f;n.name=e?`giant vacuum`:`robot vacuum`;let r=lr(e),{place:i,chassis:a,upper:o,lid:s,face:c,brushes:l}=r;n.add(i),e||i.scale.setScalar(un);let u=e?ur(r):null,d={x:0,z:0,yaw:0},p=O(n),m=e?cn(320,`vacuum air`):null,h=e?rn(p):null;e&&p.add(m.mesh);let g=r.hinge,_=s.getObjectByName(`guts`);function v(){u&&(u.hair.color.setHex(t).lerp(re.setRGB(1,1,1),.2),u.hair.emissive.setHex(t).multiplyScalar(.3))}let y={maw:0,brush:0,brow:0,open:0,up:0,pitch:0,roll:0,back:0,rise:0,squash:1,drop:0,spin:0,power:1,hop:0,turn:0,cover:0},b={smoke:0,jet:0,suck:0,trail:0,spark:0,flake:0},x={on:0,t:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,spin:0},ee={x:0,z:0,yaw:0,set:!1},C={x:0,z:0},w=new S(2883434),te=new S(V.coral),ne=new S(0xff3a14),re=new S,ie=0,T=-1,ae=``,E=0,oe=0,D=0,se=-1,ce=0,le=0,k=!1,A=!1,M=0,F=0,B=0;function H(e,t,n){let r=P(d.yaw),i=N(d.yaw);M=d.x+e*r+n*i,F=t,B=d.z+n*r-e*i}let tt=(e,t,n)=>{b[e]+=t*n;let r=Math.floor(b[e]);return b[e]-=r,de(r,6)},U=()=>m.random()-.5;function W(e,t,n,r,i,a,o,s=.5,c=.85){if(m){H(e,t,n);for(let e=0;e<r;e++){let e=m.random()*j,t=i*(.5+m.random());m.card(q.puff,M+U()*.15,F+U()*.08,B+U()*.15,N(e)*t,.3*i*m.random(),P(e)*t,.7+.7*m.random(),a*(.7+.6*m.random()),o,c,s)}}}function G(e,t,n,r,i=3){if(m){H(e,t,n);for(let e=0;e<r;e++){let t=m.random()*j,n=i*(.3+.8*m.random());m.card(q.spark,M,F,B,N(t)*n,i*(.35+.8*m.random()),P(t)*n,.35+.4*m.random(),.07,e%3?0xffb53a:0xfff0b0,1,9)}}}function nt(e){if(le=1,H(0,.95,0),m.card(q.pow,M,F,B,0,.2,0,.5,.75,0xffc531,1),H(0,.7,0),m.card(q.ring,M,F-.6,B,0,0,0,.6,2.6,0x9dffb8,1),G(0,.75,0,16,3.4),W(0,.66,0,5,2.4,.16,ti,.5,.7),e===1){H(-1,.25,.9);let e=d.yaw-.9;Object.assign(x,{on:1,t:0,x:M,y:F,z:B,vx:N(e)*2.1,vy:4.2,vz:P(e)*2.1,yaw:0,spin:17}),G(-1,.2,.9,12)}e===2&&(G(0,.7,-.7,14),W(0,.7,-.75,7,1,.32,0x9a93a6,1))}function rt(e,n,r){if(e===`beaten`){let e=.55-d.yaw;ie=Math.atan2(N(e),P(e))+2*j}if(e===`arrive`&&(k=!1,Object.assign(ee,{x:d.x,z:d.z,yaw:d.yaw,set:!0})),e===`charge`&&(C.x=d.x,C.z=d.z),r||!m)ae=e;else{if(e===`charge`&&(W(0,.12,-1.2,10,2.6,.42,ni,.4),G(0,.08,-1.1,8,2)),e===`stun`&&(W(0,.3,1.1,9,2.2,.42,ni,.5),G(0,.3,1.25,14,3.2),H(0,.5,1.35),m.card(q.pow,M,F,B,0,.1,0,.42,.62,0xffc531,1)),ae===`choke`){H(0,.4,1.3);let e=N(d.yaw),n=P(d.yaw);for(let r=0;r<16;r++)m.card(q.tuft,M,F,B,e*(3+2*U())+U()*2.4,1.2+U(),n*(3+2*U())+U()*2.4,1.6,.2+.1*m.random(),t,1,-.55)}e===`beaten`&&(k=A=!1),se=-1,ae=e}}function it(s,f={}){let v=s-T,b=T<0||v<0||v>.35;b&&(m?.reset(),x.on=0,v=1/60),T=s;let S=f.mode in dr?f.mode:`prowl`,O=f.t??s,V=dr[S];i.visible=p.visible=S!==`off`,d.x=n.position.x,d.z=n.position.z,d.yaw=n.rotation.y;let it=P(d.yaw),at=N(d.yaw);p.position.set(-d.x*it+d.z*at,0,-d.z*it-d.x*at),p.rotation.y=-d.yaw;let ot=f.hits||0;if(ot>E&&!b&&e&&nt(ot),E=ot,S!==ae&&rt(S,f,b),S===`off`)return ee.set=!1,m?.reset();let st=+!!b,ct=e=>st||1-Math.exp(-v*e),K=(e,t=0)=>N(s*e+t),{mood:lt,maw:ut,brush:dt,brow:en,beacon:tn,open:nn,up:rn}=V,an=0,on=0,sn=0,cn=0,J=1,Y=1,X=0,Z=0,ln=0,un=0,dn=0,Q=0,er=0,tr=0,nr=0,$=14,rr=E>=1,ir=E>=2;if(S===`arrive`){if(cn=R(-1.45,.16,z(O,.55,1.9))-.16*z(O,2.02,2.12),Q=z(O,.12,.6)*(1-z(O,1.75,2.1)),Y=z(O,2.14,2.24),dt=O>2.3?30:0,nn=.3*z(O,2.34,2.46)*(1-z(O,2.78,2.94)),ut=O>2.3?1.6:.6,O>2.3&&(lt=`aim`,en=.42,X=.02),J=1-.16*Math.exp(-I(0,O-2.12)*7)*ii(O-2.12),$=40,h.open(z(O,.05,.6)*(1-z(O,1.92,2.2))),O>.1&&O<1.8)for(let e=tt(`jet`,16,v);e--;)H(U()*2.4,.1,U()*2.4),m.card(q.puff,M,F,B,U(),.9,U(),1.1,.36,0xffc7a0,.55,.9);if(O>2.1&&!k&&!st){k=!0;for(let e=0;e<18;e++){let t=e/18*j;H(N(t)*1.35,.08,P(t)*1.35),m.card(q.puff,M,F,B,N(t+d.yaw)*2.6,.3,P(t+d.yaw)*2.6,.9,.34,ti,.9,.3)}H(0,0,0),m.card(q.ring,M,F+.02,B,0,0,0,.8,3.4,0xffd9a0,.9)}}else if(S===`prowl`||S===`clean`){un=+(S===`prowl`);let t=ir?.05:rr?.022:.006;on=K(ir?7.3:9)*t,an=K(ir?6.1:11,1)*t*.6,nn=e?.008+.008*K(31)*K(5.3):0,cn=e?.008*K(23):.02*ue(K(19)),an-=et((f.speed||0)*.012,0,.05),f.riding&&(on+=.05*K(27),an+=.035*K(33),dt=22,en=.35)}else if(S===`aim`){let e=z(O,0,.45);sn=-.34*e,J=1-.13*e,an=.075*e,X=.012+.02*z(O,.4,1.1),dt=R(6,38,z(O,.1,1)),ln=z(O,0,.12),er=z(O,.02,.72),$=20}else if(S===`charge`)an=O<.18?-.11:.05,X=.012,ln=1-z(O,.9,1.4),er=1,$=22;else if(S===`stun`){let e=Math.exp(-O*1.5);on=.17*e*N(O*13)+.028*N(O*2.3),an=.13*e*P(O*13)+.02*N(O*1.9),nn=.012+.34*Math.exp(-O*6.5)*ue(N(O*15)),rn=z(O,.3,.42)*(1-z(O,3.5,3.75)),Z=z(O,.1,.5),en=-.34+.05*N(O*3),Y=O<.24?.5+.5*Math.sign(N(O*70)):1,dt=12*Math.exp(-O*4),$=40}else if(S===`inhale`){let e=z(O,.12,.34)*(1-z(O,2.8,2.98));nn=-0+.31*e+.02*K(41)*e,an=-.05*e+.05*z(O,0,.12)*(1-e),sn=-.14*e,dn=e,ut=R(.5,1.8,e)*(1+.12*K(37)),X=.016*e,$=26}else if(S===`choke`){let e=O/.68,n=e%1,r=Math.exp(-n*7)*(1-z(O,3.6,3.75));if(nn=.028+.085*r,nr=.1*r*N(de(1,n*4)*L),sn=.14*r,an=-.05*r+.03,J=1+.09*r-.05*(1-r)*z(n,.5,.95),on=.05*N(e*L),rn=z(O,.25,.4)*(1-z(O,3.5,3.75)),Z=.5,ut=.25+.5*r,en=-.4+.12*r,$=34,m&&Math.floor(e)!==se&&!st){se=Math.floor(e);let n=N(d.yaw),r=P(d.yaw);H(0,.36,1.4);for(let e=0;e<7;e++)m.card(q.tuft,M+U()*.5,F+U()*.2,B+U()*.5,n*(1.6+U())+U()*1.7,.7+U(),r*(1.6+U())+U()*1.7,1.5,.14+.1*m.random(),t,1,-.32);W(0,.36,1.35,3,1.3,.24,ni,.35,.7)}}else if(S===`beaten`){let n=z(O,0,.35)*(1-z(O,1,1.45));if(tr=ie*(1-(1-de(1,O/1.5))**2),on=.1*n*N(O*21),an=.08*n*P(O*19),X=.03*n,nr=.16*ue(N(I(0,O-1.45)*9))*Math.exp(-I(0,O-1.45)*5)*ii(O-1.45),dt=16*n,Z=1,J=1-.12*z(O,1.45,1.6),on-=.045*z(O,1.45,1.6),Y=O<1.9?.55+.45*Math.sign(N(O*43)+.3):O<3.1?1:.55,lt=O>2.15&&O<3.05?`flat`:`cross`,$=60,e&&O>1.45&&!A&&!st){A=!0,W(0,.4,0,16,2.6,.5,ei,.7),G(0,.5,0,26,4),H(0,.6,0),m.card(q.pow,M,F+.3,B,0,.1,0,.5,1.2,0xffc531,1);for(let e=0;e<14;e++)H(0,.6,0),m.card(q.tuft,M,F,B,U()*5,2+U()*2,U()*5,2.4,.2,t,1,-.7)}}else S===`sleep`&&(cn=0);let ar=ct($);y.maw=R(y.maw,ut,ct(18)),y.brow=R(y.brow,en,ct(20)),y.open=R(y.open,nn,ar),y.up=R(y.up,rn,ct(26)),y.pitch=R(y.pitch,an,ar),y.roll=R(y.roll,on,ar),y.back=R(y.back,sn,ar),y.rise=R(y.rise,cn,ar),y.squash=R(y.squash,J,ar),y.drop=R(y.drop,Z,ct(12)),y.brush=R(y.brush,dt,ct(9)),y.hop=R(y.hop,nr,ct(40)),y.power=Y,y.turn=tr,y.cover=R(y.cover,+!!ir,ct(9)),le*=Math.exp(-v*7);let or=X?X*K(87):0,sr=X?X*K(71,2):0;a.position.set(or,y.rise+y.hop+(ue(N(y.pitch))+ue(N(y.roll)))*.55*.62,y.back+sr),a.rotation.set(y.pitch,y.turn,y.roll),a.scale.set(1+(1-y.squash)*.35,y.squash-.16*le,1+(1-y.squash)*.35);let cr=S===`beaten`?z(O,1.45,1.72):0,lr=cr*(1+.35*Math.exp(-I(0,O-1.72)*6)*N(I(0,O-1.72)*22));o.rotation.set(-y.open-.2*lr,.2*lr,-.27*lr),o.position.set(g[0]-.1*lr,g[1]+.1*lr+.3*cr*(1-z(O,1.45,1.95)),g[2]-.24*lr),r.bumper.position.set(.05*lr,-.06*lr,.24*z(O,1.45,1.8)*cr),r.bumper.rotation.set(.03*lr,.1*lr,.02*lr),r.roller.rotation.x+=v*y.brush*1.2,r.maw.color.setRGB(1,1,1).multiplyScalar(I(e?.03:.012,y.maw*(.88+.12*K(29)))),oe+=y.brush*v;for(let{s:t,holder:n,arms:r}of l){let i=e&&(t<0&&rr||cr>0),a=S===`arrive`?z(O,2,2.16):1;r.rotation.y=-t*oe,n.position.y=R(.125,.075,y.drop),n.rotation.set(.34*y.drop*(1-cr),0,-t*.42*y.drop*(1-cr)),n.scale.setScalar(I(.001,a*(i&&!cr?0:1))),n.position.x=t*(.99+.62*cr*(t>0)),n.position.z=.88+.5*cr,n.visible=!(i&&t<0)&&a>.01}let ur=.5+.5*N(O*((S===`stun`||S===`choke`)&&O>3?26:9)),ri=y.up,ai=S===`beaten`?z(O,1.5,1.66)*(1+.4*Math.exp(-I(0,O-1.6)*2.4)*N(I(0,O-1.6)*17)):0;r.knob.position.set(.12*ai*N(O*3)*Math.exp(-I(0,O-2)*.8)+.07*ai,-.012+.15*ri*(1-.8*le)+.42*ai,.05*ai),r.knob.rotation.set(.34*ai,0,-.3*ai),r.piston.position.y=r.knob.position.y,r.piston.scale.y=I(.01,.16*ri),r.piston.visible=ri>.02&&!ai,r.spring.scale.y=I(.001,.44*ai),r.spring.visible=ai>.02,r.buttonPaint.color.copy(te).lerp(w,ri),r.buttonPaint.emissive.copy(r.buttonPaint.color);let oi=S===`aim`||S===`charge`?.6+.5*K(24):.32;r.buttonPaint.emissiveIntensity=S===`beaten`?.05:R(e?oi:.12,.12+.38*ur,ri)+le*2,r.ink.color.setRGB(1,.95,.85).multiplyScalar(S===`beaten`&&O>1.5?.25:.85+.4*ri*ur),r.cover.rotation.set(-y.cover*(2.45+(S===`charge`?.16:.05)*K(17)),0,.12*y.cover),_&&(_.scale.y=I(.02,y.cover));let si=typeof f.eye==`string`&&f.eye in dr?dr[f.eye].mood:lt;if(c.show(si,st),c.step(v,s),c.uniforms.uPower.value=y.power*(S===`sleep`?.5:1),c.uniforms.uLook.value=typeof f.eye==`number`&&S!==`clean`?et(f.eye*1.1,-1,1):.75*N(s*1.9)*(lt===`scan`?1:.3),c.uniforms.uBroken.value=e?E:0,c.uniforms.uFill.value=S===`beaten`?z(O,2.15,3.02):S===`aim`?et(O/1.05):1,!e)return;for(let{s:e,brow:t}of u.brows)t.rotation.z=e*y.brow,t.position.set(-e*I(0,y.brow)*.07,-.05*I(0,y.brow)+.03*de(0,y.brow),0);let ci=S===`beaten`&&O>1.5,li=S===`stun`||S===`choke`?N(s*31)*N(s*13)>-.25?.75:.2:ci?.05:S===`arrive`?z(O,1.2,1.7):1;u.windowGlow.color.setRGB(1,.92,.8).multiplyScalar(li);let ui=tn>0&&!ci;if(re.setHex(S===`aim`||S===`charge`?0xff2f14:0xff8a1c).multiplyScalar(ui?1:.22),u.domeGlow.color.copy(re),ce+=tn*v,u.fans.forEach((e,t)=>{e.visible=ui&&!(ir&&t),e.rotation.y=(t?-1:1)*ce}),u.fanLight.uColor.value.setHex(S===`aim`||S===`charge`?0xff2a10:0xff7a14),u.stars.visible=S===`stun`&&O>.25&&O<3.7,u.stars.rotation.set(.12*N(O*2),O*3.2,.1*P(O*2)),u.stars.scale.setScalar(z(O,.25,.5)*(1-z(O,3.5,3.7))||.001),u.ball.visible=S===`choke`,u.ball.visible){let e=Math.exp(-(O/.68%1)*7);u.ball.position.z=1.17+.16*e,u.ball.position.y=.32+.05*e,u.ball.scale.setScalar((1+.16*e)*(.3+.7*z(O,0,.14))),u.ball.rotation.z=.3*N(O*3)}if(u.loot.visible=S===`beaten`&&O>1.5,u.loot.visible){let e=z(O,1.5,1.9);u.loot.position.set(0,.45*N(e*L),.6+.78*e),u.loot.scale.setScalar(.4+.7*e)}let{floor:di,inhale:ea,beam:ta,lamp:na}=u,ra=S===`charge`?Math.hypot(d.x-C.x,d.z-C.z)/7:0;if(Object.assign(di.uniforms.uTime,{value:s%600}),di.uniforms.uPath.value=ln,di.uniforms.uScan.value=R(di.uniforms.uScan.value,un,ct(8)),di.uniforms.uFill.value=er-ra,di.uniforms.uFrom.value=0,di.uniforms.uHot.value=S===`aim`?z(O,.72,.8)*(.5+.5*Math.sign(N(O*55))):0,di.uniforms.uLook.value=c.uniforms.uLook.value,di.mesh.visible=ln>.001||di.uniforms.uScan.value>.01,ea.uniforms.uTime.value=s%600,ea.uniforms.uPower.value=dn,ea.mesh.visible=dn>.01,D=R(D,ri,ct(12)),ta.uniforms.uTime.value=s%600,Q>.01?(ta.uniforms.uColor.value.setRGB(1,.42,.1),ta.uniforms.uPower.value=Q*1.1,ta.mesh.scale.set(1.36,1.7,1.36),ta.mesh.position.set(0,.02,0)):(ta.uniforms.uColor.value.copy(w),ta.uniforms.uPower.value=D*(.65+.35*ur)*(f.riding?.3:1),ta.mesh.scale.set(.3,1.25,.3),ta.mesh.position.set(0,.72,y.back)),ta.mesh.visible=Q>.01||D>.02,ri>.3?(na.color.copy(w),na.position.set(0,1.6,0),na.intensity=1.8*ri*(.5+.5*ur)):(na.color.copy(ne),na.position.set(0,.5,1.5),na.intensity=ci?0:3.2*y.maw*(1-z(-y.rise,.2,.5))),h.root.visible=ee.set||S===`arrive`,h.root.position.set(ee.x,.014,ee.z),h.root.rotation.y=ee.yaw,S!==`arrive`&&h.open(0),!st){let e=S===`aim`?16:S===`charge`?12:rr?5:2.2;if(S!==`beaten`&&S!==`stun`&&y.rise>-.4)for(let t=tt(`jet`,e,v);t--;)H((m.random()<.5?1:-1)*.76,1.2,-.98+y.back),m.card(q.puff,M,F,B,U()*.5,.6,U()*.5,1.1,.13+.12*m.random(),ei,.6,.75);if(S===`stun`||ir||S===`beaten`)for(let e=tt(`smoke`,S===`stun`?9:S===`beaten`?O<3?14:3:7,v);e--;)H(U()*.9,.62,S===`beaten`&&O>1.5?-.2:-.86-.15*m.random()),m.card(q.puff,M,F,B,U()*.5-N(d.yaw)*.35,.3,U()*.5-P(d.yaw)*.35,1.5,.2+.2*m.random(),e%2?6051430:ei,.7,.75);if(rr&&S!==`beaten`||S===`beaten`&&O<1.5)for(let e=tt(`spark`,S===`beaten`?26:ir?9:4,v);e--;){let e=m.random()<.5||!ir;H(e?-1.05:.1,e?.2:.68,e?.9:-.72),m.card(q.spark,M,F,B,U()*2.4,1.1+m.random(),U()*2.4,.4,.06,0xffc04a,1,8)}if(S===`charge`)for(let e=tt(`trail`,42,v);e--;){let t=e%2?1:-1;H(t*(.5+.6*m.random()),.1,-1.1),m.card(q.puff,M,F,B,U()*1.8,.5,U()*1.8,.8,.24+.2*m.random(),e%3?ti:ni,.85,.45),m.random()<.45&&(H(t*1.25,.06,.7),m.card(q.spark,M,F,B,U()*3-N(d.yaw)*2,1.3*m.random(),U()*3-P(d.yaw)*2,.35,.07,0xffb13a,1,7))}if(dn>.3&&O<2.5)for(let e=tt(`suck`,62,v);e--;){let t=U()*1.25,n=2.2+3.4*m.random(),r=m.random()*(e%3?.12:1.3);H(0,.42,1.05);let i=M,a=F,o=B;H(N(t)*n,r,1.1+P(t)*n);let s=m.random()<.24;m.card(q.suck,M,F,B,i,a,o,.55+.4*m.random(),s?.1:.035+.05*m.random(),s?0xfff4dd:ti,1,+!!s)}}if(x.on){let e=x,t=l[1].holder;e.t+=v,e.vy-=11*v,e.x+=e.vx*v,e.y+=e.vy*v,e.z+=e.vz*v,e.yaw+=e.spin*v,e.y<.05&&(e.y=.05,e.vy*=-.4,e.vx*=.6,e.vz*=.6,e.spin*=.5);let n=P(d.yaw),r=N(d.yaw),i=e.x-d.x,o=e.z-d.z;t.visible=!0,t.scale.setScalar(I(.001,1-z(e.t,4.5,5.2))),t.position.set(i*n-o*r-a.position.x,e.y-a.position.y,i*r+o*n-a.position.z),t.rotation.set(e.yaw*.8*(e.t<1)+.12,e.yaw,0),e.t>5.2&&(e.on=0)}m.step(v)}return n.traverse(e=>e.userData.live=!0),v(),it(0,{mode:e?`prowl`:`sleep`,t:0}),T=-1,{root:n,update:it,setFur(e){t=e,v()}}}var ii=e=>+(e>0);function ai(){let e=new f,t=O(e);e.name=`charging dock`,t.scale.setScalar(un);let n=new ie,a=.98;n.moveTo(-.98,1.42),n.lineTo(a,1.42),n.lineTo(a*.86,.35),n.quadraticCurveTo(a*.8,.2,a*.6,.2),n.lineTo(-.588,.2),n.quadraticCurveTo(-.784,.2,-.8428,.35),n.closePath(),k(t,new r(n,{depth:.035,bevelEnabled:!0,bevelSize:.02,bevelThickness:.012,bevelSegments:2,curveSegments:8}).rotateX(-L/2),U(V.night),0,.012,0);let o=new ie,s=1.18,c=.72;o.moveTo(-.72,0),o.lineTo(-.72,.96),o.quadraticCurveTo(-.72,s,-.5,s),o.lineTo(.5,s),o.quadraticCurveTo(c,s,c,.96),o.lineTo(c,0),o.closePath(),k(t,new r(o,{depth:.26,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:4,curveSegments:10}),U(V.mint),0,.02,-1.66);let l=new ie;l.moveTo(-.6,.5),l.lineTo(-.6,.9199999999999998),l.quadraticCurveTo(-.6,1.0799999999999998,-.43999999999999995,1.0799999999999998),l.lineTo(.43999999999999995,1.0799999999999998),l.quadraticCurveTo(.6,1.0799999999999998,.6,.9199999999999998),l.lineTo(.6,.5),l.closePath(),k(t,new r(l,{depth:.012,bevelEnabled:!1,curveSegments:8}),U(V.cream),0,.02,-1.352);for(let e of[1,-1])ce(t,U(0xe8b04a),e*.24,.2,-1.33,.14,.06,.05);let u=new re([[.6,.1,-1.6],[.82,.03,-1.72],[1.15,.03,-1.6],[1.4,.03,-1.75],[1.5,.03,-2]].map(e=>new _(...e)));k(t,new ae(u,26,.026,6),U(V.ink)),W(t);let p=new ie;[[.05,.16],[-.09,-.03],[-.01,-.03],[-.05,-.16],[.09,.04],[.01,.04]].forEach((e,t)=>p[t?`lineTo`:`moveTo`](...e));let m=new d({color:4975103,toneMapped:!1});k(t,new i(p),m,0,.84,-1.335).scale.setScalar(1.15);let h=new S(4975103),g=new S(1524047);function v(e,t=!0){m.color.copy(g).lerp(h,t?.5+.5*N(e*1.25):1)}return v(0),{root:e,update:v}}export{q as i,ri as n,cn as r,ai as t};