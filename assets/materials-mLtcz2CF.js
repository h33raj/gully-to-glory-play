import{a as g,g as f,ax as x,ay as y,aj as b,o as M,az as z}from"./three.core-BFw1fUJ9.js";const S={asphalt:{mean:[.0786,.0775,.0692],roughness:.77},paving:{mean:[.1723,.1423,.1092],roughness:.862},dry:{mean:[.187,.1534,.0907],roughness:.822},brick:{mean:[.1175,.0732,.0608],roughness:.532},tin:{mean:[.4021,.4494,.4264],roughness:.704},grass:{mean:[.2301,.1704,.0775],roughness:.685},bark:{mean:[.0819,.0676,.0418],roughness:.902},mud:{mean:[.106,.0806,.0506],roughness:.828},concrete:{mean:[.0758,.059,.0441],roughness:.771},cracked:{mean:[.1821,.1381,.0948],roughness:.738}},_={morning:{sunU:.6006,sunElevation:19.9,horizon:[.5691,.6334,.7373],rows:.5078125},day:{sunU:.5957,sunElevation:46.9,horizon:[.3157,.3319,.3954],rows:.5078125},golden:{sunU:.6001,sunElevation:19.2,horizon:[.5169,.5579,.6359],rows:.5078125},dusk:{sunU:.605,sunElevation:11.1,horizon:[.2751,.2324,.3163],rows:.5078125}},m={surfaces:S,skies:_},F="/gully-to-glory-play/textures/world/",p=new Map;function v(e,o,s=!0,r){const u=p.get(e);if(u)return u;const a=document.createElement("canvas");a.width=a.height=1;const c=a.getContext("2d");c.fillStyle=`rgba(${o[0]},${o[1]},${o[2]},${o[3]})`,c.fillRect(0,0,1,1);const n=new y(a);return n.wrapS=n.wrapT=b,n.anisotropy=8,s&&(n.colorSpace=M),n.needsUpdate=!0,p.set(e,n),new z().load(`${F}${e}.webp`,i=>{n.dispose(),n.image=i,n.needsUpdate=!0,n.userData.loaded=!0,r==null||r()},void 0,()=>console.warn(`Texture ${e} did not load`)),n}const l=e=>Math.round((e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055)*255);function d(e){const[o,s,r]=m.surfaces[e].mean;return{map:v(e,[l(o),l(s),l(r),1]),normal:v(`${e}_n`,[128,128,255,1],!1)}}function W(){["asphalt","paving","concrete","brick","cracked","dry","grass","mud"].forEach(d)}function k(e,{scale:o=.35,tint:s=0,bump:r=.8,grime:u=0,mow:a=0,...c}={}){const n=new g({roughness:m.surfaces[e].roughness,...c}),{map:i,normal:h}=d(e),w=new f(...m.surfaces[e].mean);return n.onBeforeCompile=t=>{Object.assign(t.uniforms,{uPhoto:{value:i},uPhotoN:{value:h},uMean:{value:w},uMow:{value:a},uFinish:{value:new x(o,s,r,u)}}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <project_vertex>",`#include <project_vertex>
        vec4 wpos = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          wpos = instanceMatrix * wpos;
        #endif
        vWp = (modelMatrix * wpos).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vWp;
        uniform sampler2D uPhoto, uPhotoN; uniform vec3 uMean; uniform vec4 uFinish; uniform float uMow;
        vec2 wuv; vec3 wT, wB;`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 an = abs(normalize(cross(dFdx(vWp), dFdy(vWp)))); // the true face, even where shading is smoothed
        if (an.y > an.x && an.y > an.z) { wuv = vec2(vWp.x, -vWp.z); wT = vec3(1, 0, 0); wB = vec3(0, 0, -1); }
        else if (an.x > an.z) { wuv = vWp.zy; wT = vec3(0, 0, 1); wB = vec3(0, 1, 0); }
        else { wuv = vWp.xy; wT = vec3(1, 0, 0); wB = vec3(0, 1, 0); }
        wuv *= uFinish.x;
        vec3 px = texture2D(uPhoto, wuv).rgb;
        // The same picture seen much larger hides the repeat
        float wide = dot(texture2D(uPhoto, wuv * 0.137 + 0.31).rgb, vec3(0.3333)) / dot(uMean, vec3(0.3333));
        vec3 grain = uFinish.y > 0.0 ? mix(vec3(1.0), vec3(dot(px / uMean, vec3(0.3333))), uFinish.y) : px;
        diffuseColor.rgb *= grain * mix(1.0, clamp(wide, 0.5, 1.6), uFinish.y > 0.0 ? 0.35 * uFinish.y + 0.1 : 0.4);
        if (uMow > 0.0) {
          float lane = sin(vWp.z * 3.14159 / uMow);
          diffuseColor.rgb *= 1.0 + 0.13 * lane / (abs(lane) + 0.08);
        }
        if (uFinish.w > 0.0 && an.y < 0.6) {
          float streak = dot(texture2D(uPhoto, vec2(wuv.x * 0.9, wuv.y * 0.07)).rgb, vec3(0.3333)) / dot(uMean, vec3(0.3333));
          float low = smoothstep(1.7, 0.0, vWp.y + (streak - 1.0) * 0.8);
          diffuseColor.rgb *= mix(1.0, clamp(streak, 0.45, 1.25), uFinish.w * 0.6) * mix(vec3(1.0), vec3(0.62, 0.54, 0.45), low * uFinish.w);
        }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        vec3 bumpN = texture2D(uPhotoN, wuv).xyz * 2.0 - 1.0;
        normal = normalize(normal + mat3(viewMatrix) * (wT * bumpN.x + wB * bumpN.y) * uFinish.z);`)},n.customProgramCacheKey=()=>"covered",n}const P=Object.freeze(Object.defineProperty({__proto__:null,covered:k,photo:v,preloadWorld:W,surface:d},Symbol.toStringTag,{value:"Module"}));export{k as c,P as m,v as p,d as s,m as w};
