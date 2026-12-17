import"./rolldown-runtime-DJQ7bB_9.js";var sentence=(e,t,n=!1,r)=>(t.name=e,n&&(t.note=e),r!==void 0&&(t.on=r),t),e=.01;function sides(e){let t=e.map(([e,t])=>[(e[0]+t[0])/2,(e[2]+t[2])/2]),mean=(e,t)=>e.reduce((e,n)=>e+t(n),0)/e.length,x=e=>t[e][0],z=e=>t[e][1],n=t.map((e,t)=>t),r=[],i=[],a=[],o=mean(n,x),s=new Set(n);for(let e of n)for(let t=0;t<e;t++)r.push([t,e,(x(t)+x(e)-2*o)**2+(z(t)-z(e))**2]);for(let[e,t]of r.sort((e,t)=>e[2]-t[2]))s.has(e)&&s.has(t)&&(s.delete(e),s.delete(t),i.push(x(t)<x(e)?[t,e]:[e,t]));i.length&&(o=mean(i.flat(),x));for(let e of s)i.push([e]);return i.sort((e,t)=>mean(t,z)-mean(e,z)).forEach((e,t)=>e.forEach((n,r)=>{let i=e.length>1?(x(n)-x(e[1-r]))/2:x(n)-o;a[n]={row:t,off:i,side:e.length>1?2*r-1:Math.abs(i)<.01?0:Math.sign(i)}})),a}var faults=(e,t,n=`motion-asked`)=>{e.message=t,e.stack=`${n}: ${t}\n${String(e.stack).replace(/^Error\n/,``)}`,Promise.reject(sentence(n,e))},t=[`motionSide`,`motionTakes`,`motionTook`,`motionTurn`,`motionElsewhere`,`motionSpot`],n=`
var<storage, read> motionData: array<u32>;
var<private> motionShare: f32;
// (1: a motion over the body whose going is said poses its legs. motion.js says it, goes.js reads it)
fn motionTakes(share: f32) { motionShare = share; }
fn motionTook() -> f32 { return motionShare; }
// (a limb's side, as sides() told it: -1 left, 1 right, 0 neither)
fn motionSide(lo: u32) -> f32 { return f32(motionData[lo + 7u] & 3u) - 1.0; }
// motionSpot: WHERE A POINT OF A THING IS, for what is kept of it from a pose to the next or held against another. toWorld tells a picture, and lays all that
// stands in another space than its camera 1e31 m away, so no picture has it: told by that, one posed in the frame the camera was not with it yet had gone that far, and kept it. There it is told by its own place and ways.
// motionElsewhere: whether that is so of a space (nought, the screen: never).
fn motionElsewhere(space: f32) -> bool { return (space != 0.0) & (space != f32(camera.space)); }
fn motionSpot(p: vec3f, k: Thing) -> vec3f { if (motionElsewhere(at_space(k))) { return vec3f(at_x(k), at_y(k), at_z(k)) + rotate(p * vec3f(size_x(k), size_y(k), size_z(k)), k); } return toWorld(p, k); }
fn motionTurn(every: f32) -> bool { return floor(camera.time / every) != floor((camera.time - camera.dt) / every); }
`;export{sides as a,n as i,faults as n,sentence as o,t as r,e as t};