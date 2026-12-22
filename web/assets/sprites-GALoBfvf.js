import"./rolldown-runtime-DBHOpjJR.js";import{a as e,w as t,x as n}from"./figure-3vNNDSOp.js";import"./inks-B8redS-1.js";import{n as r,t as i}from"./held-BPLzyKmn.js";import{t as a}from"./sees-DkfdrHTp.js";import{C as o,a as s,f as c,m as l,pt as u}from"./person-BcXCHflZ.js";var d=new Map;function firstMade(e,t,n){let r=parts(e).find(e=>e.property===t),i=r?.mesh;if(typeof i!=`function`)return!1;let a=gpu.mesh(i,e),home=t=>{d.get(e)===a&&(d.delete(e),n(t,r))};return d.set(e,a),a.then(home,home),!0}var f=having(`avatar/figure`),p=936,m=624,h=64,g=32768,_=new Uint32Array(6),v=16,y=0,b=!1,x={figureTone:{format:`rgba8unorm`,size:[p,m]},figureForm:{format:`rgba8unorm`,size:[p,m]},figureDeep:{format:`depth32float`,size:[p,m]}},S={figureSeats:_,figureWas:()=>8*e*6,figureIs:()=>8*e*6,figureSays:()=>1536,figureSquares:()=>4*e*v},cells=()=>y*e,C=[{label:`people drawn`,shader:`figureSaid`,target:[`figureTone`,`figureForm`,`figureDeep`],camera:figureView,times:()=>+(y>0)},{label:`people in squares`,shader:`figureMost`,count:cells},{label:`people tidied`,shader:`figureTidy`,count:cells},{label:`people asked again`,shader:`figureAsks`,count:()=>y},{label:`people faces`,shader:`figureHeads`,count:()=>y>0?w.size:0},{label:`people inked`,shader:`figureInks`,count:cells}];function figureView(e,t){let r=y||1,i=Math.min(r,3)*156,a=Math.ceil(r/3)*156;t.at.space=n,t.at.x=i/128,t.at.y=(312-a/2)/64,t.at.z=2,t.rotation.x=0,t.rotation.y=0,t.rotation.z=0,t.fov=-1,t.size.x=i/64,t.size.y=a/64,t.size.z=8,t.resolution.x=i*2,t.resolution.y=a*2}var w=new Map,T=[],E=new Set,D=[];function figured(e,t,n,r=null){let i=T.indexOf(null);if(i<0&&(i=T.length),i>=v){v*=2;for(let e of w.values())again(e)}let a={key:e,thing:t,prop:n,whose:r,still:r===null,seat:i,slot:255,drew:-1,seen:r===null,next:-1,own:!1,mark:0,came:r===null?0:-1};return T[i]=a,w.set(e,a),n(t).seat=i,again(a),r!==null&&O.add(a),a}var O=new Set,k=new Set,asksFirst=e=>{O.delete(e),k.add(e);let home=()=>{k.delete(e),e.came=e.mark,again(e),nexts()};firstMade(e.thing,`avatar/figure`,home)||home()},nexts=()=>{for(let e of O){if(k.size>0)return;asksFirst(e)}};function unfigured(e){let t=w.get(e);if(t===void 0)return null;for(w.delete(e),E.delete(t),d.delete(t.thing),O.delete(t),k.delete(t),T[t.seat]=null;T.at(-1)===null;)T.pop();for(;v>16&&T.length*4<=v;)v/=2;return lays(t,255),t}var owes=e=>{e.seen&&E.add(e)};function again(e){e.next=-1,owes(e)}var lays=(e,t)=>{let r=e.thing.at;if(r===void 0)return;if(t===255){if(e.slot!==255){e.slot=255;let t=e.prop(e.thing);t!==void 0&&(t.slot=255),r.y=-100}return}r.space!==2147482e3&&(r.space=n);let i=(t%3+.5)*2.4375,a=(2-Math.floor(t/3)-.5)*2.4375;if(e.slot===t){(r.x!==i||r.y!==a)&&(r.x=i,r.y=a,e.own=!1);return}let o=D[t];e.slot=e.prop(e.thing).slot=t,o?.slot===t&&lays(o,255),D[t]=e,r.x!==i&&(r.x=i),r.y=a},A=[],sooner=(e,t)=>e.drew-t.drew||e.seat-t.seat;function drawing(e){if(y>0){for(let e of D)b?e.own=!0:w.get(e.key)===e&&again(e);y=0,a.many=0}if(E.size===0)return nexts(),!1;A.length=0;for(let t of E)e>t.next&&A.push(t);A.sort(sooner);for(let t=0;t<A.length&&y<6;t++){let n=A[t];n.own&&d.has(n.thing)||!n.still&&!n.whose.stands(n)||(O.has(n)&&asksFirst(n),lays(n,y),_[y++]=n.seat+(n.own?0:g)+(n.still?0:n.whose.code(n)*65536),n.drew=e,n.next=e+1/i-.004,E.delete(n))}if(y>0){for(;D.length>y;){let e=D.pop();e.slot===D.length&&lays(e,255)}gpu.writeBuffer(_,0,y),a.many=w.size,b=C.every(e=>e.ran)}return nexts(),y>0}on(`meshed`,(e,t)=>{let n=w.get(t?.[`avatar/figure`]?.of??t);n!==void 0&&n.thing===t&&(n.came=n.mark,again(n))});var waits=e=>e.came!==e.mark||e.next<0&&E.has(e);canvas.pending(()=>{let e=+(y>0&&!b);for(let t of w.values())!t.still&&t.seen&&waits(t)&&e++;return e}),on(`end`,()=>{for(let e of w.values())d.delete(e.thing);w.clear(),E.clear(),O.clear(),k.clear()});var j=[`figureSquares`,`figureSaying`,`figureTold`,`figureCellAt`,`figureHeadOf`],heads=(e,t,n,r,i,a)=>`
fn ${e}(i: u32) {
  if (i >= ${t}_count()) { return; } let k = ${t}_k(i); let slot = u32(${n}_slot(k) + 0.5); if (slot >= 6u) { return; }
  let o = ${n}_of(k); let s = ${r}; let hs = ${a}, ${l.headS}); let mid = vec3f(${a}, ${l.headX}), ${a}, ${l.headY}), ${a}, ${l.headZ})); let long = ${n}_along(k);
  // (a place of the standard head, from its middle, as it is drawn: in squares, from their floor's middle, up; z to the eye)
  var at: array<vec3f, 3>; var local = array<vec3f, 3>(vec3f(0.0, ${a}, ${l.eyeY}), 0.1), vec3f(0.0, -0.094 * long, 0.05), vec3f(0.0, 0.1 * long, 0.05)); var way = vec3f(0.0);
  for (var e = 0u; e < 3u; e++) { let r = mid + local[e] * hs; let q = ${i}(vec3f(-r.x, r.y, -r.z) / avatarTall - vec3f(0.0, 0.5, 0.0), vec3f(0.0, 0.0, -1.0), vec4u(${s.head}u, 0u, 0u, 0u), vec4f(1.0, 0.0, 0.0, 0.0), ${i===`motionSkin`?`o`:`k`}); let p = q.at * s.size + vec3f(0.0, 0.5 * s.size.y, 0.0); at[e] = vec3f(dot(p, s.across), dot(p, s.upward), -dot(p, s.to)) / s.wide; way = q.normal; }
  // (of their face's numbers: its bits, how thick a brow is, how wide a mouth, how open, what is inside it, how painted)
  let face = array<f32, 6>(${a}, ${l.bits}), ${a}, ${l.browThick}), ${a}, ${l.mouthWide}), ${a}, ${l.open}), ${a}, ${l.inside}), ${a}, ${l.lips}));
  figureHeadOf(slot, s.low, at, normalize(vec3f(dot(way, s.across), dot(way, s.upward), -dot(way, s.to))), 2.0 * 0.094 * ${n}_across(k) * hs * s.tall / avatarTall, face, u32(${n}_rim(k) + 0.5), u32(${n}_lens(k) + 0.5), u32(${n}_kinds(k) + 0.5), array<f32, ${M.length}>(${M.map(e=>`f32(${n}_${e}(k))`).join(`, `)}));
}
`,M=[`dark`,`iris`,`white`,`lid`,`brow`,`lip`,`half`,`under`,`deep`,`own`,`beard`,`lipSmall`,`halfSmall`],N=Object.fromEntries(`kind.to.eye.first.w.ew.gap.left.right.turns.mouth.far.edge.noseX.noseY.dropX.dropY.hx.bits.dark.iris.white.lid.brow.lip.half.under.deep.own.beard.rim.lens.maw.making`.split(`.`).map((e,t)=>[e,t])),P=`
var<storage, read> figureSeats: array<u32>;
var<storage, read> figureSights: array<vec4f>;
var<storage, read_write> figureStirs: array<atomic<u32>>;
var<storage, read_write> figureWake: array<u32>;
// (a drawing of another making than the one that is asked for, or in which nothing is yet, is owed another)
fn figureAsks(slot: u32) { let w = figureSeats[slot]; let making = w >> 16u; if (making != 0u && u32(figureTold(slot, ${N.making}u) + 0.5) != making) { atomicStore(&figureStirs[1u + atomicAdd(&figureStirs[0], 1u) % ${r}u], 0x80000000u | (w & 32767u)); figureWake[0] = 1u; } }
var<storage, read_write> figureWas: array<u32>;
var<storage, read_write> figureIs: array<u32>;
var<storage, read_write> figureSays: array<f32>;
var<storage, read_write> figureSquares: array<u32>;
fn figureByte(v: f32) -> u32 { return u32(v * 255.0 + 0.5); }
// A SQUARE IS WHAT MOST OF IT SHOWS (and half of it is enough to know: none of the rest is more)
fn figureMost(i: u32) {
  let slot = i / ${e}u; let s = i % ${e}u; let from = vec2i(vec2u((slot % 3u) * 156u + s % 156u, (slot / 3u) * 156u + s / 156u) * 2u);
  var tone: array<u32, 4>; var form: array<vec4f, 4>; var of_: array<u32, 4>; var full = 0u;
  for (var n = 0u; n < 4u; n++) { let px = from + vec2i(vec2u(n % 2u, n / 2u)); let t = textureLoad(figureTone, px, 0); tone[n] = pack4x8unorm(t); if (t.a > 0.0) { full++; form[n] = textureLoad(figureForm, px, 0); of_[n] = figureByte(form[n].z); } }
  var most = 0u; var best = 0u; var sum = vec4f(0.0);
  if (full > 1u) {
    for (var n = 0u; n < 4u; n++) { if (tone[n] >> 24u == 0u) { continue; } var m = 0u; var f = vec4f(0.0); for (var e = 0u; e < 4u; e++) { if (tone[e] == tone[n] && of_[e] >> 4u == of_[n] >> 4u && tone[e] >> 24u != 0u) { m++; f += form[e]; } } if (m > most) { most = m; best = n; sum = f; if (2u * most >= full) { break; } } }
    // (most: half its places and over; a foot and what is held are narrow, a third of them, and none of either is left out)
    let g = of_[best] & 15u; let narrow = g == 8u || g == 10u || g == 15u; if (full < select(2u, 2u, narrow)) { most = 0u; }
  }
  // (the lowest corner says which words the mesh was of: figure.js MARKS, and crowd.js code)
  if (s == 24180u) { figureHold(slot, ${N.making}u, f32(select(0u, (tone[best] & 127u) + 128u * ((tone[best] >> 8u) & 255u) + 1u, most > 0u))); most = 0u; }
  if (most == 0u) { figureWas[2u * i] = 0u; figureWas[2u * i + 1u] = 0u; return; }
  let mean = sum / f32(most); figureWas[2u * i] = tone[best]; figureWas[2u * i + 1u] = pack4x8unorm(vec4f(mean.xy, f32(of_[best]) / 255.0, mean.w));
}
fn figureWasAt(slot: u32, x: i32, y: i32) -> vec2u { if (x < 0 || y < 0 || x >= 156 || y >= 156) { return vec2u(0u); } let i = 2u * (slot * ${e}u + u32(y * 156 + x)); return vec2u(figureWas[i], figureWas[i + 1u]); }
fn figureCellAt(slot: u32, x: i32, y: i32) -> vec2u { if (x < 0 || y < 0 || x >= 156 || y >= 156) { return vec2u(0u); } let i = 2u * (slot * ${e}u + u32(y * 156 + x)); return vec2u(figureIs[i], figureIs[i + 1u]); }
fn figureLike(a: vec2u, b: vec2u) -> bool { return a.x == b.x && ((a.y ^ b.y) & 0xf00000u) == 0u; }
// (no square stands alone, and none is missing alone)
fn figureTidy(i: u32) {
  let slot = i / ${e}u; let s = i % ${e}u; let x = i32(s % 156u); let y = i32(s / 156u); var me = figureWasAt(slot, x, y);
  var q = array<vec2u, 4>(figureWasAt(slot, x + 1, y), figureWasAt(slot, x - 1, y), figureWasAt(slot, x, y + 1), figureWasAt(slot, x, y - 1)); var full = 0u; var like = 0u;
  for (var n = 0u; n < 4u; n++) { if (q[n].x == 0u) { continue; } full++; if (figureLike(q[n], me)) { like++; } }
  let g = (me.y >> 16u) & 15u; let alone = like < select(1u, 2u, ((me.x >> 24u) & 4u) != 0u);
  if (me.x != 0u && full <= 1u && g != 15u) { me = vec2u(0u); }
  else if (select(alone && full > 1u, full >= 3u, me.x == 0u)) {
    // (what is most round it is asked for where it is to become that, and nowhere else)
    var best = vec2u(0u); var most = 0u; for (var n = 0u; n < 4u; n++) { if (q[n].x == 0u) { continue; } var m = 0u; for (var e = 0u; e < 4u; e++) { if (q[e].x != 0u && figureLike(q[e], q[n])) { m++; } } if (m > most) { most = m; best = q[n]; } }
    // (what is drawn a square at a time stands as it is drawn, and so does a detail of a thing on the thing: a cap's badge)
    if (me.x == 0u) { me = best; } else if (most >= 2u && ((me.y >> 20u) & 15u) != 15u && (g < 13u || ((best.y ^ me.y) & 0xff0000u) != 0u)) { me = vec2u(best.x, (best.y & 0xffffffu) | (me.y & 0xff000000u)); }
  }
  figureIs[2u * i] = me.x; figureIs[2u * i + 1u] = me.y;
}
fn figureHold(slot: u32, n: u32, v: f32) { figureSays[slot * ${h}u + n] = v; }
fn figureTold(slot: u32, n: u32) -> f32 { return figureSays[slot * ${h}u + n]; }
fn figureSaying(slot: u32, n: u32) -> i32 { return i32(round(figureSays[slot * ${h}u + n])); }
// A FACE IS A FEW DRAWN PIECES laid where the head's own places fall. figureHeadOf: how this one is laid. at: between the eyes, the chin, the crown; way: the way it faces; hw: how many squares across it is, as from before
fn figureFaceAt(slot: u32, x: i32, y: i32) -> bool { let c = figureCellAt(slot, x, y).x; return c != 0u && ((c >> 24u) & 7u) == 5u; }
fn figureFaced(slot: u32, x: i32, y: i32) -> bool { let c = figureCellAt(slot, x, y).x; return c != 0u && ((c >> 24u) & 4u) != 0u; }
// (a brow is drawn where hair leaves more of a face than it)
fn figureBare(slot: u32, x: i32, y: i32) -> bool { return figureFaceAt(slot, x, y + 1) && (figureFaceAt(slot, x - 1, y) || figureFaceAt(slot, x + 1, y)); }
fn figureSpan(slot: u32, x: i32, y: i32) -> vec3i {
  var at = x; var ok = false; for (var d = 0; d < 5; d++) { let e = x + select(-((d + 1) / 2), d / 2, d % 2 == 0); if (figureFaceAt(slot, e, y)) { at = e; ok = true; break; } } if (!ok) { return vec3i(0); }
  var lo = at; var hi = at; for (var n = 0; n < 24 && figureFaceAt(slot, lo - 1, y); n++) { lo--; } for (var n = 0; n < 24 && figureFaceAt(slot, hi + 1, y); n++) { hi++; } return vec3i(lo, hi, 1);
}
fn figureEyes(w: i32) -> vec2i { if (w <= 4) { return vec2i(1, max(w - 2, 1)); } if (w == 5) { return vec2i(1, 1); } if (w == 6) { return vec2i(1, 2); } if (w <= 9) { return vec2i(2, w - 6); } if (w <= 11) { return vec2i(3, w - 8); } if (w <= 13) { return vec2i(3, w - 9); } return vec2i(i32(round(f32(w) * 0.24)), i32(round(f32(w) * 0.28))); }
fn figureWord(t: vec3f) -> f32 { let b = vec3u(clamp(t, vec3f(0.0), vec3f(1.0)) * 255.0 + 0.5); return f32(b.x | (b.y << 8u) | (b.z << 16u)); }
fn figureHeadOf(slot: u32, low: f32, at: array<vec3f, 3>, way: vec3f, hw: f32, face: array<f32, 6>, rim: u32, lens: u32, kinds: u32, tone: array<f32, ${M.length}>) {
  for (var n = 0u; n < ${N.making}u; n++) { figureHold(slot, n, 0.0); }
  // (as they are drawn: across from the drawing's left, down from its top)
  let mid = vec2f(at[0].x + 78.0, 156.0 + low - at[0].y); let chin = 156.0 + low - at[1].y; let top = 156.0 + low - at[2].y; let fh = chin - top; let bits = u32(face[0] + 0.5); figureHold(slot, ${N.hx}u, round(mid.x));
  if ((bits & ${c.face}u) == 0u || way.z < -0.2) { return; }
  let yaw = atan2(way.x, way.z); let side = abs(yaw) > 1.0; let to = select(-1, 1, yaw > 0.0); let e = i32(floor(mid.y)); let small = fh < 7.2;
  let span = figureSpan(slot, i32(floor(mid.x)), e); if (span.z == 0) { return; }
  // (a lash: a dark lid, and a square past the eye's outer corner)
  let lash = (kinds & 1u) != 0u && (kinds & 128u) == 0u;
  // (ITS TONES ARE OF WHO IS DRAWN, and of no drawing: laid as they are said. Each drawing worked them out here, fifteen ways back to a screen's tone in one text, and a first face waited for a compiler to lay them all)
  ${M.slice(0,11).map((e,t)=>`figureHold(slot, ${N[e]}u, tone[${t}]);`).join(` `)} if (fh < 6.5) { figureHold(slot, ${N.lip}u, tone[11]); figureHold(slot, ${N.half}u, tone[12]); }
  figureHold(slot, ${N.maw}u, select(face[4], ${u(o)}.0, face[4] < 0.0)); figureHold(slot, ${N.rim}u, f32(rim)); figureHold(slot, ${N.lens}u, f32(lens)); figureHold(slot, ${N.to}u, f32(to)); figureHold(slot, ${N.eye}u, f32(e)); figureHold(slot, ${N.bits}u, f32((kinds & 2u) | select(0u, 1u, lash) | ((kinds & 28u) << 3u) | select(0u, 4u, face[2] > 0.0 && fh > 4.6 && (kinds & 32u) == 0u) | select(0u, 8u, small) | select(0u, 16u, face[1] > 0.0037) | select(0u, 256u, (bits & ${c.cat}u) != 0u) | select(0u, select(512u, 1536u, face[3] > 0.5), (bits & ${c.grown}u) != 0u && face[3] > 0.15) | select(0u, 2048u, (bits & ${c.teeth}u) != 0u) | select(0u, 4096u, face[5] > 0.4)));
  let chinRow = i32(floor(chin - 0.3)); let lowest = max(chinRow - 1, e + 2); figureHold(slot, ${N.mouth}u, f32(select(clamp(i32(round(f32(e) + f32(chinRow - e) * 0.62)), e + 2, lowest), min(e + 2, max(chinRow - 1, e + 1)), small)));
  let shown = span.y - span.x + 1;
  if (!side) {
    // (as wide as it is made, less as it is turned: about its own middle, or turned at the edge it is turned to; where hair leaves less of it, as wide as that)
    let turns = select(0, to, abs(yaw) > 0.2); var w = max(4, i32(round(hw * (0.7 + 0.3 * way.z)))); var first = i32(round(mid.x - f32(w) * 0.5));
    if (turns != 0) { w = max(4, min(w, shown)); first = select(span.x, span.y - w + 1, to > 0); } else if (shown < w && shown >= 5) { w = shown; first = span.x; }
    let q = figureEyes(w); let s0 = (w - 2 * q.x - q.y) / 2; figureHold(slot, ${N.kind}u, 1.0); figureHold(slot, ${N.first}u, f32(first)); figureHold(slot, ${N.w}u, f32(w)); figureHold(slot, ${N.ew}u, f32(q.x)); figureHold(slot, ${N.gap}u, f32(q.y)); figureHold(slot, ${N.left}u, f32(first + s0)); figureHold(slot, ${N.right}u, f32(first + w - s0 - q.x)); figureHold(slot, ${N.turns}u, f32(turns)); return;
  }
  let edge = select(span.x, span.y, to > 0); figureHold(slot, ${N.kind}u, 2.0); figureHold(slot, ${N.w}u, f32(shown)); figureHold(slot, ${N.edge}u, f32(edge)); figureHold(slot, ${N.far}u, f32(edge - select(0, to, shown > 3)));
  // (from the side its nose stands a square out of it, and under its lip it goes in by one, over its chin)
  let ny = select(figureSaying(slot, ${N.mouth}u) - 1, e + 1, small); var nx = edge; if (!figureFaceAt(slot, nx, ny)) { nx -= to; } for (var n = 0; n < 3 && figureFaceAt(slot, nx + to, ny); n++) { nx += to; }
  if (figureFaceAt(slot, nx, ny) && figureFaceAt(slot, nx, ny - 1) && figureCellAt(slot, nx + to, ny).x == 0u && figureCellAt(slot, nx + to, ny - 1).x == 0u && figureFaced(slot, nx - to, ny + 1)) { figureHold(slot, ${N.noseX}u, f32(nx + to)); figureHold(slot, ${N.noseY}u, f32(ny)); }
  let dy = figureSaying(slot, ${N.mouth}u) + 1; var dx = nx; if (!figureFaced(slot, dx, dy)) { dx -= to; } for (var n = 0; n < 2 && figureFaced(slot, dx + to, dy); n++) { dx += to; }
  if (!small && figureFaceAt(slot, dx, dy) && figureFaceAt(slot, dx - to, dy) && figureFaceAt(slot, dx, dy - 1) && figureFaceAt(slot, dx, dy + 1) && figureCellAt(slot, dx + to, dy).x == 0u) { figureHold(slot, ${N.dropX}u, f32(dx)); figureHold(slot, ${N.dropY}u, f32(dy)); }
}
// figureFeature: which of its tones a face has at a square of it, by where it lies in what the slot is told (-1: its own). bare: the square is skin, and not a beard
fn figureFeature(slot: u32, x: i32, y: i32, bare: bool) -> i32 {
  let kind = figureSaying(slot, ${N.kind}u); if (kind == 0) { return -1; } let e = figureSaying(slot, ${N.eye}u); let my = figureSaying(slot, ${N.mouth}u); let w = figureSaying(slot, ${N.w}u); let bits = u32(figureTold(slot, ${N.bits}u)); let r = y - e;
  let lash = (bits & 1u) != 0u; let old = (bits & 2u) != 0u; let speaks = (bits & 4u) != 0u; let small = (bits & 8u) != 0u; let brows = (bits & 16u) != 0u && !small; let high = -3; let jaw = (bits & 32u) != 0u; let chin = (bits & 64u) != 0u; let lip = (bits & 128u) != 0u;
  if (kind == 1) {
    let ew = figureSaying(slot, ${N.ew}u); let left = figureSaying(slot, ${N.left}u); let right = figureSaying(slot, ${N.right}u); let gap = figureSaying(slot, ${N.gap}u); let first = figureSaying(slot, ${N.first}u); let odd = (w & 1) != 0; let last = first + w - 1; let turns = figureSaying(slot, ${N.turns}u); let cx = first + w / 2 + turns;
    // (of either eye: how far from its outer side, 0 the outermost. The right's is the left's turned over)
    let lefts = x < (left + right + ew) / 2; let k = select(right + ew - 1 - x, x - left, lefts); let n = select(select(4, 3, odd), select(2, 1, odd), small); let x0 = first + (w - n) / 2 + turns;
    // (a beard goes round the mouth, and where the mouth is hid it goes over it; a goatee is the chin's)
    let round_ = jaw && lip; let shut = select(0, 1, round_ && n == 4);
    if (old && !small && bare && y == my - 1 && (x == first + 1 || x == last - 1)) { return ${N.under}; }
    // (a beard of any length is seen: what of it stands off the face is drawn of its own faces)
    if (bare && ((jaw && ((y > my && r > 1) || ((x == first || x == last) && r > 1))) || (chin && y > my && abs(2 * x + 1 - 2 * x0 - n) <= n) || (lip && (jaw || !chin) && y == my - 1 && x >= x0 - i32(round_) && x < x0 + n + i32(round_)) || (round_ && y == my && (!speaks || x < x0 + shut || x >= x0 + n - shut)))) { return ${N.beard}; }
    // (a cat's mouth: up in its middle and at its ends, down between)
    let cat = !small && (bits & 256u) != 0u; let u = abs(2 * x + 1 - 2 * x0 - n); if (speaks && cat && u < 6 && y == my + select(0, 1, u > 1 && u < 4)) { return ${N.lip}; }
    // (an open one: its inside, its teeth over that, and under it the lip, a row lower where it is open wide)
    if (speaks && !cat && !small && (bits & 512u) != 0u && y >= my && x >= x0 && x < x0 + n) { let deep = select(1, 2, (bits & 1024u) != 0u); let in_ = n < 4 || (x > x0 && x < x0 + n - 1); if (y < my + deep) { return select(select(${N.maw}, ${N.white}, y == my && (bits & 2048u) != 0u && deep > 1), ${N.lip}, !in_); } if (y == my + deep && bare) { return select(-1, ${N.lip}, in_); } }
    if (speaks && !cat && y == my && x >= x0 + shut && x < x0 + n - shut) { return select(${N.lip}, ${N.half}, shut == 0 && n == 4 && (x == x0 || x == x0 + 3)); }
    if (speaks && !cat && !small && (bits & 4096u) != 0u && y == my + 1) { let inset = select(0, 1, n > 3); if (x >= x0 + inset && x < x0 + n - inset) { return ${N.half}; } }
    if (!bare) { return -1; }
    if (!small && ((x == cx && ((y == my - 2 && r > 0) || y == my - 1)) || (!odd && x == cx - 1 && y == my - 1))) { return ${N.under}; }
    if (figureTold(slot, ${N.rim}u) > 0.5 && !small) { if (k >= -1 && k < ew && r == -1) { return ${N.rim}; } if (r == 0 && x >= left + ew && x < right) { return ${N.rim}; } if (figureTold(slot, ${N.lens}u) > 0.5 && k >= 0 && k < ew && r == 0) { return ${N.lens}; } }
    if (!small) {
      if (old && k == 0 && r == 1) { return ${N.under}; }
      // (under an eye the shade of a cheekbone: a face with none is a child's)
      if ((x == first || x == last) && (r == 1 || r == 2)) { return ${N.under}; } if (old && w >= 7 && (x == first + 1 || x == last - 1) && r == 3) { return ${N.under}; }
      if (brows && r == high && k >= -1 && k < ew && x >= first && x <= last && figureBare(slot, x, y)) { return ${N.brow}; } if (lash && ew > 1 && k == -1 && r == -1) { return ${N.lid}; }
    }
    if (ew == 1) { if (k == 0 && r == 0) { return ${N.dark}; } if (!small && r == -1 && (k == 0 || (k == -1 && w > 5))) { return ${N.lid}; } if (!small && w > 5 && k == -1 && r == 0) { return ${N.white}; } return -1; }
    if (k >= 0 && k < ew) { if (r == 0) { return select(select(${N.dark}, ${N.iris}, w > 7), ${N.white}, k == 0 || (ew == 3 && k == 2)); } if (r == -1) { return ${N.lid}; } } return -1;
  }
  // FROM THE SIDE. a: how far behind the eye
  let to = figureSaying(slot, ${N.to}u); let far = figureSaying(slot, ${N.far}u); let a = (far - x) * to;
  if (bare && figureTold(slot, ${N.rim}u) > 0.5 && !small && a >= 0) { if (r == -1 && a < 4) { return ${N.rim}; } if (r == 1 && a < 2) { return ${N.rim}; } if (r == 0 && a < 2 && figureTold(slot, ${N.lens}u) > 0.5) { return ${N.lens}; } }
  if (y == my || y == my + 1) {
    var m = figureSaying(slot, ${N.edge}u); for (var n = 0; n < 4 && !figureFaced(slot, m, my); n++) { m -= to; } for (var n = 0; n < 3 && figureFaced(slot, m + to, my); n++) { m += to; } let n = (m - x) * to; let lips = select(1, 2, w > 4);
    if (bare && y > my && ((chin && n < 3) || jaw)) { return ${N.beard}; } if (speaks && n >= 0 && n < lips) { if (!small && (bits & 512u) != 0u && n == 0 && (y == my || (bits & 1024u) != 0u)) { return ${N.maw}; } if (y == my) { return ${N.lip}; } if (!small && (bits & 4096u) != 0u && n == 0) { return ${N.half}; } }
  }
  if (!bare) { return -1; }
  if ((jaw && (y > my || (a > 2 && r > 1))) || (lip && (jaw || !chin) && y == my - 1 && a < 2)) { return ${N.beard}; }
  if (!small) {
    if (a == 2 && (r == 1 || r == 2)) { return ${N.under}; } if (a == 3 && (r == 2 || r == 3)) { return ${N.deep}; } if (brows && r == high && (a == 0 || a == 1) && figureBare(slot, x, y)) { return ${N.brow}; }
    if (a == 0 || (a == 1 && w > 3)) { if (r == -1) { return ${N.lid}; } if (r == 0 && a == 1) { return ${N.white}; } }
  }
  if (r == 0 && a == 0) { return select(${N.iris}, ${N.dark}, small); } return -1;
}
const figureKey = vec3f(-0.538, 0.6846, 0.489);
fn figureShade(c: vec2u) -> i32 { let f = unpack4x8unorm(c.y); var n = vec3f(f.xy * 2.0 - 1.0, 0.0); n.z = sqrt(max(1.0 - dot(n.xy, n.xy), 0.0)); let l = dot(n, figureKey); let kind = (c.x >> 24u) & 3u; return select(select(0, -1, l < select(select(0.26, 0.4, kind == 2u), 0.06, kind == 1u && ((c.x >> 24u) & 4u) != 0u)), 1, l > select(select(0.8, 0.86, kind == 2u), 0.82, kind == 1u)); }
// (what moves as one, less its hand, its foot and the cloth that hangs of it)
fn figurePart(c: vec2u) -> u32 { let g = (c.y >> 16u) & 15u; if (g >= 3u && g <= 10u) { return ((g - 3u) & 14u) + 3u; } return select(g, 1u, g == 11u); }
fn figureLimb(c: vec2u) -> bool { let g = (c.y >> 16u) & 15u; return g >= 3u && g <= 10u; }
fn figureDeepOf(c: vec2u) -> f32 { return f32(c.y >> 24u) * (64.0 / 255.0); }
fn figureLab(a: u32) -> vec3f { let p = unpack4x8unorm(a).rgb; return pixelLab(p.x, p.y, p.z); }
fn figureInk(c: vec2u, k: f32) -> vec3f { let t = unpack4x8unorm(c.x).rgb; let kind = (c.x >> 24u) & 3u; if (kind == 3u && k > 0.5) { return t; } return pixelTone(t.x, t.y, t.z, f32(kind), k); }
fn figureShown(slot: u32, x: i32, y: i32) -> vec2u { if (x == figureSaying(slot, ${N.dropX}u) && y == figureSaying(slot, ${N.dropY}u)) { return vec2u(0u); } return figureCellAt(slot, x, y); }
fn figureInks(i: u32) {
  let slot = i / ${e}u; let s = i % ${e}u; let x = i32(s % 156u); let y = i32(s / 156u); let me = figureShown(slot, x, y); let w = figureSeats[slot]; let to = (w & 32767u) * ${e}u + s;
  // (a drawing of another's mesh, or of none, is none of theirs: what their seat keeps stands till their next; a seat that keeps none yet is emptied)
  let code = w >> 16u; let drawn = u32(figureTold(slot, ${N.making}u) + 0.5); if (code != 0u && (drawn == 0u || (drawn - 1u) >> 7u != (code - 1u) >> 7u)) { if ((w & ${g}u) != 0u) { figureSquares[to] = 0u; } return; }
  var q = array<vec2u, 4>(figureShown(slot, x, y + 1), figureShown(slot, x + 1, y), figureShown(slot, x - 1, y), figureShown(slot, x, y - 1));
  // (of whose tone this square is, and which of its ramp: the ramp is laid once, at the end, their own tone's place once, where a neighbour is another's: inks.js)
  var of_ = me; var k = 0; var mark = 0x9000000u;
  if (me.x == 0u) {
    // (a nose, seen from the side, is a square of its own; THE LINE ROUND THEM is one square, of its neighbor's ink)
    let nose = vec2i(figureSaying(slot, ${N.noseX}u), figureSaying(slot, ${N.noseY}u)); let sided = nose.y > 0;
    if (sided && x == nose.x && y == nose.y) { figureSquares[to] = u32(figureTold(slot, ${N.own}u)) | 0x3000000u; return; }
    var edge = false; for (var n = 4u; n > 0u; n--) { let o = q[n - 1u]; if (o.x != 0u) { of_ = o; edge = true; } }
    if (!edge && sided && abs(x - nose.x) + abs(y - nose.y) == 1) { of_ = figureCellAt(slot, nose.x - figureSaying(slot, ${N.to}u), nose.y); edge = true; }
    if (!edge) { figureSquares[to] = 0u; return; }
  } else {
  let kind = (me.x >> 24u) & 3u; let flags = me.x >> 24u; let skin = kind == 1u; mark = (1u | select(0u, 2u, skin) | select(0u, 4u, kind == 3u)) << 24u;
  if ((flags & 4u) != 0u) { let f = figureFeature(slot, x, y, skin); if (f >= 0) { let rims = f == ${N.rim} || f == ${N.lens}; figureSquares[to] = u32(figureTold(slot, u32(f)) - f32(rims)) | 0x3000000u; return; } }
  // SHADES: a shade is no lone square
  var band = figureShade(me); var same = 0; var many = 0; var sum = 0; for (var j = -1; j < 2; j++) { for (var e = -1; e < 2; e++) { if (e == 0 && j == 0) { continue; } let o = figureCellAt(slot, x + e, y + j); if (o.x == 0u || ((o.y ^ me.y) & 0xf00000u) != 0u) { continue; } many++; let b = figureShade(o); sum += b; if (b == band) { same++; } } }
  if (many >= 3 && same <= 2) { band = i32(round(f32(sum) / f32(many))); }
  // (straight hair falls in locks: every few squares across, a column of it is in shade)
  if ((flags & 64u) != 0u && band == 0 && ((x - figureSaying(slot, ${N.hx}u) + 400) % 4) == 1 && unpack4x8unorm(me.y).y < 0.7 && ((q[0].y >> 16u) & 15u) == 12u && ((q[3].y >> 16u) & 15u) == 12u) { band = -1; }
  // WHAT IS BEFORE another lays its shade on it, under it and to its right; where a limb, a hand or skin is before what is of much its tone, a line
  let part = figurePart(me); let deep = figureDeepOf(me); let up = q[3]; let lf = q[2]; k = 3 + band;
  if (up.x != 0u && (figurePart(up) != part || ((up.y ^ me.y) & 0xf00000u) != 0u) && deep - figureDeepOf(up) > 0.9) { k = min(k, 2); }
  if (lf.x != 0u && figurePart(lf) != part && deep - figureDeepOf(lf) > 0.9) { k = min(k, 2); }
  // (and what of a trunk is under what of it stands out)
  let over = figureCellAt(slot, x, y - 2); if (part == 1u && over.x != 0u && figurePart(over) == part && deep - figureDeepOf(over) > 1.2) { k = min(k, 2); }
  // (a dark beard is its dark tone, so it is seen on a face)
  if ((flags & 4u) != 0u && kind == 2u && unpack4x8unorm(me.x).x < 0.6) { k = min(k, 2); }
  // (every second finger is a shade)
  let mine = (me.y >> 16u) & 15u; let foot = mine == 8u || mine == 10u; if ((mine == 4u || mine == 6u) && (flags & 64u) != 0u) { k = min(k, 2); }
  var line = 0; var edged = false; for (var n = 0u; n < 4u; n++) { let o = q[n]; edged = edged || (o.x != 0u && (((o.y ^ me.y) & 0xf00000u) != 0u || figurePart(o) != part)); }
  if (edged) { let lab = figureLab(me.x);
  for (var n = 0u; n < 4u; n++) {
    let o = q[n]; if (o.x == 0u) { continue; } let g = (o.y >> 16u) & 15u; let oSkin = ((o.x >> 24u) & 3u) == 1u; let other = ((o.y ^ me.y) & 0xf00000u) != 0u; let p = figurePart(o); let dz = deep - figureDeepOf(o); if (!other && p == part) { continue; }
    let gap = distance(figureLab(o.x), lab);
    if (other && oSkin && !skin && kind != 2u && gap < 0.24) { line = max(line, 2); }
    if ((g == 4u || g == 6u) && other && p != part && !skin) { line = 3; }
    if (foot && other && n == 3u && !skin && !oSkin && gap < 0.25) { line = max(line, 2); }
    // (what is worn over another of much its tone has an edge)
    if (other && (o.y & 0xf00000u) < (me.y & 0xf00000u) && !skin && !oSkin && kind != 2u && ((o.x >> 24u) & 3u) != 2u && gap < 0.1) { line = max(line, 1); }
    if (p == part) { continue; }
    let both = figureLimb(o) && figureLimb(me); let arm = figureLimb(o) && g <= 6u && part == 1u; var on = false;
    if (both) { on = select(dz > 0.0, n == 2u || n == 3u, abs(dz) < 0.7); } else if (arm) { on = dz > -1.5; } else { on = figureLimb(o) && dz > 0.6; }
    if (on) { line = max(line, select(1, 2, gap < 0.25)); } else if (g == 12u && dz > 0.3 && gap < 0.13) { line = max(line, 1); }
  } }
  if (line == 1) { k = min(k, 2); } if (line == 2) { k = 1; } if (line == 3) { k = 0; }
  if ((k == 2 && (flags & 8u) != 0u) || (k == 4 && (flags & 16u) != 0u)) { k = 3; } if (k == 1 && (flags & 32u) != 0u) { k = 0; }
  }
  figureSquares[to] = u32(figureWord(figureInk(of_, f32(clamp(k, 0, 4))))) | mark;
}
`+heads(`figureHeads`,`figures`,`avatar_figure`,t,`motionSkin`,`avatar_face(o`);export{waits as _,figured as a,j as c,owes as d,C as f,unfigured as g,x as h,figureView as i,w as l,P as m,S as n,f as o,T as p,drawing as r,heads as s,again as t,E as u};