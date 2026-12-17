import"./rolldown-runtime-DJQ7bB_9.js";import{c as e}from"./motion-CUEijbz8.js";import{_ as t}from"./person-C8qqHFTN.js";import"./motion-C5o8icsR.js";import{Mt as n,Nt as r,Pt as i}from"./hangs-Dwi6xXOV.js";import"./skin-BbUzTv5R.js";var a=n.length,each=e=>`array<f32, ${a}>(${n.map(t=>e(t).toFixed(3)).join(`, `)})[e]`,o=a===0?[]:[{label:`people joints`,shader:`avatarSockets`,count:()=>a*e.stirs,awake:`motionAwake`,ahead:!0}],s=a===0?``:`
var<storage, read> motionData: array<u32>;
var<storage, read_write> skeletons: array<vec4f>;
${r.wgsl}
${i.wgsl}
// (a thread a joint of each who stirs)
fn avatarSockets(i: u32) {
  let n = i / ${a}u; let e = i % ${a}u; if (n >= motionStirs_count()) { return; }
  let k = motion_stirs_body(motionStirs_k(n)); if (!has(k)) { return; }
  let first = u32(motion_body_first(k)); let R = motionRig(k); if (first == 0u || R == 0u || motionBy(R) != 2u) { return; }
  let b = u32(${each(e=>e.of)}); let rows = first + motionHead; let T = skeletons[rows + 2u * b]; let A = skeletons[rows + 2u * b + 1u]; let c = rows + 2u * u32(${each(e=>t[e.of])}); let C = skeletons[c + 1u];
  let long = dot(A, A); if (!(long > 0.0) || !(dot(C, C) > 0.0)) { return; }
  let S = size_y(k); let o = R + 8u + 16u * b; let at = S * motionV3(o); let none = vec4f(0.0, 0.0, 0.0, 1.0); let carries = normalize(C); let part = A * inverseSqrt(long);
  let q = motionMul(motionBack(carries), part);
  let share = ${each(e=>e.share)};
  // (CAPES: what hangs behind an arm goes by lib/avatar/halves.js's rule: where the elbow goes and no roll of the arm, and let go of one that goes up)
  if (share == 0.0) {
    let made = normalize(motionV3(o + 16u) - motionV3(o)); let way = motionTurns(q, made); let goes = avatarCapedGoes(way, 1.0);
    motionPuts(rows + 2u * u32(${each(e=>e.bone)}), mix(motionPut(skeletons[c], C, at), motionPut(T, A, at), goes), motionMul(carries, avatarCapedTurn(made, way, 1.0, goes)), T.w, long, at);
    return;
  }
  let turn = motionMul(carries, normalize(mix(none, select(-q, q, q.w >= 0.0), share)));
  motionPuts(rows + 2u * u32(${each(e=>e.bone)}), 0.5 * (motionPut(skeletons[c], C, at) + motionPut(T, A, at)), turn, T.w, long, at);
}
`;export{o as passes,s as shader};