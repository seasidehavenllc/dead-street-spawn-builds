import{t as e}from"./box-6xYW6mbE.js";var t={born:`time`},n=23,r=4,i=`none`,a=`
struct VertexOutput {at:vec3f, soil:vec3f}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 var c:VertexOutput;let r=hash(i,714u);let age=max(0.,camera.time-graveSoil_born(k)-r.y*.38);let s=age*(.8+r.z);
 let pos=vec3f(cos(6.28*r.x)*s,age*(2.4+r.w*2.-6.*age),sin(6.28*r.x)*s);
 c.at=toWorld(pos+v.at*(.035+r.w*.085),k);c.soil=vec3f(.108,.057,.023)*(.4+r.z);return c;
}
fn fragment(c:VertexOutput)->Lit{return Lit(c.soil,c.at,c.normal,.9,0.,vec3f());}`;export{r as bounds,n as instances,e as mesh,i as pointerEvents,t as schema,a as shader};