const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./motion-D-9DIKPN.js","./motion-C5o8icsR.js","./rolldown-runtime-DJQ7bB_9.js","./motion-CUEijbz8.js","./bodies-BU44sdOl.js","./eye-Dws8mssM.js","./words-Ch1EspAI.js","./preload-helper-D_Uo4vrB.js","./words-C2HKQcXc.js","./share-BdhdboZV.js","./larger-Cx2dqshc.js","./skin-BbUzTv5R.js","./ways-DAcr748Q.js","./bones-DqR9UIhL.js","./goes-DTz3HtrJ.js","./box-DbVQ3nuz.js","./land-B_1NWoiZ.js","./palm-B1Ry2iAQ.js","./arm-Nh5cinFt.js","./ray-D1lL3o7p.js","./cube-COpZH1KS.js","./outline-C8L49wQ4.js","./person-C8qqHFTN.js","./matter-BUSeEw6M.js","./fingers-BqVGrqWX.js","./covers-DXjnq0QK.js","./hand-BgSRNtTK.js","./hangs-Dwi6xXOV.js","./rigged-BulTgB5i.js","./stepped-C0ippAGi.js","./crowd-LmqBA4W5.js","./figure-Hpddm12P.js","./layers-Dh1y9hFN.js","./dressed-BjmwFHx4.js","./spun-HhYLUCvF.js","./feels-B1c2Fkus.js","./skins-CTDRT18p.js","./stuffs-ByeHhKDi.js","./homes-keVo9toC.js","./limbof-CenSoFE8.js","./marksquares-BQX8ZxK5.js","./inks-DFTvrKRi.js","./corner-B2r1_CHd.js","./held-BhawabBg.js","./sprites-Dan7g2-7.js","./sees-siUfIxEt.js"])))=>i.map(i=>d[i]);
import"./rolldown-runtime-DJQ7bB_9.js";import{F as e}from"./figure-Hpddm12P.js";import"./sprites-Dan7g2-7.js";import{F as t,M as n,N as r}from"./dressed-BjmwFHx4.js";import{n as i}from"./corner-B2r1_CHd.js";import{n as a}from"./homes-keVo9toC.js";import"./squares-CHpsys3P.js";import{Ar as o,kr as s}from"./person-C8qqHFTN.js";import{a as c,o as l,r as u,s as d}from"./layers-Dh1y9hFN.js";import{t as f}from"./preload-helper-D_Uo4vrB.js";var p={},m=!0,h=[`avatar/seat`],g=`avatar/seat`,_=f(()=>import(`./motion-D-9DIKPN.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28]),import.meta.url);f(()=>import(`./stepped-C0ippAGi.js`),__vite__mapDeps([29,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,22,21,23,24,25,28,27,26]),import.meta.url);var moves=()=>_,y=null,b=new Map;f(()=>import(`./crowd-LmqBA4W5.js`).then(e=>{y=e;for(let[t,n]of b)e.takes(t,n);b.clear()}),__vite__mapDeps([30,2,31,21,23,22,24,25,32,33,27,28,26,18,34,35,36,37,38,39,40,41,11,10,12,42,43,44,45,5,6,7]),import.meta.url);var body=()=>e(),wears=(e,t)=>{y?y.takes(e,t):b.set(e,t)},unworn=e=>{b.delete(e),y&&y.lets(e)},shows=e=>y!==null&&y.shows(e),x={},S=[],C=[1],w={cullMode:`none`},T=[-16,0,12,32,96,140],E=[-1,-.6,-.3,0,.3,.6,1],mesh=(e,t,n)=>{if(!n.avatar?.drawn)return;let v=(t,n)=>e.vertex(t*156/2/96,T[n]/96-.5,0);for(let e=0;e<T.length-1;e++)for(let t=0;t<E.length-1;t++){let n=E[t],r=E[t+1];v(n,e),v(r,e),v(r,e+1),v(n,e),v(r,e+1),v(n,e+1)}},D=1/8,O=.6,k=`
struct VertexOutput { at: vec3f, @interpolate(linear) square: vec2f, @interpolate(flat) aim: vec3f, @interpolate(flat) rest: vec3f, @interpolate(flat) seat: u32 }
// (the light their face is asked by: the world's sun, or from up, left and the eye's side)
fn pixelKey() -> vec3f { let said = sunDirection(); if (dot(said, said) > 0.25) { return normalize(said); } return normalize(camera.up * 0.75 - camera.right * 0.4 - camera.forward * 0.55); }
// (the way the card looks that a camera which looks along F sees them on, Y their up)
fn pixelCard(F: vec3f, Y: vec3f) -> vec3f { let level = F - Y * dot(F, Y); return normalize(level + F * (1.0 - length(level))); }
fn vertex(v: VertexInput, k: Thing) -> VertexOutput {
  var c: VertexOutput; let middle = toWorld(vec3f(0.0), k); c.at = middle; let seat = u32(avatar_seat(k) + 0.5); _ = unseen_; if (seat == 0u) { return c; }
  let size = max(vec3f(size_x(k), size_y(k), size_z(k)), vec3f(1.0e-9)); let wide = size.y / 96.0; let square = vec2f(v.at.x, v.at.y + 0.5) * 96.0;
  let X = rotate(vec3f(1.0, 0.0, 0.0), k); let Y = rotate(vec3f(0.0, 1.0, 0.0), k); let Z = rotate(vec3f(0.0, 0.0, 1.0), k);
  let eye = camera.at - middle; let floorAt = Y * (-0.5 * size.y); let R = camera.right; let U = camera.up; let F = camera.forward; let deepens = camera.fov != 0.0; let toFloor = floorAt - eye; let far = dot(toFloor, F); if (deepens && far < 1.0e-3) { return c; }
  // THE CARD STANDS through their floor, upright, lying back toward the eye as the eye rises over them, square to the glass as their floor is
  // (from right under them its edge is seen, and nothing of them)
  let card = pixelCard(F, Y); if (dot(F, Y) > 0.99) { return c; } let at2 = vec2f(dot(toFloor, R), dot(toFloor, U)) + square * wide; var start = eye; var way = R * at2.x + U * at2.y + F * far;
  if (!deepens) { start = eye + R * at2.x + U * at2.y; way = F; }
  var t = dot(floorAt - start, card) / dot(way, card);
  // (WHAT FALLS UNDER THEIR OWN FLOOR ON THE GLASS LIES ON IT, a part of a square over it: where the eye looks down so steeply that the floor brings it no nearer than ${O} of their height)
  let down = dot(way, Y); if (down < 0.0 && square.y < 0.0) { let on = (dot(floorAt - start, Y) + ${D} * wide) / down; if (on > 0.0 && on < t && (t - on) * length(way) < ${O} * size.y) { t = on; } }
  // (WHAT A LIGHT SEES OF THEM IS A CARD OF ITS OWN, and two cards through one foot cross: half of the one the eye sees lay in the other's shade, with a straight edge. So each corner of the light's goes down the light till it is behind the eye's, where its shade falls as it fell; but not far under the floor that shade is for)
  if (isDepth_ && !isMainCamera) {
    let ray = normalize(way); let stands = start + way * t - floorAt; let eyes = pixelCard(mainCamera.forward, Y); let by = dot(ray, eyes); let down = dot(ray, Y);
    let floors = select(9.0 * size.y, max(dot(stands, Y), 0.0) / -down + 0.2 * size.y, down < -0.01); t += clamp(0.03 * size.y - dot(stands, eyes) / select(min(by, -0.001), max(by, 0.001), by > 0.0), 0.0, min(1.5 * size.y, floors)) / length(way);
  }
  let W = start + way * t; c.rest = vec3f(-v.at.x, v.at.y + 0.5, 0.0) * avatarTall; c.at = avatarAt(toWorld(vec3f(dot(W, X), dot(W, Y), dot(W, Z)) / size, k), k, c.rest, 1.0); c.square = square; c.seat = seat;
  // (its light is asked of a face turned a third of a half turn from the light toward the eye)
  let key = pixelKey(); let seen = select(-F, -toFloor, deepens); let aside = seen - key * dot(seen, key); let up = U - key * dot(U, key);
  c.aim = normalize(key * 0.5 + normalize(select(up, aside, dot(aside, aside) > 1.0e-6 * dot(seen, seen))) * ${Math.sqrt(.75)}); return c;
}
// (a pixel of it, as many places of the drawing as it covers, four a side at the most: its tone, as light, and how much of it glows; under nought where less than half of it is drawn. AN ANSWER OF FOUR NUMBERS IS LEFT BY keep FOR THE PAINT, which asks it by the same words: a struct is worked out by both)
fn pixelSeen(seat: u32, q: vec2f, over: vec2f) -> vec4f {
  var s = vec4f(0.0); var much = 0.0; let n = i32(clamp(ceil(max(over.x, over.y)), 1.0, 4.0));
  for (var j = 0; j < n; j++) { for (var i = 0; i < n; i++) { let u = figureAt(seat, q + vec2f(78.0, 16.0) + ((vec2f(f32(i), f32(j)) + 0.5) / f32(n) - 0.5) * over); if (u == 0u) { continue; } much += 1.0; s += vec4f(avatarLinear(vec3f(f32(u & 255u), f32((u >> 8u) & 255u), f32((u >> 16u) & 255u)) / 255.0), f32((u >> 26u) & 1u)); } }
  return select(vec4f(-1.0), s / max(much, 1.0), 2.0 * much >= f32(n * n));
}
fn keep(c: VertexOutput) -> bool { let over = vec2f(dpdx(c.square.x), dpdy(c.square.y)); return pixelSeen(c.seat - 1u, c.square, abs(over)).a >= 0.0; }
${i}fn fragment(c: VertexOutput) -> Painted_ {
  let over = vec2f(dpdx(c.square.x), dpdy(c.square.y)); let s = pixelSeen(c.seat - 1u, c.square, abs(over)); soft_(0.33 * avatarFlesh * (1.0 - s.a), s.rgb);
  return avatarPixel(s.rgb * (1.0 - s.a), s.rgb * 2.0 * s.a, c.at, c.aim, 1.0, 0.0, c.thing, c.rest, 1.0, c.pixel.xy + (floor(c.square) + 0.5 - c.square) / select(over, vec2f(1.0), abs(over) < vec2f(1.0e-6)));
}
`;export{x as attributes,body,a as came,m as cards,n as holds,u as homed,r as lacks,S as listed,C as lods,mesh,moves,s as nobody,t as none,w as pipeline,h as requires,o as roll,p as schema,k as shader,shows,g as stead,c as tables,d as tones,unworn,wears,l as words};