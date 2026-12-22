import"./rolldown-runtime-DBHOpjJR.js";import{c as e}from"./motion-Bu7Cpdab.js";var t=[{label:`body pose overlays touching`,shader:`motionSaysTouching`,count:()=>e.onto?e.said:0,awake:`motionAwake`,spared:!0}],n=[],r=`
var<storage, read> motionData: array<u32>;
var<storage, read_write> motionSaid: array<vec4f>;
var<storage, read_write> skeletons: array<vec4f>;
// (a motion over the i-th body is asked to a thing or aims)
fn motionTouches(i: u32) -> bool { if (i >= motionSaid_count()) { return false; } for (var u = motion_said_over(motionSaid_k(i)); has(u); u = motion_over_next(u)) { let m = u32(motion_over_keys(u)); if (has(motion_over_to(u)) || (m > 1u && (motionData[m + 7u] & 0x7fff0000u) != 0u)) { return true; } } return false; }
@compute @workgroup_size(1) fn motionSaysTouching(@builtin(workgroup_id) w: vec3u, @builtin(num_workgroups) ws: vec3u) { let i = w.x + w.y * ws.x; if (motionTouches(i)) { motionLaysTouching(i); } }
`;export{t as n,r,n as t};