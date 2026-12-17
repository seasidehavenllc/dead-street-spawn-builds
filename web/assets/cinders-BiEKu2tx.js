import"./rolldown-runtime-DJQ7bB_9.js";import{t as e}from"./box-CQx4i3ct.js";var t={age:`f32`,dx:`f32`,dz:`f32`,rise:`f32`,land:`f32`,life:`f32`,seed:`u16`},n=`none`,r=24,i=[.25,1],instances=e=>Math.round(156*e);function step(e,t){let n=e.cinders;n.age<n.land&&n.age+t>=n.land&&spawn({at:[1,e.at.x,e.at.y+.13,e.at.z],size:[.56,.25,.56],passable:!0,color:[.82,.21,48],"fx/emit":{fire:.38,smoke:.048,glow:.72,out:.21,lasts:.33},ends:time.now+n.life-.63}),n.age+=t}var a=`
struct VertexOutput{at:vec3f,rgb:vec3f}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 var c:VertexOutput;
 let r=hash(i,u32(cinders_seed(k)));let q=hash(i,531u);
 let age=cinders_age(k);let t=age-cinders_land(k);
 let base=toWorld(vec3f(0.),k);
 let ph=fract(t*(1.24+.78*q.x)+r.x);
 let wind=sin(t*10.+r.z*3.+ph*4.);
 let fade=1.-smoothstep(cinders_life(k)-1.3,cinders_life(k),t);
 let w=(.44+.31*q.w)*(1.-ph*.81)*fade;
 var p=vec3f((r.y-.5)*w+ph*(.13+.08*wind),.05+ph*(.65+.55*r.w+.16*wind)*fade,(r.z-.5)*w);
 var s=(.073+q.z*.081)*(1.-ph*.73)*fade;
 var heat=1.-ph*.99;
 if(i%6u==0u){p=vec3f((r.y-.5)*.78,.029,(r.z-.5)*.78);s=.132*fade;heat=.17+.13*wind;}
 if(i%17u==0u){p.y*=1.78;s*=.41;heat=.88;}
 if(t<0.){
   let u=saturate((age-.19*r.x)/cinders_land(k));
   p=vec3f(cinders_dx(k),cinders_rise(k),cinders_dz(k))*(1.-u)+vec3f(0.,5.6*u*(1.-u),0.)+(q.xyz-.5)*.19;
   s=select(0.,.116*(1.-.86*r.x),i<27u && age>.19*r.x);heat=1.-r.x;
 }else{ s*=.3+.7*smoothstep(0.,.16,t); }
 c.rgb=mix(vec3f(1.38,.047,.002),vec3f(6.,2.54,.105),heat*heat);
 c.at=base+mix(p,round(p*20.)*.05,.6)+v.at*s*min(1.38,inverseSqrt(camera.detail));return c;
}
fn fragment(c:VertexOutput)->vec4f{return vec4f(c.rgb*(.88+.12*c.normal.y),1.);}`;export{r as bounds,i as detailRange,instances,e as mesh,n as pointerEvents,t as schema,a as shader,step};