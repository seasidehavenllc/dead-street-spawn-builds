import"./rolldown-runtime-DBHOpjJR.js";import{n as e,r as t,t as n}from"./mesh-BnqU3-wL.js";var r={hit:`time`,height:`f32`,lastChip:`time`,holes:`u16[64]`},i=t()+`
fn keep(c:VertexOutput)->bool{
 let k=c.thing;
 let xy=c.at.xy-vec2f(at_x(k),at_y(k));
 let cell=clamp(vec2u(floor((xy+.8)*20.)),vec2u(0u),vec2u(31u));
 let bits=u32(plate_holes(k,cell.y*2u+cell.x/16u));
 return xy.y<-.8 || (bits & (1u<<(cell.x%16u)))==0u;
}`,a=6;function mesh(t){e(t,e=>{let t=[.235,.025,230],n=[.966,.01,91],r=[.673,.212,32],i=[.887,.163,83];e.color(...t),e.box([-.083,-2.4,-.12],[.083,0,0],.018);let a=-.12;for(let[o,s]of[[.798,t],[.742,i],[.68,t],[.61,n],[.483,r],[.36,n],[.245,r],[.139,t],[.082,i]]){e.color(...s);let t=a+(a<0?.18:.008);e.cylinder([0,0,a],[0,0,t],o,o,48),a=t}})}export{n as attributes,a as bounds,mesh,r as schema,i as shader};