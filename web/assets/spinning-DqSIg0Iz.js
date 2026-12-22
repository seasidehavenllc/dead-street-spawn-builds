import"./rolldown-runtime-DBHOpjJR.js";import"./skin-BIuijf64.js";import"./corner-CU_A9TxW.js";import{n as e,t}from"./spun-CvVzUaPt.js";var n=e+t,lid=(e,t,n,r)=>`let up = normalize(vec3f(0.0, 1.0, 0.0) - ${n} * ${n}.y); ${e} = ${t} - up * (${r} * 0.9 * avatarShut(k, 0u));`,r=`
fn avatarTurn(v: vec3f, d: vec3f, c: f32, s: f32) -> vec3f { return v * c + cross(d, v) * s + d * (dot(d, v) * (1.0 - c)); }
// (over: how high it is over an eye's lower edge, of the size box. shut: how much of it the lid takes, all but a line)
fn avatarPosed(at: vec3f, normal: vec3f, bones: vec4u, weights: vec4f, over: f32, k: Thing) -> MotionSkin {
  var p = at; var n = normal;
  if (bones.y >= ${e}u) {
    let part = bones.y - ${e}u;
    if (part == ${t}u) { ${lid(`p`,`at`,`normal`,`over`)} }
    else if (part < ${t}u) {
      let row = part * 6u; let d = vec3f(avatar_spins_n(k, row + 3u), avatar_spins_n(k, row + 4u), avatar_spins_n(k, row + 5u));
      if (dot(d, d) >= 0.25) {
        let q = vec3f(avatar_spins_n(k, row), avatar_spins_n(k, row + 1u), avatar_spins_n(k, row + 2u)); let turned = avatar_spins_a(k, part) + 6.2831853 * fract(avatar_spins_r(k, part) * camera.time); let c = cos(turned); let s = sin(turned);
        p = q + avatarTurn(at - q, d, c, s); n = avatarTurn(normal, d, c, s);
      }
    }
  }
  return motionSkin(p, n, bones, weights, k);
}
`;export{lid as n,r,n as t};