import"./rolldown-runtime-DJQ7bB_9.js";import{t as e}from"./box-CQx4i3ct.js";var t={comet:`bool`,burst:`u8`,born:`f32`,travel:`f32`,vector:`vec3f`,land:`bool`,eye:`vec3f`,bodyOffset:`vec3f`,fit:`vec3f`,who:`thing`},n=48,r=82,i=`none`,a=`
struct VertexOutput{at:vec3f,glow:vec3f}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 var c:VertexOutput;
 let age=streak_born(k);
 let d=streak_travel(k);
 let owner=streak_who(k);
 let original=toWorld(vec3f(0.),k);
 let endPoint=original+streak_vector(k);
 var start=original;
 if(has(owner)){
  if(eye_first(camera.thing)>.5 && same(eye_own(camera.thing),owner)){
   start=camera.at+mat3x3f(camera.right,camera.up,-camera.forward)*streak_eye(k);
  }else{
   let palm=sidearm_shown(owner)==8.;
   // Sample the same live chest pose, fit, crouch and breathing as the costume.
   let fit=streak_fit(k);
   let blend=smoothstep(0.,1.,sidearm_cross(owner));
   let side=1.-2.*blend;
   let bindPoint=vec3f(fit.x*side,fit.y,0.)/1.7-vec3f(0.,.5,0.);
   let shoulder=motionSkin(bindPoint,vec3f(0.,1.,0.),vec4u(3u),vec4f(1.,0.,0.,0.),owner).at*motionSize(owner)*1.7/size_y(owner);
   let shift=select(vec3f(-.025*side,.045,0.),vec3f(.037*side,.089,0.),palm);
   let tip=streak_bodyOffset(k)-vec3f(0.,0.,select(.242,fit.z+.025,palm));
   let squat=smoothstep(0.,1.,walk_bend(owner));
   let tilt=sidearm_pitch(owner);
   let posed=shoulder+shift+vec3f(tip.x,tip.y*cos(tilt)-tip.z*sin(tilt),tip.z*cos(tilt)+tip.y*sin(tilt))+vec3f(0.,-.375,.112)*squat;
   start=toWorld(posed*(size_y(owner)/1.7)/motionSize(owner),owner);
  }
 }
 let face=start;
 if(has(owner)&&eye_first(camera.thing)<.5){start+=rotate(vec3f(0.,0.,.018),owner);}
 let path=endPoint-start;
 let third=eye_first(camera.thing)<.5;
 let r=hash(i,723u);
 let dir=normalize(r.xyz-.5);
 let j=f32(i);
 var center=start;
 var scale=0.;
 c.glow=mix(vec3f(3.,.32,.016),vec3f(4.,2.8,.52),r.w);
 let count=streak_burst(k);
 if(streak_comet(k)>.5){
  // Chunky luminous arcade comet, stepping from the foreground into the scene.
  let u=saturate(age/d);
  let axis=normalize(path);
  let right=normalize(cross(axis,select(vec3f(0.,1.,0.),vec3f(1.,0.,0.),abs(axis.y)>.98)));
  let top=cross(right,axis);
  let basis=mat3x3f(right,top,axis);
  let trail=max(0.,j-23.);
  let phase=max(0.,u-trail*.014);
  let progress=phase*(.23+.77*phase);
  center=start+path*progress;
  let grow=smoothstep(0.,.37,phase);
  let unit=mix(.028,.119,grow);
  var local=vec3f(0.);
  if(i<20u){
   let row=f32(i/4u);
   let w=select(1.,.68,i>=16u);
   local=vec3f(f32(i%2u)-.5,f32((i/2u)%2u)-.5,0.)*w+vec3f(0.,0.,row-1.5);
   scale=unit*w;
   c.glow=select(vec3f(.055,.104,.15),vec3f(1.65,.285,.024),i<4u || i>=12u);
   if(i>=8u && i<12u){c.glow=vec3f(.86,.91,.84);}
  }else if(i<24u){
   let a=j*1.5707963;
   local=vec3f(cos(a)*1.18,sin(a)*1.18,-1.65);
   scale=unit*.85;c.glow=vec3f(.07,.48,.52);
  }else{
   local=vec3f(dir.xy*(.36+trail*.088),-2.45);
   scale=unit*mix(.84,.22,smoothstep(1.,6.,trail))*(1.-.54*trail/25.);
   c.glow=mix(vec3f(7.,1.55,.06),vec3f(.72,.74,.75)*(.74+.5*r.y),smoothstep(1.,8.,trail));
   if(trail>4.){local.x+=select(-1.,1.,r.z>.5)*(1.25+trail*.036);local.y-=1.26;}
   if(phase<=.004){scale=0.;}
  }
  c.at=select(center+basis*(local*unit+v.at*scale),endPoint,age>=d);
  return c;
 }else if(count>1. && i<16u){
  let t=saturate((age-.023)/(d-.023));
  let a=j*2.39996+count;
  let radial=sqrt(j/(count-1.));
  let axis=normalize(path);
  let across=normalize(cross(axis,vec3f(0.,1.,0.)));
  let fan=across*cos(a)+cross(across,axis)*sin(a);
  let radius=radial*(.012+min(.72,length(path)*.061)*t*t+.105*sin(3.14159*t));
  center=start+path*t*t+fan*radius;
  scale=select(0.,min(.032,.007+.004*length(path)*t*t),j<count && age<d);
  c.glow=mix(vec3f(5.,1.35,.035),vec3f(5.,4.,1.8),r.y);
 }else if(i<9u){
  let u=(age-.023-j*.0065)/(d-.023);
  center=start+path*saturate(u)*saturate(u);
  scale=select(0.,min(.032,.007+.004*length(path)*u*u)*(1.-.095*j),u>=0.&&age<d);
  c.glow=select(vec3f(3.,.68,.02),vec3f(5.,4.,1.8),i<2u);
 }else if(i>=32u && count<=1.){scale=0.;
 }else if(age<.052){
  let t=age/.052;
  center=face+dir*(.001+.009*t)*r.w+normalize(path)*(.001+t*.02);
  scale=select(.012,.032,third)*(1.-t);
 }else if(age>=d && streak_land(k)>.5){
  let t=age-d;
  center=start+path+vec3f(dir.xy,abs(dir.z))*(.045+t*(1.7+3.*r.w))+vec3f(0.,t*(.85-7.*t),.04);
  scale=select(1.,.46,count>1.)*(.094+.134*r.w)*max(0.,1.-t/.335);
 }
 if(third && i==31u && age<.084){center=face;scale=.037*(1.-age/.084);}
 c.at=center+v.at*scale;
 return c;
}
fn fragment(c:VertexOutput)->vec4f{return vec4f(c.glow,1.);}`;function step(e,t){e.streak.born+=t}export{r as bounds,n as instances,e as mesh,i as pointerEvents,t as schema,a as shader,step};