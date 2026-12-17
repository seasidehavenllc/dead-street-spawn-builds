import"./rolldown-runtime-DJQ7bB_9.js";import{t as e}from"./box-CQx4i3ct.js";function step(e,t){e.granules.age+=t,e.granules.age>=20&&destroy(e)}var t={age:`f32`,seed:`u16`},n=14,r=`none`,i=[.25,1],instances=e=>Math.round(6200*Math.sqrt(Math.min(1,e))),a=`
struct VertexOutput {at:vec3f, dye:vec3f}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 var c:VertexOutput;
 let t=granules_age(k);
 if(t<=0.){c.at=vec3f(0.);return c;}
 let r=hash(i,388u+u32(granules_seed(k)));let b=hash(i,1632u);let g=hash(i,999u);
 let center=toWorld(vec3f(0.),k)+vec3f(0.,0.,.7*(r.y-.5));
 let angle=r.x*6.283185;
 let dir=vec2f(cos(angle),sin(angle));
 let speed=.24+3.65*b.x*b.x;
 let vy=.36+3.6*r.z*r.z;
 let y0=clamp(center.y+.32*(g.z-.5),.03,.49);
 let tick=max(0.,t-.07*g.y);
 let land=(vy+sqrt(vy*vy+27.*y0))/13.5;
 let rebound=min(.3,.4*land);
 let bounce=clamp(tick-land,0.,rebound);
 let size=(.016+.024*g.w);
 let height=select(y0+tick*(vy-6.75*tick),6.75*bounce*(rebound-bounce),tick>land);
 let radius=.22*sqrt(g.x)+speed*(min(tick,land)+.53*bounce+.12*clamp(tick-land-rebound,0.,.22));
 let xz=center.xz+dir*radius;
 let spin=24.*(b.z-.5)*min(tick,land+rebound);
 let part=vec3f(v.at.x*cos(spin)-v.at.y*sin(spin),v.at.y*cos(spin)+v.at.x*sin(spin),v.at.z);
 c.at=vec3f(xz.x,.022+size*.64+height,xz.y)+part*size;
 c.dye=select(vec3f(.12,.166,.193),vec3f(.56,.671,.666),r.w>.47);
 if(b.w>.90){c.dye=vec3f(.44,.215,.091);}
 if(b.w<.14){c.dye=vec3f(.043,.058,.069);}
 return c;
}
fn fragment(c:VertexOutput)->vec4f{return vec4f(c.dye*(.72+.43*c.normal.y+.16*c.normal.x),1.);}`;export{n as bounds,i as detailRange,instances,e as mesh,r as pointerEvents,t as schema,a as shader,step};