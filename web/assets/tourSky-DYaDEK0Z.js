import"./rolldown-runtime-DBHOpjJR.js";import{r as e}from"./sound-bcw72X68.js";import{s as t}from"./tour-CZiw4ZVN.js";var n=`bool`,r=6,i=3e3,a=`none`,o=[.25,1],s,c=-1,l=-1;function step(n,r){let i=-1;for(let e of having(`streetSave`,`player`))e.player===me&&e.streetSave.stage>=16&&(i=t(e.streetSave.stage));c!==i&&(c=i,s&&s.stop(.5),i>=0&&(s=e([4,7,8].includes(i)?`cdn/sfx-steady-night-rain-hitting-wet-pavement-loop.mp3`:`cdn/sfx-blustery-winter-wind-snow-gusts-loop.mp3`,void 0,{gain:.19,loop:!0})));let a=Math.floor((time.now-.4)/13);i===8&&l>=0&&a!==l&&e(`cdn/sfx-distant-rolling-thunder-rumble.mp3`,void 0,{gain:.37}),l=a}var u=`
struct VertexOutput{at:vec3f, tintRain:vec3f}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 var c:VertexOutput;let a=camera.at;let t=camera.time;let h=hash(i,857u);let p=eye_own(mainCamera.thing);
 let level=max(0.,streetSave_stage(p)-16.);let w=u32(level+floor(level/10.)*3.)%10u;
 let rain=w==4u||w==7u||w==8u||w==0u;let spark=w==3u||w==2u;
 let drift=vec3f(.48*sin(t*.46),select(-1.2,-12.,rain),2.+sin(t*.83)*.95);
 let pos=a+fract(h.xyz+(drift*t-a)/vec3f(34.,15.,30.))*vec3f(34.,15.,30.)-vec3f(22.,7.5,15.);
 let live=has(p)&&streetSave_stage(p)>=16.&&pos.y>.02&&distance(pos,a)>4.&&f32(i)<camera.detail*select(2970.,980.,spark||w==1u||w==5u)&&!(pos.x< -8.&&pos.x> -12.&&pos.y<3.5);
 let size=select(.022+.036*h.w,.014,rain);let side=camera.right*size*v.at.x+(camera.up+camera.right*select(.23,1.,w==2u))*v.at.y*select(size,.26,rain||w==2u);
 c.at=pos+select(vec3f(0.),side,live);c.tintRain=array<vec3f,10>(vec3f(.7,.9,1.),vec3f(.45,.66,.73),vec3f(1.5,.55,2.),vec3f(2.,.48,.04),vec3f(.34,.53,.78),vec3f(.52,1.,.32),vec3f(.9,.94,1.),vec3f(1.,.69,.31),vec3f(.52,.64,.88),vec3f(.76,.42,.16))[w];return c;
}
fn fragment(c:VertexOutput)->vec4f{return vec4f(c.tintRain,1.);}`;export{o as detailRange,i as instances,a as pointerEvents,n as schema,u as shader,step,r as vertexCount};