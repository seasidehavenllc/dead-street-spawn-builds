import{t as e}from"./box-CQx4i3ct.js";var t={born:`time`},n=68,r=7,i=`none`,a=`
struct VertexOutput {at:vec3f, soil:vec3f}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 var c:VertexOutput;let r=hash(i,714u);let age=max(0.,camera.time-slamDust_born(k)-r.y*.06);let s=age*(1.3+r.z*2.7);
 let pos=vec3f(cos(6.28*r.x)*s,age*(2.9+r.w*3.-8.*age),sin(6.28*r.x)*s);
 c.at=toWorld(pos+v.at*(.035+r.w*.085),k);c.soil=vec3f(.089,.081,.082)*(.4+r.z);return c;
}
fn fragment(c:VertexOutput)->Lit{return Lit(c.soil,c.at,c.normal,.9,0.,vec3f());}`;export{r as bounds,n as instances,e as mesh,i as pointerEvents,t as schema,a as shader};