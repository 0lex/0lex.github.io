import{$ as e,Dt as t,E as n,Et as r,Kt as i,M as a,T as o,Ut as s,b as c,bt as l,c as u,ft as d,i as f,it as p,j as m,k as h,rt as g,t as _,tt as v,ut as y,vt as b,w as x,wt as S,zt as C}from"./BufferGeometryUtils-Bqqk44GA.js";import{N as w,O as T,S as E,V as D,a as O,g as k,i as A,z as j}from"./workshop-D8m7qDYb.js";var M=`position.y*position.y`,N=`position.x*4.`,P={windClock:{value:0}};function F(e,t,n){Object.assign(e.uniforms,P),e.vertexShader=`uniform float windClock;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
    #include <begin_vertex>
    #ifdef USE_INSTANCING
    {
      vec3 root=instanceMatrix[3].xyz;
      float front=dot(root.xz,vec2(.11,.17))-windClock*1.15;
      float gust=.45+.55*smoothstep(-.35,.95,sin(front)+.45*sin(front*2.3+1.7));
      float own=root.x*3.7+root.y*2.9+root.z*5.1;
      float bend=${M};
      transformed.z+=bend*gust*(${t.toFixed(4)}*(.55+sin(windClock*2.1+own*.35))
        +${n.toFixed(4)}*sin(windClock*9.+own+${N}));
      transformed.x+=bend*gust*${(t*.5).toFixed(4)}*sin(windClock*1.6+own*.6);
    }
    #endif
  `)}var I=[`frame`,`body`,`lowers`,`cranks`,`pedalLeft`,`pedalRight`,`handLeft`,`handRight`,...D?[`stay`]:[]],L=12,R=I.length+L;function z(){let e=[],t=(t,r)=>{let i=r.index?r.toNonIndexed():r;for(let e of Object.keys(i.attributes))e!==`position`&&i.deleteAttribute(e);i.setAttribute(`part`,new n(new Float32Array(i.attributes.position.count).fill(t),1)),e.push(i)},r=e=>{let n=I.indexOf(e);return{rod(e,r,i,o=i,s=6){let c=r.clone().sub(e),l=new a(o,i,c.length(),s,1,!0);l.applyQuaternion(new b().setFromUnitVectors(O(0,1,0),c.normalize()));let u=e.clone().lerp(r,.5);t(n,l.translate(u.x,u.y,u.z))},tube(e,r,i,a=1){t(n,A(e,r,i,6,a))},box(e,r,i,a){t(n,new o(r,i,a).translate(e.x,e.y,e.z))},wheel(e,r,i){let a=(r,i=0)=>t(n,r.rotateY(Math.PI/2).translate(e.x+i,e.y,e.z));if(a(new C(i,32,5,36)),a(new C(i-34,13,3,24)),this.rod(e.clone().add(O(-38)),e.clone().add(O(38)),21),r!==void 0){a(new S(66,80,20),r);for(let t=0;t<3;t++){let n=t*Math.PI/3;this.rod(e.clone().add(O(r,72*Math.cos(n),72*Math.sin(n))),e.clone().add(O(r,-72*Math.cos(n),-72*Math.sin(n))),4,4,3)}}}}},i=r(`frame`),s=D?r(`stay`):i,c=r(`body`),l=r(`lowers`),d=r(`cranks`),p=k.setup===`both`,[m,g,v,y,x,M,N,P]=[j.bb,j.rear,j.mast,j.seat,j.race,j.headTop,j.stem,j.clamp].map(e=>O(...e)),F=(e,t,n)=>e.clone().lerp(t,n),R=(e,t)=>e.clone().setX(t),{fork:z,bar:B,saddle:V}=E,H=E.tires.radius-32;i.rod(x,M,31,26,8),i.rod(F(M,x,.25),v,23,20),i.rod(F(x,M,.25),m,31,27),i.rod(m,v,18,17),i.rod(m.clone().add(O(-46)),m.clone().add(O(46)),22),i.rod(v,y,14);for(let e of[-1,1])s.tube([R(m,e*24),R(F(m,g,.5),e*50),R(g,e*68)],[14,11,10],4,1.4),s.tube([R(F(v,m,.1),e*12),R(F(v,g,.4),e*46),R(g,e*68)],[13,11,10],4,1.3);let U=V.tilt*Math.PI/180,W=(e,t)=>y.clone().add(O(0,t-e*Math.sin(U),e*Math.cos(U)));i.tube([W(-.55*V.length,8),W(-.45*V.length,10),W(-.05*V.length,10),W(.3*V.length,10),W(.42*V.length,8),W(.45*V.length,6)],[0,V.nose*.5,V.nose*.8,V.width*.47,V.width*.4,0],12,.36),s.box(g.clone().add(O(-52,60,-50)),23,46,46),s.rod(g.clone().add(O(-76)),g.clone().add(O(76)),12);for(let e of[-1,1])s.rod(m.clone().add(O(50,e*57)),g.clone().add(O(50,e*24)),4.5,4.5,4);s.wheel(g,-54,H);let G=(90-u(E,20).head)*Math.PI/180,K=(e,t,n)=>O(e,t,-n).applyAxisAngle(O(1),G),q=z.a2c-20,J=z.legs/2,Y=-z.offset;c.rod(K(0,q-26,Y),x,28,32,8),c.rod(x,F(x,M,.1),20),c.rod(F(N,K(0,0,Y),.035),N.clone().add(K(0,24,0)),21),c.rod(N,P,20);let X=f(B).map(e=>O(...e)),Z=O(...j.grip),Q=O(...j.gripAxis),$=new b().setFromAxisAngle(O(1),-w).multiply(T);for(let e of[-1,1]){let t=t=>t.clone().add(P).multiply(O(e,1,1)),n=(t,n,r)=>O(t,n,r).applyQuaternion($).add(Z).multiply(O(e,1,1));c.tube(X.map(t),[16,14,12,11,11],7),c.rod(Z.clone().addScaledVector(Q,-70).multiply(O(e,1,1)),Z.clone().addScaledVector(Q,75).multiply(O(e,1,1)),16),(p||e>0)&&(c.rod(n(-95,-3,0),n(-100,-7,-34),13),c.rod(n(-88,-7,-30),n(-162,-6,-46),11),c.tube([n(-90,-8,-50),n(-60,-9,-50),n(-30,-9,-52)],[8,6,5],2));let i=r(e<0?`handLeft`:`handRight`);i.rod(O(-36,3,-6),O(36,3,-6),31,29,8),i.rod(O(0,22,22),O(13,14,96),33,28,8),c.rod(K(0,q-12,Y),K(e*J,q-14,0),26,21),c.rod(K(e*J,170,0),K(e*J,q,0),z.stanchion/2),l.rod(K(e*J,20,0),K(e*J,q-150,0),18.5,23),l.rod(K(e*J,30,0),K(e*J,0,0),18,15);let a=z.arch===`rear`?-1:1;l.tube([K(e*J,q-175,0),K(e*J*.92,H+50,a*28),K(e*J*.5,H+66,a*34),K(0,H+68,a*34)],[17,13,12,12],4,.7);let o=E.cranks.q/2;d.tube([O((o-16)*e),O((o-10)*e,0,-j.crank*.3*e),O((o-8)*e,0,-j.crank*e)],[16,13,12],2);let s=r(e<0?`pedalLeft`:`pedalRight`);s.box(O(e*(j.pedal-o)),E.pedals.width,E.pedals.height,E.pedals.length),s.rod(O(-6*e),O(e*20),8)}d.rod(O(-72),O(72),11),t(I.indexOf(`cranks`),new S(40,58,20).rotateY(Math.PI/2).translate(50,0,0));for(let e=0;e<5;e++){let t=2*Math.PI*e/5;d.rod(O(50),O(50,47*Math.cos(t),47*Math.sin(t)),7,7,3)}l.rod(O(-J-20),O(J+20),13),p&&l.box(K(-52,60,-52),23,48,31),l.wheel(O(),p?-50:void 0,H);for(let e=0;e<L;e++)t(I.length+e,new h(1,1,2,6));return _(e)}var B=class{mesh;triangles;matrices=Array.from({length:R},()=>new g);at=new s;along=new s;size=new s;turn=new b;follow;constructor(e){let n=z();this.triangles=n.attributes.position.count/3,this.mesh=new p(n,new t({uniforms:{matrices:{value:this.matrices}},side:2,depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendEquation:104,blendSrc:201,blendDst:201,vertexShader:`
        attribute float part; uniform mat4 matrices[${R}];
        void main(){ gl_Position=projectionMatrix*viewMatrix*matrices[int(part+.5)]*vec4(position,1.); }
      `,fragmentShader:`void main(){ gl_FragColor=vec4(1.,gl_FragCoord.z,0.,1.); }`})),this.mesh.frustumCulled=!1,this.follow=I.map((t,n)=>{let r=e.getObjectByName(t);if(!r)throw Error(`The bike has no part called `+t);return[r,this.matrices[n]]})}limb(e,t,n,r){let i=t.distanceTo(n);this.at.lerpVectors(t,n,.5),this.turn.setFromUnitVectors(y.DEFAULT_UP,this.along.subVectors(n,t).divideScalar(i||1)),this.matrices[I.length+e].compose(this.at,this.turn,this.size.set(r,(i+1.5*r)/3,r))}pose(e){for(let e=0;e<this.follow.length;e++){let[t,n]=this.follow[e];e>5&&t.updateWorldMatrix(!0,!1),n.copy(t.matrixWorld)}this.limb(0,e.head,e.eye,.135),this.limb(1,e.neck,e.chest,.14),this.limb(2,e.chest,e.pelvis,.135),this.limb(3,e.shoulders[0],e.shoulders[1],.075);for(let t=0;t<2;t++)this.limb(4+4*t,e.hips[t],e.knees[t],.085),this.limb(5+4*t,e.knees[t],e.ankles[t],.06),this.limb(6+4*t,e.shoulders[t],e.elbows[t],.062),this.limb(7+4*t,e.elbows[t],e.wrists[t],.05)}},V=1.75,H=1024,U=new s(0,1,0),W=new s,G={ahead:.5,aside:.6};function K(e,t,n){let r=Math.sin(e),i=-Math.cos(e),a=Math.hypot(t.x,t.z)||1,o=(r*t.x+i*t.z)/a,s=(r*t.z-i*t.x)/a,c=v.smoothstep(o,-.35,.45),l=G.ahead*c,u=-G.aside*c*v.clamp(2*s,-1,1);return n.set(-r*l+i*u,1,-i*l-r*u).normalize()}var q={shadeMap:{value:null},shadeMatrix:{value:new g},skyShade:{value:null},skyMatrix:{value:new g},shadeOn:{value:0},aloft:{value:0},grazing:{value:0}},J=`
  uniform sampler2D shadeMap,skyShade; uniform mat4 shadeMatrix,skyMatrix; uniform float shadeOn,aloft,grazing;
  vec2 shadeTaps(sampler2D map,vec2 uv,float r,float size){
    vec2 sum=vec2(0.);
    float lod=max(0.,log2(r*size*.55));
    for(int i=0;i<14;i++){
      float a=float(i)*2.39996;
      vec2 q=uv+r*sqrt((float(i)+.5)/14.)*vec2(cos(a),sin(a));
      if(min(min(q.x,q.y),min(1.-q.x,1.-q.y))>.005)sum+=textureLod(map,q,lod).rg;
    }
    return sum/14.;
  }
  // spread is how fast the edge softens per metre, least its width at a touch.
  float shadeFrom(sampler2D map,mat4 m,vec3 at,float spread,float least,float size,float extra){
    vec3 p=(m*vec4(at,1.)).xyz*.5+.5;
    float box=${(2*V).toFixed(2)},far=max(0.,p.z*box)*spread/box;
    if(max(abs(p.x-.5),abs(p.y-.5))>.5+far||p.z<0.)return 0.;
    vec2 seen=shadeTaps(map,p.xy,max(far*.6,least/box),size);
    if(seen.r<.002)return 0.;
    // Ground nearer to the light than the bike gets no shadow of it.
    float gap=(p.z-seen.g/seen.r)*box;
    return shadeTaps(map,p.xy,(least+max(0.,gap)*(spread+extra))/box,size).r*smoothstep(-.35,-.12,gap);
  }
  // Dims direct sunlight only, so it never darkens ground already in shade.
  float riderLight(vec3 at){
    if(shadeOn<.5)return 1.;
    float skim=0.;
    #ifdef CUT_WALL
      // The low sun skims the lip. Soften the shadow as it falls across the turn.
      skim=grazing*smoothstep(1.35,4.25,distance(at,.5*(frontHub+rearHub)));
    #endif
    return 1.-shadeFrom(shadeMap,shadeMatrix,at,.008,.005,${H}.,.012*skim)*(1.-.45*skim);
  }
  // Faint on the ground, where it only sets the tires down, and clear in the air.
  vec3 riderSky(vec3 at){
    if(shadeOn<.5)return vec3(1.);
    return 1.-vec3(1.,.95,.86)*mix(.38,.64,aloft)*min(1.,1.9*shadeFrom(skyShade,skyMatrix,at,.055,.03,256.,0.));
  }
`,Y=(e,t)=>e.replace(`#include <lights_fragment_begin>`,`vec3 skyOpen=riderSky(${t});
`+c.lights_fragment_begin.replaceAll(`RE_Direct( directLight`,`directLight.color*=riderLight(${t})*skyOpen;
		RE_Direct( directLight`)).replace(`#include <lights_fragment_end>`,`
    irradiance*=skyOpen;
    #if defined( RE_IndirectSpecular )
      radiance*=skyOpen;
    #endif
    #include <lights_fragment_end>`),X=t=>new i(t,t,{format:l,depthBuffer:!1,generateMipmaps:!0,minFilter:e}),Z=class{bike;targets=[X(H),X(256)];camera=new d(-1.75,V,V,-1.75,6.25,9.75);clear=new m;centre=new s;standin;scene=new r;constructor(e){this.bike=e,this.standin=new B(e),this.scene.add(this.standin.mesh),this.scene.matrixWorldAutoUpdate=!1,q.shadeMap.value=this.targets[0].texture,q.skyShade.value=this.targets[1].texture}set on(e){q.shadeOn.value=+e}render(e,t,n,r,i){q.aloft.value=v.smoothstep(r,.05,.7),this.bike.updateMatrixWorld(),this.standin.pose(t);let a=this.bike.localToWorld(this.centre.set(0,-520,-330));i&&a.copy(i),K(n,U,W);let o=e.getRenderTarget(),s=e.getClearAlpha();e.getClearColor(this.clear),e.setClearColor(0,0);for(let[t,n]of[U,W].entries())this.camera.position.copy(a).addScaledVector(n,8),this.camera.lookAt(a),this.camera.updateMatrixWorld(),q[t?`skyMatrix`:`shadeMatrix`].value.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),e.setRenderTarget(this.targets[t]),e.render(this.scene,this.camera);e.setRenderTarget(o),e.setClearColor(this.clear,s)}};function Q(e,t,n,r=60){let i=new g().lookAt(e,new s,new s(0,1,0)).invert(),a=new s,o=new x;for(let e of n)o.expandByPoint(a.set(e.x,e.y,e.z).sub(t).applyMatrix4(i));let c=o.max.z+r,l=1.5;return{away:c,box:{left:o.min.x-l,right:o.max.x+l,bottom:o.min.y-l,top:o.max.y+l,near:.5,far:c-o.min.z+4}}}function $({left:e,right:t,top:n,bottom:r},i,a){let o=[i,a/i],s=([i,a])=>Math.max((t-e)/i,(n-r)/a);for(let e=i;a/e<=i;e/=2)s([e,a/e])<s(o)&&(o=[e,a/e]);return o}function ee(e,t,n,r,i){let a=e.shadow.camera,o={at:e.position.clone(),way:U.clone(),shape:[r,i/r],box:{left:a.left,right:a.right,top:a.top,bottom:a.bottom,near:a.near,far:a.far}},s;return c=>{if(c&&t&&!s){let a=t.clone().normalize(),{away:o,box:c}=Q(a,e.target.position,n());s={at:e.target.position.clone().addScaledVector(a,o),way:a,box:c,shape:$(c,r,i)}}let l=c&&s||o;return e.position.copy(l.at),e.updateMatrixWorld(),U.copy(l.way),Object.assign(a,l.box),a.updateProjectionMatrix(),l.shape}}export{J as a,P as c,F as d,q as i,N as l,ee as n,U as o,Z as r,Y as s,Q as t,M as u};