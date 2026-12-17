import"./rolldown-runtime-DJQ7bB_9.js";var e={normal:`float32x3`,color:`float32x4`,emissive:`float32x4`,material:`float32x4`,uv:`float32x2`};function build(e,t){e?.builder&&t(e.builder)}function material(e,t){return`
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
  var color = c.color.rgb; var normal = faceView_(c.normal, c.at); var roughness = c.material.x; var metalness = c.material.y;
  return Painted_(color, c.at, normal, roughness, metalness, c.emissive, c.color.a, true);
}
${t&&typeof t==`object`&&Object.keys(t).length?`fn keep(c: VertexOutput) -> bool {
  let raw_ = 0u;
  return meshTexel_(raw_, c.uv).a >= 0.5;
}`:``}`}export{build as n,material as r,e as t};