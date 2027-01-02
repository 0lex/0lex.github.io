import{In as e,On as t,St as n,ct as r,fn as i,h as a,nt as o,ot as s,rr as c,sr as l}from"./three.core-jb_Nv5bH.js";import{a as u}from"./BufferGeometryUtils-BI0Aavvy.js";import{t as d}from"./standin-a6w49h81.js";var f=1.75,p=1024,m=new c(0,1,0),h=new c,g={ahead:.5,aside:.6};function _(e,t,n){let r=Math.sin(e),i=-Math.cos(e),a=Math.hypot(t.x,t.z)||1,o=(r*t.x+i*t.z)/a,c=(r*t.z-i*t.x)/a,l=s.smoothstep(o,-.35,.45),u=g.ahead*l,d=-g.aside*l*s.clamp(2*c,-1,1);return n.set(-r*u+i*d,1,-i*u-r*d).normalize()}var v={frontHub:{value:new c},rearHub:{value:new c},leftSole:{value:new c},rightSole:{value:new c},shadeMap:{value:null},shadeMatrix:{value:new r},skyShade:{value:null},skyMatrix:{value:new r},shadeOn:{value:0},aloft:{value:0},grazing:{value:0}},y=`
  uniform float shadeOn;
  uniform vec3 frontHub,rearHub,leftSole,rightSole;
  // Evaluate only beside the bike. The centre of each tyre is one radius
  // above the tangent plane, including on the steep side of a landing.
  float bikeContact(vec3 at){
    vec3 a=at-frontHub,b=at-rearHub;
    float gap=max(0.,min(dot(a,a),dot(b,b))-.346*.346);
    if(gap>1.3)return 1.;
    vec3 axis=a-b;
    vec3 nearest=a-axis*clamp(dot(a,axis)/max(.0001,dot(axis,axis)),0.,1.);
    // The compressed patch is narrower across the tread than along it.
    float across=dot(a.xz,vec2(axis.z,-axis.x));
    float patchGap=gap+2.8*across*across/max(.01,dot(axis.xz,axis.xz));
    float contact=.57*exp(-patchGap*79.)+.22*exp(-gap*10.);
    float frame=max(0.,dot(nearest,nearest)-.095);
    float fill=.20*exp(-frame*7.);
    if(shadeOn>.5){
      vec3 l=at-leftSole,r=at-rightSole;
      float shoe=min(dot(l,l),dot(r,r));
      fill+=.29*exp(-shoe*24.);
    }
    #ifdef CUT_WALL
      // The bank can screen the low sun completely.
      fill+=smoothstep(0.,.22,wall)*(.18*exp(-gap*6.)+.20*exp(-frame*5.));
    #endif
    return (1.-contact)*(1.-fill);
  }
  uniform sampler2D shadeMap,skyShade; uniform mat4 shadeMatrix,skyMatrix; uniform float aloft,grazing;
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
    float box=${(2*f).toFixed(2)},far=max(0.,p.z*box)*spread/box;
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
    return 1.-shadeFrom(shadeMap,shadeMatrix,at,.008,.005,${p}.,.012*skim)*(1.-.45*skim);
  }
  // Faint on the ground, where it only sets the tires down, and clear in the air.
  vec3 riderSky(vec3 at){
    if(shadeOn<.5)return vec3(1.);
    return 1.-vec3(1.,.95,.86)*mix(.38,.64,aloft)*min(1.,1.9*shadeFrom(skyShade,skyMatrix,at,.055,.03,256.,0.));
  }
`,b=(e,t)=>e.replace(`#include <alphatest_fragment>`,`#include <alphatest_fragment>
 diffuseColor.rgb*=bikeContact(${t});`).replace(`#include <lights_fragment_begin>`,`vec3 skyOpen=riderSky(${t});
`+u.lights_fragment_begin.replaceAll(`RE_Direct( directLight`,`directLight.color*=riderLight(${t})*skyOpen;
		RE_Direct( directLight`)).replace(`#include <lights_fragment_end>`,`
    irradiance*=skyOpen;
    #if defined( RE_IndirectSpecular )
      radiance*=skyOpen;
    #endif
    #include <lights_fragment_end>`),x=e=>new l(e,e,{format:i,depthBuffer:!1,generateMipmaps:!0,minFilter:o}),S=class{bike;targets=[x(p),x(256)];camera=new n(-1.75,f,f,-1.75,6.25,9.75);clear=new a;centre=new c;standin;scene=new t;seen=new t;constructor(e){this.bike=e,this.standin=new d(e),this.scene.add(this.standin.mesh),this.scene.matrixWorldAutoUpdate=this.seen.matrixWorldAutoUpdate=!1,v.shadeMap.value=this.targets[0].texture,v.skyShade.value=this.targets[1].texture}twins=[];set on(e){v.shadeOn.value=+e}render(t,n,r,i,a,o){v.aloft.value=s.smoothstep(i,.05,.7),this.bike.updateMatrixWorld(),this.standin.pose(n),v.leftSole.value.copy(n.balls[0]),v.rightSole.value.copy(n.balls[1]);let c=this.bike.localToWorld(this.centre.set(0,-520,-330));a&&c.copy(a),_(r,m,h);let l=t.getRenderTarget(),u=t.getClearAlpha();t.getClearColor(this.clear),t.setClearColor(0,0);for(let[n,r]of[m,h].entries()){if(this.camera.position.copy(c).addScaledVector(r,8),this.camera.lookAt(c),this.camera.updateMatrixWorld(),v[n?`skyMatrix`:`shadeMatrix`].value.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),t.setRenderTarget(this.targets[n]),this.standin.bare.value=+(!!o&&!n),t.render(this.scene,this.camera),!o||n)continue;(this.twins.length!==o.parts.size||this.twins.some(([e])=>e.parent!==o.mesh))&&(this.seen.clear(),this.twins=[...o.parts.values()].map(({mesh:t})=>{let n=new e(t.geometry,t.userData.shadow);return n.bind(t.skeleton,t.bindMatrix),n.matrixWorldAutoUpdate=!1,n.matrixWorld=t.matrixWorld,n.frustumCulled=!1,this.seen.add(n),[t,n]}));let i=t.autoClear;t.autoClear=!1,t.render(this.seen,this.camera),t.autoClear=i}t.setRenderTarget(l),t.setClearColor(this.clear,u)}};export{b as a,m as i,v as n,y as r,S as t};