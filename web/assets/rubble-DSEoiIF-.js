import"./rolldown-runtime-DBHOpjJR.js";import{t as e}from"./box-6xYW6mbE.js";var t={age:`f32`,seed:`u16`,chips:`u16[64]`,volume:`f32`},n=`none`,r=12,i=[.25,1],instances=e=>Math.round(1024*e),a=`
struct VertexOutput{at:vec3f, paint:vec3f}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 var c:VertexOutput;
 let j=(i*613u)%1024u;
 let xy=(vec2f(f32(j%32u),f32(j/32u))-15.5)*.05;
 let radius=length(xy);
 let bits=u32(rubble_chips(k,j/16u));
 if((bits & (1u<<(j%16u)))==0u){c.at=toWorld(vec3f(0.),k);c.paint=vec3f(0.);return c;}
 let r=hash(j,u32(rubble_seed(k)));
 let q=hash(j,131u);
 let base=toWorld(vec3f(0.),k);
 let t=max(0.,rubble_age(k)-.075*radius);
 let size=.054*(.68+.7*r.w)*min(1.6,inverseSqrt(camera.detail));
 let ground=.017+.5*size;
 let y0=base.y+xy.y-ground;
 let vy=xy.y*1.9+2.9*r.x-.48;
 let first=(vy+sqrt(vy*vy+32.*y0))/16.;
 let d=max(0.,t-first);
 let bounce=.13+.26*q.y;
 let second=max(0.,d-bounce);
 let end=bounce*.38;
 var y=max(0.,y0+vy*t-8.*t*t)+8.*max(0.,d*(bounce-d))+8.*max(0.,second*(end-second));
 let run=min(t,first)+.49*min(d,bounce)+.21*min(second,end);
 let dx=xy.x+(xy.x*2.2+2.7*(r.y-.5))*run;
 let dz=.07+select(1.,-1.,q.z<.21)*(.94+3.45*r.z)*run;
 let x=clamp(base.x+dx,-6.68,6.68);
 let z=max(-19.94,base.z+dz);
 let a=run*(q.x-.5)*42.;let b=run*12.*q.w;
 let w=v.at;let u=vec3f(w.x,w.y*cos(a)-w.z*sin(a),w.y*sin(a)+w.z*cos(a));
 let offset=vec3f(u.x*cos(b)-u.z*sin(b),u.y,u.x*sin(b)+u.z*cos(b));
 let shrink=1.-smoothstep(1.58+.64*r.y,2.46+.46*q.y,t);
 c.at=vec3f(x,ground+y,z)+offset*select(0.,size*shrink,radius<.8);
 var color=vec3f(.024,.039,.05);
 if(radius<.082 || (radius>.68 && radius<.742)){color=vec3f(1.,.59,.025);}
 if(radius>.139 && radius<.61){color=select(vec3f(.97,.96,.85),vec3f(.94,.067,.021),radius<.245 || (radius>.36 && radius<.483));}
 c.paint=color*(.79+.32*q.x);
 return c;
}
fn fragment(c:VertexOutput)->vec4f{return vec4f(c.paint*(.69+.31*dot(c.normal,vec3f(.32,.82,.46))),1.);}`,o,s;function clatter(e){if(o??=new AudioContext,!s){let e=16e3;s=o.createBuffer(1,e*1.24,e);let t=s.getChannelData(0),n=7857;function rand(){return n=n*16807%0x7fffffff,n/0x7fffffff}for(let n=0;n<70;n++){let r=n?Math.floor(e*(.32+.68*rand())):0,i=n?.043*rand():.35;for(let e=0;e<(n?350:1e3);e++)t[r+e]+=i*(rand()*2-1),i*=n?.992:.996}}let t=o.createBufferSource(),n=o.createGain();n.gain.value=e,t.buffer=s,t.connect(n),n.connect(o.destination),t.start()}function step(e,t){e.rubble.age===0&&clatter(e.rubble.volume),e.rubble.age+=t}export{r as bounds,i as detailRange,instances,e as mesh,n as pointerEvents,t as schema,a as shader,step};