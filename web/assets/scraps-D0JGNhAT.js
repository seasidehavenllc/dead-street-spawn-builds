var e=`bool`,t=[9,6,36],n=11,r=6,i=`
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 let r=hash(i,17u);let t=camera.time*(.7+.58*r.y)+r.x*122.;let u=fract(t*.042);let sway=sin(t*2.1);let lift=pow(max(0.,sway),2.);
 let q=quad(v.vertexIndex);let spin=t*3.;let p=vec3f(q.x*.14, .16*q.y*cos(spin)+.22*q.x*sin(spin), .16*q.y*sin(spin)-.22*q.x*cos(spin));
 var o:VertexOutput;o.at=toWorld(p*min(1.,min(u,1.-u)*14.),k)+vec3f(-3.*r.z+.44*cos(t),.17+lift*(.47+1.06*r.w),12.-u*24.);return o;
}
fn fragment(c:VertexOutput)->vec4f{return hazed(vec3f(.33,.274,.19)*(.63+.34*abs(c.normal.x)),c.at);}`;export{t as bounds,n as instances,e as schema,i as shader,r as vertexCount};