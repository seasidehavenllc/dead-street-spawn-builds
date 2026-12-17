import{t as e}from"./box-CQx4i3ct.js";var t=`bool`,n=440,r=32,i=`none`,a=`
struct VertexOutput {at:vec3f, debris:vec3f}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 var c:VertexOutput;
 let r=hash(i,788u);let b=hash(i,4938u);let age=sparring_eruption(k);
 var base=vec3f(2.78,.012,select(select(-132.15,-326.5,sparring_fair(k)>0.),select(-522.5,-718.5,sparring_dock(k)>0.),sparring_snow(k)+sparring_dock(k)>0.));if(sparring_whiteout(k)>0.){base.z=-2874.5;}if(sparring_lunar(k)>0.){base.z=select(-914.5,-2678.5,sparring_violet(k)>0.);}if(sparring_forge(k)>0.){base.z=-1110.5;}if(sparring_arena(k)>0.){base.z=select(-1306.5,-2286.5,sparring_rematch(k)>0.);}if(sparring_repeatIce(k)>0.){base.z=-2090.5;}if(sparring_pirate(k)>0.){base.z=-1894.5;}if(sparring_rail(k)>0.){base.z=-1698.5;}if(sparring_bayou(k)>0.){base.z=-1502.5;}if(sparring_fogCity(k)>0.){base.z=-2479.63;}let a=6.283*r.x;
 let dir=vec3f(cos(a),0.,sin(a));var col=vec3f(.054,.059,.066)*(.5+1.7*b.y);
 if(i<100u){
  let lane=i/10u;let n=f32(i%10u);let phi=f32(lane)*.628+r.y*.21;
  let path=vec3f(cos(phi),0.,sin(phi));let crossway=vec3f(-path.z,0.,path.x);
  let seg=(n+.5)*.329;
  c.at=base+path*(seg+.48*v.at.x)+crossway*((b.z-.5)*.1+v.at.z*(.14-.011*n))+vec3f(0.,.004*v.at.y-select(4.,0.,age>.06+.038*n),0.);
  col=vec3f(.005,.004,.006);
 }else if(i<180u){
  let dist=f32((i-100u)%10u)-4.5;let row=floor(f32(i-100u)/10.)-3.5;
  let radius=length(vec2f(dist,row));
  c.at=base+vec3f(dist*.32,.01,row*.34)+v.at*vec3f(.322,.016,.342);
  if(radius>4.35+b.z||age<.54+.105*radius){c.at.y-=5.;}
  col=vec3f(.018,.012,.011)*(.22+b.x*.55+radius*.16);
 }else{
  let early=i<245u;let t=age-select(.96,.51,early)-.18*b.x;
  let big=i>=245u&&i<300u;let scale=select(.042+.135*r.z,.28+.36*r.z,big);
  let speed=select(2.8+6.*r.w,4.+5.*r.w,big);let life=speed/6.8;
  let phase=clamp(t/life,0.,1.);let spin=b.z*6.28+phase*11.;let tilt=sin(phase*3.14159)*(4.+r.w*4.)+b.x*.44;
  let raw=v.at*scale*vec3f(1.,.36+.44*b.w,.81);
  let up=raw.y*cos(tilt)-raw.z*sin(tilt);let outZ=raw.z*cos(tilt)+raw.y*sin(tilt);
  let off=vec3f(raw.x*cos(spin)-outZ*sin(spin),up,raw.x*sin(spin)+outZ*cos(spin));
  let origin=base+select(vec3f(0.),vec3f(-.8,0.,1.2),early);
  let fly=phase*(1.+r.y*select(5.6,1.7,big));
  c.at=origin+dir*(.35+fly)+off+vec3f(0.,max(0.,t*(speed-6.8*t))+scale*.17,0.);
  if(t<0.){c.at.y-=6.;}
  if(i%13u==0u){col=vec3f(.62,.32,.035);}else if(i%4u==0u){col=vec3f(.18,.13,.096);}
 }
 if(sparring_snow(k)>0.&&i>=100u){col=mix(vec3f(.09,.29,.46),vec3f(.82,.96,1.),b.z);}
 c.debris=col;return c;
}
fn fragment(c:VertexOutput)->Lit{return Lit(c.debris,c.at,c.normal,.93,0.,vec3f());}`;export{r as bounds,n as instances,e as mesh,i as pointerEvents,t as schema,a as shader};