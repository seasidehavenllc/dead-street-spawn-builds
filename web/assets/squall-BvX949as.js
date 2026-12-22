import"./rolldown-runtime-DBHOpjJR.js";import{r as e}from"./sound-bcw72X68.js";var t=`bool`,n=6,r=4300,i=`none`,a=[.25,1],o,s=-1;function step(t,n){if(!mainCamera)return;let r=mainCamera.at.z;if(!(r<=-2114&&r>-2310)){o&&=(o.stop(.5),null),s=-1;return}o||=e(`cdn/sfx-steady-night-rain-hitting-wet-pavement-loop.mp3`,void 0,{loop:!0,gain:.24});let i=time.now%3600,a=Math.floor((i-.6)/17);o.gain=.29*Math.min(1,Math.max(0,1.28+1.68*Math.cos(i*.18479957))),a!==s&&s>=0&&e(`cdn/sfx-distant-rolling-thunder-rumble.mp3`,void 0,{gain:.43}),s=a}var c=`
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 var c:VertexOutput;let t=camera.time;let h=hash(i,3241u);let a=camera.at;
 let p=vec3f(a.x-9.,a.y,a.z);let box=vec3f(38.,14.,34.);
 let pos=p+(fract(h.xyz+vec3f(.3,-13.,2.7)*t/box-p/box)-.5)*box;
 if(i<48u){let j=f32(i%24u);let f=floor(t/17.);let branch=select(0.,1.,i>=24u);let zig=sin(j*2.6+f)*.42+sin(j*1.13)*.55+branch*j*.28;let next=sin((j+1.)*2.6+f)*.42+sin((j+1.)*1.13)*.55+branch*(j+1.)*.28;let u=v.at.y+.5;let point=vec3f(-7.,.72*(j+u)+branch*3.,a.z+sin(f*7.)*5.+mix(zig,next,u));let live=a.z<= -2114.&&a.z> -2310.&&fract(t/17.)<.018;c.at=point+camera.right*v.at.x*select(0.,.103-.058*branch,live);return c;}
 var d=vec3f(.0,-.31,.065)*v.at.y+camera.right*.017*v.at.x;
 if(pos.y<.17){d=vec3f(v.at.x*.048,v.at.y*.04,0.);}
 let visible=a.z<= -2114.&&a.z> -2310.&&pos.y>0.&&distance(pos,a)>4.&&pos.z< -2117.&&f32(i)<4300.*camera.detail*clamp(1.28+1.68*cos(t*.18479957),0.,1.)&&!(pos.x< -8.&&pos.x> -12.&&pos.y<3.8);
 c.at=pos+d*select(0.,1.,visible);return c;
}
fn fragment(c:VertexOutput)->vec4f{return select(vec4f(.42,.62,.83,1.),vec4f(2.,3.,4.,1.),c.instanceIndex<48u);}`;export{a as detailRange,r as instances,i as pointerEvents,t as schema,c as shader,step,n as vertexCount};