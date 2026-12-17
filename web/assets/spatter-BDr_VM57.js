import"./rolldown-runtime-DJQ7bB_9.js";import{t as e}from"./box-CQx4i3ct.js";var t={born:`time`,seed:`u16`,dx:`f32`,dz:`f32`,age:`f32`},n=6,r=`none`,i=[.25,1],instances=e=>Math.round(46+42*Math.min(e,1));function step(e,t){let n=e.spatter;(n.age<1.2||time.now-n.born>41)&&(n.age=time.now-n.born)}var a=`
struct VertexOutput {at:vec3f, red:vec3f}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 var c:VertexOutput;
 let seed=u32(spatter_seed(k));let r=hash(i,seed);let b=hash(i,seed+73u);
 let base=toWorld(vec3f(0.),k);let age=spatter_age(k);
 let dir=vec2f(spatter_dx(k),spatter_dz(k));let across=vec2f(-dir.y,dir.x);
 let a=r.x*6.283185;let wide=select(.19,.81,i>=34u);
 let offset=dir*(.28+cos(a)*wide*sqrt(r.y)*1.36)+across*(sin(a)*wide*sqrt(r.y)*.76);
 let dest=round((base.xz+offset)*25.)*.04;
 let edge=abs(dest.x);let floorY=select(select(.009,.051,edge>7.6),select(.154,.174,edge<5.),edge>4.75 && edge<=7.6)+b.x*.004;
 let vy=2.9*b.y-.96;let land=(vy+sqrt(vy*vy+26.*max(.01,base.y-floorY)))/13.;
 let t=min(land,age);let u=t/land;let flat=smoothstep(.96,1.,u);
 let xz=mix(base.xz,dest,u*(1.6-.6*u))+sin(u*3.14159)*(b.xz-.5)*.37;
 let y=mix(base.y+t*(vy-6.5*t),floorY,flat);
 let size=.011+.025*r.w;
 let w=select(.041+.018*r.z,.014+.027*r.z,i>=34u);
 let shape=mix(vec3f(size),vec3f(w,.007,w),flat)*(1.-smoothstep(41.,44.95,age));
 c.at=vec3f(xz.x,y,xz.y)+v.at*shape;
 c.red=vec3f(mix(.49+.49*b.w,.16+.22*r.w,flat),.002,.009);
 return c;
}
fn fragment(c:VertexOutput)->vec4f{return vec4f(c.red*(.72+.28*c.normal.y+.12*c.normal.x),1.);}`;export{n as bounds,i as detailRange,instances,e as mesh,r as pointerEvents,t as schema,a as shader,step};