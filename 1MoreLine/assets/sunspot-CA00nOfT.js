import{B as e,C as t,F as n,f as r,j as i,k as a,o,v as s,z as c}from"./unreal-Dq9LY59t.js";import{Bn as l,Dn as u,En as d,Ot as f,Pn as p,a as m,at as h,ct as g,d as _,dn as v,er as y,ir as b,m as x,o as S,s as ee,st as C,tt as w,xt as T,y as E,yn as D,yt as O}from"./three.core-DzSkUYm_.js";import{a as k,t as A}from"./BufferGeometryUtils-Dtulj4pO.js";import{a as j,i as te}from"./workshop-BTCkuZ1J.js";var M=`position.y*position.y`,N=`position.x*4.`,P={windClock:{value:0}};function F(e,t,n){Object.assign(e.uniforms,P),e.vertexShader=`uniform float windClock;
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
  `)}var I=[`frame`,`body`,`lowers`,`cranks`,`pedalLeft`,`pedalRight`,`handLeft`,`handRight`,...i?[`stay`]:[]],L=12,R=I.length+L,z={side:2,depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendEquation:104,blendSrc:201,blendDst:201,fragmentShader:`void main(){ gl_FragColor=vec4(1.,gl_FragCoord.z,0.,1.); }`};function B(){let u=[],d=(e,t)=>{let n=t.index?t.toNonIndexed():t;for(let e of Object.keys(n.attributes))e!==`position`&&n.deleteAttribute(e);n.setAttribute(`part`,new ee(new Float32Array(n.attributes.position.count).fill(e),1)),u.push(n)},p=e=>{let t=I.indexOf(e);return{rod(e,n,r,i=r,a=6){let o=n.clone().sub(e),s=new E(i,r,o.length(),a,1,!0);s.applyQuaternion(new f().setFromUnitVectors(j(0,1,0),o.normalize()));let c=e.clone().lerp(n,.5);d(t,s.translate(c.x,c.y,c.z))},tube(e,n,r,i=1){d(t,te(e,n,r,6,i))},box(e,n,r,i){d(t,new S(n,r,i).translate(e.x,e.y,e.z))},wheel(e,n,r){let i=(n,r=0)=>d(t,n.rotateY(Math.PI/2).translate(e.x+r,e.y,e.z));if(i(new l(r,32,5,36)),i(new l(r-34,13,3,24)),this.rod(e.clone().add(j(-38)),e.clone().add(j(38)),21),n!==void 0){i(new D(66,80,20),n);for(let t=0;t<3;t++){let r=t*Math.PI/3;this.rod(e.clone().add(j(n,72*Math.cos(r),72*Math.sin(r))),e.clone().add(j(n,-72*Math.cos(r),-72*Math.sin(r))),4,4,3)}}}}},m=p(`frame`),h=i?p(`stay`):m,g=p(`body`),v=p(`lowers`),y=p(`cranks`),b=o.setup===`both`,[x,C,w,T,O,k,M,N]=[a.bb,a.rear,a.mast,a.seat,a.race,a.headTop,a.stem,a.clamp].map(e=>j(...e)),P=(e,t,n)=>e.clone().lerp(t,n),F=(e,t)=>e.clone().setX(t),{fork:R,bar:z,saddle:B}=r,V=r.tires.radius-32;m.rod(O,k,31,26,8),m.rod(P(k,O,.25),w,23,20),m.rod(P(O,k,.25),x,31,27),m.rod(x,w,18,17),m.rod(x.clone().add(j(-46)),x.clone().add(j(46)),22),m.rod(w,T,14);for(let e of[-1,1])h.tube([F(x,e*24),F(P(x,C,.5),e*50),F(C,e*68)],[14,11,10],4,1.4),h.tube([F(P(w,x,.1),e*12),F(P(w,C,.4),e*46),F(C,e*68)],[13,11,10],4,1.3);let H=B.tilt*Math.PI/180,U=(e,t)=>T.clone().add(j(0,t-e*Math.sin(H),e*Math.cos(H)));m.tube([U(-.55*B.length,8),U(-.45*B.length,10),U(-.05*B.length,10),U(.3*B.length,10),U(.42*B.length,8),U(.45*B.length,6)],[0,B.nose*.5,B.nose*.8,B.width*.47,B.width*.4,0],12,.36),h.box(C.clone().add(j(-52,60,-50)),23,46,46),h.rod(C.clone().add(j(-76)),C.clone().add(j(76)),12);for(let e of[-1,1])h.rod(x.clone().add(j(50,e*57)),C.clone().add(j(50,e*24)),4.5,4.5,4);h.wheel(C,-54,V);let W=(90-e(r,!0).head)*Math.PI/180,G=(e,t,n)=>j(e,t,-n).applyAxisAngle(j(1),W),K=R.a2c-c(R),q=R.legs/2,J=-R.offset;g.rod(G(0,K-26,J),O,28,32,8),g.rod(O,P(O,k,.1),20),g.rod(P(M,G(0,0,J),.035),M.clone().add(G(0,24,0)),21),g.rod(M,N,20);let Y=n(z).map(e=>j(...e)),X=j(...a.grip),Z=j(...a.gripAxis),Q=new f().setFromAxisAngle(j(1),-t).multiply(s);for(let e of[-1,1]){let t=t=>t.clone().add(N).multiply(j(e,1,1)),n=(t,n,r)=>j(t,n,r).applyQuaternion(Q).add(X).multiply(j(e,1,1));g.tube(Y.map(t),[16,14,12,11,11],7),g.rod(X.clone().addScaledVector(Z,-70).multiply(j(e,1,1)),X.clone().addScaledVector(Z,75).multiply(j(e,1,1)),16),(b||e>0)&&(g.rod(n(-95,-3,0),n(-100,-7,-34),13),g.rod(n(-88,-7,-30),n(-162,-6,-46),11),g.tube([n(-90,-8,-50),n(-60,-9,-50),n(-30,-9,-52)],[8,6,5],2));let i=p(e<0?`handLeft`:`handRight`);i.rod(j(-36,3,-6),j(36,3,-6),31,29,8),i.rod(j(0,22,22),j(13,14,96),33,28,8),g.rod(G(0,K-12,J),G(e*q,K-14,0),26,21),g.rod(G(e*q,170,0),G(e*q,K,0),R.stanchion/2),v.rod(G(e*q,20,0),G(e*q,K-150,0),18.5,23),v.rod(G(e*q,30,0),G(e*q,0,0),18,15);let o=R.arch===`rear`?-1:1;v.tube([G(e*q,K-175,0),G(e*q*.92,V+50,o*28),G(e*q*.5,V+66,o*34),G(0,V+68,o*34)],[17,13,12,12],4,.7);let s=r.cranks.q/2;y.tube([j((s-16)*e),j((s-10)*e,0,-a.crank*.3*e),j((s-8)*e,0,-a.crank*e)],[16,13,12],2);let c=p(e<0?`pedalLeft`:`pedalRight`);c.box(j(e*(a.pedal-s)),r.pedals.width,r.pedals.height,r.pedals.length),c.rod(j(-6*e),j(e*20),8)}y.rod(j(-72),j(72),11),d(I.indexOf(`cranks`),new D(40,58,20).rotateY(Math.PI/2).translate(50,0,0));for(let e=0;e<5;e++){let t=2*Math.PI*e/5;y.rod(j(50),j(50,47*Math.cos(t),47*Math.sin(t)),7,7,3)}v.rod(j(-q-20),j(q+20),13),b&&v.box(G(-52,60,-52),23,48,31),v.wheel(j(),b?-50:void 0,V);for(let e=0;e<L;e++)d(I.length+e,new _(1,1,2,6));return A(u)}var V=class{mesh;triangles;matrices=Array.from({length:R},()=>new C);bare={value:0};at=new y;along=new y;size=new y;turn=new f;follow;constructor(e){let t=B();this.triangles=t.attributes.position.count/3,this.mesh=new g(t,new u({...z,uniforms:{matrices:{value:this.matrices},bare:this.bare},vertexShader:`
        attribute float part; uniform mat4 matrices[${R}]; uniform float bare;
        void main(){
          gl_Position=projectionMatrix*viewMatrix*matrices[int(part+.5)]*vec4(position,1.);
          if(bare>.5 && (part>${I.length}.-.5 || abs(part-${I.indexOf(`handLeft`)}.5)<.6))gl_Position=vec4(2.,2.,2.,1.);
        }
      `})),this.mesh.frustumCulled=!1,this.follow=I.map((t,n)=>{let r=e.getObjectByName(t);if(!r)throw Error(`The bike has no part called `+t);return[r,this.matrices[n]]})}limb(e,t,n,r){let i=t.distanceTo(n);this.at.lerpVectors(t,n,.5),this.turn.setFromUnitVectors(O.DEFAULT_UP,this.along.subVectors(n,t).divideScalar(i||1)),this.matrices[I.length+e].compose(this.at,this.turn,this.size.set(r,(i+1.5*r)/3,r))}pose(e){for(let e=0;e<this.follow.length;e++){let[t,n]=this.follow[e];e>5&&t.updateWorldMatrix(!0,!1),n.copy(t.matrixWorld)}this.limb(0,e.head,e.eye,.135),this.limb(1,e.neck,e.chest,.14),this.limb(2,e.chest,e.pelvis,.135),this.limb(3,e.shoulders[0],e.shoulders[1],.075);for(let t=0;t<2;t++)this.limb(4+4*t,e.hips[t],e.knees[t],.085),this.limb(5+4*t,e.knees[t],e.ankles[t],.06),this.limb(6+4*t,e.shoulders[t],e.elbows[t],.062),this.limb(7+4*t,e.elbows[t],e.wrists[t],.05)}},H=1.75,U=1024,W=new y(0,1,0),G=new y,K={ahead:.5,aside:.6};function q(e,t,n){let r=Math.sin(e),i=-Math.cos(e),a=Math.hypot(t.x,t.z)||1,o=(r*t.x+i*t.z)/a,s=(r*t.z-i*t.x)/a,c=h.smoothstep(o,-.35,.45),l=K.ahead*c,u=-K.aside*c*h.clamp(2*s,-1,1);return n.set(-r*l+i*u,1,-i*l-r*u).normalize()}var J={shadeMap:{value:null},shadeMatrix:{value:new C},skyShade:{value:null},skyMatrix:{value:new C},shadeOn:{value:0},aloft:{value:0},grazing:{value:0}},Y=`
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
`+k.lights_fragment_begin.replaceAll(`RE_Direct( directLight`,`directLight.color*=riderLight(${t})*skyOpen;
		RE_Direct( directLight`)).replace(`#include <lights_fragment_end>`,`
    irradiance*=skyOpen;
    #if defined( RE_IndirectSpecular )
      radiance*=skyOpen;
    #endif
    #include <lights_fragment_end>`),Z=e=>new b(e,e,{format:v,depthBuffer:!1,generateMipmaps:!0,minFilter:w}),Q=class{bike;targets=[Z(U),Z(256)];camera=new T(-1.75,H,H,-1.75,6.25,9.75);clear=new x;centre=new y;standin;scene=new d;seen=new d;constructor(e){this.bike=e,this.standin=new V(e),this.scene.add(this.standin.mesh),this.scene.matrixWorldAutoUpdate=this.seen.matrixWorldAutoUpdate=!1,J.shadeMap.value=this.targets[0].texture,J.skyShade.value=this.targets[1].texture}twins=[];set on(e){J.shadeOn.value=+e}render(e,t,n,r,i,a){J.aloft.value=h.smoothstep(r,.05,.7),this.bike.updateMatrixWorld(),this.standin.pose(t);let o=this.bike.localToWorld(this.centre.set(0,-520,-330));i&&o.copy(i),q(n,W,G);let s=e.getRenderTarget(),c=e.getClearAlpha();e.getClearColor(this.clear),e.setClearColor(0,0);for(let[t,n]of[W,G].entries()){if(this.camera.position.copy(o).addScaledVector(n,8),this.camera.lookAt(o),this.camera.updateMatrixWorld(),J[t?`skyMatrix`:`shadeMatrix`].value.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),e.setRenderTarget(this.targets[t]),this.standin.bare.value=+(!!a&&!t),e.render(this.scene,this.camera),!a||t)continue;(this.twins.length!==a.parts.size||this.twins.some(([e])=>e.parent!==a.mesh))&&(this.seen.clear(),this.twins=[...a.parts.values()].map(({mesh:e})=>{let t=new p(e.geometry,e.userData.shadow);return t.bind(e.skeleton,e.bindMatrix),t.matrixWorldAutoUpdate=!1,t.matrixWorld=e.matrixWorld,t.frustumCulled=!1,this.seen.add(t),[e,t]}));let r=e.autoClear;e.autoClear=!1,e.render(this.seen,this.camera),e.autoClear=r}e.setRenderTarget(s),e.setClearColor(this.clear,c)}};function $(e,t,n,r=60){let i=new C().lookAt(e,new y,new y(0,1,0)).invert(),a=new y,o=new m;for(let e of n)o.expandByPoint(a.set(e.x,e.y,e.z).sub(t).applyMatrix4(i));let s=o.max.z+r,c=1.5;return{away:s,box:{left:o.min.x-c,right:o.max.x+c,bottom:o.min.y-c,top:o.max.y+c,near:.5,far:s-o.min.z+4}}}function ne({left:e,right:t,top:n,bottom:r},i,a){let o=[i,a/i],s=([i,a])=>Math.max((t-e)/i,(n-r)/a);for(let e=i;a/e<=i;e/=2)s([e,a/e])<s(o)&&(o=[e,a/e]);return o}function re(e,t,n,r,i){let a=e.shadow.camera,o={at:e.position.clone(),way:W.clone(),shape:[r,i/r],box:{left:a.left,right:a.right,top:a.top,bottom:a.bottom,near:a.near,far:a.far}},s;return c=>{if(c&&t&&!s){let a=t.clone().normalize(),{away:o,box:c}=$(a,e.target.position,n());s={at:e.target.position.clone().addScaledVector(a,o),way:a,box:c,shape:ne(c,r,i)}}let l=c&&s||o;return e.position.copy(l.at),e.updateMatrixWorld(),W.copy(l.way),Object.assign(a,l.box),a.updateProjectionMatrix(),l.shape}}export{Y as a,z as c,M as d,F as f,J as i,P as l,re as n,W as o,Q as r,X as s,$ as t,N as u};