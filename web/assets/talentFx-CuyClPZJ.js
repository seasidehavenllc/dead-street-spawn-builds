import"./rolldown-runtime-DBHOpjJR.js";var e={born:`time`,kind:`u8`,source:`vec3f`,reach:`f32`,life:`f32`},t=192,n=36,r=`none`;function fx(e,t,n=1,r=.65,i=!1){let{x:a,y:o,z:s,space:c}=e.at,l=i?[e,0,-.84,0]:[c,a,Math.max(.06,o-.84),s];spawn({at:l,size:[1,1,1],talentFx:{kind:t,born:time.now,reach:n,life:r},ends:time.now+r,passable:!0})}function pierce(e,t){let n=e.at.x-t.at.x,r=e.at.z-t.at.z,i=Math.cos(t.rotation.y),a=Math.sin(t.rotation.y),o=[n*i-r*a,e.at.y-t.at.y,r*i+n*a];spawn({at:[t,0,0,0],size:[1,1,1],talentFx:{kind:9,born:time.now,life:.63,reach:1,source:o},ends:time.now+.63,passable:!0})}function blaze(e){let{x:t,z:n,space:r}=e.at;for(let t=0;t<4;t++)fx(e,4,2.1+t*1.3,1.65+t*.1);for(let e=0;e<8;e++){let i=e*.7854,a=[r,t+3.4*Math.cos(i),.45,n+3.4*Math.sin(i)];spawn({at:a,size:[1.3,.75,1.3],color:[.8,.19,47],"fx/emit":{fire:1.3,smoke:.18,push:[0,2,0],out:1},passable:!0,ends:time.now+.78})}spawn({at:[r,t,1.5,n],color:[.8,.19,47],"light/lamp":{intensity:135,range:8},passable:!0,ends:time.now+.56})}var i=`
struct VertexOutput{at:vec3f,col:vec3f}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 var o:VertexOutput;let r=talentFx_reach(k);let h=hash(i,u32(r*100.)+432u);let t=max(0.,camera.time-talentFx_born(k));let f=clamp(t/talentFx_life(k),0.,1.);var fade=1.-smoothstep(.57,1.,f);let n=i32(talentFx_kind(k));let a=6.283185*(f32(i)/192.+r*.13);let d=vec3f(sin(a),0.,cos(a));let up=vec3f(0.,1.,0.);let w=1.-pow(1.-f,4.);var p=d*r*w;var s=vec3f(.09);var rgb=vec3f(1.9,.68,.12);
 if(n==10){
 let shard=i/8u;let tier=f32(i%8u);let seed=hash(shard,207u);let theta=f32(shard)*.261799;let axis=vec3f(sin(theta),0.,cos(theta));
 let crack=smoothstep(.76,1.,f);let grow=smoothstep(.0,.18,t);let rise=clamp(grow*9.-tier,0.,1.);
 let height=.085+.146*seed.y;let wid=(.136+.045*seed.z)*(1.-.42*floor(tier*.5)/3.);
 p=axis*(.32+.1*seed.x+tier*.012)+up*(.065+height*tier);
 p+=axis*crack*(.24+h.z*.66)+up*crack*(.8*h.y-crack*.92);
 s=vec3f(wid,height*1.04,wid)*rise*(1.-crack*.78);fade=1.-smoothstep(.94,1.,f);
 rgb=mix(vec3f(.026,.21,.56),vec3f(.34,1.05,1.42),tier/8.+.17*seed.x);
 if(tier==7.||h.x>.88){rgb=vec3f(.92,1.68,2.2);}rgb*=.68+.32*seed.y;
 }else if(n==4||n==11){
 let age=max(0.,t-select(0.,.047*r,n==4));let q=fract(h.y+age*(1.3+h.z));let hot=n==4;let reach=select(r,r*min(1.,age*6.),hot);let spark=i%6u==0u;
 p=d*reach*(.79+.21*h.x)+up*(.06+q*(.94+h.w*1.26)*select(1.,1.84,spark));
 s=vec3f(1.,1.6,1.)*(1.-q*.84)*select(.23,.32+.24*h.z,hot)*select(1.,.15,spark)*min(1.,age*14.);
 if(hot){let away=smoothstep(-.55,.28,dot(camera.forward,d));let height= .16+.84*away;p.y*=height;s*=.38+.45*away;}
 rgb=mix(vec3f(5.,2.35,.19),vec3f(2.1,.055,.005),smoothstep(.0,.58,q));if(spark){rgb=vec3f(5.,1.7,.14);}
 }else if(n==16){p=d*(.22+h.y*.33)+up*(h.z*.32-f*.7);s=vec3f(.055,.14,.055);rgb=vec3f(.12,1.1,2.5);
 }else if(n==17||n==18){let blade=f32(i/16u)*.5236;let along=f32(i%16u)/16.;p=vec3f(cos(blade),0.,sin(blade))*r*along*w+d*(h.x-.5)*.2;p.y=.03;s=vec3f(.14+.17*along,.12,.14+.17*along);rgb=select(vec3f(2.,.62,.035),vec3f(.22,1.8,3.),n==18);
 }else if(n==6){
 let j=i%64u;let b=f32(i/64u);let y=f32(j)*.24;let jitter=hash(j/4u,u32(t*13.)+i/64u);p=up*y+vec3f(sin(y*1.6+b*2.),0.,cos(y*2.+b*2.))*.31+(jitter.xyz-.5)*vec3f(.36,0.,.36);s=vec3f(.22,.32,.22)*select(.08,1.,fract(t*6.)<.75);rgb=select(vec3f(.36,.32,4.),vec3f(2.2,3.,5.),b==0.);
 }else if(n==2||n==13){
 let j=i%5u;let m=hash(i/5u,931u);p=vec3f(cos(m.x*6.28),0.,sin(m.x*6.28))*.72+up*(m.z+f*1.6)+.079*select(camera.right*(f32(j)-1.),up*select(1.,-1.,j==3u),j>2u);s=vec3f(.079);rgb=select(vec3f(.05,2.,.63),vec3f(4.,1.4,.1),n==13);
 }else if(n==3){
 let height=(.3+1.45*h.x)*min(1.,t*8.);p=d*r*select(w*(.74+.26*h.z),1.,n==10)+up*height*.5;s=vec3f(.095,height,.095);rgb=mix(vec3f(.01,.48,1.6),vec3f(.87,2.,3.),h.y);
 }else if(n==1||n==12){p=d*(.2+.49*h.x)+up*h.y*1.6;s=vec3f(.027,.027,.48*h.z);rgb=select(vec3f(.06,1.3,2.2),vec3f(2.,.13,.04),n==12);
 }else if(n==7){p=d*.69+up*(.45+h.z);s=vec3f(.1,.16,.1);rgb=vec3f(.44,.72,.99);
 }else if(n==8){p=vec3f(0.,.7,0.)+d*r*(1.-f)*h.y;s=vec3f(.056);rgb=vec3f(.24,1.3,1.4);
 }else if(n==14){p.y=.38+.18*sin(22.*a+t*8.);rgb=vec3f(.68,.2,2.7);s=vec3f(.14);
 }else if(n==9){
 // Five barbs through the chest, anchored to the struck zed through its recoil.
 let src=vec3f(talentFx_source_x(k),talentFx_source_y(k),talentFx_source_z(k));
 let dist=length(src.xz);let dir=select(vec3f(0.,0.,1.),-vec3f(src.x,0.,src.z)/max(.001,dist),dist>.04);
 let side=vec3f(-dir.z,0.,dir.x);let lane=f32((i/28u)%5u)-2.;let mid=1.-abs(lane)*.5;
 let angle=lane*1.26;let tilt=sin(angle)*.48;let lift=cos(angle)*.43+.23;
 let chest=up*(.28+.18*cos(angle))+side*(.165*sin(angle));
 let root=src+dir*min(.21,dist*.32)+up*(.05+.074*cos(angle));
 let tip=chest+dir*(.77+.38*mid)+side*tilt+up*lift;
 let j=f32(i%28u);let q=j/27.;let surge=smoothstep(0.,.14,t-.011*abs(lane));let pull=smoothstep(.33,.62,t);
 let along=mix(-1.,1.,q*surge*(1.-pull));
 p=chest+mix(chest-root,tip-chest,step(0.,along))*along;
 let width=(.122-.097*q*q)*(.84+.16*mid)*surge;
 s=vec3f(width)+abs(dir)*(.069*surge);fade=1.-pull;
 rgb=mix(vec3f(.54,.002,.018),vec3f(3.6,.012,.042),q);if(j>25.){rgb=vec3f(4.,.74,.53);}
 if(i>=140u){let age=max(0.,t-.098);p=chest+dir*(.23+age*(.8+2.2*h.x))+side*age*(h.y-.5)*3.+up*age*(h.z*2.7-5.*age);s=vec3f(.025+.055*h.w)*smoothstep(0.,.035,age);rgb=vec3f(.34+h.w*.83,.002,.014);}
 }else if(n==15){p*=h.x;p.y=.82+sin(f*3.14)*(h.y-.33)*1.8;s=vec3f(.065,.18,.065);rgb=select(vec3f(2.,.03,.29),vec3f(2.,.91,.2),n==15);
 }else{if(n==0){rgb=vec3f(.35,1.5,2.);}s=vec3f(.14,.12,.14);if(i%2u==0u){p*=h.z;p.y=sin(f*3.14)*1.55*h.w;s*=h.z*1.6;if(n==5){rgb=vec3f(.32,.18,.1);}}}
 o.at=toWorld(p+v.at*s*fade,k);o.col=rgb*(.74+.26*h.w);return o;}
fn fragment(c:VertexOutput)->vec4f{return vec4f(c.col*(.79+.18*c.normal.y+.14*c.normal.x),1.);}`;export{pierce as a,i as c,t as i,n,r as o,fx as r,e as s,blaze as t};