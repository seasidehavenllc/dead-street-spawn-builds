import"./rolldown-runtime-DJQ7bB_9.js";import"./figure-Hpddm12P.js";var e={many:0},t=having(`avatar/figure`),n={figureSights:()=>96},r=[{label:`people seen`,shader:`figureSees`,count:()=>e.many}],i=`
var<storage, read_write> figureSights: array<vec4f>;
fn figureSees(i: u32) {
  if (i >= seen_count()) { return; } let k = seen_k(i); let slot = u32(avatar_figure_slot(k) + 0.5); if (slot >= 6u) { return; } let o = avatar_figure_of(k);
  figureSights[slot] = vec4f(figureOwn(o, normalize(select(mainCamera.forward, toWorld(vec3f(0.0), o) - mainCamera.at, mainCamera.fov != 0.0))), 0.0);
}
`;export{i as a,t as i,n,r,e as t};