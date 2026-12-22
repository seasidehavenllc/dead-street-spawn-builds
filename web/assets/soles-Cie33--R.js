import"./rolldown-runtime-DBHOpjJR.js";import{t as e}from"./outline-D-sxB8Ar.js";import{c as t}from"./motion-Bu7Cpdab.js";import{s as n}from"./person-BcXCHflZ.js";import{t as r}from"./motion-5oYgYACW.js";import{Rt as i,q as a}from"./hangs-DxunvomU.js";import{f as o,m as s}from"./rigged-DBBMsi5M.js";import"./skin-BIuijf64.js";var c=o.length+(s==null?0:2),l=c+(i>0?2:0),u=[{label:`people springs and toes`,shader:`avatarFollows`,count:()=>l*t.stirs,awake:`motionAwake`,ahead:!0}],d=`
var<storage, read> motionData: array<u32>;
var<storage, read_write> motionSaid: array<vec4f>;
var<storage, read_write> skeletons: array<vec4f>;
${a}

// The two rows of a spring are its position relative to the actor, in
// world axes, and its velocity. A seat and time keep a new arrival from
// inheriting an impulse. Only bound the visible excursion, so it can
// release from a deep landing with the velocity it actually had.
fn followSpring(row: u32, seat: f32, home: vec3f, kick: vec3f, hz: f32, ebb: f32, reach: f32) -> vec3f {
  let a = motionSaid[row]; let b = motionSaid[row + 1u];
  let dt = motionSince(b.w);
  let kept = a.w == seat && dt > 0.0 && dt < 0.25 && distance(a.xyz, home) < 6.0 * reach;
  let d = select(vec3f(0.0), a.xyz - home, kept);
  let v = select(vec3f(0.0), b.xyz - kick, kept);
  let on = swung(d, v, swungAt(d, v, 6.2831853 * hz, reach), ebb, min(dt, 0.07));
  motionSaid[row] = vec4f(home + on[0], seat);
  motionSaid[row + 1u] = vec4f(on[1], camera.time);
  let l = length(on[0]); return on[0] * (reach * tanh(l / reach) / max(l, 1.0e-6));
}

fn avatarFollows(i: u32) {
  let who = i / ${l}u; if (who >= motionStirs_count()) { return; }
  let s = motionStirs_k(who); let k = motion_stirs_body(s); if (!has(k)) { return; }
  let first = u32(motion_body_first(k)); let said = u32(motion_body_said(k)); let R = motionRig(k);
  if (first == 0u || said == 0u || R == 0u || motionBy(R) != 2u) { return; }
  let rows = first + motionHead; let n = i % ${l}u;
  let toe = n >= ${c}u; let thigh = n >= ${o.length}u;
  let b = select(select(${n.length}u + n, ${s??0}u + (n & 1u), thigh), ${i}u + (n & 1u), toe);
  if (b >= motionData[R]) { return; }
  let joint = R + 8u + b * 16u;
  let parent = rows + 2u * motionData[joint + 3u];
  let T = skeletons[parent]; let A = skeletons[parent + 1u]; let long = dot(A, A); if (!(long > 0.0)) { return; }
  let S = size_y(k); let rest = S * motionV3(joint);
  let origin = motionPut(T, A, rest); let turn = A * inverseSqrt(long); let to = rows + 2u * b;
  // The mixer leaves the paired rows of pass-owned joints to their pass.
  let state = said + 2u + 2u * b;
  if (toe) {
    let says = motionSaid[state];
    let tips = select(0.0, 0.5 * says.x, says.y == motion_body_seat(k) && u32(motion_limp_first(k)) == 0u);
    motionPuts(to, origin, motionMul(turn, vec4f(sin(tips), 0.0, 0.0, cos(tips))), T.w, long, rest);
    return;
  }
  let bits = u32(avatar_move(k, 4)) >> 4u; let g = select(f32((bits >> (4u * n)) & 15u) / 15.0, f32((bits >> 16u) & 7u) / 7.0, thigh);
  if (g == 0.0 || motion_stirs_lies(s) > 0.0) { skeletons[to] = T; skeletons[to + 1u] = A; return; }
  // When a whole-body clip is playing, the mixer alone can lay a pose.
  let base = said + ${r.said+r.own}u; let soft = base + ${r.soft}u;
  let posed = motionSaid[soft + ${(r.hung??12)-1}u]; let went = posed.z == camera.time;
  if (!went && skeletons[first + 2u].w != camera.time) { return; }
  let ordinary = u32(motion_stirs_live(s)) == 2u && went;
  let size = S / ${e}; let beat = select(sqrt(size), motionSaid[base + 69u].z, ordinary);
  let fine = select(1.0, saturate(posed.w), went);
  let kick = select(vec3f(0.0), motionSaid[soft].xyz * vec3f(0.35, 0.45, 0.35), went);
  let jelly = f32((bits >> 19u) & 1u); let one = vec4f(vec4u(0u, 1u, 2u, 3u) == vec4u(n));
  // Frequency at light and full weight, travel in metres, damping.
  // A damping ratio near 0.32 leaves about a third on the first return.
  var response = vec4f(6.3, 3.2, 0.041, 0.32);
  if (!thigh) {
    response = one.x * vec4f(6.5, 2.7, 0.045, 0.32) + one.y * vec4f(6.0, 2.2, 0.034, 0.28)
             + one.z * vec4f(7.0, 3.1, 0.030, 0.26) + one.w * vec4f(3.6, 1.7, 0.120, 0.4);
  }
  response = mix(response, vec4f(4.0, 2.4, 0.055, 0.14), jelly);
  let hz = mix(response.x, response.y, g) / beat;
  let reach = response.z * (0.12 + 0.88 * g) * size;
  // Some of the mass stays with the supporting bone on impact.
  let free = select(1.0, 0.87, (thigh || n == 0u) && jelly < 0.5);
  let delta = free * fine * followSpring(state, motion_body_seat(k), rotate(origin, k), kick, hz, response.w, reach);
  let local = vec3f(dot(delta, rotate(vec3f(1,0,0), k)), dot(delta, rotate(vec3f(0,1,0), k)), dot(delta, rotate(vec3f(0,0,1), k)));
  var q = motionTurns(motionBack(turn), local);
  // A swinging thigh lags across its axis. On impact shorten the
  // displacement along the bone and spread the tissue outward instead.
  // Thighs and soft parts end in one write: with a write of its own in
  // each, a PowerVR D (Pixel 10) does not make this pass.
  let spread = 1.0 - select(0.0, 0.065 * tanh(q.y / (0.023 * size)), thigh);
  q *= select(mix(select(vec3f(0.55, 1.0, 0.5), vec3f(1.0, 0.4, 1.0), n == 3u), vec3f(1.0), jelly), vec3f(0.78, 0.75, 0.9), thigh);
  q.z *= select(1.0, 0.3, select(q.z, -q.z, n >= 2u) > 0.0 && jelly < 0.5 && !thigh);
  let rate = select(0.35 * (1.0 - jelly), 0.0, thigh) / (select(dot(one, vec4f(0.13, 0.16, 0.12, 0.4)), 1.0, thigh) * size);
  let roll = 0.5 * clamp(rate * q.x, -0.3, 0.3) * select(1.0, -1.0, n == 3u);
  let pitch = 0.5 * clamp(rate * q.y, -0.22, 0.22) * select(1.0, -1.0, n == 2u) * f32(n < 3u);
  let swing = motionMul(vec4f(0.0, 0.0, sin(roll), cos(roll)), vec4f(sin(pitch), 0.0, 0.0, cos(pitch)));
  motionPuts(to, origin + motionTurns(turn, q), motionMul(turn, swing), T.w * spread, long / spread, rest);
}
`;export{u as passes,d as shader};