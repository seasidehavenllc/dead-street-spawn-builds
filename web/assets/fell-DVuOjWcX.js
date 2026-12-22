import"./rolldown-runtime-DBHOpjJR.js";import{c as e,d as t,u as n}from"./motion-Bu7Cpdab.js";import{t as r}from"./places-lbzu68kE.js";import"./ragdoll-DuzTh5gD.js";var i=.3,a=5,o=36/(i*a)+12,s=7,c=3,l=c+s*24,u=3,d=u+o*l,f=new Uint32Array(1),p=new Float32Array(f.buffer),secondsOf=e=>(f[0]=e,p[0]),ahead=(e,t)=>{let n=(e-t)%3600;return n-3600*Math.round(n/3600)},m=new Map,h=new Map,lasts=e=>e.t.motion?.limp!==void 0&&t(e.t)!==void 0&&h.get(e.t)===e,when=e=>secondsOf(e[0])+(e[1]-1>>1)*i,lost=e=>[...m].find(([t,n])=>!h.has(t)&&[...n.values()].some(t=>Math.abs(ahead(secondsOf(t[0]),e))<.02))?.[1],g=r(d,(e,t,n)=>{let r=e.t.motion?.limp?.since,i=m.get(e.t)??lost(r);i!==void 0&&r!==void 0&&[...i.values()].filter(e=>ahead(secondsOf(e[0]),r)>-.02).sort((e,t)=>ahead(when(e),when(t))||e[1]-t[1]).slice(0,o).forEach((e,r)=>t.set(e,n+u+r*l))},e=>{_.motionFell=e}),_={motionFell:g.rows},ends=e=>{let t=h.get(e);t!==void 0&&(h.delete(e),g.goes(t))},replayed=e=>{g.rows[0]===1&&(e.motion.limp.late=-1)};n(e=>{ends(e);let t={t:e};return h.set(e,t),replayed(e),g.at(t)},ends);var told=()=>{let e=[];for(let[t,n]of g.of){let r=null,i=[];for(let e=n*d+u,t=e+o*l;e<t;e+=l){if(g.rows[e+1]===0)continue;let t=g.rows.slice(e,e+c+s*g.rows[e+2]);Math.abs(ahead(time.now,when(t)))<36&&i.push(t),(r===null||ahead(when(t),when(r))>=0)&&(r=t)}i.length===0&&r!==null&&lasts(t)&&i.push(r);for(let n of i)e.push([t.t,n])}return e},v={of:`motion/body`,names:()=>g.home(told),named(e){let t=new Set;for(let[n,r]of e){let e=m.get(n)??m.set(n,new Map).get(n),i=r[0]*65536+r[1];e.has(i)||(e.set(i,r),t.add(h.get(n)))}for(let e of t)e!==void 0&&lasts(e)&&g.anew(e)},takes(){m.clear(),g.plays();for(let e of h.values())lasts(e)&&replayed(e.t)}},y=[{label:`body falls`,shader:`motionFalls`,count:()=>e.limp,awake:`motionAwake`,ahead:`wake`}],b=`
var<storage, read> motionData: array<u32>;
var<storage, read_write> skeletons: array<vec4f>;
var<storage, read_write> motionAwake: array<u32>;
var<storage, read_write> motionFell: array<u32>;
fn motionFalls(i: u32) {
  if (i >= motionLimps_count()) { return; } let k = motionLimps_k(i); let at = u32(motion_limp_fell(k)) * ${d}u; let L = u32(motion_limp_first(k)); let F = u32(motion_limp_parts(k)); let since = motion_limp_since(k); let age = motionSince(since);
  if (at == 0u || L == 0u || F == 0u || age < 0.0 || skeletons[L].x != motion_limp_seat(k)) { return; }
  let N = min(motionData[F], 24u); let rests = skeletons[L].z < 0.0; let m = u32(age / ${i}); let plays = motionFell[0] == 1u;
  if (abs(bitcast<f32>(motionFell[at]) - since) > 0.02) { motionFell[at] = bitcast<u32>(since); motionFell[at + 1u] = 0u; if (plays) { motionFell[at + 2u] = 0u; } }
  let was = motionFell[at + 1u]; let key = 2u * m + u32(rests) + 1u; var e = 0u; var moves = true;
  if (plays) {
    // (the last told up to this mark: one it fell through is laid as the mark begins, or first, as a moment begins or goes back amid a fall; and how it came to rest is laid once, behind the mark it did at)
    if (was != 0u && (was - 1u) / 2u == m) { return; } let first = was == 0u || (was - 1u) / 2u > m; motionFell[at + 1u] = key; var best = 0u;
    for (var j = 0u; j < ${o}u; j++) { let o = at + ${u}u + j * ${l}u; let is = motionFell[o + 1u]; if (is > best && is <= 2u * m + 1u && abs(bitcast<f32>(motionFell[o]) - since) < 0.02) { best = is; e = o; } }
    moves = (best & 1u) == 1u; if (e == 0u || (!first && (best == motionFell[at + 2u] || (moves && best != 2u * m + 1u))) || motionFell[e + 2u] != N) { return; } motionFell[at + 2u] = best;
  } else {
    // (at rest it is written once, and from the next mark on as it is woken)
    if (was != 0u && select((was - 1u) / 2u == m, (was & 1u) == 0u, rests)) { return; } motionFell[at + 1u] = key;
    // (over an empty one, or the oldest of those that need not stand)
    var least = 1.0e9;
    for (var j = 0u; j < ${o}u; j++) { let o = at + ${u}u + j * ${l}u; let is = motionFell[o + 1u]; let old = motionSince(bitcast<f32>(motionFell[o])) - f32((is - 1u) / 2u) * ${i}; let worth = select(select(0.0, 36.0, old < 36.0 && ((is & 1u) == 0u || (is / 2u) % ${a}u == 0u)) - old, -1.0e9, is == 0u); if (worth < least) { least = worth; e = o; } }
    motionFell[e] = bitcast<u32>(since); motionFell[e + 1u] = key; motionFell[e + 2u] = N;
  }
  for (var b = 0u; b < N; b++) {
    let r = L + 1u + 8u * b; let o = e + ${c}u + b * ${s}u;
    if (!plays) {
      let X = skeletons[r].xyz; let Q = skeletons[r + 1u]; let U = skeletons[r + 2u].xyz; let W = skeletons[r + 3u].xyz;
      motionFell[o] = pack2x16float(X.xy); motionFell[o + 1u] = pack2x16float(vec2f(X.z, U.x)); motionFell[o + 2u] = pack2x16float(U.yz); motionFell[o + 3u] = pack2x16float(W.xy); motionFell[o + 4u] = pack2x16float(vec2f(W.z, 0.0)); motionFell[o + 5u] = pack2x16snorm(Q.xy); motionFell[o + 6u] = pack2x16snorm(Q.zw);
    } else {
      let a = unpack2x16float(motionFell[o + 1u]); let c = unpack2x16float(motionFell[o + 4u]);
      skeletons[r] = vec4f(unpack2x16float(motionFell[o]), a.x, skeletons[r].w); skeletons[r + 1u] = normalize(vec4f(unpack2x16snorm(motionFell[o + 5u]), unpack2x16snorm(motionFell[o + 6u])));
      skeletons[r + 2u] = vec4f(a.y, unpack2x16float(motionFell[o + 2u]), skeletons[r + 2u].w); skeletons[r + 3u] = vec4f(unpack2x16float(motionFell[o + 3u]), c.x, skeletons[r + 3u].w);
    }
  }
  // (laid, it is worked out on from there, and drawn)
  if (plays) { skeletons[L].z = select(0.3, 0.0, moves); motionAwake[u32(motion_limp_word(k))] = 60u; }
}
`;export{_ as buffers,v as kept,y as passes,b as shader};