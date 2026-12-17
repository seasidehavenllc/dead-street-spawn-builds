import{t as e}from"./box-CQx4i3ct.js";var t={born:`time`,lock:`bool`},n=88,r=9,i=`none`,a=`
struct VertexOutput {at:vec3f, iceCol:vec3f}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 var c:VertexOutput;let r=hash(i,815u);let t=max(0.,camera.time-iceBreak_born(k));let root=iceBreak_lock(k)>0.&&i<28u;
 let h=select(.09+.12*r.w,(.38+r.y*.86)*smoothstep(0.,.19,t)*(1.-smoothstep(1.83,2.17,t)),root);
 let d=select(t*(2.+r.z*4.),.54+.35*r.w,root);let a=6.283*r.x;
 let y=select(t*(2.8+4.*r.w-10.*t),.36*h,root);
 c.at=toWorld(vec3f(cos(a)*d,y,sin(a)*d)+v.at*vec3f(min(.22,h),h,min(.22,h)),k);
 c.iceCol=mix(vec3f(.064,.31,.54),vec3f(.88,.98,1.),r.z);return c;
}
fn fragment(c:VertexOutput)->Lit{return Lit(c.iceCol,c.at,c.normal,.25,0.,c.iceCol*.24);}`;export{r as bounds,n as instances,e as mesh,i as pointerEvents,t as schema,a as shader};