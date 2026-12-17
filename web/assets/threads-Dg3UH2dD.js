import"./rolldown-runtime-DJQ7bB_9.js";import"./person-C8qqHFTN.js";function avatarAbout(e,t,n,r,i,a,o,s,c,l){let u=e>=0?1:-1,d=e*u,f=(o===0?Math.max(Math.max(.15-d,1.373-d-t),.7-t):Math.min(o,1-o)-Math.min(.215+.6*s,.6575-1.5*s))<0,p=t<c+l*Math.min(d,.18),m=f||p?1:1.35,h=f?.0573:p?.076394:.15279,g=f?.7071*(r*u+i):p?e-.1*u:e,_=(f?a:n)*m,v=Math.max(g*g+_*_,1e-5),y=f?1/Math.sqrt(v):h/v;return[Math.atan2(g,_)*h,f?.7071*(t-d):t,_*y,-g*y*m]}var e=[`avatarPly`,`avatarRound`,`avatarThreads`,`avatarFine`],t=`
struct AvatarPly { columns: f32, way: vec2f, steep: f32, dark: f32 }
fn avatarPly(columns: f32, round: f32, along: f32, steep: f32, dark: f32) -> AvatarPly { return AvatarPly(columns, vec2f(round, along), steep, dark); }
// (how much of what repeats each so many meters is seen where a pixel is so wide)
fn avatarFine(px: f32, size: f32) -> f32 { return 1.0 - smoothstep(0.18, 0.4, px / size); }
// WHERE A PLACE LIES ON ITS CLOTH (limbround.js): round the arm, the leg or the trunk it is about, and up it, meters, and how far that goes by a pixel across and by one down. p: at rest, the arms held out; dx, dy: how p goes; n: the way it faces there; uv: its place on a drape's picture; leg: where what covers a leg goes round it
struct AvatarRound { at: vec2f, x: vec2f, y: vec2f }
${avatarAbout.wgsl}
fn avatarRound(p: vec3f, dx: vec3f, dy: vec3f, n: vec3f, uv: vec2f, leg: vec2f) -> AvatarRound {
  let on = avatarAbout(p.x, p.y, p.z, n.x, n.y, n.z, uv.x, uv.y, leg.x, leg.y); let arm = on.y != p.y;
  let s = select(-0.7071, 0.7071, p.x >= 0.0); let e1 = select(vec2f(1.0, 0.0), vec2f(s, 0.7071), arm); let up = select(vec2f(0.0, 1.0), vec2f(-s, 0.7071), arm);
  return AvatarRound(on.xy, vec2f(dot(vec2f(dot(dx.xy, e1), dx.z), on.zw), dot(dx.xy, up)), vec2f(dot(vec2f(dot(dy.xy, e1), dy.z), on.zw), dot(dy.xy, up)));
}
// -> how light it is there beside its mean, and how high it stands by a pixel across and one down, meters
fn avatarThreads(c: AvatarRound, ply: AvatarPly) -> vec3f {
  let has = ply.columns > 0.0; let f = fract(c.at.x * ply.columns) - 0.5; let s = select(1.0, sign(f), has); let a = select(c.at.x, abs(f) / max(ply.columns, 1.0), has);
  let way = ply.way * vec2f(s, 1.0); let by = vec2f(dot(way, c.x), dot(way, c.y)); let p = 6.2832 * dot(vec2f(a, c.at.y), ply.way);
  let over = vec2f(c.x.x, c.y.x); let seen = 1.0 - smoothstep(0.18, 0.4, max(length(by), ply.columns * length(over)));
  let u = 6.2832 * abs(f); let leg = select(1.0, sin(u), has); let thread = 0.5 + 0.5 * cos(p);
  let high = (-0.5 * sin(p) * leg) * by + (select(0.0, thread * cos(u) * s, has) * ply.columns) * over;
  return vec3f(1.0 + ply.dark * seen * (thread * leg - select(0.5, 0.318, has)), high * (ply.steep * seen / max(length(ply.way), ply.columns)));
}
`;export{e as listed,t as shader};