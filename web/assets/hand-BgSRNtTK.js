import"./rolldown-runtime-DJQ7bB_9.js";import{c as e,i as t}from"./fingers-BqVGrqWX.js";var n=[[[-.311,-.325,.162],[-.179,-.402,-.035],[-.092,-.166,.031]],[[-.006,.223,.149],[.013,.081,.055],[.036,.048,-.032]]];function looseBend(e,t){return e<.5?1.5*t:e<1.5?1.7*t:t*(1.2-.6*t)}function loosePast(e){let t=Math.min(1,Math.max(0,(e-.5)/.5));return t*t*(3-2*t)}var r=2/3,i=.6,a=.2;function handEnd(e,t,n,a){let o=Math.min(1,Math.max(0,(e-i)/.4)),s=o*o*(3-2*o);return t*(r*n+(a-r*n)*s)}function handAside(e,t,n){let r=Math.min(1,Math.max(0,(e-a)/.8));return t+(n-t)*r*r*(3-2*r)}var o=.25,s=.6;function handRoad(e){let t=Math.min(1,Math.max(0,e/o)),n=Math.min(1,Math.max(0,(e-o)/.35)),r=Math.min(1,Math.max(0,(e-s)/.4));return[1-t,t-n,n-r,r]}var c=[-.4,.4,.1],l=[[-.102,-.009,.258],[.034,-.011,-.08],[-.003,.004,.014],[-.11,-.149,.203],[-.033,-.111,-.044],[.08,.139,-.034]];function avatarLolls(e,t,n,r){let i=6.2832*e+2.5*t,a=.05+.09*Math.sin(2*i)+.03*r-.04*n;return[.015+.015*Math.cos(3*i),.02+.5*a+.11*Math.sin(3*i+1),a,a+.08*Math.sin(5*i+2)]}var u=3,boneOf=(e,t,n)=>n===0?20+5*e+t:29+10*e+2*t+n,d=t.slice(1).map(t=>Math.atan2(e[t+`2`][1]-e[t][1],e[t+`2`][0]-e[t][0])),f=.6,p=4,m=21,h=23,g=47,_=63,v=69,y=Math.SQRT1_2,b=lain();function n4(e){return e.toFixed(5)}function lies(e,[t,n,r]){return[y*(t+n),e*y*(n-t),e*r]}function lain(){let r=new Float32Array(276),way=([e,t,n],i)=>r.set([-y*(e+t),y*(t-e),-n],i*4);for(let e=0;e<24;e++)way(n[Math.min(1,e&3)][(e>>2)%3],h+e);return l.forEach((e,t)=>way(e,_+t)),t.slice(1).forEach((t,n)=>{[``,`2`,`3`].forEach((i,a)=>{let[o,s,c]=e[t+i];r.set([-y*(o+c),-y*(o-c),-s].map(e=>+n4(e)),(g+4*n+a)*4)});let[i,a,o]=lies(1,[Math.sin(d[n]),0,-Math.cos(d[n])]);r.set([-i,a,-o].map(e=>+n4(e)),(g+4*n+3)*4)}),r}var x={avatarHand:b};function takesHand(e){let t=!0;for(let n=0;n<e.length;n++)b[n]!==e[n]&&(b[n]=e[n],t=!1);t||gpu.writeBuffer(b)}var mix=(e,t,n)=>e+(t-e)*n,at=(e,t)=>b[e*4+t],S=[0,1,2],by=(e,t,n)=>{let r=Math.hypot(e,t,n),i=r<1e-9?0:Math.sin(r/2)/r;return[e*i,t*i,n*i,Math.cos(r/2)]},mul=(e,t)=>[e[3]*t[0]+e[0]*t[3]+e[1]*t[2]-e[2]*t[1],e[3]*t[1]-e[0]*t[2]+e[1]*t[3]+e[2]*t[0],e[3]*t[2]+e[0]*t[1]-e[1]*t[0]+e[2]*t[3],e[3]*t[3]-e[0]*t[0]-e[1]*t[1]-e[2]*t[2]];function turnsOf(e,n,r=0,i=0,a=0){let o=b[4]!==0||b[5]!==0||b[6]!==0,s=handRoad(n[0]),l=at(0,3);return t.map((t,u)=>{if(u===0)return S.map(t=>{let n=0,r=0,o=0,lays=(t,a,s)=>{t!==0&&(n+=t*mix(-at(a,0),-at(s,0),i),r+=t*mix(e*at(a,1),e*at(s,1),i),o+=t*mix(-e*at(a,2),-e*at(s,2),i))};for(let e=0;e<4;e++)lays(s[e],h+4*t+e,35+4*t+e);return lays(s[1]*a,_+t,66+t),by(n,r,o)});let g=o?loosePast(n[u]):0,v=u-1,b=1+5*v,x=Math.sin(d[v]),C=-Math.cos(d[v]),of=e=>mix(at(b+p-1,e),at(b+p,e),i),w=Math.min(1,l+(1-l)*n[u]);return S.map(t=>{let o=looseBend(t,n[u])+a*c[t]*n[u],s=b+t,l=(t===0?w*of(0):t===1?w*of(1):handEnd(w,w,of(1),of(2)))-at(s,3),d=x*o,p=by(mix(y*(d+0),-at(s,0)*l,g),mix(e*y*(0-d),e*at(s,1)*l,g),mix(C*o*e,-e*at(s,2)*l,g)),h=t?0:handAside(w,mix(at(m,v),at(22,v),i)*(r-f*(1-r)),g*of(3));return h===0?p:mul(by(-at(0,0)*h,e*at(0,1)*h,-e*at(0,2)*h),p)})})}var place=([e,t,n])=>`vec3f(s * ${n4(-y*(e+n))}, ${n4(-y*(e-n))}, ${n4(-t)})`,C=`
${looseBend.wgsl}
${loosePast.wgsl}
${handEnd.wgsl}
${handAside.wgsl}
${handRoad.wgsl}
var<uniform> avatarHand: array<vec4f, ${v}>;
var<private> gLooseL: vec4f; var<private> gLooseR: vec4f; var<private> gKnucklesL: vec4f; var<private> gKnucklesR: vec4f; var<private> gFingersL: vec4f; var<private> gFingersR: vec4f; var<private> gTakesL: vec4f; var<private> gTakesR: vec4f; var<private> gThumbs: vec2f; var<private> gThumbHeld: vec2f; var<private> gThumbTakes: vec2f; var<private> gOne: u32 = 5u; var<private> gLolls: f32;
// (a hand as it is laid: its turn, its place, its size; its own place at rest from the body's, meters; k: its bones' measure, meters; plain: each of its fingers in one piece; fat: how full it is)
struct GripHand { A: vec4f, at: vec3f, w: f32, v: vec3f, k: f32, rows: u32, said: u32, S: f32, plain: bool, fat: f32 }
fn gripRow(H: GripHand, b: u32, at: vec3f, A: vec4f, r: vec3f) { skeletons[H.rows + b * 2u] = vec4f(at - H.w * motionTurns(A, H.v + r), H.w); skeletons[H.rows + b * 2u + 1u] = A; }
// (a finger's three bones, b0 and then b1 and the next of it: each on the one before it, from where p says it rests and by the turn q says; or, where rows is nought, said so)
fn gripLays(H: GripHand, b0: u32, b1: u32, p0: vec3f, p1: vec3f, p2: vec3f, q0: vec4f, q1: vec4f, q2: vec4f) {
  let r0 = H.k * p0; let r1 = H.k * p1; let r2 = H.k * p2;
  if (H.rows == 0u) {
    let a = H.said + b0 * 2u; let b = H.said + b1 * 2u; motionSaid[a] = vec4f(r0 / H.S, 1.0); motionSaid[a + 1u] = q0;
    motionSaid[b] = vec4f((r1 - r0) / H.S, 1.0); motionSaid[b + 1u] = q1; motionSaid[b + 2u] = vec4f((r2 - r1) / H.S, 1.0); motionSaid[b + 3u] = q2; return;
  }
  let A0 = motionMul(H.A, q0); let a0 = H.at + H.w * motionTurns(H.A, r0); var A1 = A0; var A2 = A0; var a1 = a0; var a2 = a0; var s1 = r0; var s2 = r0;
  if (!H.plain) { A1 = motionMul(A0, q1); A2 = motionMul(A1, q2); a1 = a0 + H.w * motionTurns(A0, r1 - r0); a2 = a1 + H.w * motionTurns(A1, r2 - r1); s1 = r1; s2 = r2; }
  gripRow(H, b0, a0, A0, r0); gripRow(H, b1, a1, A1, s1); gripRow(H, b1 + 1u, a2, A2, s2);
}
// (a turn by a vector)
fn gripTurn(v: vec3f) -> vec4f { let a = max(length(v), 1e-6); return vec4f(v * (sin(0.5 * a) / a), cos(0.5 * a)); }
// gripHand: hand k's bones. c, x: how closed its four fingers and its thumb are by themselves; a, b, hx: its knuckles, the rest of its fingers and its thumb on what it holds; t, tx: how far each has taken it
fn gripHand(H: GripHand, k: u32, c: vec4f, x: f32, a: vec4f, b: vec4f, hx: f32, t: vec4f, tx: f32) {
  let s = select(-1.0, 1.0, k == 0u); let b0 = 20u + 5u * k; let b1 = 30u + 10u * k; let known = select(0.0, 1.0, dot(avatarHand[1].xyz, avatarHand[1].xyz) > 0.0); let w = mix(handRoad(x), handRoad(hx), known * tx); let took = known * t;
  // (its thumb, by one walk of its road's four places, or a finger: as closed as by itself, its knuckle as a and its rest as b round what it holds, as far as t. From one place: a compiler lays a finger again at each place that lays one)
  let m = vec3f(1.0, s, s);
  for (var j = 0u; j < 5u; j++) { if (j < 1u || gOne > 4u) { let f = (gOne + j) % 5u;
    var p0: vec3f; var p1: vec3f; var p2: vec3f; var v0 = vec3f(0.0); var v1 = v0; var v2 = v0; var aside = 0.0;
    if (f == 0u) { p0 = ${place(e.Thumb)}; p1 = ${place(e.Thumb2)}; p2 = ${place(e.Thumb3)};
      for (var n = 0u; n < 4u; n++) { let part = nth(w, n); if (part != 0.0) { let o = ${h}u + n; v0 += part * mix(avatarHand[o].xyz, avatarHand[o + 12u].xyz, H.fat); v1 += part * mix(avatarHand[o + 4u].xyz, avatarHand[o + 16u].xyz, H.fat); v2 += part * mix(avatarHand[o + 8u].xyz, avatarHand[o + 20u].xyz, H.fat); } }
      let eased = w.y * gLolls; v0 += eased * mix(avatarHand[${_}].xyz, avatarHand[66].xyz, H.fat); v1 += eased * mix(avatarHand[64].xyz, avatarHand[67].xyz, H.fat); v2 += eased * mix(avatarHand[65].xyz, avatarHand[68].xyz, H.fat); v0 *= m; v1 *= m; v2 *= m;
    } else {
      let i = f - 1u; let l = ${g}u + 4u * i; let side = vec3f(s, 1.0, 1.0); p0 = avatarHand[l].xyz * side; p1 = avatarHand[l + 1u].xyz * side; p2 = avatarHand[l + 2u].xyz * side; let ring = avatarHand[l + 3u].xyz * m;
      let ci = nth(c, i); let ti = nth(took, i);
      let k9 = known * loosePast(ci); let own = vec3f(looseBend(0.0, ci) + select(0.0, 0.9 * ci, H.plain), looseBend(1.0, ci), looseBend(2.0, ci)) + gLolls * ci * vec3f(${c}); v0 = ring * own.x; v1 = ring * own.y; v2 = ring * own.z;
      let rests = avatarHand[0].w; let n = min(rests + (1.0 - rests) * ci, 1.0); let fan = -${f} * known * mix(nth(avatarHand[${m}], i), nth(avatarHand[22], i), H.fat); aside = 0.5 * handAside(n, fan, 0.0);
      if (k9 + ti > 0.0) {
        let ai = nth(a, i); let bi = nth(b, i); let r = 1u + 5u * i; let fist = mix(avatarHand[r + 3u], avatarHand[r + 4u], H.fat); let bent = vec3f(avatarHand[r].w, avatarHand[r + 1u].w, avatarHand[r + 2u].w); let whole = select(0.0, 0.55 * fist.y, H.plain);
        let closed = vec3f(n * (fist.x + whole), n * fist.y, handEnd(n, n, fist.y, fist.z)) - bent; let held = vec3f(ai * fist.x + bi * whole, bi * fist.y, handEnd(ai, bi, fist.y, fist.z)) - bent;
        let h0 = avatarHand[r].xyz * m; let h1 = avatarHand[r + 1u].xyz * m; let h2 = avatarHand[r + 2u].xyz * m; aside = 0.5 * mix(handAside(n, fan, k9 * fist.w), fist.w, ti);
        v0 = mix(mix(v0, h0 * closed.x, k9), h0 * held.x, ti); v1 = mix(mix(v1, h1 * closed.y, k9), h1 * held.y, ti); v2 = mix(mix(v2, h2 * closed.z, k9), h2 * held.z, ti);
      }
    }
    var q0 = gripTurn(v0); if (aside != 0.0) { q0 = motionMul(vec4f(avatarHand[0].xyz * m * sin(aside), cos(aside)), q0); }
    gripLays(H, b0 + f, b1 + 2u * f, p0, p1, p2, q0, gripTurn(v1), gripTurn(v2));
  } }
}
`;export{C as a,avatarLolls as c,x as i,u as n,takesHand as o,boneOf as r,turnsOf as s,b as t};