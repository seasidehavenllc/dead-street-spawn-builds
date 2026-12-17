import"./rolldown-runtime-DJQ7bB_9.js";var e=`bool`,t=5;function mesh(e){for(let t of[-1,1])for(let n=0;n<2;n++){let r=n?.06:-.062,i=t*(n?.13:.09);for(let[t,n]of[[0,0],[i*.38,r*1.36],[i,r],[0,0],[i,r],[i*.91,-r*.15]])e.vertex(t,n,0)}}var n=`
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let t=camera.time+at_z(k)*31.;let p=v.at;let a=sin(t*31.)*1.06;
 var out:VertexOutput;out.at=toWorld(vec3f(p.x*cos(a),p.y*.64+abs(p.x)*sin(a),p.y*.8),k)+vec3f(.42*sin(t*1.48),.2*sin(t*3.)+.062*sin(t*7.),1.26*cos(t*1.61));return out;
}
fn fragment(c:VertexOutput)->vec4f{return vec4f(tint(c.thing),1.);}`;export{t as bounds,mesh,e as schema,n as shader};