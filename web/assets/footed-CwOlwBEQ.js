var e=`
var<storage, read> motionData: array<u32>;
fn motionFooted(R: u32, tall: f32, y: f32, rest: f32, leg: f32, lies: vec4f) -> vec3f {
  let lift = (y - rest) / leg; let on = 1.0 - smoothstep(0.03, 0.25, lift);
  return vec3f(on, lies.w + on * (rest - select(-0.5 * tall, 0.0, (motionData[R + 4u] & 0x40000u) != 0u)) * (1.0 / max(lies.y, 0.5) - 1.0), lift);
}
`;export{e as shader};