import"./rolldown-runtime-DBHOpjJR.js";import{t as e}from"./box-6xYW6mbE.js";var t={age:`f32`,cut:`u16`,side:`i8`,large:`bool`},n=624,r=8,i=`none`;function step(e,t){e.flecks.age+=t}var a=`
struct VertexOutput{at:vec3f,col:vec3f}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 var c:VertexOutput;let r=hash(i,183u);let t=flecks_age(k);let cut=flecks_cut(k);
 let bulk=i>=144u && cut>0.;let big=flecks_large(k)>.5;
 let scale=select(.84,1.5,big);
 let base=toWorld(vec3f(0.),k);
 let vy=(r.y-.5)*3.4*scale+1.36;
 let land=(vy+sqrt(vy*vy+24.*max(0.,base.y-.021)))/12.;
 let fall=min(land,t);
 var p=base+vec3f((r.x-.5)*2.1*scale,vy-6.*fall,(r.z-.5)*1.9*scale)*fall;
 var size=(.002+.005*r.w);
 c.col=vec3f(.19+.39*r.y,.003,.012);
 if(bulk){
  let small=cut>=16. && cut<64.;let unit=select(.009,.0026,small);
  let j=i-144u;
  let h=f32(j/20u)-11.5;
  let ring=f32(j%20u)*.314159;
  let width=select(4.3,2.1,small)+.55*sin(h*.31);
  let x=round(cos(ring)*width);let z=round(sin(ring)*width);
  let a=min(1.,t*2.8)*1.57;
  let scatter=smoothstep(.10,.47,t);
  p=base+vec3f(flecks_side(k)*min(.46,t)*.96,t*(1.3-6.*t),-.38*min(t,.5));
  p+=unit*vec3f(x*cos(a)+h*sin(a),h*cos(a)-x*sin(a),z);
  p+=scatter*(r.xyz-.5)*select(.41,.075,small);
  p.y=max(.021+unit*(.5+floor(2.*r.w)),p.y);
  size=unit;
  if(h<8.){c.col=select(vec3f(.12,.163,.17),vec3f(.46,.55,.53),r.z>.51);}
 }
 if(!bulk && i>=144u && (!big||i>=288u)){size=0.;}
 p.y=max(.021+size*.5,p.y);
 let shape=select(vec3f(1.),vec3f(1.43,.14,1.43),!bulk && t>=land);if(!bulk && t>=land){p.y=.021;}
 c.at=p+v.at*shape*size*(1.-smoothstep(1.14,1.61,t));return c;
}
fn fragment(c:VertexOutput)->vec4f{return vec4f(c.col*(.73+.26*c.normal.y),1.);}`;export{r as bounds,n as instances,e as mesh,i as pointerEvents,t as schema,a as shader,step};