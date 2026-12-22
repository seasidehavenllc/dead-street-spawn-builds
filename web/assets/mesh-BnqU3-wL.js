import"./rolldown-runtime-DBHOpjJR.js";var e={surfaces:{},textures:{},surfaceId:new Map,textureId:new Map},t={normal:`float32x3`,color:`float32x4`,emissive:`float32x4`,material:`float32x4`,uv:`float32x2`};function build(e,t){e?.builder&&t(e.builder)}function material(t,n){t&&typeof t==`object`&&Object.assign(e.surfaces,t),n&&typeof n==`object`&&Object.assign(e.textures,n);let r=t&&typeof t==`object`&&Object.keys(t).length,i=n&&typeof n==`object`&&Object.keys(n).length;return`
struct VertexOutput { at: vec3f, normal: vec3f, color: vec4f, emissive: vec3f, material: vec4f, uv: vec2f }
fn vertex(v: VertexInput, k: Thing) -> VertexOutput {
  var c: VertexOutput;
  c.at = afloat(toWorld(v.at, k), k);
  c.normal = worldNormal(v.normal.xyz, k);
  c.color = vec4f(select(srgbIn_(v.color.rgb), tint(k), v.material.z > .5), v.color.a);
  c.emissive = v.emissive.rgb; c.material = v.material; c.uv = v.uv;
  return c;
}
fn fragment(c: VertexOutput) -> Painted_ {
  var color = c.color.rgb; var normal = faceView_(c.normal, c.at); var roughness = c.material.x; var metalness = c.material.y;${r?`
  if (c.material.x > 1.5) { let laid = surfaceAt_(u32(c.material.x - 1.5), c.at, normal, c.material.y); color = color * laid.color; normal = laid.normal; roughness = laid.roughness; metalness = laid.metalness; }`:``}${i?`
  if (c.material.w > 1.5) { let shown = meshTexel_(u32(c.material.w * .5 + .01), c.uv); color = color * srgbIn_(shown.rgb); }`:``}
  return Painted_(color, c.at, normal, roughness, metalness, c.emissive, c.color.a, true);
}
${i?`fn keep(c: VertexOutput) -> bool {
  let raw_ = u32(c.material.w * .5 + .01);
  return meshTexel_(raw_, c.uv).a >= 0.5;
}`:``}`}export{e as i,build as n,material as r,t};