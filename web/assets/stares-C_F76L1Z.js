import"./rolldown-runtime-DBHOpjJR.js";import{t as e}from"./outline-D-sxB8Ar.js";import{G as t,_ as n,o as r,ti as i,y as a}from"./person-DhiMdTu1.js";import{i as o,t as s}from"./feels-dlAWGn_f.js";import"./corner-Bope8uX6.js";import"./mood-CjdiVoxA.js";import"./skin-BIuijf64.js";var c=having(`avatar/feels`),l=new Map,u=[],gives=e=>{if(l.has(e))return;let t=u.pop()??++o.most;l.set(e,t),e[`avatar/feels`]={row:t}};for(let e of having(`avatar`))gives(e);on(`frame`,()=>{for(let e of gone(`avatar`)){let t=l.get(e);t!==void 0&&(l.delete(e),u.push(t),e[`avatar/feels`]!==void 0&&delete e[`avatar/feels`])}for(let e of changed(`avatar.face`))gives(e)});var d=[{label:`people faces`,shader:`avatarStares`,count:()=>l.size,moving:!1,spared:!0}],f=[e-t.headCentre[1],t.headCentre[2]+.075],g=e=>e.toFixed(5),p=`
${i.wgsl}
var<storage, read> skeletons: array<vec4f>;
var<storage, read_write> avatarFaces: array<vec4f>;
fn avatarStares(i: u32) {
  if (i >= avatarFelts_count()) { return; } let k = avatarFelts_k(i); let r = 10u * u32(avatar_feels_row(k)); if (r == 0u || r + 10u > arrayLength(&avatarFaces)) { return; }
  let first = u32(motion_body_first(k)); let h = skeletons[first]; let shown = motionShown(k, first, h); let lives = f32(first != 0u); let playing = avatar_mood_on(k);
  // (what their driver says, and the effort of one who runs or falls, by how fast their body goes (its own rows, lib/motion): from over a walk on, whole at a sprint. One a guard holds makes none)
  var on = playing > 0.0; var jaw = vec4f(0.0); var brow = vec4f(0.0); var lip = vec4f(0.0); var odd = vec4f(0.0);
  if (on) { jaw = vec4f(avatar_mood_n(k, 0u), avatar_mood_n(k, 1u), avatar_mood_n(k, 2u), avatar_mood_n(k, 3u)); brow = vec4f(avatar_mood_n(k, 4u), avatar_mood_n(k, 5u), avatar_mood_n(k, 6u), avatar_mood_n(k, 7u)); lip = vec4f(avatar_mood_more(k, 0u), avatar_mood_more(k, 1u), avatar_mood_more(k, 2u), avatar_mood_more(k, 3u)); odd = vec4f(avatar_mood_more(k, 4u), avatar_mood_more(k, 5u), avatar_mood_more(k, 6u), avatar_mood_more(k, 7u));
    jaw += vec4f(avatar_mood_said(k, 0u), 0.0, avatar_mood_said(k, 1u), avatar_mood_said(k, 2u)); lip.x += avatar_mood_said(k, 3u); brow.x += avatar_mood_said(k, 4u); }
  let sits = length(avatar_sit(k)) > 0.0; let grown = (u32(avatar_face(k, ${a.bits}) + 0.5) & ${n.grown}u) != 0u; if ((first != 0u) & !sits & grown) {
    let runs = smoothstep(2.6, 7.0, length(skeletons[first + 2u].xyz)); /* (who says how she stands is glad to be looked at: a small smile that her cheeks and her lower lids join, less of it as her face does something) */ if ((abs(avatar_move(k, 0u)) > 7.5) & (playing < 1.5)) { let glad = (1.0 - runs) * (1.0 - min(1.0, abs(jaw.y))); on = true; jaw += glad * vec4f(0.0, 0.6, 0.08, 0.0); brow.z += 0.16 * glad; } if (runs > 0.0) { let free = runs * (1.0 - min(1.0, abs(jaw.y))); on = true; jaw += free * vec4f(0.14, 0.0, 0.3, 0.22); brow += free * vec4f(-0.25, 0.5, 0.4, 0.0); }
  }
  // (a plainly grown woman with the heroine's figure, her stand says so, stances.js rides: her eyes stay on who stands before her)
  let blinks = avatarBlinks(k, 0u); let seed = fract(avatar_face(k, ${a.iris}) * 0.00137 + avatar_face(k, ${a.browTone}) * 0.00021); let hers = (first != 0u) & grown & (avatar_move(k, 0u) > 4.5);
  // (and her brow, which climbs from a low inner end, is level as she laughs: lifted as it is, it is a wicked laugh)
  if (hers) { brow.y -= 0.3 * smoothstep(0.85, 1.25, jaw.y); }
  avatarFaces[r] = jaw; avatarFaces[r + 1u] = brow; avatarFaces[r + 2u] = lip; avatarFaces[r + 3u] = odd;
  // (how the head stands: its bone's turn and place; of one no bones move, as it was made)
  let bone = first + motionHead + ${2*r.head}u; var T = vec4f(0.0, 0.0, 0.0, 1.0); var A = vec4f(0.0, 0.0, 0.0, 1.0); if (shown) { T = skeletons[bone]; A = skeletons[bone + 1u]; } let q = normalize(A);
  let own = motionSize(k); let big = avatar_face(k, ${a.headS}); let at = vec3f(0.0, 0.5 - big * ${g(f[0]/e)} + (big * avatar_face(k, ${a.eyeY}) / ${e}), -big * ${g(f[1]/e)});
  let eye = motionSpot(motionPut(T, A, select(own, vec3f(own.y), !shown || h.w > 0.5) * at) / own, k); let ahead = normalize(rotate(motionTurns(q, vec3f(0.0, 0.0, -1.0)), k)); let up = normalize(rotate(motionTurns(q, vec3f(0.0, 1.0, 0.0)), k));
  // (they look elsewhere at a blink, and once between two; one glance in five goes away from who stands there, of her above and of whoever smiles none, and hers are small)
  let mid = 0.45 * (blinks.x + blinks.y); let past = step(mid, blinks.x); let n = 2.0 * blinks.z + past; let j = smoothstep(0.0, 0.1, blinks.x - past * mid);
  let here = mix(vec2f(avatarHash(vec2f(n - 1.0, seed * 37.0)), avatarHash(vec2f(n - 1.0, seed * 53.0 + 2.0))), vec2f(avatarHash(vec2f(n, seed * 37.0)), avatarHash(vec2f(n, seed * 53.0 + 2.0))), j) - 0.5;
  let away = (1.0 - clamp(jaw.y, 0.0, 1.0)) * select(mix(step(0.8, avatarHash(vec2f(n - 1.0, seed * 71.0 + 5.0))), step(0.8, avatarHash(vec2f(n, seed * 71.0 + 5.0))), j), 0.0, hers); let roams = here * lives * select(1.0, 0.4, hers);
  // (what a game says of it goes over that by how far it is meant: mood.js look, eyes)
  let meant = avatar_mood_eyes(k, 2u); let sought = avatar_mood_look(k, 3u); let says = vec2f(avatar_mood_eyes(k, 0u), avatar_mood_eyes(k, 1u)) + roams * select(0.1, select(0.0, 0.06, playing < 1.5), sought > 0.0);
  avatarFaces[r + ${s.own}u] = vec4f(roams, 1.0 - 0.85 * away * lives * (1.0 - clamp(-meant, 0.0, 1.0)), avatarShut(k, 0u)); avatarFaces[r + ${s.ahead}u] = vec4f(ahead, f32(on)); avatarFaces[r + ${s.up}u] = vec4f(up, clamp(sought, 0.0, 1.0)); avatarFaces[r + ${s.eye}u] = vec4f(eye, clamp(meant, 0.0, 1.0));
  avatarFaces[r + ${s.sought}u] = vec4f(motionSpot(vec3f(0.0), k) + vec3f(avatar_mood_look(k, 0u), avatar_mood_look(k, 1u), avatar_mood_look(k, 2u)), 0.0); avatarFaces[r + ${s.says}u] = vec4f(says, 0.0, 0.0);
}
`;export{c as avatarFelts,d as passes,p as shader};