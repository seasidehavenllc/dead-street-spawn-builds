import"./rolldown-runtime-DBHOpjJR.js";import{t as e}from"./box-6xYW6mbE.js";var t={age:`f32`},n=`none`,r=20,i=[.25,1],instances=e=>Math.round(3600*e),a=`
struct VertexOutput{at:vec3f,rgb:vec3f}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 var c:VertexOutput;
 let age=plume_age(k);
 let r=hash(i,117u);let q=hash(i,321u);
 let h=hash(i%19u,739u);
 let t=max(0.,age-h.w*.13);
 let spread=1.-exp(-6.*t);
 let dir=normalize(r.xyz-.5);
 let lob=normalize(h.xyz-.5);
 let axis=vec3f(lob.x,abs(lob.y)*1.35-.32,lob.z);
 let reach=.6+1.23*h.w;
 let radius=.18+spread*(.49+.43*h.y)+.12*t;
 let roll=t*(.7+h.z);
 let grain=vec3f(dir.x*cos(roll)-dir.y*sin(roll),dir.x*sin(roll)+dir.y*cos(roll),dir.z)*pow(q.x,.42);
 let lift=t*(.48+.72*h.y);
 var p=axis*spread*reach+grain*radius+vec3f(.29*t,lift,.1);
 let fade=1.-smoothstep(1.12+q.w,2.35+1.1*q.z,t);
 var s=(.105+.093*r.w)*(.36+.64*spread)*fade*(1.-.44*q.x);
 let flare=.5+.5*sin(h.z*28.+t*12.+grain.y*3.);
 let hot=1.-smoothstep(.28+.24*h.x,.68+.44*h.y+.29*flare+.15*q.y,t);
 let shade=.42+.27*grain.y+.16*lob.y+.086*r.y;
 let ash=mix(vec3f(.065,.062,.075),vec3f(.83,.81,.76),saturate(shade+.16*t));
 let core=saturate((1.-length(grain))*.7+.37*flare+.33*q.z-.29*t);
 let flame=mix(vec3f(2.1,.078,.003),vec3f(6.,2.98,.26),core*core);
 c.rgb=mix(ash*ash,flame,hot);
 if(i%4u==1u){
   p.y+=hot*(.28+flare*.85)*spread;
   p.x*=1.+.24*hot;p.z*=1.+.24*hot;
   s*=1.+hot*.38;
 }
 if(i%19u==0u){
  p=dir*(.1+(1.-exp(-3.2*age))*(1.45+2.7*q.y))+vec3f(0.,age*(2.6-4.6*age),0.);
  s=(.025+.062*q.x)*(1.-smoothstep(.25,.69+.46*r.w,age));
  c.rgb=mix(vec3f(6.,2.,.12),vec3f(.46,.06,.01),saturate(age));
 }
 if(age<h.w*.13 && i%19u!=0u){s=0.;}
 let base=toWorld(vec3f(0.),k);
 let cell=.08;
 p=mix(p,round(p/cell)*cell,.52);
 p.y=max(.035-base.y,p.y);
 c.at=base+p+v.at*s*min(1.5,inverseSqrt(camera.detail));
 return c;
}
fn fragment(c:VertexOutput)->vec4f{return vec4f(c.rgb*(.91+.09*c.normal.y),1.);}`,o;function rumble(){o??=new AudioContext;let e=o.currentTime,t=o.createBuffer(1,Math.ceil(o.sampleRate*1.45),o.sampleRate),n=t.getChannelData(0),r=921,i=0;for(let e=0;e<n.length;e++){let t=e/o.sampleRate;r=r*16807%0x7fffffff;let a=r/0x40000000-1;i+=.045*(a-i),n[e]=Math.tanh(a*.53*Math.exp(-22*t)+i*2.5*Math.exp(-3*t)+.64*Math.sin(290*t+25*(1-Math.exp(-32*t)))*Math.exp(-6*t))*.67}let a=o.createBufferSource();a.buffer=t,a.connect(o.destination),a.start(e)}function step(e,t){e.plume.age===0&&rumble(),e.plume.age+=t}export{r as bounds,i as detailRange,instances,e as mesh,n as pointerEvents,t as schema,a as shader,step};