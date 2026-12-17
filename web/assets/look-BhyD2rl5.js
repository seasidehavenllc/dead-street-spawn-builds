var e=new Uint8Array(65536);for(let t=0,n=7;t<e.length;t++)n=Math.imul(n,1664525)+0x3c6ef35f|0,e[t]=n>>>24;var t={grain:{source:e,size:[128,128],format:`rgba8unorm`}},n=`
// The colors, each as light (1: the picture's white). The sky: overhead, a quarter of the way up, low, at its foot; round a low sun and near it; its wisps; under the horizon, where the ground sends its color up
const skyHigh=vec3f(.018,.027,.061);const skyUp=vec3f(.045,.085,.142);const skyLow=vec3f(.22,.29,.34);
const skyFoot=vec3f(.27,.32,.34);const skyWarm=vec3f(.64,.32,.21);const skyGlow=vec3f(.88,.47,.25);
const skyWisp=vec3f(.23,.28,.35);const skyUnder=vec3f(.06,.085,.097);const skyBand = vec2f(.1, .38);
// the sun's disc, over white: an HDR screen shows it so
const sunDisc = vec3f(2.5, 2.4, 2.2);
// the air far off, and far off toward the sun; the share of light a meter of it stops
const airFar=vec3f(.23,.31,.365);const airWarm=vec3f(.49,.276,.19);const airThick=.029;
fn grained(uv: vec2f) -> vec2f { return textureSampleLevel(grain, repeatSampler, uv, 0.).rg - .5; }
// how far a unit direction is from the sun's, 0 at it, heights doubled: warm round a low sun, widest at the horizon
fn sunOff(direction: vec3f) -> f32 { let sun = sunDirection(); return 1. - (dot(direction, sun) + 3. * direction.y * sun.y) * inverseSqrt((1. + 3. * direction.y * direction.y) * (1. + 3. * sun.y * sun.y)); }
fn environment(direction: vec3f) -> vec3f {
  if (direction.y <= -.2) { return skyUnder; } // well under the horizon: the ground alone
  return skyLight(direction, sunOff(direction));
}
// off: its sunOff. skyFoot is mixed in under skyBand.x, skyHigh over skyBand.y
fn skyLight(direction: vec3f, off: f32) -> vec3f {
  let up = direction.y;
  if (up < skyBand.x || up > skyBand.y) {
    if (up > skyBand.y) { return glowed(mix(mix(skyLow, skyUp, smoothstep(.07, .42, up)), skyHigh, skyEase((up - skyBand.y) / (1. - skyBand.y))), off); }
    if (up < 0.) { return mix(skyUnder, glowed(skyFoot, off), smoothstep(-.2, -.01, up)); }
    let foot = mix(skyFoot, skyLow, skyEase(up / skyBand.x));
    if (up < .07) { return glowed(foot, off); }
    return glowed(mix(foot, skyUp, skyEase((up - .07) / .35)), off);
  }
  return glowed(mix(skyLow, skyUp, skyEase((up - .07) / .35)), off);
}
fn skyEase(t: f32) -> f32 { return t * (t * (3. - 2. * t)); }
fn glowed(seen: vec3f, off: f32) -> vec3f { return mix(seen + (.92 * skyWarm - .92 * seen) * exp(-off / .05), skyGlow, exp(-off / .016)); }
fn sky(direction: vec3f) -> vec3f {
  if(camera.at.z<= -2702. && camera.at.z> -2898.){return mix(vec3f(.42,.53,.73),vec3f(.055,.075,.19),smoothstep(0.,.5,abs(direction.y)));}
  if(camera.at.z<= -2506. && camera.at.z> -2702.){let q=direction.xy+direction.zz*vec2f(.77,.31);let h=hash(bitcast<u32>(i32(floor(q.x*145.))),bitcast<u32>(i32(floor(q.y*145.))));let sparkle=step(.973,h.x)*(1.-smoothstep(.035,.17,length(fract(q*145.)-.5)));return vec3f(.004,.006,.026)+vec3f(.23,.046,.36)*exp(-abs(direction.y)*12.)+sparkle*vec3f(.74,.87,1.);}
  if(camera.at.z<= -2310.){return vec3f(.4,.46,.5);}if(camera.at.z> -1918. && camera.at.z< -1722.){let moon=smoothstep(.991,.993,dot(direction,normalize(vec3f(-1.,.24,-.2))));return mix(mix(vec3f(.83,.18,.13),vec3f(.021,.031,.11),smoothstep(0.,.38,abs(direction.y))),vec3f(3.,.24,.06),moon);}if(camera.at.z> -1918. && camera.at.z< -1526.){return mix(vec3f(.85,.29,.16),vec3f(.045,.028,.11),smoothstep(0.,.42,abs(direction.y)));}if(camera.at.z> -1918. && camera.at.z< -1330.){return mix(vec3f(.49,.37,.16),vec3f(.012,.062,.071),smoothstep(0.,.29,abs(direction.y)));}if((camera.at.z> -1918. && camera.at.z< -1134.) || camera.at.z<= -2114.){return mix(vec3f(.19,.29,.46),vec3f(.014,.013,.08),smoothstep(0.,.37,abs(direction.y)));}
  if(camera.at.z> -1918. && camera.at.z< -938.){return mix(vec3f(.64,.098,.028),vec3f(.064,.021,.059),smoothstep(0.,.47,abs(direction.y)));}
  if(camera.at.z> -1918. && camera.at.z< -742.){let q=direction.xy+direction.zz*vec2f(.77,.31);let h=hash(bitcast<u32>(i32(floor(q.x*145.))),bitcast<u32>(i32(floor(q.y*145.))));let sparkle=step(.973,h.x)*(1.-smoothstep(.035,.17,length(fract(q*145.)-.5)));return vec3f(.004,.006,.026)+vec3f(.034,.025,.09)*exp(-abs(direction.y)*12.)+sparkle*vec3f(.74,.87,1.);}
  let off = sunOff(direction); let toSun = dot(direction, sunDirection()); let seen = skyLight(direction, off);
  // the sun's glare, skipped where it adds nought; its disc: the sky's one light over 1.25
  if (toSun > .97) {
    let near = 1. - toSun; let risen = step(-.02, direction.y); let glare = .15 * exp(-near / .0014);
    if (near < .0016) { return tonemap(wisped(mix(seen, sunDisc, risen * max(glare, smoothstep(.00046, .00032, near))), direction, off)); }
    return tonemapSDR(wisped(mix(seen, sunDisc, risen * glare), direction, off));
  }
  return tonemapSDR(wisped(seen, direction, off));
}
// wisps of high cloud, combed out along the wind
fn wisped(light: vec3f, direction: vec3f, off: f32) -> vec3f {
  let p = direction.xz / (direction.y + .16); let q = vec2f(p.x * .838 + p.y * .547, p.y * .838 - p.x * .547);
  let drifts = grained(vec2f(q.x * .0055 + .31, q.y * .05));
  if (drifts.x > .02) {
    let thick = drifts.x + .5 * grained(vec2f(q.x * .011 + .1 * drifts.y, q.y * .13)).x;
    if (thick > .27) { return mix(light, mix(skyWisp, skyGlow, .7 * exp(-off / .08)), .7 * (smoothstep(.27, .45, thick) * smoothstep(.03, .16, direction.y) * smoothstep(.7, .4, direction.y))); }
  }
  return light;
}
struct Lit { color: vec3f, at: vec3f, normal: vec3f, roughness: f32, metalness: f32, emissive: vec3f }
fn lit(s: Lit) -> vec4f {
  // glints and the sky in it, asked ahead of its matte light: none, all rough, no metal
  if (s.roughness < 1. || s.metalness != 0.) { return vec4f(hazed(specular(s.at, s.normal, s.roughness, mix(vec3f(.04), s.color, s.metalness)) + matteOf(s.color * (1. - s.metalness), s.at, s.normal) + s.emissive, s.at), 1.); }
  return vec4f(hazed(matteOf(s.color, s.at, s.normal) + s.emissive, s.at), 1.);
}
fn matteOf(color: vec3f, at: vec3f, normal: vec3f) -> vec3f { return color * (sunlight(at, normal) + lamplight(at, normal) + ambient(at, normal)); }
fn hazed(color: vec3f, at: vec3f) -> vec3f {
  let way = at - camera.at; let far = length(way); let to = max(dot(way / max(far, .001), sunDirection()), 0.);
  let rider=eye_own(mainCamera.thing);
  if(has(rider)&&streetSave_stage(rider)>=16.){
    let level=streetSave_stage(rider)-16.;let weatherID=u32(level+floor(level/10.)*3.)%10u;
    let fogHue=array<vec3f,10>(vec3f(.42,.62,.88),vec3f(.41,.53,.55),vec3f(.29,.08,.42),vec3f(.52,.16,.06),vec3f(.13,.19,.33),vec3f(.19,.41,.21),vec3f(.55,.63,.73),vec3f(.6,.35,.17),vec3f(.14,.13,.27),vec3f(.47,.24,.09))[weatherID];
    let flash=select(0.,1.-smoothstep(0.,.42,fract(camera.time/13.)*13.),weatherID==8u);
    let bank=.5+.5*sin(at.z*.27+camera.time*.48);
    let thick=weatherID==1u||weatherID==5u||weatherID==9u;
    let cloud=smoothstep(12.,select(64.,38.,thick),far)+select(.035,.19,thick)*bank*(1.-smoothstep(.1,2.,at.y));
    return tonemap(mix(color*(vec3f(1.02)+fogHue*.44+flash*1.7),fogHue+flash*.6,min(.95,cloud)));
  }
  if(camera.at.z<= -2702. && camera.at.z> -2898.){
   let gust=.5+.5*sin(camera.time*.77+at.z*.22+at.x*.09);
   let cold=mix(color*vec3f(1.08,1.21,1.36),vec3f(.44,.57,.78),(.68+.26*gust)*smoothstep(16.,51.,far));
   let drift=(1.-smoothstep(.01,.19,at.y))*smoothstep(2.8,7.1,abs(at.x)+1.5*sin(at.z*1.7));
   return tonemap(mix(cold,vec3f(.57,.68,.87),drift*.62));
  }
  if(camera.at.z<= -2506. && camera.at.z> -2702.){
    let flare=pow(max(0.,sin(camera.time*.68)),8.);
    return tonemap(mix(color*vec3f(1.19,1.01,1.4)+vec3f(.1,.024,.18)*flare,vec3f(.16,.047,.29),smoothstep(19.,84.,far)));
  }
  if(camera.at.z<= -2310.){
   let veil=.5+.5*sin(at.z*.25+camera.time*.47+at.x*.18);
   let mist=.87*smoothstep(8.,40.,far)+(.06+.2*veil)*(1.-smoothstep(.1,2.3,at.y));
   return tonemap(mix(color*vec3f(1.08,1.18,1.27),vec3f(.39,.455,.49),min(.96,mist)));
  }
  if(camera.at.z<= -1918. && camera.at.z> -2114.){
    let bank=.5+.5*sin(at.z*.27+camera.time*.61+at.x*.14);
    let fog=smoothstep(10.,42.,far)*(.54+.24*bank)+.12*bank*(1.-smoothstep(.15,2.7,at.y));
    return tonemap(mix(color*vec3f(1.1,1.26,1.39),vec3f(.45,.62,.78),fog));
  }
  if(camera.at.z<= -2114. && camera.at.z> -2310.){
    let age=fract(camera.time/17.)*17.;let bolt=1.-smoothstep(.03,.39,age);
    let haze=smoothstep(17.,52.,far);
    let skyGlow=vec3f(.076,.134,.224)+vec3f(.68,.87,1.)*bolt;
    let wet=select(0.,.16*pow(max(0.,sin(at.z*5.+at.x+camera.time*1.7)),6.),at.y<.06);
    return tonemap(mix(color*vec3f(.97,1.27,1.16)*(1.+bolt*1.6)+vec3f(.06,.1,.15)*bolt+wet*vec3f(.24,.55,.86),skyGlow,haze));
  }
  if(camera.at.z> -1918. && camera.at.z< -1722.){return tonemap(mix(color*vec3f(1.55,1.35,1.32),vec3f(.13,.145,.24),smoothstep(19.,64.,far)));}if(camera.at.z> -1918. && camera.at.z< -1526.){return tonemap(mix(color*vec3f(1.42,1.21,1.35),vec3f(.27,.12,.18),smoothstep(17.,63.,far)));}if(camera.at.z> -1918. && camera.at.z< -1330.){return tonemap(mix(color*vec3f(1.2,1.42,1.12),vec3f(.087,.21,.167),smoothstep(11.,49.,far)));}if((camera.at.z> -1918. && camera.at.z< -1134.) || camera.at.z<= -2114.){return tonemap(mix(color*vec3f(1.,1.25,1.48),vec3f(.09,.14,.27),smoothstep(21.,65.,far)));}
  if(camera.at.z> -1918. && camera.at.z< -938.){return tonemap(mix(color*vec3f(1.21,.95,.84),vec3f(.52,.093,.04),smoothstep(23.,83.,far)));}
  if(camera.at.z> -1918. && camera.at.z< -742.){return tonemap(mix(color*vec3f(.97,1.01,1.15),vec3f(.045,.04,.12),smoothstep(28.,125.,far)));}
  let hazeDistance=min(max(0.,far-18.),max(0.,-at.x-9.));return tonemap(mix(color, mix(airFar, airWarm, exp(-(1. - to) / .02)), 1. - exp(-.0035*far-airThick*hazeDistance*(1.+.51*grained(at.yz*.022+vec2f(0.,camera.time*.004)).x))));
}
fn pbr(color: vec3f, at: vec3f, normal: vec3f, roughness: f32, metalness: f32, emissive: vec3f) -> vec3f { return lit(Lit(color, at, normal, roughness, metalness, emissive)).rgb; }
// tonemapSDR: the light as it is; over 0.8 it keeps its color nearing white, a tanh by an exp. An HDR screen shows what that lays at white over white, softly, by stops over 1.25, where light first reaches white; another's peak is 1. camera.peak, the same: the arm's first read keeps the arm
fn tonemap(color: vec3f) -> vec3f {
  let m = max(color.r, max(color.g, color.b)); if (m <= .8 && mainCamera.peak == 1.) { return color; }
  let bent = tonemapSDR(color); let peak = camera.peak; if (peak == 1.) { return bent; }
  let p = log2(peak); let s = log2(max(m / 1.25, 1.001));
  return bent * exp2(p * s * s / (s * s + p * p));
}
fn tonemapSDR(color: vec3f) -> vec3f { let m = max(color.r, max(color.g, color.b)); if (m <= .8) { return color; } let e = exp((.8 - m) / .1); return color * ((1. + .6 * e) / (m + m * e)); }
`;export{n as shader,t as textures};