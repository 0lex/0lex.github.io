import{t as e}from"./kalnica-festival-DkPe8BgD.js";import{Dn as t,F as n,In as r,ct as i,er as a,mt as o}from"./three.core-DzSkUYm_.js";import{ft as s}from"./ride-t5_0V2XX.js";var c=`
  float neighbour=(1.-smoothstep(1.6,2.65,abs(st.x-(st.x<0.?-6.8:6.))))
    *smoothstep(-12.,-4.,-st.y)*(1.-smoothstep(118.,126.,-st.y));
  vec3 pomaClay=soilColor*vec3(1.55,1.58,1.37)+vec3(.066,.034,.014);
  diffuseColor.rgb=mix(pomaClay,grass*vec3(1.36,1.01,.57)*patches,turf*(1.-neighbour)*.84);
`;function l(c,l){let u=new i(new r(1,32,16),new t({side:1,depthWrite:!1,uniforms:{sky:{value:l}},vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*ray,1.)).xyww;
      }`,fragmentShader:`
      varying vec3 ray;
      uniform sampler2D sky;
      void main(){
        vec3 dir=normalize(ray);
        float h=clamp(dir.y,0.,1.);
        vec2 uv=vec2(.5+atan(dir.x,-dir.z)*.159155,.63+.36*h);
        vec3 clouds=min(texture2D(sky,uv).rgb,vec3(1.7));
        vec3 air=mix(vec3(1.1,.94,.76),vec3(.11,.41,.83),smoothstep(.0,.45,h));
        gl_FragColor=vec4(mix(air,clouds,.24*smoothstep(.03,.29,h)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));u.frustumCulled=!1,u.renderOrder=10,c.add(u),c.fog=new n(0xf5dfc4,.009);let d=new e,f=a,p=0xe6e1d2,m=6055780,h=(e,t,n=0)=>new f(e,n,-t),g=(e,t,n=0)=>{let r=s.world(e,t);return h(r.right,r.forward,s.soil(e,t)+n)},_=(e,t)=>h(e,t,Math.min(s.base(Math.min(t,133))-.55,e>9&&t>38?-6.3:4));for(let e=-65;e<260;e+=3)for(let[t,n]of[[-250,6],[6,10],[10,250]])d.quad(_(t,e),_(n,e),_(n,e+3),_(t,e+3),8416324);let v=(e,t,n=0)=>h(e,t,-.24-.045*t+n);for(let e=0;e<18;e++){let t=e*4-16;d.tube(v(11,t,-5),v(11,t,4.6),.062,m);for(let e=0;e<=12;e++)d.tube(v(11,t,e*.37),v(11,t+4,e*.37),.012,m);for(let e=1;e<10;e++)d.tube(v(11,t+e*.4),v(11,t+e*.4,4.44),.012,m);if(d.quad(v(11,t),v(11,t+4),v(11,t+4,.4),v(11,t,.4),0x9b9587),d.quad(v(11,t),v(57,t),v(57,t+4),v(11,t+4),e%2?4879938:5406022),d.quad(v(14,t,.01),v(14.13,t,.01),v(14.13,t+4,.01),v(14,t+4,.01),p),e%8==0){d.tube(v(13,t,-2),v(13,t,13),.19,m,.09);for(let e=-1;e<2;e++)for(let n of[12.4,13])d.tube(v(13,t+e*.62,n),v(13.36,t+e*.62,n+.13),.37,4474955,.38,4),d.tube(v(13.36,t+e*.62,n+.13),v(13.4,t+e*.62,n+.15),.33,p,.33,4)}}let y=(e,t,n)=>h(5+e*(1.9-.077*n),110+t*(1.9-.077*n),n-6.5);for(let e of[-1,1])for(let t of[-1,1]){d.tube(y(e,t,0),y(e,t,22),.085,m,.046);for(let n=0;n<21;n+=3)d.tube(y(e,t,n),y(-e,t,n+3),.038,m),d.tube(y(e,t,n),y(e,-t,n+3),.038,m)}for(let e of[10,13,16]){d.tube(h(1,110,e),h(9,110,e),.09,m);for(let t of[1,9]){d.tube(h(t,110,e),h(5,110,e-1.6),.056,m);for(let n=-12;n<12;n++){let r=n=>h(t+n*7,110+n*2,e-2.8+n*n*.019);d.tube(r(n),r(n+1),.018,m)}}}let b=127,x=()=>(b=b*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<165;e++){let t=-38+x()*224,n=x()<.52?-19-x()*45:(t<60?64:44)+x()*44,r=_(n,t).y,i=4+x()*8;if(e%4==0){let a=3.5+x()*3;d.tube(h(n,t,r-1),h(n,t,r+i),a,e%2?0xe7d2ab:0xd1ad8c,a,4),d.tube(h(n,t,r+i),h(n,t,r+i+1.6),a+.4,0xa04d37,.4,4)}else{d.tube(h(n,t,r-1),h(n,t,r+i),.29,5849908,.13);for(let e=0;e<7;e++){let a=e*2.4,o=x()*2.9,s=n+o*Math.cos(a),c=t+o*Math.sin(a),l=r+i+x()*1.2;d.tube(h(n,t,r+i-2),h(s,c,l),.095,5849908,.05),d.tube(h(s,c,l-.9),h(s,c,l+.5),1.2,3754789,1.95),d.tube(h(s,c,l+.5),h(s,c,l+1.4),1.95,5268276,.75)}}}for(let e=0;e<320;e++){let t=-16+x()*188,n=g(-10+x()*1.25,t,-.24),r=n.clone();r.y+=.36+x()*.65,d.tube(n,r,.55+x()*.9,e%2?6843193:5265445,.29+x()*.53,7)}for(let e of[-1.95,1.95])d.tube(g(e,-4),g(e,-4,1.1),.06,2368802),d.tube(g(e,-4,.79),g(e,-4,.9),.064,0xffcb29);for(let e=136;e<174;e+=6){let t=g(-3.55,e,1.1),n=s.heading(e),r=(e,r,i=0)=>t.clone().add(new f(Math.cos(n)*e-Math.sin(n)*i,r,Math.sin(n)*e+Math.cos(n)*i));d.tube(r(0,-1.45),r(0,.27),.05,m),d.quad(r(-.51,-.42),r(.51,-.42),r(.51,.42),r(-.51,.42),2237730);for(let e of[-1,1])d.quad(r(-.31,e*.32,.02),r(-.04,e*.32,.02),r(.34,0,.02),r(.06,0,.02),0xffcf14)}c.add(d.mesh(new o({vertexColors:!0,side:2})))}export{c as dirt,l as surroundings};