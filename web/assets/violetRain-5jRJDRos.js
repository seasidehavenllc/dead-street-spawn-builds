var e=`bool`,t=6,n=432,r=`none`,i=[.25,1],a=`
struct VertexOutput{at:vec3f, heat:f32}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 var c:VertexOutput;let a=camera.at;let t=camera.time;
 let j=i/12u;let n=f32(i%12u);let r=hash(j,781u);let age=t*(.23+.38*r.y)+r.z;
 let h=hash(j,u32(floor(age)));let phase=fract(age);
 let mid=phase-(n+.5)*.008;let u=mid-v.at.x*.008;let size=.07+.13*r.w;
 let x=-14.-h.y*19.;let y=12.-u*15.;let z=a.z+(h.x-.5)*48.+(u-.65)*19.;
 let live=a.z<= -2506.&&a.z> -2702.&&mid>0.&&mid<.8&&a.z+(h.x-.5)*48.+(mid-.65)*19.< -2506.&&f32(j)<36.*camera.detail;
 let width=size*(1.-n/12.)*select(1.,1.9,n<1.);
 c.at=select(vec3f(x,0.,a.z),vec3f(x,y,z)+vec3f(0.,1.,.79)*width*v.at.y,live);
 c.heat=1.-n/12.;return c;
}
fn fragment(c:VertexOutput)->vec4f{let b=c.heat;return vec4f(mix(vec3f(.14,.037,.32),vec3f(1.28,.34,3.),b*b)+vec3f(1.3,1.5,1.)*step(.98,b),1.);}`;export{i as detailRange,n as instances,r as pointerEvents,e as schema,a as shader,t as vertexCount};