import"./rolldown-runtime-DBHOpjJR.js";import{E as e,c as t,ct as n,dt as r,lt as i,st as a,ut as o}from"./motion-Bu7Cpdab.js";import{l as s}from"./goes-C0Qzc1OJ.js";import"./bones-DqR9UIhL.js";var c=[{label:`body treads`,shader:`motionTreading`,count:()=>n[0]===0?0:t.lone,awake:`motionAwake`},{label:`body movement`,shader:`motionGoing`,count:()=>n[1]===0?0:t.stirs,awake:`motionAwake`},{label:`body poses by bones`,shader:`motionBones`,count:()=>t.bones,awake:`motionAwake`}],l=[],u=e.includes(`motionTrod`)?`motionTrod`:`motionTreads`,d=e.includes(`motionIth`)?`motionIth = ~i; `:(e.includes(`motionDue`)?`if (motionDue(k, motionRig(k), toWorld(vec3f(0.0), k), f32(motion_stirs_lies(s)) > 0.0, false, motion_stirs_sought(s), i) < 0.0) { return; } `:``)+`motionFollows(k, motion_stirs_hand(s), 0.0); `,f=s.includes(`motionGrounds`)?`motionGrounds(u32(motion_stirs_held(s)) >> 3u); `:``,p=`let s = motionStirs_k(i); let k = motion_stirs_body(s);`,m=`
var<storage, read> motionData: array<u32>;
var<storage, read_write> motionSaid: array<vec4f>;
var<storage, read_write> skeletons: array<vec4f>;
@compute @workgroup_size(96) fn motionBones(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_index) lane: u32) { motionLanes(wg.x, lane); }
// (the list's ith that stirs, its pose said by least to most: else none)
fn motionStirred(i: u32, least: u32, most: u32) -> bool {
  if (i >= motionStirs_count()) { return false; }
  ${p} let live = u32(motion_stirs_live(s));
  return live >= least && live <= most && has(k) && u32(motion_body_first(k)) != 0u && !motionLaid(k, f32(motion_stirs_lies(s)));
}
fn motionTreading(i: u32) { if (motionStirred(i, 0u, 0u)) { ${p} ${d}${u}(k, motion_stirs_over(s), u32(motion_stirs_near(s)), (u32(motion_stirs_held(s)) & 4u) != 0u); } }
fn motionGoing(i: u32) {
  if (!motionStirred(i, 1u, 1u)) { return; }
  ${p} let lies = f32(motion_stirs_lies(s)); let first = motion_body_first(k); let seat = motion_body_seat(k); let limp = u32(motion_limp_first(k)) != 0u; let whole = lies > 0.0 || limp;
  // (its ask's row a second: x first row, less once read posed (who waits is asked whole, unread); w less its seat; y how small, less as it waits)
  let at = arrayLength(&motionSaid) - 1u - i; let was = motionSaid[at]; let own = abs(was.x) == first && was.w == -seat && motionSince(was.z) <= 1.0;
  let every = motionEvery(i >> 6u, abs(was.y)); let waits = own && !whole && every != 0.0;
  if (waits && !motionTurn(every)) { motionSaid[at] = vec4f(was.x, -abs(was.y), camera.time, was.w); return; }
  let fresh = (!own || was.x > 0.0) && (waits || skeletons[u32(first)].x != seat);
  let O = motionSpot(vec3f(0.0), k);
  var seen = 0.0; var size = 0.0;
  for (var e = 0u; e < 2u; e++) { let late = e == 1u; if (late && !(seen < 0.0)) { continue; } let is = motionEyed(k, O, whole && !late, late || fresh || waits, select(motion_stirs_sought(s), 1.0, late), i); if (late) { size = -is; } else { seen = is; size = is; } }
  motionSaid[at] = vec4f(select(-first, first, fresh), size, camera.time, -seat);
  if (seen < 0.0) { return; }
  motionFollows(k, motion_stirs_hand(s), 1.0);
  // (a limp one follows every frame and goes while its pose is made, as that tells: this program has the shape's buffers and no word of the falls)
  if (limp && !fresh && motionSince(skeletons[u32(first) + 2u].w) > ${a}) { return; }
  motionTakes(f32((u32(motion_stirs_held(s)) >> 1u) & 1u)); ${f}motionGoes(k, O, lies, u32(motion_stirs_near(s)), u32(motion_stirs_feet(s)));
}
`;export{a as SOUGHT,l as listed,c as passes,i as posed,m as shader,o as tallies,r as untallied};