import"./rolldown-runtime-DJQ7bB_9.js";import{t as e}from"./box-CQx4i3ct.js";var t=`bool`,n=[32,10,30],r=`none`,i=[.25,1],instances=e=>Math.round(156*Math.min(1,e)),a=`
struct VertexOutput {at:vec3f, glow:f32}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 var c:VertexOutput;
 let seed=u32(abs(at_z(k)));let a=hash(i,seed);let b=hash(i,seed+55u);
 let t=camera.time*(.6+.73*b.y)+a.z*62.8;
 let phase=fract(t*.24+b.z);
 let pulse=smoothstep(.12,.32,phase)*(1.-smoothstep(.6,.82,phase))*(.86+.14*sin(t*7.));
 let bank=select(-5.1-a.x*6.3,5.7+a.x*1.8,b.x<.24);
 let p=vec3f(bank,.44+a.y*2.6,(a.w-.5)*24.);
 let drift=vec3f(.76*cos(.83*t),.28*sin(1.6*t)+.13*cos(2.9*t),1.13*sin(t)+.36*cos(t*1.65));
 c.at=toWorld(p+drift+v.at*((.027+.024*b.w)*sqrt(pulse)),k);c.glow=pulse;return c;
}
fn fragment(c:VertexOutput)->vec4f{return vec4f(vec3f(2.1,3.3,.135)*c.glow,1.);}`;export{n as bounds,i as detailRange,instances,e as mesh,r as pointerEvents,t as schema,a as shader};