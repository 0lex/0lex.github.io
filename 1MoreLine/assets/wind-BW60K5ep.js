var e=`position.y*position.y`,t=`position.x*4.`,n={windClock:{value:0}};function r(r,i,a){Object.assign(r.uniforms,n),r.vertexShader=`uniform float windClock;
`+r.vertexShader.replace(`#include <begin_vertex>`,`
    #include <begin_vertex>
    #ifdef USE_INSTANCING
    {
      vec3 root=instanceMatrix[3].xyz;
      float front=dot(root.xz,vec2(.11,.17))-windClock*1.15;
      float gust=.45+.55*smoothstep(-.35,.95,sin(front)+.45*sin(front*2.3+1.7));
      float own=root.x*3.7+root.y*2.9+root.z*5.1;
      float bend=${e};
      transformed.z+=bend*gust*(${i.toFixed(4)}*(.55+sin(windClock*2.1+own*.35))
        +${a.toFixed(4)}*sin(windClock*9.+own+${t}));
      transformed.x+=bend*gust*${(i*.5).toFixed(4)}*sin(windClock*1.6+own*.6);
    }
    #endif
  `)}export{r as i,t as n,e as r,n as t};