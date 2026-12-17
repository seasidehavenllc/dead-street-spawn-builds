import"./rolldown-runtime-DJQ7bB_9.js";var e={row:`u32`},t=!0,n=10,r={own:4,ahead:5,up:6,eye:7,sought:8,says:9},i={most:0},a={avatarFaces:()=>160*(i.most+1)},o=[`avatarFaces`,`avatarFacesAt`],s=`
var<storage, read> avatarFaces: array<vec4f>;
// (a shadow's depth has a face at rest: who stands still casts a still one)
fn avatarFacesAt(k: Thing) -> u32 { return select(10u * u32(avatar_feels_row(k)), 0u, isDepth_); }
`;export{o as a,s as c,i,n,t as o,a as r,e as s,r as t};