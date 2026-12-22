import"./rolldown-runtime-DBHOpjJR.js";import{r as e,t}from"./outline-D-sxB8Ar.js";var glance=e=>`
fn glance_(k: Thing, w: vec4f, by: vec4u) -> vec4f {
  var p = w.xyz * 2.0; if (w.w != 0.0) { p.y -= w.w * ${e}(k, by.w); } if (by.y < 255u) { let wide = ${e}(k, by.y); p.x *= wide; p.z *= wide; } if (by.z < 255u) { p *= ${e}(k, by.z); }
  return vec4f(p, ${e}(k, by.x));
}
fn glanceTone_(says: f32) -> vec3f { let hue = u32(max(says, 0.0)); return vec3f(vec3u(hue >> 16u, hue >> 8u, hue) & vec3u(255u)) / 255.0; }`,n=`bool`,r=[`it`],i=`none`,a=`place`,o={normal:`snorm8x4`,glance:`snorm16x4`,by:`uint8x4`};function mesh(n){n.dye(.45,.45,.45),e(.2,(e,r,i,[a,o,s],c)=>{let l=e>11&&e<15,u=+(e<3||e>5&&e<15);(l||e===15||e>5&&e<9)&&(a+=.018*Math.sin(2.3*Math.min(o,1.36))),e===14&&(a+=.2*r*s),l&&r<0&&(s+=.035*Math.sin(3.6*o)),n.vertex(-3*u*a/t,u*(o/t-.5),-3*u*s/t,-c[0],c[1],-c[2],0,-a/2/t,o/2/t,-s/2/t,e<15?0:i/t,e,e>5?21:255,22,e<15?255:e+3)},.3)}var s=`${glance(`avatar_glimpse_n`)}
struct VertexOutput { at: vec3f, normal: vec3f, tone: vec3f, soft: f32 }
fn vertex(v: VertexInput, k: Thing) -> VertexOutput {
  _ = unseen_; var c: VertexOutput; c.thing = k;
  let part = v.by.x; let p = glance_(k, v.glance, v.by); let b = glanceTone_(p.w); c.tone = b * b; c.soft = select(0.2025, 0.45, part < 2u || part == 11u);
  c.at = toWorld(vec3f(0.0, select(-0.5, 0.0, p.w < 0.0), 0.0), k) + rotate(p.xyz, k) * select(size_y(k), 0.0, p.w < 0.0); c.normal = rotate(v.normal.xyz, k); return c;
}
fn fragment(c: VertexOutput) -> Lit { if (!c.frontFacing) { discard; } soft_(c.soft, c.tone); return face_(c.tone, c.at, normalize(c.normal)); }
fn overlay(c: VertexOutput) -> vec4f { discard; }
fn sdfPaint(c: VertexOutput) -> bool { return false; }
fn waterDepths(c: VertexOutput) -> bool { return false; }
`;export{a as ahead,o as attributes,r as local,mesh,i as pointerEvents,n as schema,s as shader};