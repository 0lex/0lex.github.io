import{Dn as e,Fn as t,On as n,Ot as r,Vn as i,a,at as o,bn as s,ct as c,d as l,dn as u,m as d,nr as f,o as p,or as m,s as h,st as g,tt as _,xt as v,y,yt as b}from"./three.core-DHX5hrUy.js";import{a as x,t as S}from"./BufferGeometryUtils-gTZ7CG8t.js";import{B as C,C as ee,F as te,f as w,j as T,k as E,o as D,v as O,z as k}from"./unreal-B8CYB9jF.js";import{a as A,i as j}from"./workshop-BmLEuBI8.js";var M=`position.y*position.y`,N=`position.x*4.`,P={windClock:{value:0}};function F(e,t,n){Object.assign(e.uniforms,P),e.vertexShader=`uniform float windClock;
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
  `)}var I=[`frame`,`body`,`lowers`,`cranks`,`pedalLeft`,`pedalRight`,`handLeft`,`handRight`,...T?[`stay`]:[]],L=12,R=I.length+L,z={side:2,depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendEquation:104,blendSrc:201,blendDst:201,fragmentShader:`void main(){ gl_FragColor=vec4(1.,gl_FragCoord.z,0.,1.); }`};function B(){let e=[],t=(t,n)=>{let r=n.index?n.toNonIndexed():n;for(let e of Object.keys(r.attributes))e!==`position`&&r.deleteAttribute(e);r.setAttribute(`part`,new h(new Float32Array(r.attributes.position.count).fill(t),1)),e.push(r)},n=e=>{let n=I.indexOf(e);return{rod(e,i,a,o=a,s=6){let c=i.clone().sub(e),l=new y(o,a,c.length(),s,1,!0);l.applyQuaternion(new r().setFromUnitVectors(A(0,1,0),c.normalize()));let u=e.clone().lerp(i,.5);t(n,l.translate(u.x,u.y,u.z))},tube(e,r,i,a=1){t(n,j(e,r,i,6,a))},box(e,r,i,a){t(n,new p(r,i,a).translate(e.x,e.y,e.z))},wheel(e,r,a){let o=(r,i=0)=>t(n,r.rotateY(Math.PI/2).translate(e.x+i,e.y,e.z));if(o(new i(a,32,5,36)),o(new i(a-34,13,3,24)),this.rod(e.clone().add(A(-38)),e.clone().add(A(38)),21),r!==void 0){o(new s(66,80,20),r);for(let t=0;t<3;t++){let n=t*Math.PI/3;this.rod(e.clone().add(A(r,72*Math.cos(n),72*Math.sin(n))),e.clone().add(A(r,-72*Math.cos(n),-72*Math.sin(n))),4,4,3)}}}}},a=n(`frame`),o=T?n(`stay`):a,c=n(`body`),u=n(`lowers`),d=n(`cranks`),f=D.setup===`both`,[m,g,_,v,b,x,M,N]=[E.bb,E.rear,E.mast,E.seat,E.race,E.headTop,E.stem,E.clamp].map(e=>A(...e)),P=(e,t,n)=>e.clone().lerp(t,n),F=(e,t)=>e.clone().setX(t),{fork:R,bar:z,saddle:B}=w,V=w.tires.radius-32;a.rod(b,x,31,26,8),a.rod(P(x,b,.25),_,23,20),a.rod(P(b,x,.25),m,31,27),a.rod(m,_,18,17),a.rod(m.clone().add(A(-46)),m.clone().add(A(46)),22),a.rod(_,v,14);for(let e of[-1,1])o.tube([F(m,e*24),F(P(m,g,.5),e*50),F(g,e*68)],[14,11,10],4,1.4),o.tube([F(P(_,m,.1),e*12),F(P(_,g,.4),e*46),F(g,e*68)],[13,11,10],4,1.3);let H=B.tilt*Math.PI/180,U=(e,t)=>v.clone().add(A(0,t-e*Math.sin(H),e*Math.cos(H)));a.tube([U(-.55*B.length,8),U(-.45*B.length,10),U(-.05*B.length,10),U(.3*B.length,10),U(.42*B.length,8),U(.45*B.length,6)],[0,B.nose*.5,B.nose*.8,B.width*.47,B.width*.4,0],12,.36),o.box(g.clone().add(A(-52,60,-50)),23,46,46),o.rod(g.clone().add(A(-76)),g.clone().add(A(76)),12);for(let e of[-1,1])o.rod(m.clone().add(A(50,e*57)),g.clone().add(A(50,e*24)),4.5,4.5,4);o.wheel(g,-54,V);let W=(90-C(w,!0).head)*Math.PI/180,G=(e,t,n)=>A(e,t,-n).applyAxisAngle(A(1),W),K=R.a2c-k(R),q=R.legs/2,J=-R.offset;c.rod(G(0,K-26,J),b,28,32,8),c.rod(b,P(b,x,.1),20),c.rod(P(M,G(0,0,J),.035),M.clone().add(G(0,24,0)),21),c.rod(M,N,20);let Y=te(z).map(e=>A(...e)),X=A(...E.grip),Z=A(...E.gripAxis),Q=new r().setFromAxisAngle(A(1),-ee).multiply(O);for(let e of[-1,1]){let t=t=>t.clone().add(N).multiply(A(e,1,1)),r=(t,n,r)=>A(t,n,r).applyQuaternion(Q).add(X).multiply(A(e,1,1));c.tube(Y.map(t),[16,14,12,11,11],7),c.rod(X.clone().addScaledVector(Z,-70).multiply(A(e,1,1)),X.clone().addScaledVector(Z,75).multiply(A(e,1,1)),16),(f||e>0)&&(c.rod(r(-95,-3,0),r(-100,-7,-34),13),c.rod(r(-88,-7,-30),r(-162,-6,-46),11),c.tube([r(-90,-8,-50),r(-60,-9,-50),r(-30,-9,-52)],[8,6,5],2));let i=n(e<0?`handLeft`:`handRight`);i.rod(A(-36,3,-6),A(36,3,-6),31,29,8),i.rod(A(0,22,22),A(13,14,96),33,28,8),c.rod(G(0,K-12,J),G(e*q,K-14,0),26,21),c.rod(G(e*q,170,0),G(e*q,K,0),R.stanchion/2),u.rod(G(e*q,20,0),G(e*q,K-150,0),18.5,23),u.rod(G(e*q,30,0),G(e*q,0,0),18,15);let a=R.arch===`rear`?-1:1;u.tube([G(e*q,K-175,0),G(e*q*.92,V+50,a*28),G(e*q*.5,V+66,a*34),G(0,V+68,a*34)],[17,13,12,12],4,.7);let o=w.cranks.q/2;d.tube([A((o-16)*e),A((o-10)*e,0,-E.crank*.3*e),A((o-8)*e,0,-E.crank*e)],[16,13,12],2);let s=n(e<0?`pedalLeft`:`pedalRight`);s.box(A(e*(E.pedal-o)),w.pedals.width,w.pedals.height,w.pedals.length),s.rod(A(-6*e),A(e*20),8)}d.rod(A(-72),A(72),11),t(I.indexOf(`cranks`),new s(40,58,20).rotateY(Math.PI/2).translate(50,0,0));for(let e=0;e<5;e++){let t=2*Math.PI*e/5;d.rod(A(50),A(50,47*Math.cos(t),47*Math.sin(t)),7,7,3)}u.rod(A(-q-20),A(q+20),13),f&&u.box(G(-52,60,-52),23,48,31),u.wheel(A(),f?-50:void 0,V);for(let e=0;e<L;e++)t(I.length+e,new l(1,1,2,6));return S(e)}var V=class{mesh;triangles;matrices=Array.from({length:R},()=>new g);bare={value:0};at=new f;along=new f;size=new f;turn=new r;follow;constructor(e){let t=B();this.triangles=t.attributes.position.count/3,this.mesh=new c(t,new n({...z,uniforms:{matrices:{value:this.matrices},bare:this.bare},vertexShader:`
        attribute float part; uniform mat4 matrices[${R}]; uniform float bare;
        void main(){
          gl_Position=projectionMatrix*viewMatrix*matrices[int(part+.5)]*vec4(position,1.);
          if(bare>.5 && (part>${I.length}.-.5 || abs(part-${I.indexOf(`handLeft`)}.5)<.6))gl_Position=vec4(2.,2.,2.,1.);
        }
      `})),this.mesh.frustumCulled=!1,this.follow=I.map((t,n)=>{let r=e.getObjectByName(t);if(!r)throw Error(`The bike has no part called `+t);return[r,this.matrices[n]]})}limb(e,t,n,r){let i=t.distanceTo(n);this.at.lerpVectors(t,n,.5),this.turn.setFromUnitVectors(b.DEFAULT_UP,this.along.subVectors(n,t).divideScalar(i||1)),this.matrices[I.length+e].compose(this.at,this.turn,this.size.set(r,(i+1.5*r)/3,r))}pose(e){for(let e=0;e<this.follow.length;e++){let[t,n]=this.follow[e];e>5&&t.updateWorldMatrix(!0,!1),n.copy(t.matrixWorld)}this.limb(0,e.head,e.eye,.135),this.limb(1,e.neck,e.chest,.14),this.limb(2,e.chest,e.pelvis,.135),this.limb(3,e.shoulders[0],e.shoulders[1],.075);for(let t=0;t<2;t++)this.limb(4+4*t,e.hips[t],e.knees[t],.085),this.limb(5+4*t,e.knees[t],e.ankles[t],.06),this.limb(6+4*t,e.shoulders[t],e.elbows[t],.062),this.limb(7+4*t,e.elbows[t],e.wrists[t],.05)}},H=1.75,U=1024,W=new f(0,1,0),G=new f,K={ahead:.5,aside:.6};function q(e,t,n){let r=Math.sin(e),i=-Math.cos(e),a=Math.hypot(t.x,t.z)||1,s=(r*t.x+i*t.z)/a,c=(r*t.z-i*t.x)/a,l=o.smoothstep(s,-.35,.45),u=K.ahead*l,d=-K.aside*l*o.clamp(2*c,-1,1);return n.set(-r*u+i*d,1,-i*u-r*d).normalize()}var J={shadeMap:{value:null},shadeMatrix:{value:new g},skyShade:{value:null},skyMatrix:{value:new g},shadeOn:{value:0},aloft:{value:0},grazing:{value:0}},Y=`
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
    float box=${(2*H).toFixed(2)},far=max(0.,p.z*box)*spread/box;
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
    return 1.-shadeFrom(shadeMap,shadeMatrix,at,.008,.005,${U}.,.012*skim)*(1.-.45*skim);
  }
  // Faint on the ground, where it only sets the tires down, and clear in the air.
  vec3 riderSky(vec3 at){
    if(shadeOn<.5)return vec3(1.);
    return 1.-vec3(1.,.95,.86)*mix(.38,.64,aloft)*min(1.,1.9*shadeFrom(skyShade,skyMatrix,at,.055,.03,256.,0.));
  }
`,X=(e,t)=>e.replace(`#include <lights_fragment_begin>`,`vec3 skyOpen=riderSky(${t});
`+x.lights_fragment_begin.replaceAll(`RE_Direct( directLight`,`directLight.color*=riderLight(${t})*skyOpen;
		RE_Direct( directLight`)).replace(`#include <lights_fragment_end>`,`
    irradiance*=skyOpen;
    #if defined( RE_IndirectSpecular )
      radiance*=skyOpen;
    #endif
    #include <lights_fragment_end>`),Z=e=>new m(e,e,{format:u,depthBuffer:!1,generateMipmaps:!0,minFilter:_}),Q=class{bike;targets=[Z(U),Z(256)];camera=new v(-1.75,H,H,-1.75,6.25,9.75);clear=new d;centre=new f;standin;scene=new e;seen=new e;constructor(e){this.bike=e,this.standin=new V(e),this.scene.add(this.standin.mesh),this.scene.matrixWorldAutoUpdate=this.seen.matrixWorldAutoUpdate=!1,J.shadeMap.value=this.targets[0].texture,J.skyShade.value=this.targets[1].texture}twins=[];set on(e){J.shadeOn.value=+e}render(e,n,r,i,a,s){J.aloft.value=o.smoothstep(i,.05,.7),this.bike.updateMatrixWorld(),this.standin.pose(n);let c=this.bike.localToWorld(this.centre.set(0,-520,-330));a&&c.copy(a),q(r,W,G);let l=e.getRenderTarget(),u=e.getClearAlpha();e.getClearColor(this.clear),e.setClearColor(0,0);for(let[n,r]of[W,G].entries()){if(this.camera.position.copy(c).addScaledVector(r,8),this.camera.lookAt(c),this.camera.updateMatrixWorld(),J[n?`skyMatrix`:`shadeMatrix`].value.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),e.setRenderTarget(this.targets[n]),this.standin.bare.value=+(!!s&&!n),e.render(this.scene,this.camera),!s||n)continue;(this.twins.length!==s.parts.size||this.twins.some(([e])=>e.parent!==s.mesh))&&(this.seen.clear(),this.twins=[...s.parts.values()].map(({mesh:e})=>{let n=new t(e.geometry,e.userData.shadow);return n.bind(e.skeleton,e.bindMatrix),n.matrixWorldAutoUpdate=!1,n.matrixWorld=e.matrixWorld,n.frustumCulled=!1,this.seen.add(n),[e,n]}));let i=e.autoClear;e.autoClear=!1,e.render(this.seen,this.camera),e.autoClear=i}e.setRenderTarget(l),e.setClearColor(this.clear,u)}};function $(e,t,n,r=60){let i=new g().lookAt(e,new f,new f(0,1,0)).invert(),o=new f,s=new a;for(let e of n)s.expandByPoint(o.set(e.x,e.y,e.z).sub(t).applyMatrix4(i));let c=s.max.z+r,l=1.5;return{away:c,box:{left:s.min.x-l,right:s.max.x+l,bottom:s.min.y-l,top:s.max.y+l,near:.5,far:c-s.min.z+4}}}function ne({left:e,right:t,top:n,bottom:r},i,a){let o=[i,a/i],s=([i,a])=>Math.max((t-e)/i,(n-r)/a);for(let e=i;a/e<=i;e/=2)s([e,a/e])<s(o)&&(o=[e,a/e]);return o}function re(e,t,n,r,i){let a=e.shadow.camera,o={at:e.position.clone(),way:W.clone(),shape:[r,i/r],box:{left:a.left,right:a.right,top:a.top,bottom:a.bottom,near:a.near,far:a.far}},s;return c=>{if(c&&t&&!s){let a=t.clone().normalize(),{away:o,box:c}=$(a,e.target.position,n());s={at:e.target.position.clone().addScaledVector(a,o),way:a,box:c,shape:ne(c,r,i)}}let l=c&&s||o;return e.position.copy(l.at),e.updateMatrixWorld(),W.copy(l.way),Object.assign(a,l.box),a.updateProjectionMatrix(),l.shape}}export{Y as a,z as c,M as d,F as f,J as i,P as l,re as n,W as o,Q as r,X as s,$ as t,N as u};