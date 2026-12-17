const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./motion-D-9DIKPN.js","./motion-C5o8icsR.js","./rolldown-runtime-DJQ7bB_9.js","./motion-CUEijbz8.js","./bodies-BU44sdOl.js","./eye-Dws8mssM.js","./words-Ch1EspAI.js","./preload-helper-D_Uo4vrB.js","./words-C2HKQcXc.js","./share-BdhdboZV.js","./larger-Cx2dqshc.js","./skin-BbUzTv5R.js","./ways-DAcr748Q.js","./bones-DqR9UIhL.js","./goes-DTz3HtrJ.js","./box-DbVQ3nuz.js","./land-B_1NWoiZ.js","./palm-B1Ry2iAQ.js","./arm-Nh5cinFt.js","./ray-D1lL3o7p.js","./cube-COpZH1KS.js","./outline-C8L49wQ4.js","./person-C8qqHFTN.js","./matter-BUSeEw6M.js","./fingers-BqVGrqWX.js","./covers-DXjnq0QK.js","./hand-BgSRNtTK.js","./hangs-Dwi6xXOV.js","./rigged-BulTgB5i.js"])))=>i.map(i=>d[i]);
import"./rolldown-runtime-DJQ7bB_9.js";import{c as e,vt as t}from"./person-C8qqHFTN.js";import{n}from"./matter-BUSeEw6M.js";import{i as r,n as i,r as a,t as o}from"./doll-DjkNdX1W.js";import{n as s}from"./corner-B2r1_CHd.js";import"./layers-Dh1y9hFN.js";import{t as c}from"./preload-helper-D_Uo4vrB.js";var l={},u=.05,body=()=>({head:2,legs:.8,arms:.95,torso:.94,wide:1.1,bulk:1.4,hands:1.3,feet:1.4,neck:.6}),d=c(()=>import(`./motion-D-9DIKPN.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28]),import.meta.url),moves=()=>d;function form(e,t){for(let n of o(e,t,u))t.cubes(i(n))}var f=[],p=!0,m=!0;function mesh(e,n,i){let a=i.avatar?.drawn;a&&r(e,t(a,body()),{body:body(),form,home:i.avatar.home,head:i.avatar.head,lost:i.avatar.lost,lod:3,cubed:!0},2)}var h=`
const voxelCube = ${u};
// (a cube's edge is turned over this share of its side, this far; and a cube's tone lies this far from its neighbour's)
const voxelEdge = 0.14;
const voxelTurn = 0.55;
const voxelVary = 0.09;
struct VertexOutput { at: vec3f, normal: vec3f, tone: vec3f, uv: vec2f, rest: vec3f, shade: f32, what: vec3u }
fn keep(c: VertexOutput) -> bool { return avatarKept(c.what.y, c.pixel.xy); }
// (a thing seen through casts no shadow and stands in no depth picture light is gathered by: lib/light's own hides asks its own
// castShadow, so the art says both)
fn castShadow(c: VertexOutput) -> bool { return c.what.y >> ${e.clear}u == 0u; }
fn hides(c: VertexOutput) -> bool { return castShadow(c); }
${s}fn vertex(v: VertexInput, k: Thing) -> VertexOutput {
  var c: VertexOutput; let s = motionSkin(v.at, v.normal.xyz, v.bones, v.weights, k); var at = s.at;
  // (a piece that stands only when: a lid, while they blink. Any other is folded away)
  let when = u32(v.tone2.a * 255.0 + 0.5);
  if (when >= 32u && !(when == ${a.shut}u && avatarShut(k, 0u) > 0.5)) { at = vec3f(0.0); }
  c.at = avatarAt(toWorld(at, k), k, avatarRest(v.at), select(1.0, 0.0, u32(v.tone.a * 255.0 + 0.5) == ${n.skin}u)); c.normal = rotate(s.normal, k);
  c.tone = avatarLinear(v.tone.rgb); c.uv = v.uv; c.shade = v.normal.w; c.rest = avatarRest(v.at);
  c.what = vec3u(u32(v.tone.a * 255.0 + 0.5), v.more.z, v.more.w);
  return c;
}
// HOW A CUBE TAKES LIGHT. c.uv counts cubes across a face of the lattice, so each cube is told from the next: its tone a little its
// own, its four edges turned over as a small solid's are, so an edge toward the light is bright and one away from it dark.
fn fragment(c: VertexOutput) -> Painted_ {
  let k = c.thing; let m = c.what.x;
  var n = normalize(c.normal); if (!c.frontFacing) { n = -n; }
  let toEye = camera.at - c.at; let v = toEye / max(length(toEye), 1.0e-4);
  // (cubes of the person that a pixel covers: a cube under three pixels is one tone, or it would crawl)
  let px = avatarTall / (max(pixels(1.0, c.at), 1.0e-3) * max(size_y(k), 1.0e-6)) / voxelCube;
  let near = 1.0 - smoothstep(0.2, 0.5, px); let fine = 1.0 - smoothstep(0.05, 0.16, px);
  let cell = floor(c.uv); let f = c.uv - cell; var tone = c.tone;
  let own = hash(u32(cell.x) + c.what.z * 4096u, u32(cell.y) + u32(abs(n.x) * 3.0 + abs(n.y) * 5.0));
  let grain = select(select(select(1.0, 0.5, m == ${n.skin}u || m == ${n.hair}u), 2.0, m == ${n.fur}u || m == ${n.moss}u), 0.0, m == ${n.glass}u || m == ${n.glow}u || m == ${n.eye}u);
  tone *= 1.0 + (own.x - 0.5) * 2.0 * voxelVary * grain * near;
  // (the ways across the face, a cube long, by how c.uv runs on the glass)
  let ux = dpdx(c.uv); let uy = dpdy(c.uv); let det = ux.x * uy.y - ux.y * uy.x;
  if (abs(det) > 1.0e-10 && near > 0.0) {
    let ax = dpdx(c.at); let ay = dpdy(c.at); let tu = (ax * uy.y - ay * ux.y) / det; let tv = (ay * ux.x - ax * uy.x) / det;
    let e = (1.0 - smoothstep(vec2f(0.0), vec2f(voxelEdge), 1.0 - f)) - (1.0 - smoothstep(vec2f(0.0), vec2f(voxelEdge), f));
    if (dot(tu, tu) > 0.0 && dot(tv, tv) > 0.0) { n = normalize(n + (normalize(tu) * e.x + normalize(tv) * e.y) * voxelTurn * fine); }
  }
  // (HOW A MATTER TAKES LIGHT IS ITS ONE LAW, corner.js avatarMatter, as in every art; of what that law names nothing, the art's own: skin, bone, an eye)
  // (a metal's cubes are its own tone, painted, lit as any cube: a flat face is no mirror, and a steel helm was cream in front and teal behind)
  var rough = 1.0; var glow = 0.0;
  if (m == ${n.skin}u) { rough = 0.6; }
  else if (m == ${n.bone}u) { rough = 0.3; }
  else if (m == ${n.eye}u) { rough = 0.12; }
  else if (m >= avatarLawFrom && m <= avatarLawTo) { let law = avatarMatter(m, vec4f(rough, 0.0, 0.0, glow)); tone = avatarMatterTone(m, tone, n, v); rough = law.x; glow = law.w; }
  // (the corner between cubes keeps a soft shade of its own)
  occlusion(mix(0.45, 1.0, c.shade)); soft_(select(0.45, 1.0, m == ${n.skin}u) * avatarFlesh * (1.0 - glow), tone);
  return avatarPixel(tone * (1.0 - glow), tone * 2.0 * glow, c.at, n, rough, 0.0, k, c.rest, max(dot(n, v), 0.0), c.pixel.xy);
}
`;export{mesh as a,h as c,f as i,p as l,body as n,moves as o,form as r,l as s,u as t,m as u};