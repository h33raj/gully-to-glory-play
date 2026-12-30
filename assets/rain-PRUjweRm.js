import{j as m,l as s,v as c,u as v,g as f}from"./three.core-ClpkD48e.js";function A(l){const i=new Float32Array(8400),r=new Float32Array(1400*2);for(let e=0;e<1400;e++){const n=[Math.random(),Math.random(),Math.random()];i.set([...n,...n],e*6),r[e*2+1]=1}const o=new m;o.setAttribute("position",new s(i,3)),o.setAttribute("aEnd",new s(r,1));const t={uTime:{value:0},uAt:{value:new f},uAmount:{value:0}},a=new c(o,new v({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`attribute float aEnd; uniform float uTime; uniform vec3 uAt;
        void main() {
          vec3 size = vec3(44.0, 18.0, 44.0);
          vec3 p = position * size;
          p.y -= uTime * 24.0;
          p = mod(p - uAt + size * 0.5, size) - size * 0.5 + uAt;
          p += vec3(0.05, 0.55, 0.0) * aEnd;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
        }`,fragmentShader:"uniform float uAmount; void main() { gl_FragColor = vec4(0.78, 0.86, 0.95, 0.62 * uAmount); }"}));return a.frustumCulled=!1,a.visible=!1,l.add(a),{update(e,n,u){a.visible=u>.01,t.uTime.value=e%600,t.uAt.value.copy(n),t.uAmount.value=u}}}export{A as c};
