import{a as e,ct as t,rr as n}from"./three.core-jb_Nv5bH.js";import{i as r}from"./shadow-B0GUwzb7.js";var i=`position.y*position.y`,a=`position.x*4.`,o={windClock:{value:0}};function s(e,t,n){Object.assign(e.uniforms,o),e.vertexShader=`uniform float windClock;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
    #include <begin_vertex>
    #ifdef USE_INSTANCING
    {
      vec3 root=instanceMatrix[3].xyz;
      float front=dot(root.xz,vec2(.11,.17))-windClock*1.15;
      float gust=.45+.55*smoothstep(-.35,.95,sin(front)+.45*sin(front*2.3+1.7));
      float own=root.x*3.7+root.y*2.9+root.z*5.1;
      float bend=${i};
      transformed.z+=bend*gust*(${t.toFixed(4)}*(.55+sin(windClock*2.1+own*.35))
        +${n.toFixed(4)}*sin(windClock*9.+own+${a}));
      transformed.x+=bend*gust*${(t*.5).toFixed(4)}*sin(windClock*1.6+own*.6);
    }
    #endif
  `)}function c(r,i,a,o=60){let s=new t().lookAt(r,new n,new n(0,1,0)).invert(),c=new n,l=new e;for(let e of a)l.expandByPoint(c.set(e.x,e.y,e.z).sub(i).applyMatrix4(s));let u=l.max.z+o,d=1.5;return{away:u,box:{left:l.min.x-d,right:l.max.x+d,bottom:l.min.y-d,top:l.max.y+d,near:.5,far:u-l.min.z+4}}}function l({left:e,right:t,top:n,bottom:r},i,a){let o=[i,a/i],s=([i,a])=>Math.max((t-e)/i,(n-r)/a);for(let e=i;a/e<=i;e/=2)s([e,a/e])<s(o)&&(o=[e,a/e]);return o}function u(e,t,n,i,a){let o=e.shadow.camera,s={at:e.position.clone(),way:r.clone(),shape:[i,a/i],box:{left:o.left,right:o.right,top:o.top,bottom:o.bottom,near:o.near,far:o.far}},u;return d=>{if(d&&t&&!u){let r=t.clone().normalize(),{away:o,box:s}=c(r,e.target.position,n());u={at:e.target.position.clone().addScaledVector(r,o),way:r,box:s,shape:l(s,i,a)}}let f=d&&u||s;return e.position.copy(f.at),e.updateMatrixWorld(),r.copy(f.way),Object.assign(o,f.box),o.updateProjectionMatrix(),f.shape}}export{i as a,a as i,u as n,s as o,o as r,c as t};