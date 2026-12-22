import"./rolldown-runtime-DBHOpjJR.js";import{c as e}from"./motion-Bu7Cpdab.js";var sub=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],dot=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],long=e=>Math.hypot(e[0],e[1],e[2]),cross=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],apart=(e,t,n,r)=>{let i=sub(e,n),a=dot(t,t)||1e-9,o=dot(r,r)||1e-9,s=dot(r,i),c=dot(t,i),l=dot(t,r),u=a*o-l*l,d=u>1e-9?Math.min(1,Math.max(0,(l*s-c*o)/u)):0,f=(l*d+s)/o;return f<0?(f=0,d=Math.min(1,Math.max(0,-c/a))):f>1&&(f=1,d=Math.min(1,Math.max(0,(l-c)/a))),long([i[0]+t[0]*d-r[0]*f,i[1]+t[1]*d-r[1]*f,i[2]+t[2]*d-r[2]*f])},t=new Float32Array(1),n=new Uint32Array(t.buffer),word=e=>(t[0]=e,n[0]),r=0xffffffff,ordered=e=>{let t=new Map,n=[];for(let[r,i,a=i]of e){let e=Math.max(...i.map(e=>t.get(e)??0));for(;n[e]?.length===32;)e++;(n[e]??=[]).push(r);for(let n of a)t.set(n,e+1)}let i=Math.max(0,...n.map(e=>e.length));return[n.length,i,...n.flatMap(e=>[...e,...Array(i-e.length).fill(r)])]};function partsOf(e,t,{falls:n,fold:r=.4}={}){let i=e.length,a=e.map(()=>[]),o=Array(i).fill(null),s=new Uint8Array(i),c=new Uint8Array(i),l=new Float64Array(i);e.forEach((e,t)=>{e.parent>=0&&a[e.parent].push(t),s[t]=e.laid||e.loose||e.parent>=0&&s[e.parent]?1:0});let u=t.slice(),takes=(e,t)=>{e.forEach((n,r)=>{o[n]??={kind:t,part:r+1,l:e}})};for(let[e,t]of u)takes(e,t);e.forEach((e,t)=>{o[t]===null&&!s[t]&&/fore_?arm|lower_?arm|elbow/i.test(e.name.replace(/[ .-]/g,`_`))&&e.parent>=0&&o[e.parent]===null&&a[t].length&&takes([e.parent,t,a[t].find(e=>!s[e])??a[t][0]],0)});for(let t=i-1;t>=0;t--){let n=e[t].parent;o[t]!==null&&(c[t]=1),n<0||(c[t]&&(c[n]=1),l[n]=Math.max(l[n],l[t]+long(sub(e[t].at,e[n].at))))}let trunk=e=>c[e]&&o[e]===null,d=n===void 0?null:new Set(n),far=t=>e[t].parent<0?1:long(sub(e[t].at,e[e[t].parent].at)),f=-1;d===null&&e.forEach((t,n)=>{let r=a[n].filter(e=>!s[e]);t.parent<0&&r.length===1&&e[r[0]].at[1]-t.at[1]>.2&&o[n]===null&&(Math.abs(t.at[1]+.5)<.05||Math.abs(t.at[1])<.02)&&(f=n)});let p=e.map((e,t)=>{let n=e.parent;return s[t]||t>255||t===f?!1:d===null?far(t)<1e-4?!1:c[t]?o[t]===null||o[t].part<5:n<0||l[t]>.1||!trunk(n)&&o[n]===null&&far(t)>.04:d.has(t)});if(d===null)for(let t=i-1;t>0;t--){let n=e[t].parent;p[t]&&!c[t]&&n>=0&&n!==f&&!s[n]&&!c[n]&&far(n)>1e-4&&(p[n]=!0)}for(let t=p.filter(Boolean).length;t>24;t--){let t=new Set;p.forEach((n,r)=>{if(n){for(let n=e[r].parent;n>=0;n=e[n].parent)if(p[n]){t.add(n);break}}});let n=-1;p.forEach((e,r)=>{e&&!t.has(r)&&(n<0||far(r)<far(n))&&(n=r)}),p[n]=!1}let m=Array(i).fill(-1),h=[];for(let t=0;t<i;t++){let n=e[t].parent;p[t]?(m[t]=h.length,h.push(t)):n>=0&&(m[t]=m[n])}for(let t=0;t<i;t++)m[t]<0&&(m[t]=e[t].parent>=0&&m[e[t].parent]>=0?m[e[t].parent]:0);let g=h.length,at=t=>e[h[t]].at,_=h.map((t,n)=>n===0?-1:e[t].parent<0||e[t].parent===f?0:m[e[t].parent]),v=h.map((e,t)=>_.map((e,n)=>e===t?n:-1).filter(e=>e>=0)),y=Math.PI/180,b=Math.min(2.5,Math.max(.3,r/.4)),x=[],S=[],C=[],w=[],T=[],E=[];for(let t=0;t<g;t++){let n=h[t],r=o[n],i=e[n].at,a=v[t],s=a.find(e=>o[h[e]]===null)??a[0]??-1,c=_[t],l=c>=0?at(c):null,u=null;if(s<0){let e=l?sub(i,l):[0,.1,0],t=long(e)||.1,n=r!==null&&r.kind===1&&r.part>=3?0:r===null?Math.min(1,.11/t):.6;if(u=n===0?[0,-.03,-.1]:[e[0]*n,e[1]*n,e[2]*n],r!==null&&r.kind===0&&r.part>=3){let n=.1/t;u=[e[0]*n,e[1]*n,e[2]*n]}}let d=s>=0?at(s):[i[0]+u[0],i[1]+u[1],i[2]+u[2]],f=sub(d,i),p=long(f);S.push(d);let m=p>0?f.map(e=>e/p):[0,1,0],g=Math.max(0,...a.filter(e=>e!==s).map(e=>{let t=sub(at(e),i),n=dot(t,m);return long([t[0]-m[0]*n,t[1]-m[1]*n,t[2]-m[2]*n])}));C.push(r===null?trunk(n)?Math.min(.11,Math.max(.035,.75*g)):s<0?Math.min(.06,Math.max(.012,.5*p)):Math.min(.05,Math.max(.01,.35*p)):r.part===1?Math.min(.07,Math.max(.01,.18*p)):r.part===2?Math.min(.05,Math.max(.008,.14*p)):Math.min(.03,Math.max(.008,.18*p))),w.push(m)}for(let e=0;e<g;e++)if(trunk(h[e])&&C[e]<=.0351){let t=[_[e],...v[e]].filter(e=>e>=0&&trunk(h[e])).map(e=>C[e]);t.length&&(C[e]=Math.max(C[e],.95*Math.min(...t)))}for(let t=0;t<g;t++){let n=h[t],r=o[n],i=_[t],a=v[t],s=a.find(e=>o[h[e]]===null)??a[0]??-1,c=null,l=[45,25,0];if(i>=0){if(r!==null){if(r.part===2&&r.kind!==2&&s>=0){let i=e[r.l[0]].at,a=sub(e[n].at,i),o=long(a)||1,s=a.map(e=>e/o),u=r.pole??[0,0,r.kind===1?-1:1],d=dot(u,s),f=cross([u[0]-s[0]*d,u[1]-s[1]*d,u[2]-s[2]*d],s),p=long(f);if(p>.001){let i=sub(S[t],e[n].at),a=long(i)||1,o=i.map(e=>e/a),u=f.map(e=>e/p),d=Math.atan2(dot(cross(s,o),u),dot(s,o));c=u,l=[-d/y-5,(r.kind===1?140:145)-d/y,0]}}c===null&&(l=r.part===1?r.kind===1?[64,30,44]:[95,45,30]:r.part===2?[70,25,0]:r.kind===1?[35,15,0]:[55,25,0])}else l=trunk(n)?[16*b,12*b,7*b]:[35*b,30,trunk(h[i])?5:0]}let u=i>=0&&r!==null&&r.part===1&&trunk(h[i])?4:0,d=c??(s<0?sub(S[t],e[n].at):[0,0,0]),f=+!!c|(a.length===0?2:0)|u;i>=0&&T.push([t|i<<8|f<<16,[t,i]]);for(let e=0;e<(f&2?3:2);e++)E.push(u&&e===0?[t|i<<16,[t,i]]:[t|e<<8|t<<16,[t]]);x.push(n&255|i+1<<8|f<<16,s+1,word(d[0]),word(d[1]),word(d[2]),word(C[t]),word(l[0]*y),word(l[1]*y),word(l[2]*y))}let D=[];for(let e=0;e<g;e++)for(let t=e+1;t<g;t++){if(_[e]===t||_[t]===e||_[e]>=0&&_[e]===_[t]&&trunk(h[_[e]])&&o[h[e]]!==null&&o[h[t]]!==null&&o[h[e]].kind!==o[h[t]].kind)continue;let n=Math.min(C[e]+C[t],.95*apart(at(e),sub(S[e],at(e)),at(t),sub(S[t],at(t))));n>.018&&D.push([(e|t<<8|Math.round(Math.min(1,n)*65535)<<16)>>>0,[e,t]])}let O=e.flatMap((e,t)=>e.loose&&e.parent>=0?[[t,[e.parent],[t]]]:[]),k=[T,T.slice().reverse(),E,D,O].map(ordered),A=[k.length];for(let e of k.slice(0,-1))A.push(A.at(-1)+e.length);return[g,2+x.length+m.length,...x,...m,...A,...k.flat()]}var i=having(`motion/limp`,`motion/body`),a=[],o=[{label:`ragdolls`,shader:`motionLimp`,count:()=>e.limp*32,awake:`motionAwake`,falls:!0}],s=240,c=3,l=12,u=18,d=.5,f=.9,p=.06,m=.03,h=6,g=.12,_=25,v=.65,y=.8,b=.07,x=1/60,S=17*x,C=7,most=e=>`if (lane == 0u) { atomicStore(&limpTop, 0u); } workgroupBarrier(); if (lane < go.w) { atomicMax(&limpTop, bitcast<u32>(${e}(lane))); } workgroupBarrier();`,row=e=>e<8?`limpR[i * 8u + ${e}u]`:`limpR[192u + i * 14u + ${e-8}u]`,w=`
var<storage, read> motionData: array<u32>;
var<storage, read_write> skeletons: array<vec4f>;
var<storage, read_write> motionAwake: array<u32>;
// A BODY GONE LIMP IS ITS PARTS (limps.js): each a solid of a bone's length and thickness with its weight, held to its parent at its joint, which turns as far as
// that joint does (a knee and an elbow as a hinge, any other in a cone and about itself), and stopped by the ground and by its own other parts. It is worked out in
// steps of a ${s}th of a second (a late frame's: longer) in the thing's own frame: each moves every part by its pace, rights the joints and what it lies in, and takes the
// pace anew from how far each part went (so nothing it puts right throws it). A joint is drawn where its parent's turn puts it: no bone is ever longer than it is.
// A BODY IS A GROUP OF 32 LANES: each part and bone is a lane's own, and what must go one after another (a joint and the next, two places on one part) goes level by level,
// in limps.js's order, which is one lane's: a body takes its longest chain's time, and ten no longer than one. limpR: its rows here, 8 a part that skeletons keeps and 14 this frame's.
// By part: where its middle is, its turn, its pace and how it turns; its joint and its far end from its middle; where its joint is on its parent, from that one's middle;
// one over its weight and over how hard it turns; how thick; its parent, and one; its axis, the middle of its cone on its parent, and its limits
${[[`vec3f`,{X:0,U:2,W:3,X0:8,O:10,E:11,A:12,Axis:13,Mid:14,Lim:15,J0:16,At:18},(e,t)=>`return ${t}.xyz; } fn limp${e}s(i: u32, v: vec3f) { ${t} = vec4f(v, 0.0); }`],[`vec4f`,{Q:1,Q0:9,A0:17,D:19},(e,t)=>`return ${t}; } fn limp${e}s(i: u32, v: vec4f) { ${t} = v; }`]].map(([e,t,n])=>Object.entries(t).map(([t,r])=>`fn limp${t}_(i: u32) -> ${e} { ${n(t,row(r))}`).join(`
`)).join(`
`)}
${[[`f32`,20,``,{R:`z`,Long:`w`}],[`u32`,21,`u32`,{P:`x`,Is:`y`,On:`z`,Close:`w`}]].map(([e,t,n,r])=>Object.entries(r).map(([r,i])=>`fn limp${r}_(i: u32) -> ${e} { return ${n}(${row(t)}.${i}); } fn limp${r}s(i: u32, v: ${e}) { ${row(t)}.${i} = f32(v); }`).join(`
`)).join(`
`)}
fn limpM_(i: u32) -> vec2f { return ${row(20)}.xy; } fn limpMs(i: u32, v: vec2f) { ${row(20)}.x = v.x; ${row(20)}.y = v.y; }
fn limpG_(i: u32) -> vec4f { return limpR[(i / 3u) * 8u + 5u + i % 3u]; } fn limpGs(i: u32, v: vec4f) { limpR[(i / 3u) * 8u + 5u + i % 3u] = v; }
fn limpSpun(q: vec4f, r: vec3f) -> vec4f { return normalize(q + 0.5 * vec4f(r * q.w + cross(r, q.xyz), -dot(r, q.xyz))); }
fn limpHard(m: vec2f, r: vec3f, d: vec3f) -> f32 { let c = cross(r, d); return m.x + dot(c, c) * m.y; }
fn limpAngle(x: f32) -> f32 { return x - 6.2831853 * round(x / 6.2831853); }
// where a part may touch: its joint (a side joint is its parent's: a trunk is as wide as its shoulders), its middle, the far end of one no other hangs from. -> whose it is, where from its middle; w: how thick
fn limpPoint(i: u32, k: u32, w: u32) -> vec4f { let r = limpR_(i); return select(select(vec4f(limpE_(i), 0.7 * r), vec4f(0.0, 0.0, 0.0, r), k == 1u), select(vec4f(limpO_(i), r), vec4f(limpA_(i), 0.8 * limpR_(w)), w != i), k == 0u); }
fn limpWhose(i: u32, k: u32) -> u32 { return select(i, limpP_(i) - 1u, k == 0u && (limpIs_(i) & 4u) != 0u); }
// (how far such a place is over a ground: under nought in it)
fn limpOver(place: u32, g: vec4f) -> f32 { let b = place / 3u; let w = limpWhose(b, place % 3u); let pt = limpPoint(b, place % 3u, w); return select(1.0e9, dot(limpX_(w) + motionTurns(limpQ_(w), pt.xyz), g.xyz) - g.w - pt.w, g.w > -1.0e8); }
// (two lines' nearest places)
fn limpNear(p: vec3f, d1: vec3f, q: vec3f, d2: vec3f) -> vec2f {
  let r = p - q; let a = max(dot(d1, d1), 1.0e-9); let e = max(dot(d2, d2), 1.0e-9); let f = dot(d2, r); let c = dot(d1, r); let b = dot(d1, d2); let den = a * e - b * b;
  let s = select(0.0, clamp((b * f - c * e) / den, 0.0, 1.0), den > 1.0e-9); let t = (b * s + f) / e;
  return select(select(vec2f(s, t), vec2f(clamp((b - c) / a, 0.0, 1.0), 1.0), t > 1.0), vec2f(clamp(-c / a, 0.0, 1.0), 0.0), t < 0.0);
}
fn limpBlow(i: u32, v: vec3f) { let l = length(v); if (l < 1.0e-3 || i >= limpGates.w) { return; } let way = v / l; limpUs(i, limpU_(i) + (way * max(0.0, l - dot(limpU_(i), way)))); }
fn limpJoint(op: u32) {
  let i = op & 255u; let a = (op >> 8u) & 255u; let is = op >> 16u; let lim = limpLim_(i); let axis = limpAxis_(i); let ma = limpM_(a); let mb = limpM_(i);
  // (two parts are turned against each other, each by its share; one path, a lane's case a select: a group pays every branch a lane takes)
  let w = ma.y + mb.y; let wa = ma.y / w; let wb = mb.y / w; var qa = limpQ_(a); var qb = limpQ_(i); let hinge = (is & 1u) != 0u;
  let da = motionTurns(qa, select(limpMid_(i), axis, hinge)); let db = motionTurns(qb, axis); let th = acos(clamp(dot(da, db), -1.0, 1.0)); var by = cross(da, db);
  by = select(motionWay(by, motionWay(cross(da, vec3f(0.0, 1.0, 0.0)), vec3f(1.0, 0.0, 0.0))) * (0.5 * (th - lim.x)), by, hinge); let bends = hinge | (th > lim.x);
  qa = select(qa, limpSpun(qa, by * wa), bends); qb = select(qb, limpSpun(qb, -by * wb), bends);
  let rel = motionMul(motionBack(qa), qb); let tw = limpAngle(2.0 * atan2(dot(rel.xyz, axis), rel.w)); let off = tw - clamp(tw, select(-lim.y, lim.x, hinge), lim.y);
  by = motionTurns(qa, axis); by = select(motionWay(by + motionTurns(qb, axis), da), by, hinge) * (0.5 * off); qa = select(qa, limpSpun(qa, by * wa), off != 0.0); qb = select(qb, limpSpun(qb, -by * wb), off != 0.0);
  let ra = motionTurns(qa, limpA_(i)); let rb = motionTurns(qb, limpO_(i)); let xa = limpX_(a); let xb = limpX_(i); let d = xa + ra - xb - rb; let l = length(d); let u = d / l; let far = l > 1.0e-7;
  by = u * (l / (limpHard(ma, ra, u) + limpHard(mb, rb, u)));
  limpXs(i, select(xb, xb + (by * mb.x), far)); limpXs(a, select(xa, xa + (-by * ma.x), far)); limpQs(a, select(qa, limpSpun(qa, cross(ra, -by) * ma.y), far)); limpQs(i, select(qb, limpSpun(qb, cross(rb, by) * mb.y), far));
}
// WHAT A BODY'S LANES ALL KNOW, told by the first; what they go on or stop by is loaded as one
struct LimpHead { bones: u32, starts: u32, kicked: u32, first: u32, limp: u32, R: u32, F: u32, rides: u32, word: u32, bone: u32, bone2: u32, O: vec4f, bx: vec4f, by: vec4f, bz: vec4f, S: vec4f, down: vec4f, time: vec4f, calm: f32, lies: f32, began: f32, solved: f32, owes: f32, at: vec4f, kick: vec4f, kick2: vec4f, goes: vec4f, draws: vec3f, flies: f32, home: f32, air: f32 }
// (gates: its steps, 0 to rest on or begin; whether it gets up; its order, 0: none; how many parts)
var<workgroup> limpH: LimpHead; var<workgroup> limpGates: vec4u; var<workgroup> limpR: array<vec4f, 528>; var<workgroup> limpTop: atomic<u32>;

fn limpTell(body: u32, again: bool) -> vec4u {
  let none = vec4u(0u); if (body >= motionLimps_count()) { return none; }
  let k = motionLimps_k(body);
  let first = u32(motion_body_first(k)); let limpFirst = u32(motion_limp_first(k)); if (first == 0u || limpFirst == 0u) { return none; }
  let limpSeat = motion_limp_seat(k); let had = skeletons[limpFirst]; let limpStarts = had.x != limpSeat;
  // (one a moment's clock has yet to reach falls at its second: the seconds ahead of its first picture are drawn with its things as they stand in that)
  if (motionSince(motion_limp_since(k)) < 0.0) { return none; }
  // (it falls from the pose motion.js made as it went limp, and waits for it. That w: its seat, then the pace, s, the first limp body's for all: no frame under half a step sets it)
  let own = skeletons[limpFirst + 1u].w; let lead = skeletons[u32(motion_limp_first(motionLimps_k(0u))) + 1u].w; let kept = select(own, lead, lead > 0.0 && lead < 1.0);
  // (of a clock that stands it lies as it fell, awake: no step, and no rest)
  let up = motion_limp_up(k) > 0.5; let began = select(skeletons[limpFirst + 4u].w, select(camera.time - min(motion_limp_late(k), ${C}.0), motion_limp_since(k), motion_limp_late(k) < 0.0), limpStarts);
  // (solved: the second of the clock it is worked out to, its second part's; one of a single part makes nothing up)
  var dt = select(clamp(camera.dt, 0.001, ${b}), 0.0, camera.dt <= 0.0 && !limpStarts);
  if (again) { dt = min(limpH.owes, ${S}); if (dt == 0.0 || had.z < 0.0) { return none; } limpH.owes -= dt; }
  else if (limpStarts) { limpH.owes = 0.0; limpH.solved = began; }
  else { let behind = select(motionSince(skeletons[limpFirst + 11u].w) - dt, 0.0, up || had.z < 0.0 || motionData[u32(motion_limp_parts(k))] < 2u); limpH.owes = select(0.0, min(behind, ${C}.0), behind > ${x}); limpH.solved = camera.time - select(0.0, behind, behind > 0.0 && behind <= ${x}); }
  let pace = select(min(dt, kept + dt / ${s}.0), kept, again || dt * ${s}.0 < 0.5);
  if (own != limpSeat) { skeletons[limpFirst + 1u].w = select(pace, 0.0, limpStarts); if (limpStarts) { return none; } }
  // (its word: the frames it is awake for yet)
  let word = u32(motion_limp_word(k)); let left = motionAwake[word]; if (left == 0u) { return none; }
  let R = motionRig(k); if (R == 0u || skeletons[first].x != motion_body_seat(k)) { return none; }
  let n = motionData[R]; var S = vec3f(size_x(k), size_y(k), size_z(k)); if ((motionData[R + 4u] & 0x10000u) != 0u) { S = vec3f(S.y); }
  let came = motionFade(camera.time - motion_limp_since(k), motion_limp_till(k) - motion_limp_since(k)); let fades = select(came, 1.0 - came, up);
  if (up && fades <= 0.0) { return none; }
  // (a blow: taken once, in the frame its moment is new to these rows or it fell with: the struck bones go at v)
  let struck = motion_limp_struck(k); let kicked = select(struck != had.y, struck >= motion_limp_since(k) && motionSince(struck) < 0.5, limpStarts);
  // (where the body stands and its ways, as its pose left them)
  let O = skeletons[first + 1u].xyz; let bx = skeletons[first + 4u].xyz; let by = skeletons[first + 5u].xyz; let bz = cross(bx, by);
  // (IT IS WHERE ITS THING IS. A thing that goes with air under it flies (nought to 1): so far its body has no weight in its thing's frame, and goes where that goes. goes: how its ground came and went under it since the frame before; w: how far it came up)
  let floor1 = O.y + select(-0.5 * S.y, 0.0, (motionData[R + 4u] & 0x40000u) != 0u); let under = motionGround(O, O.y - floor1 + S.y).w; let air = select(floor1 - under, select(S.y, 0.0, under < -1.5e30), under < -1.0e29);
  // (its thing stands where a part would have ground there (NEAR), and lies where it goes as a body that lies may (CALM): with twice as much of both it flies)
  let flies = clamp(air / (${p} * S.y) - 1.0, 0.0, 1.0) * clamp(length(skeletons[first + 2u].xyz) / (${g} * sqrt(max(S.y, 0.01) / 1.7)) - 1.0, 0.0, 1.0); let fall = motionPulls() * (1.0 - flies); let down = vec3f(dot(fall, bx), dot(fall, by), dot(fall, bz));
  let F = u32(motion_limp_parts(k)); if (F == 0u) { return none; } let N = motionData[F]; let rides = F + 2u + N * 9u;
  var rose = air - skeletons[limpFirst + 9u].w; if (limpStarts || N < 2u || motionLeapt(abs(rose), dt)) { rose = 0.0; }
  limpH.goes = vec4f(vec3f(bx.y, by.y, bz.y) * rose, max(-rose, 0.0)); limpH.flies = flies; limpH.home = 0.5 * S.y + floor1 - O.y; limpH.air = air;
  // (one that gets up before its fall began lies as it was posed)
  if (up && limpStarts) { return none; }
  limpH.bones = n; limpH.starts = u32(limpStarts); limpH.first = first; limpH.limp = limpFirst; limpH.R = R; limpH.F = F; limpH.rides = rides; limpH.word = word;
  let steps = u32(select(clamp(round(min(pace, dt) * ${s}.0), min(1.0, dt * 1.0e4), 17.0), clamp(round(dt / ${x}), 1.0, 17.0), again)); limpH.O = vec4f(O, pace); limpH.bx = vec4f(bx, 0.0); limpH.by = vec4f(by, 0.0); limpH.bz = vec4f(bz, 0.0); limpH.S = vec4f(S, sqrt(max(S.y, 0.01) / 1.7)); limpH.down = vec4f(down, length(down)); limpH.lies = dot(S + 3.0 * down, vec3f(1.0, 2.0, 4.0)); let same = !limpStarts && left == 0xffffu && skeletons[limpFirst + 3u].w == limpH.lies; limpH.kicked = select(u32(same) * select(2u, 4u, had.z < 0.0), 1u, kicked);
  limpH.time = vec4f(dt, dt / f32(max(steps, 1u)), fades, limpSeat); limpH.began = began;
  // (the longer it has fallen the sooner it is let lie, from when this fall began here (began, its first part's): one begun seconds behind its word, its program in the making or its page come later, has not lain so long, and let lie from its first step stands for good, a hand lower)
  limpH.calm = ${g} + 0.12 * clamp(min(motionSince(max(motion_limp_since(k), struck)), motionSince(began) - limpH.owes) - 1.0, 0.0, 6.0);
  limpH.at = vec4f(select(max(had.z, 0.0), 0.0, limpStarts || kicked || (left == 0xffffu && !same)), select(select(had.w, 0.0, limpStarts), 0.025, kicked), struck, floor1);
  limpH.kick = vec4f(motion_limp_kick(k), 0.0); limpH.kick2 = vec4f(motion_limp_kick2(k), 0.0); limpH.bone = motionData[rides + u32(motion_limp_bone(k))]; limpH.bone2 = motionData[rides + u32(motion_limp_bone2(k))];
  return vec4u(steps * u32(!limpStarts), u32(up), F + motionData[F + 1u], N);
}
// (its order, list by list: a list's first level, how many and how wide; what a lane does of a level, 0xffffffff for none)
fn limpList(order: u32, list: u32) -> vec3u { let at = order + motionData[order + list]; return vec3u(at + 2u, motionData[at], motionData[at + 1u]); }
fn limpDoes(L: vec3u, lv: u32, lane: u32) -> u32 { if (lane >= L.z) { return 0xffffffffu; } return motionData[L.x + lv * L.z + lane]; }
fn limpFalls(b: u32) -> f32 { return max(length(limpU_(b)), length(limpW_(b)) * length(limpE_(b))); }
// ITS PARTS, as they are laid at the body's size, where they were, kept in the group's memory to the frame's end
fn limpLoad(lane: u32) { for (var i = 0u; i < 6u; i++) { let r = lane + i * 32u; if (r < limpGates.w * 8u) { limpR[r] = skeletons[limpH.limp + 1u + r]; } } }
fn limpBegin(b: u32) {
  let o = limpH.F + 2u + b * 9u; let w0 = motionData[o]; let bone = w0 & 255u; let row = limpH.first + motionHead + bone * 2u;
  limpIss(b, w0 >> 16u); limpPs(b, (w0 >> 8u) & 255u); limpRs(b, motionF(o + 5u) * limpH.S.y); limpLims(b, vec3f(motionF(o + 6u), motionF(o + 7u), motionF(o + 8u)));
  limpJ0s(b, motionPut(skeletons[row], skeletons[row + 1u], limpH.S.xyz * motionV3(limpH.R + 8u + bone * 16u))); limpA0s(b, normalize(skeletons[row + 1u]));
}
fn limpHang(b: u32) {
  let o = limpH.F + 2u + b * 9u; let s = b * 8u + 4u; var anchor = vec3f(0.0);
  // (its joint is on its parent as it was drawn in the frame it went limp, and stays so)
  if (limpP_(b) != 0u) { let p = limpP_(b) - 1u; anchor = select(limpR[s].xyz, motionTurns(motionBack(limpA0_(p)), limpJ0_(b) - limpJ0_(p)), limpH.starts != 0u); }
  limpAs(b, anchor); if (motionData[o + 1u] == 0u) { limpEs(b, limpH.S.xyz * motionV3(o + 2u)); } if ((limpIs_(b) & 1u) != 0u) { limpAxiss(b, motionV3(o + 2u)); }
}
fn limpReach(b: u32) { let end = motionData[limpH.F + 2u + b * 9u + 1u]; if (end != 0u) { limpEs(b, limpA_(end - 1u)); } }
// (a part's middle is half way to its far end, and what is on it is told from there)
fn limpMiddle(b: u32) {
  let way = limpE_(b); let l = length(way); let r = limpR_(b); limpOs(b, -0.5 * way); limpEs(b, 0.5 * way);
  let m = max(3141.6 * r * r * (l + r), 0.122 * limpH.S.y * limpH.S.y * limpH.S.y); limpMs(b, vec2f(1.0 / m, 1.0 / (m * (0.4 * r * r + (l + r) * (l + r) / 12.0))));
  if ((limpIs_(b) & 1u) == 0u) { let d = motionWay(way, vec3f(0.0, 1.0, 0.0)); limpAxiss(b, d); let ahead = motionWay(vec3f(0.0, 0.0, -1.0) + d * d.z, d); limpMids(b, d * cos(limpLim_(b).z) + ahead * sin(limpLim_(b).z)); }
}
fn limpJoins(b: u32) { if (limpP_(b) != 0u) { limpAs(b, limpA_(b) + (limpO_(limpP_(b) - 1u))); } }
// (it falls on as it moved: each joint where it was the frame before, as the pose left it, from its first part's: the whole of it goes as its thing)
fn limpFresh(b: u32) {
  if (limpH.starts == 0u) { return; } let bone = motionData[limpH.F + 2u + b * 9u] & 255u; let bone0 = motionData[limpH.F + 2u] & 255u;
  limpQs(b, limpA0_(b)); limpXs(b, limpJ0_(b) - motionTurns(limpA0_(b), limpO_(b)));
  limpUs(b, (limpJ0_(b) - limpJ0_(0u) - skeletons[limpH.limp + 2u + bone * 2u].xyz + skeletons[limpH.limp + 2u + bone0 * 2u].xyz) / limpH.time.x); limpUs(b, limpU_(b) * (min(1.0, 6.0 * limpH.S.w / max(length(limpU_(b)), 1.0e-6)))); limpWs(b, vec3f(0.0));
}
// (and one end from the other's pace turns it)
fn limpTurns(b: u32) { if (limpH.starts == 0u) { return; } let end = motionData[limpH.F + 2u + b * 9u + 1u]; if (end != 0u) { let d = motionTurns(limpQ_(b), limpE_(b) - limpO_(b)); limpWs(b, cross(d, limpU_(end - 1u) - limpU_(b)) / max(dot(d, d), 1.0e-6)); limpWs(b, limpW_(b) * (min(1.0, 10.0 / max(length(limpW_(b)), 1.0e-6)))); } }
// THE GROUND UNDER EACH PLACE A PART MAY TOUCH, looked for from as far over it as a sunk joint is lifted from
fn limpLook(place: u32) {
  let b = place / 3u; let c = place % 3u; var old = limpG_(place); old.w -= dot(limpH.goes.xyz, old.xyz); limpGs(place, vec4f(0.0, 1.0, 0.0, -1.0e9)); if (c == 2u && (limpIs_(b) & 2u) == 0u) { return; }
  let stands = limpH.starts == 0u && old.w > -1.0e8;
  // (one that has its ground looks every third frame, one in the air, struck or woken at each, as far as it goes by then)
  if (stands && limpH.kicked == 0u && (b + c + u32(limpR[4u].w)) % 3u != 0u) { limpGs(place, old); return; }
  let w = limpWhose(b, c); let pt = limpPoint(b, c, w); let p = limpX_(w) + motionTurns(limpQ_(w), pt.xyz); let at = limpH.O.xyz + limpH.bx.xyz * p.x + limpH.by.xyz * p.y + limpH.bz.xyz * p.z; let sunk = motionSunk(); let look = pt.w + sunk + limpH.goes.w; let goes = 1.5 * limpH.time.x * length(limpU_(w));
  let g = motionGround(vec3f(at.x, at.y + look, at.z), look + pt.w + ${p} * limpH.S.y + 3.0 * goes); var up1 = g.xyz; var h = g.w;
  // (where the shape knows nothing, the body's own floor is the ground)
  if (h < -1.5e30) { h = limpH.at.w; up1 = vec3f(0.0, 1.0, 0.0); }
  if (h < -1.0e29) { return; }
  // (what it lies on goes no steeper than it holds: the shape rounds a step's edge)
  let m = vec3f(dot(up1, limpH.bx.xyz), dot(up1, limpH.by.xyz), dot(up1, limpH.bz.xyz)); let on = p + vec3f(limpH.bx.y, limpH.by.y, limpH.bz.y) * (h - at.y);
  var plane = vec4f(m, dot(on, m));
  // (the shape is told to some mm: what was found here a frame ago stands while it says the same to a cm)
  let more = dot(p, old.xyz) - old.w - dot(p, m) + plane.w;
  // (nor is it lifted onto what stands beside it: a step it lies against)
  if (stands && ((dot(old.xyz, m) > 0.97 && abs(more) < 0.007 * limpH.S.y) || (more > 0.05 * limpH.S.y && more < 0.4 * limpH.S.y))) { plane = old; }
  limpGs(place, plane);
}
// WHAT ITS THING BROUGHT IT INTO THE GROUND BY SINCE THE FRAME BEFORE IT IS PUT OUT OF WHOLE, ahead of its steps, by the place that came in deepest: it went in as one. (place by place it was drawn in the ground: a straight leg under a hip that comes down takes more turns than a frame has, and a joint is drawn from the hip)
fn limpSunk(b: u32) -> f32 {
  let up = vec3f(limpH.bx.y, limpH.by.y, limpH.bz.y); var deep = 0.0;
  for (var c = 0u; c < 3u && limpH.goes.w > 0.0; c++) { let g = limpG_(b * 3u + c); let over = limpOver(b * 3u + c, g); if (over < 0.0) { deep = max(deep, -over / dot(g.xyz, up)); } }
  return min(deep, limpH.goes.w);
}
// (the longer it has lain, the more of a stir is taken for none)
fn limpNearby(b: u32) {
  let dt = limpH.time.x;
  limpLongs(b, length(limpE_(b))); var close = 0u; for (var c = 0u; c < 3u; c++) { let w = limpWhose(b, c); let pt = limpPoint(b, c, w); if (limpOver(b * 3u + c, limpG_(b * 3u + c)) < ${m} * limpH.S.y + 1.5 * dt * (length(limpU_(w)) + length(limpW_(w)) * length(pt.xyz) + 4.0 * dt)) { close |= 1u << c; } } limpCloses(b, close);
}
// LEVEL BY LEVEL, a list of the order: the joints up the bones and down by turns, what may touch the ground, what parts may meet. (a lane asks its next while it does this one; a level's end is the group's)
${[[`Joints`,`list`,24,`limpJoint`],[`Touches`,`2u`,72,`limpTouch`],[`Leaves`,`2u`,72,`limpLeave`],[`Meet`,`3u`,276,`limpPair`],[`Fleshes`,`0u`,24,`limpFlesh`],[`Places`,`0u`,24,`limpPlace`],[`Loose`,`4u`,256,`limpHangs`]].map(([e,t,n,r])=>`fn limp${e}(lane: u32, order: u32${t===`list`?`, list: u32`:``}) { let L = limpList(order, ${t}); var op = limpDoes(L, 0u, lane); for (var lv = 0u; lv < ${n}u; lv++) { if (lv >= L.y) { break; } let next = limpDoes(L, lv + 1u, lane); if (op != 0xffffffffu) { ${r}(op); } ${t===`4u`?`storageBarrier(); `:``}workgroupBarrier(); op = next; } }`).join(`
`)}
// TWO PARTS THAT LIE IN ONE ANOTHER, moved off each other by half of how deep they are
fn limpPair(pw: u32) {
  let a = pw & 255u; let b = (pw >> 8u) & 255u; let most = f32(pw >> 16u) / 65535.0 * limpH.S.y; let xa = limpX_(a); let xb = limpX_(b); let by0 = xa - xb; let within = limpLong_(a) + limpLong_(b) + most; if (dot(by0, by0) > within * within) { return; }
  let qa = limpQ_(a); let qb = limpQ_(b); let oa = motionTurns(qa, limpO_(a)); let ob = motionTurns(qb, limpO_(b)); let da = -2.0 * oa; let db = -2.0 * ob;
  let st = limpNear(xa + oa, da, xb + ob, db); let ra = oa + da * st.x; let rb = ob + db * st.y; let d = xa + ra - xb - rb; let l = length(d);
  if ((l >= most) | (l < 1.0e-6)) { return; }
  let ma = limpM_(a); let mb = limpM_(b); let u = d / l; let by1 = u * (0.5 * (most - l) / (limpHard(ma, ra, u) + limpHard(mb, rb, u)));
  limpXs(a, xa + (by1 * ma.x)); limpQs(a, limpSpun(qa, cross(ra, by1) * ma.y)); limpXs(b, xb + (-by1 * mb.x)); limpQs(b, limpSpun(qb, cross(rb, -by1) * mb.y));
}
// WHAT IT CAME IN BY IN THIS STEP IT GOES OUT BY; what it lay in deeper, slowly (OUT, slower the longer it lay); and it is held from slipping by its weight
fn limpTouch(op: u32) {
  let b = op & 255u; let e = (op >> 8u) & 255u; let w = op >> 16u; let h = limpH.time.y; let c = b * 3u + e; let g = limpG_(c);
  let pt = limpPoint(b, e, w); let x = limpX_(w); var q = limpQ_(w); let r = motionTurns(q, pt.xyz); let p = x + r; let deep = g.w + pt.w - dot(p, g.xyz);
  if (((limpClose_(b) & (1u << e)) == 0u) | (deep <= 0.0)) { return; }
  let m = limpM_(w); let p0 = limpX0_(w) + motionTurns(limpQ0_(w), pt.xyz); let out = min(deep, max(dot(p0 - p, g.xyz), 0.0) + ${(y*g).toFixed(4)} / limpH.calm * h); let load = out / limpHard(m, r, g.xyz);
  var x1 = x + (g.xyz * load * m.x); q = limpSpun(q, cross(r, g.xyz * load) * m.y); limpOns(b, limpOn_(b) | (1u << e)); limpOns(w, limpOn_(w) | (8u));
  let r2 = motionTurns(q, pt.xyz); var slip = x1 + r2 - p0; slip -= g.xyz * dot(slip, g.xyz); let l = length(slip);
  let u = -slip / l; let by = u * min(l / limpHard(m, r2, u), ${f} * load);
  limpXs(w, select(x1, x1 + by * m.x, l > 1.0e-7)); limpQs(w, select(q, limpSpun(q, cross(r2, by) * m.y), l > 1.0e-7));
}
fn limpFlesh(op: u32) { let h = limpH.time.y; let b = op & 255u; let a = (op >> 8u) & 255u; let va = limpW_(a); let vb = limpW_(b); let ma = limpM_(a).y; let mb = limpM_(b).y; let dw = va - vb; let by1 = (1.0 - exp(-select(${l}.0, ${u}.0, length(dw) < ${d}) * h)) / (ma + mb); limpWs(a, va - (dw * (by1 * ma))); limpWs(b, vb + (dw * (by1 * mb))); }
// (what was put out of the ground goes no faster for it)
fn limpLeave(op: u32) {
  let b = op & 255u; let e = (op >> 8u) & 255u; let w = op >> 16u; if ((limpClose_(b) & limpOn_(b) & (1u << e)) == 0u) { return; } let c = b * 3u + e;
  let pt = limpPoint(b, e, w); let r = motionTurns(limpQ_(w), pt.xyz); let m = limpG_(c).xyz; let u = limpU_(w); let v = limpW_(w); let vn = dot(u + cross(v, r), m);
  if (vn > 0.0) { let k = limpM_(w); let by1 = m * (-vn / limpHard(k, r, m)); limpUs(w, u + (by1 * k.x)); limpWs(w, v + (cross(r, by1) * k.y)); }
}
fn limpPlace(op: u32) { let b = op & 255u; let p = (op >> 8u) & 255u; let drawn = motionTurns(motionBack(limpA0_(p)), limpJ0_(b) - limpJ0_(p)); limpAts(b, limpAt_(p) + motionTurns(limpD_(p), mix(drawn, limpA_(b) - limpO_(p), limpH.time.z))); }
// what is no part rides the one it hangs from, as its pose lays it on that
// (A BONE ITS TOOL'S OWN PASS LAYS RIDES TOO: what hangs, slack.js, is laid by that pass in the frames their own pass poses them alone, and a fall goes on where nobody looks. Left to that pass, their cloth and their hair's locks stood where they had stood while the body went down, and stood so when the eye came round: the locks ran from the head on the ground up to where it had been. That pass runs behind this one, and where it runs it lays them anew)
fn limpRides(b: u32) {
  let o = limpH.R + 8u + b * 16u; let part = motionData[limpH.rides + b]; if (part >= limpGates.w) { return; } if (((motionData[o + 14u] >> 8u) & 255u) != 0u && motionData[o + 3u] != 0xffffffffu) { return; }
  let row = limpH.first + motionHead + b * 2u; let T = skeletons[row]; let P = limpH.S.xyz * motionV3(o); let pose = skeletons[row + 1u]; let turned = motionMul(limpD_(part), motionBack(limpA0_(part)));
  motionPuts(row, limpAt_(part) + motionTurns(turned, motionPut(T, pose, P) - limpJ0_(part)), normalize(motionMul(turned, normalize(pose))), T.w, 1.0, P);
}
// (a loose bone lies from its parent as that lies, and hangs from there as far as it swings)
fn limpHangs(b: u32) {
  let o = limpH.R + 8u + b * 16u; if (motionData[limpH.rides + b] >= limpGates.w) { return; } let parent = motionData[o + 3u]; let hangs = (motionData[o + 14u] >> 8u) & 255u; let under = vec3f(limpH.bx.y, limpH.by.y, limpH.bz.y); let S = limpH.S.xyz; let fades = limpH.time.z;
  let row = limpH.first + motionHead + b * 2u; let T = skeletons[row]; let P = S * motionV3(o); let at0 = motionPut(T, skeletons[row + 1u], P); let A0 = normalize(skeletons[row + 1u]);
  let pr = limpH.first + motionHead + parent * 2u; let Pp = S * motionV3(limpH.R + 8u + parent * 16u); let Ap = normalize(skeletons[pr + 1u]); let at = motionPut(skeletons[pr], skeletons[pr + 1u], Pp) + motionTurns(Ap, P - Pp);
  let ho = motionData[limpH.R + 7u] + (hangs - 1u) * 8u; let way = motionWay(motionTurns(Ap, S * motionV3(ho)), -under); let off = acos(clamp(dot(way, -under), -1.0, 1.0)); let goes = min(off, 0.8 * motionF(ho + 6u));
  let side = cross(way, -under); var A = Ap; if (dot(side, side) > 1.0e-8 && goes > 0.0) { A = normalize(motionMul(motionAbout(normalize(side), goes), Ap)); }
  motionPuts(row, mix(at0, at, fades), normalize(mix(A0, motionNear(A0, A), fades)), T.w, 1.0, P);
}
// A BODY'S LANES. Each does its own of a phase (its part's rows, its bone) and, where limps.js says an order, what its level gives it, and waits for the rest. No two of a level touch what one does.
@compute @workgroup_size(32) fn motionLimp(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_index) lane: u32) {
  for (var makes = 0u; makes <= ${Math.ceil(C/S)}u; makes++) {
    if (lane == 0u) { limpGates = limpTell(wg.x, makes > 0u); }
    let go = workgroupUniformLoad(&limpGates); if (go.z == 0u) { return; }
    limpLoad(lane); workgroupBarrier(); ${[`Begin`,`Hang`,`Reach`,`Middle`,`Joins`,`Fresh`,`Turns`].map(e=>`if (lane < go.w) { limp${e}(lane); } workgroupBarrier();`).join(` `)}
    var lay = limpH.at.x; var drives = limpH.at.y; var dead = false;
    if (go.y == 0u) {
      // (a frame's third of the places is the first turn's; the lanes with no part take the next third's: of 21 parts a group looks twice where all look)
      for (var j = 0u; j < 3u; j++) { var b = lane; var k = 2u * j; if (lane >= go.w) { b = lane - go.w + j * (32u - go.w); k = 1u; } if (b < go.w && k < 3u) { let p = b * 3u + (6u - (b + u32(limpR[4u].w)) % 3u + k) % 3u; let was = limpG_(p); limpLook(p); if (limpH.kicked > 1u && any(limpG_(p) != was) && min(limpOver(p, was), limpOver(p, limpG_(p))) < ${m} * limpH.S.y) { atomicStore(&limpTop, 1u); } } } workgroupBarrier();
      // (woken with size and weight's way as they were (lies, its first part's: kicked 2, or 4 if it lay still), it looks at every place: its 0.3 s begin again where a ground it is close to is other (CLOSE: one at the end of its look comes and goes with its own pace, which the look goes as far as), else one that lay still rests on)
      if (lane == 0u && limpH.kicked > 1u) { if (atomicLoad(&limpTop) != 0u) { limpH.at.x = 0.0; } else if (limpH.kicked == 4u) { limpGates.x = 0u; } }
      ${most(`limpSunk`)} if (lane < go.w) { limpXs(lane, limpX_(lane) + vec3f(limpH.bx.y, limpH.by.y, limpH.bz.y) * bitcast<f32>(atomicLoad(&limpTop))); } workgroupBarrier(); if (lane < go.w) { limpNearby(lane); }
      let steps = workgroupUniformLoad(&limpGates).x; lay = limpH.at.x; dead = steps == 0u && limpH.starts == 0u && limpH.time.x > 0.0; let h = limpH.time.y;
      for (var step = 0u; step < 17u; step++) {
        if (step >= steps) { break; }
        // (what is struck goes at the blow's pace, whatever hangs from it, till that reaches the next parts: the shin would take up a blow on the foot alone)
        if (drives > 0.0) { drives -= h; if (lane == 0u) { limpBlow(limpH.bone, limpH.kick.xyz); limpBlow(limpH.bone2, limpH.kick2.xyz); } }
        workgroupBarrier();
        // (as far as its thing flies, its first part is drawn to its thing's middle, and the rest with it)
        if (lane == 0u) { limpH.draws = (vec3f(0.0, limpH.home, 0.0) - limpX_(0u) - 2.0 / ${h}.0 * limpU_(0u)) * (limpH.flies * 36.0 * h); }
        // (no part goes faster after a step than the fastest of them went and the fall gives: nothing put right throws it)
        ${most(`limpFalls`)}
        let fastest = limpH.down.w * h + length(limpH.draws) + bitcast<f32>(atomicLoad(&limpTop)); workgroupBarrier();
        if (lane < go.w) {
          let b = lane; limpX0s(b, limpX_(b)); limpQ0s(b, limpQ_(b)); limpOns(b, 0u);
          limpUs(b, (limpU_(b) + limpH.down.xyz * h + limpH.draws) * exp(-0.25 * h)); limpWs(b, limpW_(b) * (exp(-h))); limpXs(b, limpX_(b) + (limpU_(b) * h)); limpQs(b, limpSpun(limpQ_(b), limpW_(b) * h));
        }
        workgroupBarrier();
        for (var turn = 0u; turn < ${c}u; turn++) {
          limpJoints(lane, go.z, turn & 1u);
          if (turn == 0u && (step & 1u) == 0u) { limpMeet(lane, go.z); }
          limpTouches(lane, go.z);
        }
        // ITS PACE is how far it went
        if (lane < go.w) {
          let b = lane; limpUs(b, (limpX_(b) - limpX0_(b)) / h); var dq = motionMul(limpQ_(b), motionBack(limpQ0_(b))); if (dq.w < 0.0) { dq = -dq; } limpWs(b, dq.xyz * (2.0 / h));
          limpUs(b, limpU_(b) * (min(1.0, fastest / max(length(limpU_(b)), 1.0e-6)))); limpWs(b, limpW_(b) * (min(1.0, min(fastest / max(length(limpE_(b)), 0.01 * limpH.S.y), 40.0) / max(length(limpW_(b)), 1.0e-6))));
          if ((limpOn_(b) & 8u) != 0u) { limpWs(b, limpW_(b) * (exp(-10.0 * h))); }
        }
        workgroupBarrier();
        limpFleshes(lane, go.z);
        limpLeaves(lane, go.z);
        ${most(`limpFalls`)}
        let most = bitcast<f32>(atomicLoad(&limpTop)); let calm = limpH.calm;
        if (most < calm * limpH.S.w && limpH.flies == 0.0) {
          lay += h; let keeps = exp(-h * ${_}.0 * min(1.0, lay * 3.0)); if (lane < go.w) { limpUs(lane, limpU_(lane) * (keeps)); limpWs(lane, limpW_(lane) * (keeps)); }
          dead = most < ${v} * calm * limpH.S.w && lay > 0.3;
        } else { lay = 0.0; dead = false; }
        workgroupBarrier();
      }
      let third = f32((u32(limpR[4u].w) + 1u) % 3u); let starts = limpH.starts != 0u; workgroupBarrier();
      if (lane < go.w) {
        let b = lane; if (dead) { limpUs(b, vec3f(0.0)); limpWs(b, vec3f(0.0)); }
        var anchor = limpA_(b); if (limpP_(b) != 0u) { anchor -= limpO_(limpP_(b) - 1u); } limpR[b * 8u + 4u] = vec4f(anchor, select(1.0, third, b == 0u && !starts)); if (b == 0u) { limpR[0u].w = limpH.O.w; limpR[2u].w = limpH.lies; limpR[3u].w = limpH.began; } if (b == 1u) { limpR[8u].w = limpH.air; limpR[10u].w = limpH.solved; }
      }
      workgroupBarrier();
      for (var i = 0u; i < 6u; i++) { let r = lane + i * 32u; if (r < go.w * 8u) { skeletons[limpH.limp + 1u + r] = limpR[r]; } }
    }
    // ITS BONES: each part's joint where it is drawn, what rides it, then what hangs loose, each behind what it hangs from
    if (lane < go.w) { limpDs(lane, normalize(mix(limpA0_(lane), motionNear(limpA0_(lane), limpQ_(lane)), limpH.time.z))); } workgroupBarrier();
    if (lane < go.w && limpP_(lane) == 0u) { limpAts(lane, mix(limpJ0_(lane), limpX_(lane) + motionTurns(limpD_(lane), limpO_(lane)), limpH.time.z)); } workgroupBarrier();
    limpPlaces(lane, go.z);
    for (var b = lane; b < limpH.bones; b += 32u) { limpRides(b); } storageBarrier(); workgroupBarrier(); limpLoose(lane, go.z);
    if (lane == 0u) { skeletons[limpH.limp] = vec4f(limpH.time.w, limpH.at.z, select(lay, -1.0, dead), drives); motionAwake[limpH.word] = select(60u, 0u, dead && go.y == 0u); }
    storageBarrier(); workgroupBarrier();
  }
}
`;export{partsOf as a,w as i,i as n,o as r,a as t};