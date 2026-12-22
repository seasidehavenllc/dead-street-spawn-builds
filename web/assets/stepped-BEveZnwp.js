import"./rolldown-runtime-DBHOpjJR.js";import{c as e}from"./motion-Bu7Cpdab.js";import{s as t}from"./person-BcXCHflZ.js";import{s as n}from"./rigged-DBBMsi5M.js";import"./hangs-DxunvomU.js";import"./skin-BIuijf64.js";new Proxy(function(){},{get:()=>()=>{}}),console.warn(`game: no library module lib/avatar/held`);var r=void 0,i=void 0,a=void 0,o=6,s=[{label:`people held`,shader:`avatarHolds`,count:()=>e.stirs,awake:`motionAwake`}],c=`
var<storage, read_write> heldPoses: array<vec4f>;
var<storage, read_write> skeletons: array<vec4f>;
var<storage, read_write> figureStirs: array<atomic<u32>>;
var<storage, read_write> figureWake: array<u32>;
var<storage, read> motionData: array<u32>;
fn avatarHolds(i: u32) {
  if (i >= motionStirs_count()) { return; }
  let s = motionStirs_k(i); let k = motion_stirs_body(s); if (!has(k)) { return; }
  let first = u32(motion_body_first(k)); let R = motionRig(k); if (first == 0u || R == 0u || motionData[R] != ${n}u) { return; }
  // (that their poses are held is said where lib/avatar's pass reads it, shown or not: when, a second over the clock. One who is held is given no waiting hand: it would be a doing at every throw of it, and one who stands is still)
  skeletons[first + 6u].y = camera.time + 1.0;
  let h = skeletons[first]; if (!motionShown(k, first, h)) { return; }
  // (no two step at one instant: each has the pace's beat of its own rows)
  var is = heldPoses[first]; let now = floor(camera.time * ${i}.0 + fract(f32(first) * 0.618)); let anew = is.w != h.z + 1.0 || abs(camera.time - is.x) > 0.5;
  // (ONE WHO HAS COME TO REST IS HELD AS THEY REST. Where a body lies still its rest's number is kept with its pose (lib/motion motionLaid), and in the frame it is so laid its bones are its rest's, ahead of the held ones being laid over them below: its pose is taken then, once a rest, with no give: nothing of it moves from there. Until then one who stands is held in a moment of their stand, their first where the first look comes as they stop, any other where it comes later (a program made late, a frame over half a second, one who is seen again), and that moment was held for good: of four who stood, heads 16 to 129 mm from the middle of their feet, by the play, where their rest has them 47 to 89 mm)
  let lies = f32(motion_stirs_lies(s)); let rests = motionLaid(k, lies) && heldPoses[first + 3u].w != lies;
  is.x = camera.time;
  var takes = false;
  if (anew || rests || now != is.y) {
    is.y = now; is.w = h.z + 1.0; let S = size_y(k); var far = 0.0; var feet = 0.0;
    for (var b = 0u; b < ${t.length}u; b++) { let o = first + motionHead + b * 2u; let r = S * motionV3(R + 8u + b * 16u); let d = distance(motionPut(skeletons[o], skeletons[o + 1u], r), motionPut(heldPoses[o], heldPoses[o + 1u], r)); far = max(far, d); feet = max(feet, d * f32(b == ${t.indexOf(`leftFoot`)}u || b == ${t.indexOf(`rightFoot`)}u)); }
    // (one whose feet stand where they stood sways and shifts their weight, and is drawn still: a joint of theirs gives three and a half times as far)
    let moves = anew || (rests && far > 0.0) || !(far < ${r} * S * select(1.0, 3.5, feet < ${.5*r} * S)); let settles = !moves && is.z >= 0.0 && now - is.z >= ${o}.0;
    // (and a drawing of them is another, sprites.js)
    takes = moves || settles; if (takes) { atomicStore(&figureStirs[1u + atomicAdd(&figureStirs[0], 1u) % ${a}u], first); figureWake[0] = 1u;
      is.z = select(-1.0, now, moves && !rests); }
  }
  // (and else their bones are as they are held, for whatever draws them or rides them)
  for (var n = 0u; n < ${2*n}u; n++) { let o = first + motionHead + n; if (takes) { heldPoses[o] = skeletons[o]; } else { skeletons[o] = heldPoses[o]; } }
  heldPoses[first] = is; if (rests) { heldPoses[first + 3u].w = lies; }
}
`;export{s as passes,c as shader};