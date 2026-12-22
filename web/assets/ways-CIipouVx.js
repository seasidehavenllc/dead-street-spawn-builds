import"./rolldown-runtime-DBHOpjJR.js";var walk=(e,t,n,r,i=!1)=>`${i?``:`struct ${t} { ${r>0?`at: vec3f, `:``}${n.map(([e])=>`${e}: vec3f`).join(`, `)} }`}
fn ${e}(${r>0?`at: vec3f, `:``}${n.map(([e])=>`${e}: vec3f`).join(`, `)}, bones: vec4u, weights: vec4f, k: Thing) -> ${t} {
  let first = u32(motion_body_first(k)); let h = skeletons[first];${r>0?` let own = motionSize(k);
  // (a body MADE: its mesh, in the measure of its height as a person's is)`:``}
  if (!motionShown(k, first, h)) { return ${t}(${r>0?`select(vec3f(0.0), own.y * at / own, first == 0u && motion_body_seat(k) == ${r}.0), `:``}${n.map(([e])=>e).join(`, `)}); }
  ${r>0?(i?`let rests = motionRested(at, own, h.w > 0.5, k); let less = motionHidAt(own, h.w > 0.5, k);`:`let v = motionRested(at, own, h.w > 0.5, k);`)+` var p = vec3f(0.0); var all = 0.0; `:``}${n.map(([,e])=>`var ${e} = vec3f(0.0);`).join(` `)}
  for (var j = 0u; j < 4u; j++) {
    let w = weights[j]; if (w <= 0.0) { continue; }
    ${i?`let hid = less.w > 0.0 && motionHid(bones[j], k); let v = select(rests, less.xyz, hid); let r = first + motionHead + select(bones[j], u32(less.w) - 1u, hid) * 2u;`:`let r = first + motionHead + bones[j] * 2u;`} ${r>0?`let T = skeletons[r]; `:``}let A = skeletons[r + 1u]; let s = dot(A, A); let q = A * inverseSqrt(s);
    ${r>0?`all += w; p += w * (T.xyz + T.w * motionTurns(q, vec3f(v.x, v.y * s, v.z))); `:``}${n.map(([e,t])=>`${t} += w * motionTurns(q, ${e});`).join(` `)}
  }
  return ${t}(${r>0?i?`motionHung(p / max(all, 1.0e-6), less, first, k) / own, `:`p / (own * max(all, 1.0e-6)), `:``}${n.map(([,e])=>i?`motionFaced(${e}, less, first, k)`:e).join(`, `)});
}`,e=[`MotionWays`,`motionWays`],t=`
${walk(`motionWays`,`MotionWays`,[[`x`,`a`],[`y`,`b`],[`z`,`c`]],0)}
`;export{t as n,walk as r,e as t};