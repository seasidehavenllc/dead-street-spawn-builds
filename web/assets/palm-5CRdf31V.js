import{n as e,t}from"./arm-BR6KNwWg.js";var n=[`motionHand`,`motionPalm`,`motionRoll`,`motionRolls`,`MotionTouch`,`motionTouch`],r=`
${e.wgsl}
var<storage, read> motionData: array<u32>;
// (a hand's own table in its rig, motion.js handOf: nought for a leg, and where the rig's pass says no fingers)
fn motionHand(R: u32, lo: u32) -> u32 { let at = motionData[lo + 7u] >> 4u; return select(0u, R + at, motionData[lo + 3u] == 0u && at != 0u); }
// (WHAT A HAND IS ASKED BY IS ITS PALM: half the way from its wrist to the bone its fingers are, on its forearm's own line. by: how much the hand is asked)
fn motionPalm(R: u32, lo: u32, S: vec3f, by: f32) -> f32 {
  let h = motionHand(R, lo); if (h == 0u) { return 0.0; }
  return 0.5 * by * distance(S * motionV3(R + 8u + motionData[lo + 2u] * 16u), S * motionV3(R + 8u + motionData[h] * 16u));
}
// A HAND ASKED TO A PLACE OF A THING LAYS ITS PALM ON IT, from outside: at a place on a face of its size box on that face, at one
// inside where the line from the shoulder comes in. Its fingers go the arm's own way over the face, and up it by as much of the
// arm's way as goes straight in; on a face shorter than its reach its knuckles stand at the edge they close over. A hand
// that lies on a face stays on it while the line from its shoulder meets that face within half a hand of it (face: the axis of the
// box it lay on, 1 to 3, or nought; stays: it lies there whatever the line meets). half: half the hand's
// thickness, to the way from its wrist to its fingers.
// at: where the middle of its palm lies; q: the hand's turn from rest; f: the fingers' way; far, side: metres from the
// palm's middle to the face's edge along the fingers and the thumb; deep: how deep the thing is behind the face. half: the palm's
// middle from the wrist. f0, t0, m0: at rest the fingers' way, the thumb's side of the hand, and the palm's way. on: 1 where it touches.
struct MotionTouch { at: vec3f, half: f32, q: vec4f, f: vec3f, far: f32, f0: vec3f, side: f32, t0: vec3f, deep: f32, m0: vec3f, on: f32, face: f32 }
fn motionEdge(P: vec3f, d: vec3f) -> f32 { let r = (0.5 - P * sign(d)) / max(abs(d), vec3f(1.0e-6)); return min(r.x, min(r.y, r.z)); }
fn motionTouch(to: Thing, key: vec3f, R: u32, lo: u32, S: vec3f, size: f32, root: vec3f, O: vec3f, bx: vec3f, by: vec3f, bz: vec3f, face: f32, stays: bool, half: f32) -> MotionTouch {
  var T: MotionTouch; let hand = motionHand(R, lo); let edge = motionData[hand + 7u + 2u * motionData[hand + 6u]];
  if (hand == 0u) { return T; }
  let far = max(abs(key.x), max(abs(key.y), abs(key.z))); if (far > 0.5001) { return T; }
  var c = vec3f(0.0); var ex = c; var ey = c; var ez = c; var W = c; var w = c; var h = c; var th = c;
  for (var a = 0u; a < 4u; a++) {
    let d = motionSpot(vec3f(vec3u(a) == vec3u(1u, 2u, 3u)), to) - O; let p = vec3f(dot(d, bx), dot(d, by), dot(d, bz)) - c;
    let r = S * motionV3(R + 8u + select(select(select(motionData[lo + 2u], motionData[hand], a == 1u), edge, a == 2u), motionData[hand + 1u], a == 3u) * 16u) - W;
    if (a == 0u) { c = p; W = r; } else if (a == 1u) { ex = p; w = r; } else if (a == 2u) { ey = p; h = r; } else { ez = p; th = r; }
  }
  let E = mat3x3f(ex, ey, ez); let wide = vec3f(length(ex), length(ey), length(ez)); if (min(wide.x, min(wide.y, wide.z)) < 1.0e-4) { return T; }
  let L = (root - c) * E / (wide * wide); let seen = abs(L) > vec3f(0.5);
  var P = key; var which = select(vec3f(-1.0e9), L * sign(key), abs(key) > vec3f(0.4999));
  if (far <= 0.4999) {
    if (!any(seen)) { return T; }
    let d = key - L; which = select(vec3f(-1.0), (0.5 * sign(L) - L) / select(d, vec3f(1.0), abs(d) < vec3f(1.0e-6)), seen); P = L + max(which.x, max(which.y, which.z)) * d;
  }
  let long = length(w); T.f0 = w / long; T.half = 0.5 * size * long; let across = normalize(h - T.f0 * dot(h, T.f0)); T.t0 = across * sign(dot(across, th));
  T.m0 = cross(T.f0, T.t0) * select(1.0, -1.0, motionSide(lo) > 0.0);
  T.face = select(select(3.0, 2.0, which.y >= which.z), 1.0, which.x >= max(which.y, which.z));
  let held = vec3f(vec3f(face) == vec3f(1.0, 2.0, 3.0));
  if (far <= 0.4999 && face > 0.0 && dot(held, abs(L)) > 0.5) {
    let d = dot(held, key - L); let on = L + ((0.5 * sign(dot(held, L)) - dot(held, L)) / select(d, 1.0, abs(d) < 1.0e-6)) * (key - L);
    if (stays || all((1.0 - held) * (abs(on) - 0.5) * wide <= vec3f(T.half))) { T.face = face; P = clamp(on, vec3f(-0.5), vec3f(0.5)); }
  }
  let is = vec3f(vec3f(T.face) == vec3f(1.0, 2.0, 3.0)); P = mix(P, 0.5 * sign(P), is); let fwd = E * (is * sign(P)); let n = normalize(fwd); T.deep = length(fwd);
  let at = c + E * P; let way = motionWay(at - root, -n); let straight = dot(way, n); let over = way - n * straight; let up = vec3f(0.0, 1.0, 0.0) - n * n.y;
  T.f = motionWay(over + up * straight * straight, motionWay(up, over)); T.f = normalize(T.f - n * dot(T.f, n));
  let q1 = motionFromTo(T.f0, T.f); let m1 = motionTurns(q1, T.m0); T.q = motionMul(motionAbout(T.f, atan2(dot(T.f, cross(m1, -n)), -dot(m1, n))), q1); let t1 = motionTurns(T.q, T.t0);
  let per = (1.0 - is) / (wide * wide); let Q = P * (1.0 - is);
  T.far = motionEdge(Q, T.f * E * per); T.side = motionEdge(Q, t1 * E * per);
  let back = max(T.half - T.far, 0.0); T.far += back; T.at = at + n * half * size * long - T.f * back; T.on = 1.0; return T;
}
// (A FOREARM'S ROLL IS ITS HAND'S: it takes HAND_SHARE of how far its hand is turned about it from how the arm bends, whatever laid the hand there. rel: a hand's turn from its forearm as the arm bends; d: the forearm's line as it rests)
fn motionRoll(rel: vec4f, d: vec3f) -> f32 { let h = select(rel, -rel, rel.w < 0.0); let a = 2.0 * atan2(dot(h.xyz, d), h.w); return ${t} * a * handBack(a); }
// (up, low, hand: an arm's three turns from rest, as it is laid -> its forearm's)
fn motionRolls(up: vec4f, low: vec4f, hand: vec4f, d: vec3f) -> vec4f {
  let bent = motionMul(motionFromTo(motionTurns(up, d), motionTurns(low, d)), up);
  return normalize(motionMul(bent, motionAbout(d, motionRoll(normalize(motionMul(motionBack(bent), hand)), d))));
}
`;export{r as n,n as t};