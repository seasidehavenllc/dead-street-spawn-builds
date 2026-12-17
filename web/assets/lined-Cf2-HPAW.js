var e=[`Lined_`,`lined_`,`linedPixel_`,`linedEdge_`,`lightsAt_`,`linedBright_`,`linedLine_`,`linedShade_`,`linedSkin_`,`linedHair_`,`linedHairShade_`],t=`
struct Lined_ { color: vec3f, at: vec3f, normal: vec3f, roughness: f32, metalness: f32, emissive: vec3f }
fn lined_(s: Lined_) -> vec4f {
  var e = s.emissive; if (any(e > vec3f(0.0))) { e *= max(fogged(vec3f(1.0), s.at) - fogged(vec3f(0.0), s.at), vec3f(0.0)); }
  return vec4f(pbr(linedEdge_(s.color, s.at), s.at, s.normal, s.roughness, s.metalness, e), 1.0);
}
var<private> linedPx_: vec2i; var<private> linedOn_: bool;
fn lightsAt_(px: vec2u) { linedPx_ = vec2i(px); linedOn_ = true; }
// (gap: how much further off the four beside it stand, meters. A line is about a css pixel, and none far off, where it would be most of what is seen)
fn linedEdge_(color: vec3f, at: vec3f) -> vec3f {
  let fine = 1.0 / max(pixels(1.0, at), 1.0e-3); if (!linedOn_ || fine > 0.008) { return color; }
  let last = vec2i(textureDimensions(depth)) - 1; let r = max(i32(round(0.75 * mainCamera.dense)), 1); let z = max(dot(at - camera.at, camera.forward), 0.01); let here = 1.0 - textureLoad(depth, linedPx_, 0);
  let by = 1.0 - vec4f(textureLoad(depth, clamp(linedPx_ + vec2i(r, 0), vec2i(0), last), 0), textureLoad(depth, clamp(linedPx_ - vec2i(r, 0), vec2i(0), last), 0), textureLoad(depth, clamp(linedPx_ + vec2i(0, r), vec2i(0), last), 0), textureLoad(depth, clamp(linedPx_ - vec2i(0, r), vec2i(0), last), 0));
  let gap = select(z * (here / max(by, vec4f(1.0e-7)) - 1.0), (vec4f(here) - by) * camera.deep_, camera.fov == 0.0); let least = 0.016 + 2.5 * f32(r) * fine; let l = smoothstep(vec4f(least), vec4f(1.5 * least), gap);
  return mix(color, linedLine_(color), 0.85 * max(max(l.x, l.y), max(l.z, l.w)) * (1.0 - smoothstep(0.0035, 0.008, fine)));
}
// linedPixel_: one as it is stored. A game's color over a person is asked of it as of any art's (avatarPixel). glows: its own light
fn linedPixel_(color: vec3f, glows: vec3f, at: vec3f, normal: vec3f, rough: f32, k: Thing, rest: vec3f, facing: f32, pixel: vec2f) -> Lined_ { let p = avatarPixel(color, glows, at, normal, rough, 0.0, k, rest, facing, pixel); return Lined_(p.color, p.at, p.normal, p.roughness, p.metalness, p.emissive); }
fn linedBright_(l: vec3f) -> f32 { return max(dot(l, vec3f(0.2126, 0.7152, 0.0722)), 1.0e-4); }
// (what a tone is in its own shade: white goes cool, a strong one deep; skin goes warm)
fn linedShade_(tone: vec3f) -> vec3f { let hi = max(tone.r, max(tone.g, tone.b)); let sat = (hi - min(tone.r, min(tone.g, tone.b))) / max(hi, 1.0e-3); return tone * mix(vec3f(0.7, 0.635, 0.715), vec3f(0.56, 0.49, 0.58), sat); }
fn linedSkin_(tone: vec3f) -> vec3f { let g = dot(tone, vec3f(0.2126, 0.7152, 0.0722)); return tone * mix(vec3f(0.74, 0.62, 0.64), vec3f(1.0, 0.86, 0.85), smoothstep(0.06, 0.55, g)); }
// (the tone of a line round a tone: deep, and of its own hue)
fn linedHair_(tone: vec3f) -> vec3f { return linedShade_(tone) * 0.46; }
// (a hair's second tone: a step deeper, cooler and fuller)
fn linedHairShade_(tone: vec3f) -> vec3f { return tone * vec3f(0.72, 0.66, 0.74); }
fn linedLine_(tone: vec3f) -> vec3f { let g = dot(tone, vec3f(0.2126, 0.7152, 0.0722)); return mix(vec3f(0.085, 0.032, 0.048), max(mix(vec3f(g), tone, 1.5), vec3f(0.0)) * 0.14, 0.4); }
`;export{e as listed,t as shader};